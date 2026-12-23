import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
import {
  hitungSkorKinerjaKode,
  susunUmpanBalikIndikator,
  type SnapshotRondeLengkap,
} from "@/lib/asesmen/mesin-asesmen";
import {
  jalankanKodeJava,
  rakitKodeMahasiswa,
  type DefinisiUjiJava,
} from "@/lib/pelaksana-java/pelaksana-java";
import { ambilAturanAngkaLevel } from "@/lib/ronde/bantu-ronde";

export async function POST(
  permintaan: NextRequest,
  konteks: { params: Promise<{ id: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { id } = await konteks.params;
  const badan = await permintaan.json();
  const isian = badan?.isian as Record<string, string> | undefined;
  const kodeEdit = badan?.kode as string | undefined;

  const supabase = await createClient();
  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, level_id, solusi_dibuka, snapshot, operasi(kode), level_kesulitan(aturan)")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  const opObj = Array.isArray(ronde.operasi) ? ronde.operasi[0] : ronde.operasi;
  const levelObj = Array.isArray(ronde.level_kesulitan)
    ? ronde.level_kesulitan[0]
    : ronde.level_kesulitan;
  const konten = ambilKontenOperasi(opObj?.kode || "");
  if (!konten) {
    return NextResponse.json(
      { galat: { kode: "KONTEN_TIDAK_ADA", pesan: "Konten operasi tidak ditemukan." } },
      { status: 404 },
    );
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const aturan = ambilAturanAngkaLevel(
    ronde.level_id,
    (levelObj?.aturan || null) as Record<string, unknown> | null,
  );
  const konfigJava =
    konten.java.perLevel[ronde.level_id] || konten.java.perLevel[0];

  const kodeSumber = rakitKodeMahasiswa(
    konfigJava.template,
    konfigJava.mode,
    isian,
    kodeEdit,
  );

  // Gabungkan uji dari varian ronde ini + uji tetap kasus tepi
  const daftarUji: DefinisiUjiJava[] = [
    {
      nama: "dari_varian",
      tag: snapshot.tagKasus,
      params: snapshot.paramsTerpakai,
    },
    ...konten.java.ujiTetap,
  ];

  const hasil = jalankanKodeJava(
    konten.kode,
    kodeSumber,
    daftarUji,
    konten.java.polaSalah,
    aturan.visibilitasUji,
  );

  snapshot.tahap6.kodeTerakhir = kodeEdit || kodeSumber;

  if (hasil.status === "gagal_kompilasi") {
    snapshot.tahap6.jumlahGagalKompilasi += 1;
    snapshot.tahap6.pernahGagalKompilasi = true;
    snapshot.percobaanPerTahap[6] = (snapshot.percobaanPerTahap[6] || 0) + 1;
  } else if (!hasil.lulus) {
    snapshot.tahap6.jumlahGagalUji += 1;
    snapshot.tahap6.pernahGagalUji = true;
    snapshot.percobaanPerTahap[6] = (snapshot.percobaanPerTahap[6] || 0) + 1;
  } else {
    snapshot.tahap6.lulusUjiKode = true;
    const totalGagal =
      snapshot.tahap6.jumlahGagalKompilasi + snapshot.tahap6.jumlahGagalUji;

    // Catat bukti kinerja I7 (tulis kode lulus semua uji)
    const skorI7 = hitungSkorKinerjaKode("I7", totalGagal, ronde.solusi_dibuka);
    const kodeI7 = `${konten.kode}/KINERJA-I7`;
    if (!snapshot.skorPerButir.some((s) => s.kode === kodeI7)) {
      snapshot.skorPerButir.push({
        indikatorId: "I7",
        skor: skorI7,
        tahapan: 6,
        kode: kodeI7,
      });
      await supabase.from("riwayat_pengerjaan").insert({
        ronde_id: ronde.id,
        tahapan: 6,
        jenis: "skor_kinerja",
        butir_kode: kodeI7,
        indikator_id: "I7",
        percobaan_ke: totalGagal + 1,
        benar: true,
        skor: skorI7,
      });
    }

    // Jika pernah gagal kompilasi lalu berhasil memperbaiki sendiri -> bukti I9
    if (snapshot.tahap6.pernahGagalKompilasi) {
      const skorI9 = hitungSkorKinerjaKode(
        "I9",
        snapshot.tahap6.jumlahGagalKompilasi,
        ronde.solusi_dibuka,
      );
      const kodeI9 = `${konten.kode}/KINERJA-I9`;
      if (!snapshot.skorPerButir.some((s) => s.kode === kodeI9)) {
        snapshot.skorPerButir.push({
          indikatorId: "I9",
          skor: skorI9,
          tahapan: 6,
          kode: kodeI9,
        });
        await supabase.from("riwayat_pengerjaan").insert({
          ronde_id: ronde.id,
          tahapan: 6,
          jenis: "skor_kinerja",
          butir_kode: kodeI9,
          indikator_id: "I9",
          percobaan_ke: snapshot.tahap6.jumlahGagalKompilasi + 1,
          benar: true,
          skor: skorI9,
        });
      }
    }

    // Jika pernah gagal uji logika lalu berhasil memperbaiki sendiri -> bukti I10
    if (snapshot.tahap6.pernahGagalUji) {
      const skorI10 = hitungSkorKinerjaKode(
        "I10",
        snapshot.tahap6.jumlahGagalUji,
        ronde.solusi_dibuka,
      );
      const kodeI10 = `${konten.kode}/KINERJA-I10`;
      if (!snapshot.skorPerButir.some((s) => s.kode === kodeI10)) {
        snapshot.skorPerButir.push({
          indikatorId: "I10",
          skor: skorI10,
          tahapan: 6,
          kode: kodeI10,
        });
        await supabase.from("riwayat_pengerjaan").insert({
          ronde_id: ronde.id,
          tahapan: 6,
          jenis: "skor_kinerja",
          butir_kode: kodeI10,
          indikator_id: "I10",
          percobaan_ke: snapshot.tahap6.jumlahGagalUji + 1,
          benar: true,
          skor: skorI10,
        });
      }
    }
  }

  // Simpan log eksekusi kode
  await supabase.from("eksekusi_kode").insert({
    ronde_id: ronde.id,
    kode_sumber: kodeSumber,
    status: hasil.status,
    compile_output: hasil.galatKompilasi
      .map((g) => `Baris ${g.baris}: ${g.pesan}`)
      .join("\n"),
    stdout_mahasiswa: hasil.outputProgram,
    hasil_uji: hasil.uji,
    lulus: hasil.lulus,
    waktu_ms: hasil.waktuMs,
  });

  await supabase.from("ronde").update({ snapshot }).eq("id", ronde.id);

  const umpanBalik = hasil.indikatorGagal
    ? susunUmpanBalikIndikator(hasil.indikatorGagal, false, undefined, ronde.level_id)
    : susunUmpanBalikIndikator("I7", true, "Semua skenario uji berhasil lulus!", ronde.level_id);

  return NextResponse.json({
    ...hasil,
    umpanBalik,
  });
}
