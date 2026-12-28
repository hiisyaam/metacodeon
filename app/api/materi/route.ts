import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  DAFTAR_KELOMPOK_LENGKAP,
  SEMUA_JALUR_TOPIK,
  hitungTotalOperasiInti,
} from "@/lib/konten/katalog-jalur-lengkap";
import {
  ambilProfilPedagogiTopik,
  hitungEstimasiDurasiMenit,
} from "@/lib/konten/pedagogi-topik";

interface BarisProgresModul {
  modul_kode: string;
  skor: number;
  lulus: boolean;
  percobaan: number;
  jawaban_terakhir: Record<string, unknown> | null;
  selesai_pada: string | null;
  diubah_pada: string;
}

export interface PrasyaratBelumTerpenuhiItem {
  tipe: "fundamental" | "topik";
  kode: string;
  nama: string;
  href: string;
  alasan: string;
}

export async function GET() {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  let semuaCatatan: BarisProgresModul[] = [];

  if (auth.pengguna.mahasiswaId) {
    const { data } = await supabase
      .from("progres_pemanasan")
      .select(
        "modul_kode, skor, lulus, percobaan, jawaban_terakhir, selesai_pada, diubah_pada",
      )
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .order("diubah_pada", { ascending: false });
    semuaCatatan = (data || []) as BarisProgresModul[];
  }

  const petaCatatan = new Map<string, BarisProgresModul>(
    semuaCatatan.map((c) => [c.modul_kode, c]),
  );

  const pemanasanRow = petaCatatan.get("PEMANASAN-POINTER-NODE");
  const pemanasanPointer = pemanasanRow
    ? { lulus: Boolean(pemanasanRow.lulus), skor: Number(pemanasanRow.skor || 0) }
    : null;
  const pemanasanLulus = Boolean(pemanasanPointer?.lulus);

  // Fase 1: hitung progres dasar tiap topik agar status prasyarat Tingkat 2 dapat dievaluasi akurat
  const statusDasarTopik = new Map<
    string,
    {
      opTuntas: number;
      opDicoba: number;
      jumlahOp: number;
      ujiAkhirLulus: boolean;
      ujiAkhirSedangJalan: boolean;
      skorUjiAkhir: number | null;
      skorK1: number | null;
      skorK2: number | null;
      rataSkorGrinding: number | null;
    }
  >();

  let totalLangkahSelesai = 0;
  let totalLangkahSemua = 0;
  let totalTopikTuntas = 0;
  let totalOperasiTuntas = 0;
  let akumulasiSkorPenguasaan = 0;
  let jumlahUjiTerukur = 0;

  for (const topik of SEMUA_JALUR_TOPIK) {
    const jumlahOp = topik.operasiInti.length;
    let opTuntas = 0;
    let opDicoba = 0;
    let akumulasiSkorGrinding = 0;

    for (const op of topik.operasiInti) {
      const rec = petaCatatan.get(`GRINDING::${topik.kode}::${op.kode}`);
      if (rec) {
        opDicoba += 1;
        akumulasiSkorGrinding += Number(rec.skor || 0);
        if (rec.lulus) opTuntas += 1;
      }
    }

    const recUji = petaCatatan.get(`UJIAKHIR::${topik.kode}`);
    const ujiAkhirLulus = Boolean(recUji?.lulus);
    const ujiAkhirSedangJalan = Boolean(recUji && !recUji.lulus);
    const detailUji = (recUji?.jawaban_terakhir || {}) as {
      skorK1?: number;
      skorK2?: number;
      tahapanSekarang?: number;
    };

    const skorUjiAkhir = recUji?.lulus ? Number(recUji.skor || 0) : null;
    if (skorUjiAkhir !== null) {
      akumulasiSkorPenguasaan += skorUjiAkhir;
      jumlahUjiTerukur += 1;
    }

    const langkahTopik = jumlahOp + 1;
    const selesaiTopik = opTuntas + (ujiAkhirLulus ? 1 : 0);

    totalLangkahSemua += langkahTopik;
    totalLangkahSelesai += selesaiTopik;
    totalOperasiTuntas += opTuntas;
    if (ujiAkhirLulus) totalTopikTuntas += 1;

    statusDasarTopik.set(topik.kode, {
      opTuntas,
      opDicoba,
      jumlahOp,
      ujiAkhirLulus,
      ujiAkhirSedangJalan,
      skorUjiAkhir,
      skorK1: typeof detailUji.skorK1 === "number" ? detailUji.skorK1 : null,
      skorK2: typeof detailUji.skorK2 === "number" ? detailUji.skorK2 : null,
      rataSkorGrinding:
        opDicoba > 0 ? Math.round(akumulasiSkorGrinding / opDicoba) : null,
    });
  }

  const cekTopikMemenuhiPrasyarat = (kodePrasyarat: string): boolean => {
    const st = statusDasarTopik.get(kodePrasyarat);
    if (!st) return false;
    // Prasyarat kontekstual dianggap terpenuhi bila seluruh operasi inti tuntas atau Uji Akhir lulus
    return st.ujiAkhirLulus || st.opTuntas >= st.jumlahOp;
  };

  // Fase 2: susun hasil per kelompok dengan profil pedagogi & status prasyarat 2 tingkat
  const kelompokHasil = DAFTAR_KELOMPOK_LENGKAP.map((klp) => {
    const topikKelompok = SEMUA_JALUR_TOPIK.filter(
      (t) => t.kelompokKode === klp.kode,
    )
      .sort((a, b) => a.urutanTopik - b.urutanTopik)
      .map((topik) => {
        const st = statusDasarTopik.get(topik.kode)!;
        const profil = ambilProfilPedagogiTopik(topik.kode);
        const langkahTopik = st.jumlahOp + 1;
        const selesaiTopik = st.opTuntas + (st.ujiAkhirLulus ? 1 : 0);
        const persenTuntas = Math.round((selesaiTopik / langkahTopik) * 100);

        const prasyaratBelumTerpenuhi: PrasyaratBelumTerpenuhiItem[] = [];
        if (profil?.butuhPemanasanPointer && !pemanasanLulus) {
          prasyaratBelumTerpenuhi.push({
            tipe: "fundamental",
            kode: "PEMANASAN-POINTER-NODE",
            nama: "Pemanasan Pointer",
            href: "/pemanasan",
            alasan:
              profil.alasanPemanasanPointer ||
              "Memahami cara kerja referensi objek dan null di Java.",
          });
        }
        for (const p of profil?.prasyaratTopik || []) {
          if (!cekTopikMemenuhiPrasyarat(p.kode)) {
            prasyaratBelumTerpenuhi.push({
              tipe: "topik",
              kode: p.kode,
              nama: p.nama,
              href: `/topik/${p.kode}`,
              alasan: p.alasan,
            });
          }
        }

        const siapUjiAkhir = st.opTuntas >= st.jumlahOp && !st.ujiAkhirLulus;
        const sedangBerjalan =
          (st.opDicoba > 0 || st.ujiAkhirSedangJalan) && !st.ujiAkhirLulus;
        const statusPembelajaran: "belum" | "berjalan" | "siap_uji" | "tuntas" =
          st.ujiAkhirLulus
            ? "tuntas"
            : siapUjiAkhir
              ? "siap_uji"
              : sedangBerjalan
                ? "berjalan"
                : "belum";

        return {
          kode: topik.kode,
          nomorUrut: profil?.nomorUrut || `${klp.urutan}.${topik.urutanTopik}`,
          nama: topik.nama,
          deskripsi: topik.deskripsi,
          peranPedagogis: profil?.peranPedagogis || "Fondasi",
          kompetensiRingkas: profil?.kompetensiRingkas || topik.deskripsi,
          tujuanPembelajaran: profil?.tujuanPembelajaran || [],
          posisiPeta: profil?.posisiPeta || "",
          estimasiMenit: hitungEstimasiDurasiMenit(st.jumlahOp),
          jumlahOperasi: st.jumlahOp,
          jumlahSiapMain: st.jumlahOp,
          operasiTuntas: st.opTuntas,
          ujiAkhirLulus: st.ujiAkhirLulus,
          ujiAkhirSedangJalan: st.ujiAkhirSedangJalan,
          skorUjiAkhir: st.skorUjiAkhir,
          skorK1: st.skorK1,
          skorK2: st.skorK2,
          rataSkorGrinding: st.rataSkorGrinding,
          sedangBerjalan,
          statusPembelajaran,
          persenTuntas,
          prasyaratDisarankan: topik.prasyaratDisarankan,
          prasyaratBelumTerpenuhi,
          semuaPrasyaratTerpenuhi: prasyaratBelumTerpenuhi.length === 0,
        };
      });

    const jumlahTopikTuntasKelompok = topikKelompok.filter(
      (t) => t.ujiAkhirLulus,
    ).length;
    const persenKelompok = topikKelompok.length
      ? Math.round(
          topikKelompok.reduce((acc, t) => acc + t.persenTuntas, 0) /
            topikKelompok.length,
        )
      : 0;

    return {
      kode: klp.kode,
      nama: klp.nama,
      deskripsi: klp.deskripsi,
      urutan: klp.urutan,
      jumlahOperasi: topikKelompok.reduce((a, t) => a + t.jumlahOperasi, 0),
      jumlahTopikTuntas: jumlahTopikTuntasKelompok,
      persenTuntas: persenKelompok,
      topik: topikKelompok,
    };
  });

  // Aktivitas terakhir
  let topikAktifTerakhir: {
    topikKode: string;
    topikNama: string;
    kelompokNama: string;
    operasiTuntas: number;
    jumlahOperasi: number;
    ujiAkhirLulus: boolean;
    tujuanHref: string;
    labelLangkah: string;
  } | null = null;

  const catatanTerbaruTopik = semuaCatatan.find(
    (c) =>
      c.modul_kode.startsWith("GRINDING::") ||
      c.modul_kode.startsWith("UJIAKHIR::"),
  );

  if (catatanTerbaruTopik) {
    const bagian = catatanTerbaruTopik.modul_kode.split("::");
    const kodeTopikTerbaru = bagian[1];
    for (const klp of kelompokHasil) {
      const cocok = klp.topik.find((t) => t.kode === kodeTopikTerbaru);
      if (cocok) {
        const siapUji = cocok.operasiTuntas >= cocok.jumlahOperasi;
        topikAktifTerakhir = {
          topikKode: cocok.kode,
          topikNama: cocok.nama,
          kelompokNama: klp.nama,
          operasiTuntas: cocok.operasiTuntas,
          jumlahOperasi: cocok.jumlahOperasi,
          ujiAkhirLulus: cocok.ujiAkhirLulus,
          tujuanHref:
            siapUji && !cocok.ujiAkhirLulus
              ? `/uji-akhir/${cocok.kode}`
              : `/topik/${cocok.kode}`,
          labelLangkah: cocok.ujiAkhirLulus
            ? "Topik ini sudah tuntas. Kamu dapat meninjau ulang atau lanjut ke rekomendasi berikutnya."
            : siapUji
              ? "Seluruh operasi inti sudah selesai. Lanjutkan ke Uji Akhir 6 Tahapan untuk mengukur penguasaanmu."
              : `Operasi inti ${cocok.operasiTuntas} dari ${cocok.jumlahOperasi} selesai.`,
        };
        break;
      }
    }
  }

  // Rekomendasi belajar berikutnya berdasarkan progres & prasyarat
  const semuaTopikDatar = kelompokHasil.flatMap((k) =>
    k.topik.map((t) => ({ ...t, kelompokNama: k.nama })),
  );

  let rekomendasiBerikutnya: {
    tipe: "pemanasan" | "topik" | "uji_akhir" | "selesai";
    judul: string;
    sublabel: string;
    alasan: string;
    href: string;
    labelTombol: string;
    estimasiMenit?: number;
  };

  const topikSedangJalan = semuaTopikDatar.find(
    (t) => t.statusPembelajaran === "berjalan" || t.statusPembelajaran === "siap_uji",
  );
  const topikSiapBerikutnya = semuaTopikDatar.find(
    (t) => t.statusPembelajaran === "belum" && t.semuaPrasyaratTerpenuhi,
  );
  const topikBelumPertama = semuaTopikDatar.find(
    (t) => t.statusPembelajaran === "belum",
  );

  if (!pemanasanLulus && totalOperasiTuntas === 0) {
    rekomendasiBerikutnya = {
      tipe: "pemanasan",
      judul: "Pemanasan Pointer & Node",
      sublabel: "Prasyarat Fundamental · 4 Menit",
      alasan:
        "Pahami cara kerja referensi objek, alamat memori, dan null terlebih dahulu agar tidak keliru saat memanipulasi pointer pada Linked List dan Tree.",
      href: "/pemanasan",
      labelTombol: "Mulai Pemanasan Pointer",
      estimasiMenit: 4,
    };
  } else if (topikSedangJalan) {
    const siapUji = topikSedangJalan.statusPembelajaran === "siap_uji";
    rekomendasiBerikutnya = {
      tipe: siapUji ? "uji_akhir" : "topik",
      judul: topikSedangJalan.nama,
      sublabel: `${topikSedangJalan.kelompokNama} · ${topikSedangJalan.nomorUrut}`,
      alasan: siapUji
        ? "Seluruh operasi inti topik ini sudah kamu selesaikan. Tuntaskan Uji Akhir 6 Tahapan untuk mengukur penguasaan kompetensimu."
        : `Kamu sudah menyelesaikan ${topikSedangJalan.operasiTuntas} dari ${topikSedangJalan.jumlahOperasi} operasi inti pada topik ini.`,
      href: siapUji
        ? `/uji-akhir/${topikSedangJalan.kode}`
        : `/topik/${topikSedangJalan.kode}`,
      labelTombol: siapUji
        ? "Kerjakan Uji Akhir 6 Tahapan"
        : `Lanjutkan ${topikSedangJalan.nama}`,
      estimasiMenit: topikSedangJalan.estimasiMenit,
    };
  } else if (topikSiapBerikutnya) {
    rekomendasiBerikutnya = {
      tipe: "topik",
      judul: topikSiapBerikutnya.nama,
      sublabel: `${topikSiapBerikutnya.kelompokNama} · ${topikSiapBerikutnya.peranPedagogis}`,
      alasan: topikSiapBerikutnya.posisiPeta || topikSiapBerikutnya.kompetensiRingkas,
      href: `/topik/${topikSiapBerikutnya.kode}`,
      labelTombol: `Mulai ${topikSiapBerikutnya.nama}`,
      estimasiMenit: topikSiapBerikutnya.estimasiMenit,
    };
  } else if (topikBelumPertama) {
    rekomendasiBerikutnya = {
      tipe: "topik",
      judul: topikBelumPertama.nama,
      sublabel: `${topikBelumPertama.kelompokNama} · ${topikBelumPertama.peranPedagogis}`,
      alasan: topikBelumPertama.posisiPeta || topikBelumPertama.kompetensiRingkas,
      href: `/topik/${topikBelumPertama.kode}`,
      labelTombol: `Buka ${topikBelumPertama.nama}`,
      estimasiMenit: topikBelumPertama.estimasiMenit,
    };
  } else {
    rekomendasiBerikutnya = {
      tipe: "selesai",
      judul: "Seluruh 17 Topik Telah Tuntas",
      sublabel: "Rapor Kompetensi",
      alasan:
        "Kamu telah menuntaskan seluruh jalur materi dan Uji Akhir 6 Tahapan. Buka Rapor Kemampuan untuk meninjau capaian 10 indikator pemecahan masalahmu.",
      href: "/progres",
      labelTombol: "Buka Rapor Kemampuan",
    };
  }

  // Tahap pembelajaran saat ini
  const tahapSaatIni =
    !pemanasanLulus && totalOperasiTuntas === 0
      ? {
          nomor: 1,
          label: "Tahap 1 dari 3 · Fondasi Pointer",
          keterangan:
            "Bangun pemahaman referensi objek dan null sebelum masuk ke manipulasi pointer.",
        }
      : totalTopikTuntas === 0
        ? {
            nomor: 2,
            label: "Tahap 2 dari 3 · Materi & Latihan Operasi Inti",
            keterangan:
              "Pelajari pengantar konsep, amati simulasi 2D, lalu tuntaskan operasi inti tiap topik.",
          }
        : {
            nomor: 3,
            label: "Tahap 3 dari 3 · Penguasaan & Pemecahan Masalah",
            keterangan:
              "Lanjutkan penguasaan topik lanjutan dan pantau hasil evaluasi kompetensimu.",
          };

  const totalOperasiTersedia = hitungTotalOperasiInti();
  const persenKeseluruhan =
    totalLangkahSemua > 0
      ? Math.round((totalLangkahSelesai / totalLangkahSemua) * 100)
      : 0;

  const progresTigaJenis = {
    penyelesaianMateri: {
      topikSelesai: totalTopikTuntas,
      totalTopik: SEMUA_JALUR_TOPIK.length,
      persen: Math.round((totalTopikTuntas / SEMUA_JALUR_TOPIK.length) * 100),
    },
    aktivitasLatihan: {
      operasiSelesai: totalOperasiTuntas,
      totalOperasi: totalOperasiTersedia,
      persen:
        totalOperasiTersedia > 0
          ? Math.round((totalOperasiTuntas / totalOperasiTersedia) * 100)
          : 0,
      pemanasanLulus,
    },
    penguasaanKompetensi: {
      terukur: jumlahUjiTerukur > 0,
      nilaiRata:
        jumlahUjiTerukur > 0
          ? Math.round(akumulasiSkorPenguasaan / jumlahUjiTerukur)
          : null,
      jumlahUjiTerukur,
      sumberKeterangan:
        jumlahUjiTerukur > 0
          ? `Dihitung dari ${jumlahUjiTerukur} hasil Uji Akhir 6 Tahapan`
          : "Belum diukur (selesaikan minimal 1 Uji Akhir 6 Tahapan)",
    },
  };

  return NextResponse.json({
    pengguna: {
      nama: auth.pengguna.nama,
      username: auth.pengguna.username,
      nim: auth.pengguna.nim,
      kelas: auth.pengguna.kelas,
      peran: auth.pengguna.peran,
    },
    pemanasanPointer,
    tahapSaatIni,
    rekomendasiBerikutnya,
    topikAktifTerakhir,
    progresTigaJenis,
    ringkasan: {
      persenKeseluruhan,
      totalLangkahSelesai,
      totalLangkahSemua,
      totalTopikTuntas,
      totalOperasiTuntas,
      totalOperasiTersedia,
      jumlahKelompok: DAFTAR_KELOMPOK_LENGKAP.length,
      jumlahTopik: SEMUA_JALUR_TOPIK.length,
    },
    kelompok: kelompokHasil,
  });
}
