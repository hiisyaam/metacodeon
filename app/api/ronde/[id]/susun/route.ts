import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
import {
  hitungSkorButir,
  susunUmpanBalikIndikator,
  type SnapshotRondeLengkap,
} from "@/lib/asesmen/mesin-asesmen";
import {
  periksaSusunanKartu,
  type SlotMasukanPengguna,
} from "@/lib/penilai/penilai-susun";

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
  const tahapan = Number(badan?.tahapan);
  const slot = (badan?.slot || []) as SlotMasukanPengguna[];

  if (tahapan !== 4 && tahapan !== 5) {
    return NextResponse.json(
      { galat: { kode: "TAHAPAN_TIDAK_VALID", pesan: "Susun kartu hanya berlaku di Tahap 4 atau 5." } },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, level_id, solusi_dibuka, snapshot, operasi(kode)")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  const opObj = Array.isArray(ronde.operasi) ? ronde.operasi[0] : ronde.operasi;
  const konten = ambilKontenOperasi(opObj?.kode || "");
  if (!konten) {
    return NextResponse.json(
      { galat: { kode: "KONTEN_TIDAK_ADA", pesan: "Konten operasi tidak ditemukan." } },
      { status: 404 },
    );
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const dataTahap = tahapan === 4 ? snapshot.tahap4 : snapshot.tahap5;
  const sumberKonten = tahapan === 4 ? konten.identifikasi : konten.pseudocode;

  const petaAlasanDistraktor: Record<string, string> = {};
  for (const d of sumberKonten.distraktor) {
    petaAlasanDistraktor[d.id] = d.alasan;
  }

  const hasil = periksaSusunanKartu(
    slot,
    dataTahap.petaKartuKeLangkah,
    dataTahap.kunciUrutan,
    sumberKonten.grupSetara,
    tahapan === 5 && snapshot.tahap5.denganIndentasi,
    ronde.level_id,
    petaAlasanDistraktor,
  );

  dataTahap.percobaan = (dataTahap.percobaan || 0) + 1;

  if (!hasil.benar) {
    snapshot.percobaanPerTahap[tahapan] =
      (snapshot.percobaanPerTahap[tahapan] || 0) + 1;
  } else {
    dataTahap.selesai = true;
    const skor = hitungSkorButir(
      Math.max(0, dataTahap.percobaan - 1),
      0,
      ronde.solusi_dibuka,
    );
    const kodeButir = `${konten.kode}/SUSUN-T${tahapan}`;
    if (!snapshot.skorPerButir.some((s) => s.kode === kodeButir)) {
      snapshot.skorPerButir.push({
        indikatorId: "I3",
        skor,
        tahapan,
        kode: kodeButir,
      });
    }

    await supabase.from("riwayat_pengerjaan").insert({
      ronde_id: ronde.id,
      tahapan,
      jenis: "skor_butir",
      butir_kode: kodeButir,
      indikator_id: "I3",
      percobaan_ke: dataTahap.percobaan,
      jawaban: { slot },
      benar: true,
      skor,
    });
  }

  if (!hasil.benar) {
    await supabase.from("riwayat_pengerjaan").insert({
      ronde_id: ronde.id,
      tahapan,
      jenis: "jawaban",
      butir_kode: `${konten.kode}/SUSUN-T${tahapan}`,
      indikator_id: "I3",
      percobaan_ke: dataTahap.percobaan,
      jawaban: { slot },
      benar: false,
      skor: null,
    });
  }

  await supabase.from("ronde").update({ snapshot }).eq("id", ronde.id);

  const umpanBalik = susunUmpanBalikIndikator(
    "I3",
    hasil.benar,
    hasil.pesanKesalahan,
    ronde.level_id,
  );

  return NextResponse.json({
    ...hasil,
    percobaanKe: dataTahap.percobaan,
    umpanBalik,
  });
}
