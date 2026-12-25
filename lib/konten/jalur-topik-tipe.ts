/**
 * Definisi tipe data untuk jalur belajar linear 17 topik Metacodeon.
 * Setiap topik terdiri atas 3 sampai 4 operasi inti untuk latihan grinding berurutan,
 * lalu ditutup dengan 1 Uji Akhir 6 Tahapan yang memetakan 10 indikator (I1 sampai I10).
 */

import type { KodeIndikator } from "@/lib/asesmen/mesin-asesmen";

export type JenisVisualStruktur =
  | "singly-list"
  | "doubly-list"
  | "circular-list"
  | "priority-list"
  | "queue-array"
  | "stack-array"
  | "stack-list"
  | "trace-table"
  | "binary-tree"
  | "tree-array"
  | "graph";

export interface NodeVisualList {
  id: string;
  data: string | number;
  prioritas?: number;
}

export interface KeadaanVisualList {
  jenis: "singly-list" | "doubly-list" | "circular-list" | "priority-list" | "stack-list";
  nodes: NodeVisualList[];
  pointers: {
    head?: string | null;
    tail?: string | null;
    top?: string | null;
    current?: string | null;
    baru?: string | null;
    temp?: string | null;
  };
  size: number;
}

export interface KeadaanVisualQueue {
  jenis: "queue-array";
  data: (string | number | null)[];
  front: number;
  rear: number;
  size: number;
  kapasitas: number;
}

export interface KeadaanVisualStack {
  jenis: "stack-array";
  data: (string | number | null)[];
  top: number;
  kapasitas: number;
}

export interface BarisJejakPostfix {
  simbol: string;
  isiStack: string;
  keluaran: string;
}

export interface KeadaanVisualTraceTable {
  jenis: "trace-table";
  ekspresi: string;
  baris: BarisJejakPostfix[];
  hasilSementara?: string;
}

export interface SimpulPohonVisual {
  id: string;
  nilai: number | string;
  indeks: number; // posisi heap-index 0-based (kiri = 2i+1, kanan = 2i+2)
  catatan?: string; // mis. "h=2, BF=+1" untuk AVL
}

export interface KeadaanVisualTree {
  jenis: "binary-tree" | "tree-array";
  simpul: SimpulPohonVisual[];
  urutanKunjungan?: (string | number)[];
  arrayTampil?: (number | string | null)[];
  keterangan?: string;
}

export interface KeadaanVisualGraph {
  jenis: "graph";
  modeGraf: "matrix" | "adj-list" | "bfs" | "dfs";
  jumlahSimpul: number;
  sisi: [number, number][];
  berarah?: boolean;
  simpulAktif?: number | null;
  terkunjungi?: number[];
  strukturBantu?: { label: string; isi: number[] };
  urutanHasil?: number[];
}

export type KeadaanVisualTerpadu =
  | KeadaanVisualList
  | KeadaanVisualQueue
  | KeadaanVisualStack
  | KeadaanVisualTraceTable
  | KeadaanVisualTree
  | KeadaanVisualGraph;

export interface BingkaiVisualTerpadu {
  langkahId: string;
  state: KeadaanVisualTerpadu;
  sorotan: string[];
  kodeTerkait: string;
  narasi: string;
}

export interface SoalGrindingOperasi {
  id: string;
  indikator: KodeIndikator;
  pertanyaan: string;
  opsi: { id: string; teks: string; benar?: boolean; alasan: string }[];
  petunjuk: string;
}

export interface OperasiIntiTopik {
  kode: string;
  urutan: number;
  nama: string;
  signature: string;
  ringkasan: string;
  penjelasanKonsep: string;
  poinPenting: string[];
  contohKodeJava: string;
  bingkaiVisual: BingkaiVisualTerpadu[];
  soalGrinding: SoalGrindingOperasi[];
}

export interface KasusUjiJavaTopik {
  nama: string;
  tag: string;
  ringkasanInput: string;
  argumenEksekusi: Record<string, unknown>;
  hasilDiharapkan: unknown;
}

export interface DataUjiAkhirTopik {
  judulTantangan: string;
  konteksKasus: string;
  narasiKasus: string;
  ringkasanKonsep: string;
  bingkaiVisual: BingkaiVisualTerpadu[];
  keadaanAwal: KeadaanVisualTerpadu;
  keadaanAkhir: KeadaanVisualTerpadu;
  /** Tahap 1: Cek konsep (I2 & I5) */
  soalTahap1: SoalGrindingOperasi;
  /** Tahap 2: Trace visualisasi (I4) */
  soalTahap2: SoalGrindingOperasi;
  /** Tahap 3: Studi kasus Input/Output (I1) & Komponen/Batasan (I2) */
  soalTahap3I1: SoalGrindingOperasi;
  soalTahap3I2: SoalGrindingOperasi;
  /** Tahap 4: Susun langkah identifikasi masalah (I3) */
  langkahIdentifikasi: { id: string; teks: string }[];
  distraktorIdentifikasi: { id: string; teks: string; alasan: string }[];
  petunjukIdentifikasi: string;
  /** Tahap 5: Susun pseudocode (I3) + Evaluasi algoritma (I5) */
  blokPseudocode: { id: string; teks: string; indent: number }[];
  distraktorPseudocode: { id: string; teks: string; alasan: string }[];
  petunjukPseudocode: string;
  soalEvaluasiAlgoritma: SoalGrindingOperasi;
  /** Tahap 6: Variabel/Tipe (I6), Tulis & Jalankan Kode Java (I7, I9, I10), Uji Program (I8/I9/I10) */
  soalVariabelTipe: SoalGrindingOperasi;
  namaBerkasJava: string;
  kelasPendukung: { nama: string; isi: string }[];
  templateKodeJava: string;
  isianJava: Record<string, { jawaban: string; petunjuk: string }>;
  solusiReferensiJava: string;
  modeKode: "isian" | "editor";
  kasusUjiJava: KasusUjiJavaTopik[];
  evaluasiKodeSandbox: "sll" | "dll" | "cll" | "queue" | "pq" | "stack-array" | "stack-list" | "postfix" | "tree-array" | "binary-tree" | "bst" | "avl" | "graph-matrix" | "graph-list" | "bfs" | "dfs";
  soalUjiProgramI8: SoalGrindingOperasi;
  soalCariErrorSintaksI9: {
    id: string;
    pertanyaan: string;
    kodeBaris: string[];
    barisKunci: number;
    alasanKunci: string;
    petunjuk: string;
  };
  soalCariErrorLogikaI10: {
    id: string;
    pertanyaan: string;
    kodeBaris: string[];
    barisKunci: number;
    alasanKunci: string;
    petunjuk: string;
  };
}

export interface DefinisiJalurTopik {
  kode: string;
  kelompokKode: "LL" | "QUE" | "STK" | "TREE" | "GRAPH";
  kelompokNama: "Linked List" | "Queue" | "Stack" | "Tree" | "Graph";
  urutanKelompok: number;
  urutanTopik: number;
  nama: string;
  deskripsi: string;
  prasyaratDisarankan: string[];
  jenisVisual: JenisVisualStruktur;
  kerangkaKelasJava: string;
  pengantarMateri: string;
  operasiInti: OperasiIntiTopik[];
  ujiAkhir: DataUjiAkhirTopik;
}
