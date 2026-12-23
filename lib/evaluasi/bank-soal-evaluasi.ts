/**
 * Bank 40 Soal Evaluasi Metacodeon (gabungan PG, Uraian, dan Praktik Java).
 * Menyediakan fungsi publik tanpa membocorkan kunci jawaban ke klien serta
 * penghitung ringkasan skor per kategori, materi, dan indikator.
 */

import { DAFTAR_SOAL_PILIHAN_GANDA } from "./soal-pg";
import {
  DAFTAR_SOAL_KINERJA,
  DAFTAR_SOAL_URAIAN,
} from "./soal-uraian-kinerja";
import type {
  KategoriSoalEvaluasi,
  KelompokMateriEvaluasi,
  SoalEvaluasiLengkap,
} from "./tipe-evaluasi";

export const SEMUA_SOAL_EVALUASI: SoalEvaluasiLengkap[] = [
  ...DAFTAR_SOAL_PILIHAN_GANDA,
  ...DAFTAR_SOAL_URAIAN,
  ...DAFTAR_SOAL_KINERJA,
];

const PETA_SOAL = new Map<string, SoalEvaluasiLengkap>(
  SEMUA_SOAL_EVALUASI.map((s) => [s.kode, s]),
);

export interface SoalEvaluasiPublik {
  kode: string;
  kategori: KategoriSoalEvaluasi;
  nomor: number;
  urutan: number;
  kelompokMateri: KelompokMateriEvaluasi;
  topik: string;
  judul: string;
  bentukInteraksi: string;
  indikator: string[];
  levelTaksonomi: string;
  skorMaks: number;
  narasi: string;
  pendukung: string | null;
  opsi?: { huruf: "A" | "B" | "C" | "D" | "E"; teks: string }[];
  daftarKartu?: { id: string; teks: string }[];
  jumlahLangkahBenar?: number;
  jumlahPengecoh?: number;
  daftarSlot?: { nomor: number; label: string }[];
  kodeAwal?: string;
  daftarKasusUji?: { nama: string; ringkasan: string }[];
  rubrik?: { skor: number; kriteria: string }[];
}

export function cariSoalEvaluasi(kode: string): SoalEvaluasiLengkap | undefined {
  return PETA_SOAL.get(kode);
}

export function ubahKeSoalPublik(soal: SoalEvaluasiLengkap): SoalEvaluasiPublik {
  const dasar: SoalEvaluasiPublik = {
    kode: soal.kode,
    kategori: soal.kategori,
    nomor: soal.nomor,
    urutan: soal.urutan,
    kelompokMateri: soal.kelompokMateri,
    topik: soal.topik,
    judul: soal.judul,
    bentukInteraksi: soal.bentukInteraksi,
    indikator: soal.indikator,
    levelTaksonomi: soal.levelTaksonomi,
    skorMaks: soal.skorMaks,
    narasi: soal.narasi,
    pendukung: soal.pendukung,
  };

  if (soal.kategori === "pilihan_ganda") {
    return {
      ...dasar,
      opsi: soal.opsi,
    };
  }

  if (soal.kategori === "uraian") {
    return {
      ...dasar,
      daftarKartu: soal.daftarKartu?.map((k) => ({ id: k.id, teks: k.teks })),
      jumlahLangkahBenar: soal.urutanBenar?.length,
      jumlahPengecoh: soal.kartuPengecoh?.length,
      daftarSlot: soal.daftarSlot?.map((s) => ({ nomor: s.nomor, label: s.label })),
      rubrik: soal.rubrik,
    };
  }

  return {
    ...dasar,
    kodeAwal: soal.kodeAwal,
    daftarKasusUji: soal.daftarKasusUji,
    rubrik: soal.rubrik,
  };
}

export function ambilSemuaSoalPublik(): SoalEvaluasiPublik[] {
  return SEMUA_SOAL_EVALUASI.map(ubahKeSoalPublik);
}

export interface CatatanJawabanTersimpan {
  soal_kode: string;
  skor: number;
  lulus: boolean;
  jumlah_coba: number;
  jawaban: unknown;
  umpan_balik: unknown;
  updated_at?: string;
}

export function hitungRingkasanNilaiEvaluasi(
  daftarJawaban: CatatanJawabanTersimpan[],
) {
  const petaSkor = new Map<string, CatatanJawabanTersimpan>();
  for (const j of daftarJawaban) {
    petaSkor.set(j.soal_kode, j);
  }

  let skorPg = 0;
  let dijawabPg = 0;
  let skorUraian = 0;
  let dijawabUraian = 0;
  let skorKinerja = 0;
  let dijawabKinerja = 0;

  const perMateri: Record<
    KelompokMateriEvaluasi,
    { terjawab: number; total: number; skor: number; skorMaks: number }
  > = {
    "Linked List": { terjawab: 0, total: 0, skor: 0, skorMaks: 0 },
    Queue: { terjawab: 0, total: 0, skor: 0, skorMaks: 0 },
    Stack: { terjawab: 0, total: 0, skor: 0, skorMaks: 0 },
    Tree: { terjawab: 0, total: 0, skor: 0, skorMaks: 0 },
    Graph: { terjawab: 0, total: 0, skor: 0, skorMaks: 0 },
  };

  for (const soal of SEMUA_SOAL_EVALUASI) {
    const slotMateri = perMateri[soal.kelompokMateri];
    slotMateri.total += 1;
    slotMateri.skorMaks += soal.skorMaks;

    const jawab = petaSkor.get(soal.kode);
    if (!jawab) continue;

    slotMateri.terjawab += 1;
    slotMateri.skor += jawab.skor;

    if (soal.kategori === "pilihan_ganda") {
      skorPg += jawab.skor;
      dijawabPg += 1;
    } else if (soal.kategori === "uraian") {
      skorUraian += jawab.skor;
      dijawabUraian += 1;
    } else {
      skorKinerja += jawab.skor;
      dijawabKinerja += 1;
    }
  }

  return {
    totalSoal: SEMUA_SOAL_EVALUASI.length,
    totalTerjawab: daftarJawaban.length,
    pilihanGanda: {
      total: DAFTAR_SOAL_PILIHAN_GANDA.length,
      terjawab: dijawabPg,
      skorMentah: skorPg,
      skorMaks: 100,
      nilaiAkhir: Math.round((skorPg / 100) * 100),
    },
    uraian: {
      total: DAFTAR_SOAL_URAIAN.length,
      terjawab: dijawabUraian,
      skorMentah: skorUraian,
      skorMaks: 50,
      nilaiAkhir: Math.round((skorUraian / 50) * 100),
    },
    kinerja: {
      total: DAFTAR_SOAL_KINERJA.length,
      terjawab: dijawabKinerja,
      skorMentah: skorKinerja,
      skorMaks: 50,
      nilaiAkhir: Math.round((skorKinerja / 50) * 100),
    },
    perMateri,
  };
}
