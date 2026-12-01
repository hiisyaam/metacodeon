/**
 * Data Ruang Latihan Tahap 4 (Urutan Langkah) & Tahap 5 (Pseudocode).
 * Seluruh kode dan sintaks pada teks ditandai dengan backtick agar tersorot otomatis.
 */

import { type ButirAsesmen } from './dataLatihanVisualisasi';

export interface KartuLangkah {
  id: string;
  teks: string;
  pengecoh?: boolean;
  alasanPengecoh?: string;
}

export interface SlotSusunKartu {
  idSlot: string;
  nomor: number;
  indentasi: number;
  kunciId: string;
  setaraDengan?: string[];
  terkunci: boolean;
  teksTerkunci?: string;
  penandaStruktur?: boolean;
}

export const SLOT_IDENTIFIKASI_L2: SlotSusunKartu[] = [
  { idSlot: 's1', nomor: 1, indentasi: 0, kunciId: 'L1', terkunci: false },
  {
    idSlot: 's2',
    nomor: 2,
    indentasi: 0,
    kunciId: 'L2',
    terkunci: true,
    teksTerkunci: 'Simpan node `head` ke variabel sementara `temp`.',
  },
  { idSlot: 's3', nomor: 3, indentasi: 0, kunciId: 'L3', terkunci: false },
  { idSlot: 's4', nomor: 4, indentasi: 0, kunciId: 'L4', terkunci: false },
  {
    idSlot: 's5',
    nomor: 5,
    indentasi: 0,
    kunciId: 'L5',
    setaraDengan: ['L5', 'L6'],
    terkunci: true,
    teksTerkunci: 'Putuskan node lama dari list dengan mengisi `temp.next = null`.',
  },
  {
    idSlot: 's6',
    nomor: 6,
    indentasi: 0,
    kunciId: 'L6',
    setaraDengan: ['L5', 'L6'],
    terkunci: true,
    teksTerkunci: 'Kurangi `size` sebesar 1.',
  },
  { idSlot: 's7', nomor: 7, indentasi: 0, kunciId: 'L7', terkunci: false },
];

export const BANK_IDENTIFIKASI_L2: KartuLangkah[] = [
  {
    id: 'L4',
    teks: 'Jika list berisi lebih dari satu node, geser `head` ke `head.next`.',
  },
  {
    id: 'D1',
    teks: 'Telusuri list sampai node tepat sebelum `tail`.',
    pengecoh: true,
    alasanPengecoh: 'Penelusuran sampai sebelum `tail` hanya dipakai oleh `removeLast()`, bukan `removeFirst()`.',
  },
  {
    id: 'L1',
    teks: 'Periksa apakah list kosong. Jika kosong, kembalikan `null`.',
  },
  {
    id: 'L7',
    teks: 'Kembalikan `temp` sebagai hasil method.',
  },
  {
    id: 'D5',
    teks: 'Isi `head.next = null` sebelum memindahkan `head`.',
    pengecoh: true,
    alasanPengecoh: 'Mengisi `head.next = null` lebih dulu justru memutus seluruh node berikutnya.',
  },
  {
    id: 'L3',
    teks: 'Jika list hanya berisi satu node dengan kondisi `head == tail`, set `head` dan `tail` menjadi `null`.',
  },
];

