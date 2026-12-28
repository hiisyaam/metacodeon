import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  ambilJalurTopik,
  ambilTopikBerikutnya,
  SEMUA_JALUR_TOPIK,
} from "@/lib/konten/katalog-jalur-lengkap";
import { ambilPengantarLengkapTopik } from "@/lib/konten/pengantar-materi";
import {
  ambilProfilPedagogiTopik,
  hitungEstimasiDurasiMenit,
} from "@/lib/konten/pedagogi-topik";

interface CatatanGrindingDb {
  modul_kode: string;
  skor: number;
  lulus: boolean;
  percobaan: number;
  jawaban_terakhir: Record<string, unknown> | null;
  selesai_pada: string | null;
}

export async function GET(
  _permintaan: NextRequest,
  konteks: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { kode } = await konteks.params;
  const jalur = ambilJalurTopik(kode);

  if (!jalur) {
    return NextResponse.json(
      {
        galat: {
          kode: "TOPIK_TIDAK_DITEMUKAN",
          pesan: "Topik yang kamu cari tidak ditemukan.",
        },
      },
      { status: 404 },
    );
  }

  const profilPedagogi = ambilProfilPedagogiTopik(jalur.kode);
  const kodeModulPrasyarat: string[] = [];
  if (profilPedagogi?.butuhPemanasanPointer) {
    kodeModulPrasyarat.push("PEMANASAN-POINTER-NODE");
  }
  for (const p of profilPedagogi?.prasyaratTopik || []) {
    const jalurPrasyarat = ambilJalurTopik(p.kode);
    if (jalurPrasyarat) {
      kodeModulPrasyarat.push(
        ...jalurPrasyarat.operasiInti.map((o) => `GRINDING::${p.kode}::${o.kode}`),
        `UJIAKHIR::${p.kode}`,
      );
    }
  }

  const topikSamaKelompokRaw = SEMUA_JALUR_TOPIK.filter(
    (t) => t.kelompokKode === jalur.kelompokKode,
  ).sort((a, b) => a.urutanTopik - b.urutanTopik);

  const supabase = await createClient();
  const kodeModulDicari = Array.from(
    new Set([
      ...jalur.operasiInti.map((op) => `GRINDING::${jalur.kode}::${op.kode}`),
      `UJIAKHIR::${jalur.kode}`,
      ...topikSamaKelompokRaw.map((t) => `UJIAKHIR::${t.kode}`),
      ...(jalur.kelompokKode === "LL" ? ["PEMANASAN-POINTER-NODE"] : []),
      ...kodeModulPrasyarat,
    ]),
  );

  let catatan: CatatanGrindingDb[] = [];
  if (auth.pengguna.mahasiswaId) {
    const { data } = await supabase
      .from("progres_pemanasan")
      .select("modul_kode, skor, lulus, percobaan, jawaban_terakhir, selesai_pada")
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .in("modul_kode", kodeModulDicari);
    catatan = (data || []) as CatatanGrindingDb[];
  }

  const petaCatatan = new Map<string, CatatanGrindingDb>(
    catatan.map((c) => [c.modul_kode, c]),
  );

  // Bangun daftar operasi linear (tanpa membocorkan kunci jawaban soal grinding)
  const daftarOperasiPublik = jalur.operasiInti.map((op, idx) => {
    const rec = petaCatatan.get(`GRINDING::${jalur.kode}::${op.kode}`);
    const selesai = Boolean(rec?.lulus);
    const jawabanTersimpan =
      (rec?.jawaban_terakhir?.jawaban as Record<string, string> | undefined) || {};

    return {
      kode: op.kode,
      urutan: op.urutan,
      indeks: idx,
      nama: op.nama,
      signature: op.signature,
      ringkasan: op.ringkasan,
      penjelasanKonsep: op.penjelasanKonsep,
      poinPenting: op.poinPenting,
      contohKodeJava: op.contohKodeJava,
      bingkaiVisual: op.bingkaiVisual,
      soalGrinding: op.soalGrinding.map((s) => ({
        id: s.id,
        indikator: s.indikator,
        pertanyaan: s.pertanyaan,
        petunjuk: s.petunjuk,
        opsi: s.opsi.map((o) => ({ id: o.id, teks: o.teks })),
      })),
      progres: {
        selesai,
        skor: rec ? Number(rec.skor || 0) : null,
        percobaan: rec ? Number(rec.percobaan || 0) : 0,
        jawabanTersimpan,
      },
    };
  });

  // Tentukan operasi aktif otomatis (operasi pertama yang belum selesai)
  const indeksBelumSelesai = daftarOperasiPublik.findIndex(
    (o) => !o.progres.selesai,
  );
  const semuaOperasiTuntas = indeksBelumSelesai === -1;
  const indeksOperasiAktif = semuaOperasiTuntas
    ? daftarOperasiPublik.length - 1
    : indeksBelumSelesai;

  const recUji = petaCatatan.get(`UJIAKHIR::${jalur.kode}`);
  const detailUji = (recUji?.jawaban_terakhir || {}) as {
    skorK1?: number;
    skorK2?: number;
    tahapanSekarang?: number;
  };

  const jumlahOpSelesai = daftarOperasiPublik.filter((o) => o.progres.selesai).length;
  const totalLangkah = daftarOperasiPublik.length + 1;
  const langkahSelesai = jumlahOpSelesai + (recUji?.lulus ? 1 : 0);

  const topikBerikut = ambilTopikBerikutnya(jalur.kode);
  const topikKelompokSama = topikSamaKelompokRaw.map((t) => ({
    kode: t.kode,
    nama: t.nama,
    selesai: Boolean(petaCatatan.get(`UJIAKHIR::${t.kode}`)?.lulus),
  }));
  const pemanasanPointerLulus = Boolean(
    petaCatatan.get("PEMANASAN-POINTER-NODE")?.lulus,
  );

  const pengantarLengkap = ambilPengantarLengkapTopik(
    jalur.kode,
    jalur.kelompokKode,
  );

  // Hitung prasyarat 2 tingkat yang BELUM terpenuhi (kosong bila semua sudah tuntas)
  const prasyaratBelumTerpenuhi: {
    tipe: "fundamental" | "topik";
    kode: string;
    nama: string;
    href: string;
    alasan: string;
  }[] = [];

  if (profilPedagogi?.butuhPemanasanPointer) {
    const pemRec = petaCatatan.get("PEMANASAN-POINTER-NODE");
    if (!pemRec?.lulus) {
      prasyaratBelumTerpenuhi.push({
        tipe: "fundamental",
        kode: "PEMANASAN-POINTER-NODE",
        nama: "Pemanasan Pointer & Node",
        href: "/pemanasan",
        alasan:
          profilPedagogi.alasanPemanasanPointer ||
          "Memahami referensi objek, alamat memori, dan null sebelum memanipulasi pointer.",
      });
    }
  }

  for (const p of profilPedagogi?.prasyaratTopik || []) {
    const jalurPrasyarat = ambilJalurTopik(p.kode);
    if (!jalurPrasyarat) continue;
    const ujiPrasyaratLulus = Boolean(petaCatatan.get(`UJIAKHIR::${p.kode}`)?.lulus);
    const semuaOpPrasyaratLulus = jalurPrasyarat.operasiInti.every((o) =>
      Boolean(petaCatatan.get(`GRINDING::${p.kode}::${o.kode}`)?.lulus),
    );
    if (!ujiPrasyaratLulus && !semuaOpPrasyaratLulus) {
      prasyaratBelumTerpenuhi.push({
        tipe: "topik",
        kode: p.kode,
        nama: p.nama,
        href: `/topik/${p.kode}`,
        alasan: p.alasan,
      });
    }
  }

  return NextResponse.json({
    topik: {
      kode: jalur.kode,
      nama: jalur.nama,
      deskripsi: jalur.deskripsi,
      kelompokKode: jalur.kelompokKode,
      kelompokNama: jalur.kelompokNama,
      jenisVisual: jalur.jenisVisual,
      kerangkaKelasJava: jalur.kerangkaKelasJava,
      pengantarMateri: jalur.pengantarMateri,
      pengantarLengkap,
      pedagogi: profilPedagogi
        ? {
            nomorUrut: profilPedagogi.nomorUrut,
            peranPedagogis: profilPedagogi.peranPedagogis,
            kompetensiRingkas: profilPedagogi.kompetensiRingkas,
            tujuanPembelajaran: profilPedagogi.tujuanPembelajaran,
            posisiPeta: profilPedagogi.posisiPeta,
            estimasiMenit: hitungEstimasiDurasiMenit(daftarOperasiPublik.length),
            prasyaratBelumTerpenuhi,
          }
        : null,
      persenTuntas: Math.round((langkahSelesai / totalLangkah) * 100),
      jumlahOpSelesai,
      totalOperasi: daftarOperasiPublik.length,
    },
    operasiInti: daftarOperasiPublik,
    indeksOperasiAktif,
    semuaOperasiTuntas,
    ujiAkhir: {
      judulTantangan: jalur.ujiAkhir.judulTantangan,
      konteksKasus: jalur.ujiAkhir.konteksKasus,
      narasiKasus: jalur.ujiAkhir.narasiKasus,
      terbuka: semuaOperasiTuntas,
      lulus: Boolean(recUji?.lulus),
      skor: recUji?.lulus ? Number(recUji.skor || 0) : null,
      skorK1: typeof detailUji.skorK1 === "number" ? detailUji.skorK1 : null,
      skorK2: typeof detailUji.skorK2 === "number" ? detailUji.skorK2 : null,
      tahapanSekarang: detailUji.tahapanSekarang ?? 1,
    },
    topikKelompokSama,
    pemanasanPointerLulus,
    topikBerikut: topikBerikut
      ? { kode: topikBerikut.kode, nama: topikBerikut.nama }
      : null,
  });
}

