/**
 * Registri terpadu seluruh 5 kelompok materi dan 17 topik Metacodeon
 * dengan alur belajar linear: Grinding 3 sampai 4 Operasi Inti -> Uji Akhir 6 Tahapan.
 */

import { MATERI_KELOMPOK_1_3 } from "./materi-kelompok-1-3";
import { MATERI_KELOMPOK_4_5 } from "./materi-kelompok-4-5";
import type { DefinisiJalurTopik } from "./jalur-topik-tipe";

export interface DefinisiKelompokLengkap {
  kode: "LL" | "QUE" | "STK" | "TREE" | "GRAPH";
  urutan: number;
  nama: "Linked List" | "Queue" | "Stack" | "Tree" | "Graph";
  deskripsi: string;
}

export const DAFTAR_KELOMPOK_LENGKAP: DefinisiKelompokLengkap[] = [
  {
    kode: "LL",
    urutan: 1,
    nama: "Linked List",
    deskripsi:
      "Struktur linear berbasis node dan pointer yang memungkinkan penambahan serta penghapusan dinamis tanpa menggeser elemen memori (Singly, Doubly, dan Circular Linked List).",
  },
  {
    kode: "QUE",
    urutan: 2,
    nama: "Queue",
    deskripsi:
      "Struktur antrean beraturan yang menjaga urutan masuk-keluar data secara konsisten melalui Circular Array Queue (FIFO) dan Priority Queue berbasis tingkat urgensi.",
  },
  {
    kode: "STK",
    urutan: 3,
    nama: "Stack",
    deskripsi:
      "Struktur tumpukan LIFO yang memusatkan akses pada puncak (top) menggunakan array maupun linked list, serta penerapannya pada konversi dan evaluasi Infix/Postfix.",
  },
  {
    kode: "TREE",
    urutan: 4,
    nama: "Tree",
    deskripsi:
      "Struktur hierarkis bercabang yang memangkas ruang penelusuran dan pencarian melalui Binary Tree, Complete Binary Tree, Max-Heap, BST, hingga AVL Tree seimbang otomatis.",
  },
  {
    kode: "GRAPH",
    urutan: 5,
    nama: "Graph",
    deskripsi:
      "Struktur jaringan simpul dan sisi untuk memodelkan relasi bercabang maupun bersiklus lewat Adjacency Matrix, Adjacency List, serta penelusuran BFS dan DFS.",
  },
];

export const SEMUA_JALUR_TOPIK: DefinisiJalurTopik[] = [
  ...MATERI_KELOMPOK_1_3,
  ...MATERI_KELOMPOK_4_5,
];

const PETA_TOPIK = new Map<string, DefinisiJalurTopik>(
  SEMUA_JALUR_TOPIK.map((t) => [t.kode, t]),
);

export function ambilSemuaJalurTopik(): DefinisiJalurTopik[] {
  return SEMUA_JALUR_TOPIK;
}

export function ambilJalurTopik(kodeTopik: string): DefinisiJalurTopik | undefined {
  return PETA_TOPIK.get(kodeTopik);
}

export function ambilDaftarTopikPerKelompok(
  kelompokKode: DefinisiKelompokLengkap["kode"],
): DefinisiJalurTopik[] {
  return SEMUA_JALUR_TOPIK.filter((t) => t.kelompokKode === kelompokKode).sort(
    (a, b) => a.urutanTopik - b.urutanTopik,
  );
}

export function ambilTopikBerikutnya(
  kodeTopik: string,
): DefinisiJalurTopik | null {
  const idx = SEMUA_JALUR_TOPIK.findIndex((t) => t.kode === kodeTopik);
  if (idx < 0 || idx >= SEMUA_JALUR_TOPIK.length - 1) return null;
  return SEMUA_JALUR_TOPIK[idx + 1];
}

export function hitungTotalOperasiInti(): number {
  return SEMUA_JALUR_TOPIK.reduce((acc, t) => acc + t.operasiInti.length, 0);
}
