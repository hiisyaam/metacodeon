/**
 * Tipe data untuk Bank 40 Soal Evaluasi Metacodeon
 * Mencakup 20 Pilihan Ganda, 10 Uraian Terstruktur, dan 10 Praktik Kode Java.
 */

export type KategoriSoalEvaluasi = "pilihan_ganda" | "uraian" | "kinerja";

export type KelompokMateriEvaluasi =
  | "Linked List"
  | "Queue"
  | "Stack"
  | "Tree"
  | "Graph";

export type BentukInteraksiEvaluasi =
  | "pilihan_ganda"
  | "susun_langkah"
  | "susun_pseudocode"
  | "isian_kode"
  | "prediksi_io"
  | "jejak_output"
  | "perbaiki_error"
  | "kode_java";

export interface OpsiPilihanGanda {
  huruf: "A" | "B" | "C" | "D" | "E";
  teks: string;
}

export interface KartuSusunEvaluasi {
  id: string;
  teks: string;
  pengecoh?: boolean;
}

export interface SlotIsianKode {
  nomor: number;
  label: string;
  kunciDiterima: string[];
  contohBenar: string;
}

export interface RubrikSkor {
  skor: number;
  kriteria: string;
}

export interface KasusUjiKinerja {
  nama: string;
  ringkasan: string;
}

export interface SoalPilihanGanda {
  kode: string;
  kategori: "pilihan_ganda";
  nomor: number;
  urutan: number;
  kelompokMateri: KelompokMateriEvaluasi;
  topik: string;
  judul: string;
  bentukInteraksi: "pilihan_ganda";
  indikator: string[];
  levelTaksonomi: string;
  skorMaks: number;
  narasi: string;
  pendukung: string | null;
  opsi: OpsiPilihanGanda[];
  kunciJawaban: "A" | "B" | "C" | "D" | "E";
  pembahasan: string;
}

export interface SoalUraian {
  kode: string;
  kategori: "uraian";
  nomor: number;
  urutan: number;
  kelompokMateri: KelompokMateriEvaluasi;
  topik: string;
  judul: string;
  bentukInteraksi:
    | "susun_langkah"
    | "susun_pseudocode"
    | "isian_kode"
    | "prediksi_io"
    | "jejak_output"
    | "perbaiki_error";
  indikator: string[];
  levelTaksonomi: string;
  skorMaks: number;
  narasi: string;
  pendukung: string | null;
  // Konfigurasi khusus per bentuk interaksi
  daftarKartu?: KartuSusunEvaluasi[];
  urutanBenar?: string[];
  grupSetara?: string[][];
  kartuPengecoh?: string[];
  daftarSlot?: SlotIsianKode[];
  kunciTerstruktur?: Record<string, string | string[]>;
  kunciRingkas: string;
  pembahasan: string;
  rubrik: RubrikSkor[];
}

export interface SoalKinerja {
  kode: string;
  kategori: "kinerja";
  nomor: number;
  urutan: number;
  kelompokMateri: KelompokMateriEvaluasi;
  topik: string;
  judul: string;
  bentukInteraksi: "kode_java";
  indikator: string[];
  levelTaksonomi: string;
  skorMaks: number;
  narasi: string;
  pendukung: string;
  kodeAwal: string;
  daftarKasusUji: KasusUjiKinerja[];
  solusiReferensi: string;
  pembahasan: string;
  rubrik: RubrikSkor[];
}

export type SoalEvaluasiLengkap =
  | SoalPilihanGanda
  | SoalUraian
  | SoalKinerja;

export interface HasilKasusUjiKinerja {
  nama: string;
  lulus: boolean;
  harapan: string;
  aktual: string;
  pesan: string;
}

export interface HasilPenilaianEvaluasi {
  soalKode: string;
  skor: number;
  skorMaks: number;
  lulus: boolean;
  pesanUtama: string;
  pembahasan: string;
  detailBenar?: string[];
  detailPerbaikan?: string[];
  hasilUji?: HasilKasusUjiKinerja[];
  galatSintaks?: { baris: number; pesan: string }[];
  solusiReferensi?: string;
}