export const SLOT_PSEUDOCODE_L2: SlotSusunKartu[] = [
  {
    idSlot: 'p1',
    nomor: 1,
    indentasi: 0,
    kunciId: 'P1',
    terkunci: true,
    teksTerkunci: 'JIKA list kosong MAKA',
    penandaStruktur: true,
  },
  { idSlot: 'p2', nomor: 2, indentasi: 1, kunciId: 'P2', terkunci: false },
  {
    idSlot: 'p3',
    nomor: 3,
    indentasi: 0,
    kunciId: 'P3',
    terkunci: true,
    teksTerkunci: 'AKHIR JIKA',
    penandaStruktur: true,
  },
  { idSlot: 'p4', nomor: 4, indentasi: 0, kunciId: 'P4', terkunci: false },
  {
    idSlot: 'p5',
    nomor: 5,
    indentasi: 0,
    kunciId: 'P5',
    terkunci: true,
    teksTerkunci: 'JIKA head = tail MAKA',
    penandaStruktur: true,
  },
  {
    idSlot: 'p6',
    nomor: 6,
    indentasi: 1,
    kunciId: 'P6',
    setaraDengan: ['P6', 'P7'],
    terkunci: false,
  },
  {
    idSlot: 'p7',
    nomor: 7,
    indentasi: 1,
    kunciId: 'P7',
    setaraDengan: ['P6', 'P7'],
    terkunci: false,
  },
  {
    idSlot: 'p8',
    nomor: 8,
    indentasi: 0,
    kunciId: 'P8',
    terkunci: true,
    teksTerkunci: 'SELAIN ITU',
    penandaStruktur: true,
  },
  { idSlot: 'p9', nomor: 9, indentasi: 1, kunciId: 'P9', terkunci: false },
  {
    idSlot: 'p10',
    nomor: 10,
    indentasi: 0,
    kunciId: 'P10',
    terkunci: true,
    teksTerkunci: 'AKHIR JIKA',
    penandaStruktur: true,
  },
  {
    idSlot: 'p11',
    nomor: 11,
    indentasi: 0,
    kunciId: 'P11',
    setaraDengan: ['P11', 'P12'],
    terkunci: false,
  },
  {
    idSlot: 'p12',
    nomor: 12,
    indentasi: 0,
    kunciId: 'P12',
    setaraDengan: ['P11', 'P12'],
    terkunci: false,
  },
  {
    idSlot: 'p13',
    nomor: 13,
    indentasi: 0,
    kunciId: 'P13',
    terkunci: true,
    teksTerkunci: 'KEMBALIKAN temp',
  },
];

export const BANK_PSEUDOCODE_L2: KartuLangkah[] = [
  { id: 'P9', teks: 'head ← head.next' },
  {
    id: 'X1',
    teks: 'tail ← tail.prev',
    pengecoh: true,
    alasanPengecoh: 'Singly Linked List tidak memiliki pointer `prev`.',
  },
  { id: 'P4', teks: 'temp ← head' },
  { id: 'P12', teks: 'size ← size − 1' },
  { id: 'P2', teks: 'KEMBALIKAN null' },
  { id: 'P7', teks: 'tail ← null' },
  {
    id: 'X4',
    teks: 'head.next ← null',
    pengecoh: true,
    alasanPengecoh: 'Menyetel `head.next ← null` sebelum menggeser `head` akan memutus sisa list.',
  },
  { id: 'P6', teks: 'head ← null' },
  { id: 'P11', teks: 'temp.next ← null' },
];

export const BUTIR_EVALUASI_PSEUDOCODE: ButirAsesmen = {
  id: 'btr-ps-cabang',
  labelTujuan: 'Cek Logika Cabang',
  pertanyaan:
    'Apa dampak yang terjadi bila cabang `JIKA head = tail MAKA head ← null; tail ← null` dihapus dan semua list tidak kosong langsung menjalankan `head ← head.next`?',
  opsi: [
    {
      id: 'a',
      teks: 'Tidak ada dampak, karena `head` dan `tail` otomatis menjadi `null` saat list tinggal satu node',
      penjelasan: 'Belum tepat: `head` memang menjadi `null`, tetapi `tail` masih menunjuk ke node lama yang sudah dihapus.',
    },
    {
      id: 'b',
      teks: 'Saat list berisi satu node, `head` menjadi `null` tetapi `tail` tetap menunjuk ke node lama',
      penjelasan: 'Tepat! Kasus satu elemen gagal karena `tail` masih menggantung pada node yang sudah dihapus.',
    },
    {
      id: 'c',
      teks: 'Terjadi perulangan tanpa henti karena `removeFirst()` menelusuri list sampai `tail`',
      penjelasan: 'Belum tepat: `removeFirst()` tidak memakai perulangan.',
    },
  ],
  kunciId: 'b',
  petunjukPemandu:
    'Bayangkan list hanya berisi satu node `"Pasien 017"` sehingga `head` dan `tail` menunjuk node yang sama. Setelah `head ← head.next`, ke mana `tail` menunjuk?',
  pesanSalahRingkas: 'Periksa kembali kondisi `head` dan `tail` saat list awalnya hanya berisi satu elemen.',
};

export const PETUNJUK_TAHAP_SUSUN = {
  identifikasi:
    'Mulai dari pengecekan list kosong, lanjutkan dengan penanganan satu node dan lebih dari satu node, lalu akhiri dengan mengembalikan `temp`.',
  pseudocode:
    'Blok `head ← null` dan `tail ← null` berada di dalam cabang `JIKA head = tail`, sedangkan `head ← head.next` berada di dalam cabang `SELAIN ITU`.',
};