export async function POST(
  permintaan: NextRequest,
  konteks: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi || !auth.pengguna.mahasiswaId) {
    return NextResponse.json(
      {
        galat: {
          kode: auth.terotorisasi ? "KHUSUS_MAHASISWA" : auth.kodeGalat,
          pesan: auth.terotorisasi
            ? "Silakan masuk memakai akun pelajar untuk menyimpan latihan."
            : auth.pesan,
        },
      },
      { status: auth.terotorisasi ? 403 : auth.statusHttp },
    );
  }

  const { kode } = await konteks.params;
  const jalur = ambilJalurTopik(kode);
  if (!jalur) {
    return NextResponse.json(
      { galat: { kode: "TOPIK_TIDAK_DITEMUKAN", pesan: "Topik tidak ditemukan." } },
      { status: 404 },
    );
  }

  const badan = await permintaan.json();
  const operasiKode = String(badan?.operasiKode || "");
  const jawabanUser = (badan?.jawaban || {}) as Record<string, string>;

  const op = jalur.operasiInti.find((o) => o.kode === operasiKode);
  if (!op) {
    return NextResponse.json(
      { galat: { kode: "OPERASI_TIDAK_DITEMUKAN", pesan: "Operasi tidak ditemukan di topik ini." } },
      { status: 404 },
    );
  }

  // Periksa seluruh butir grinding operasi secara server-side
  const hasilPerSoal = op.soalGrinding.map((s) => {
    const dipilih = String(jawabanUser[s.id] || "");
    const opsiDipilih = s.opsi.find((o) => o.id === dipilih);
    const opsiBenar = s.opsi.find((o) => o.benar);
    const benar = Boolean(opsiDipilih?.benar);
    return {
      id: s.id,
      indikator: s.indikator,
      dipilih,
      benar,
      alasan:
        opsiDipilih?.alasan ||
        (benar ? "Jawabanmu tepat!" : opsiBenar?.alasan || "Coba periksa kembali konsepnya."),
    };
  });

  const jumlahBenar = hasilPerSoal.filter((h) => h.benar).length;
  const totalSoal = op.soalGrinding.length;
  const skor = totalSoal > 0 ? Math.round((jumlahBenar / totalSoal) * 100) : 100;
  const lulus = jumlahBenar === totalSoal;

  // Catat bukti indikator (0..1) untuk integrasi langsung ke rapor K1 & K2
  const buktiIndikator = hasilPerSoal.map((h) => ({
    indikator_id: h.indikator,
    skor: h.benar ? 1 : 0,
    dibuat_pada: new Date().toISOString(),
  }));

  const supabase = await createClient();
  const modulKode = `GRINDING::${jalur.kode}::${op.kode}`;

  const { data: lama } = await supabase
    .from("progres_pemanasan")
    .select("id, skor, lulus, percobaan")
    .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
    .eq("modul_kode", modulKode)
    .maybeSingle();

  const percobaanBaru = (lama?.percobaan ?? 0) + 1;
  const skorSimpan = lama ? Math.max(Number(lama.skor || 0), skor) : skor;
  const lulusSimpan = Boolean(lama?.lulus) || lulus;

  const payloadSimpan = {
    mahasiswa_id: auth.pengguna.mahasiswaId,
    modul_kode: modulKode,
    skor: skorSimpan,
    lulus: lulusSimpan,
    percobaan: percobaanBaru,
    jawaban_terakhir: {
      topikKode: jalur.kode,
      operasiKode: op.kode,
      jawaban: jawabanUser,
      skorTerakhir: skor,
      buktiIndikator,
    },
    selesai_pada: lulusSimpan ? new Date().toISOString() : null,
  };

  if (lama) {
    await supabase
      .from("progres_pemanasan")
      .update(payloadSimpan)
      .eq("id", lama.id);
  } else {
    await supabase.from("progres_pemanasan").insert(payloadSimpan);
  }

  return NextResponse.json({
    operasiKode: op.kode,
    skor,
    jumlahBenar,
    totalSoal,
    lulus,
    percobaan: percobaanBaru,
    hasilPerSoal,
  });
}
