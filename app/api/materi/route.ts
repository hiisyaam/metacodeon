import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  DAFTAR_KELOMPOK_LENGKAP,
  SEMUA_JALUR_TOPIK,
  hitungTotalOperasiInti,
} from "@/lib/konten/katalog-jalur-lengkap";

interface BarisProgresModul {
  modul_kode: string;
  skor: number;
  lulus: boolean;
  percobaan: number;
  jawaban_terakhir: Record<string, unknown> | null;
  selesai_pada: string | null;
  diubah_pada: string;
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
      .select("modul_kode, skor, lulus, percobaan, jawaban_terakhir, selesai_pada, diubah_pada")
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

  let totalLangkahSelesai = 0;
  let totalLangkahSemua = 0;
  let totalTopikTuntas = 0;
  let totalOperasiTuntas = 0;

  // Cari aktivitas topik terbaru agar tombol "Lanjutkan Belajar" langsung mengarah tepat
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
    (c) => c.modul_kode.startsWith("GRINDING::") || c.modul_kode.startsWith("UJIAKHIR::"),
  );

  const kelompokHasil = DAFTAR_KELOMPOK_LENGKAP.map((klp) => {
    const topikKelompok = SEMUA_JALUR_TOPIK.filter(
      (t) => t.kelompokKode === klp.kode,
    )
      .sort((a, b) => a.urutanTopik - b.urutanTopik)
      .map((topik) => {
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

        const langkahTopik = jumlahOp + 1; // operasi inti + 1 uji akhir 6 tahapan
        const selesaiTopik = opTuntas + (ujiAkhirLulus ? 1 : 0);
        const persenTuntas = Math.round((selesaiTopik / langkahTopik) * 100);

        totalLangkahSemua += langkahTopik;
        totalLangkahSelesai += selesaiTopik;
        totalOperasiTuntas += opTuntas;
        if (ujiAkhirLulus) totalTopikTuntas += 1;

        const rataSkorGrinding =
          opDicoba > 0 ? Math.round(akumulasiSkorGrinding / opDicoba) : null;

        return {
          kode: topik.kode,
          nama: topik.nama,
          deskripsi: topik.deskripsi,
          jumlahOperasi: jumlahOp,
          jumlahSiapMain: jumlahOp,
          operasiTuntas: opTuntas,
          ujiAkhirLulus,
          ujiAkhirSedangJalan,
          skorUjiAkhir: recUji?.lulus ? Number(recUji.skor || 0) : null,
          skorK1: typeof detailUji.skorK1 === "number" ? detailUji.skorK1 : null,
          skorK2: typeof detailUji.skorK2 === "number" ? detailUji.skorK2 : null,
          rataSkorGrinding,
          sedangBerjalan: (opDicoba > 0 || ujiAkhirSedangJalan) && !ujiAkhirLulus,
          persenTuntas,
          prasyaratDisarankan: topik.prasyaratDisarankan,
        };
      });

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
      persenTuntas: persenKelompok,
      topik: topikKelompok,
    };
  });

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
            ? "Topik sudah tuntas (bisa diulang kapan saja)"
            : siapUji
              ? "Seluruh operasi inti selesai, lanjut ke Uji Akhir 6 Tahapan"
              : `Operasi inti ${cocok.operasiTuntas} dari ${cocok.jumlahOperasi} selesai`,
        };
        break;
      }
    }
  }

  const persenKeseluruhan =
    totalLangkahSemua > 0
      ? Math.round((totalLangkahSelesai / totalLangkahSemua) * 100)
      : 0;

  return NextResponse.json({
    pengguna: {
      nama: auth.pengguna.nama,
      username: auth.pengguna.username,
      nim: auth.pengguna.nim,
      kelas: auth.pengguna.kelas,
      peran: auth.pengguna.peran,
    },
    pemanasanPointer,
    topikAktifTerakhir,
    ringkasan: {
      persenKeseluruhan,
      totalLangkahSelesai,
      totalLangkahSemua,
      totalTopikTuntas,
      totalOperasiTuntas,
      totalOperasiTersedia: hitungTotalOperasiInti(),
      jumlahKelompok: DAFTAR_KELOMPOK_LENGKAP.length,
      jumlahTopik: SEMUA_JALUR_TOPIK.length,
    },
    kelompok: kelompokHasil,
  });
}
