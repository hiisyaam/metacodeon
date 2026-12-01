/**
 * Data materi pembelajaran CPMK-051: Algoritma & Struktur Data.
 * Mencakup 5 kelompok materi, 17 topik, dan 78 operasi wajib.
 */

export type StatusTopik = 'tuntas' | 'berjalan' | 'belum-mulai';

export interface TopikMateri {
  kode: string;
  nama: string;
  deskripsiSingkat: string;
  renderer: string;
  jumlahOperasiTotal: number;
  jumlahOperasiWajib: number;
  jumlahOperasiTuntas: number;
  prasyaratDisarankan?: string;
  status: StatusTopik;
  levelTertinggi?: string;
}

export interface KelompokMateri {
  id: string;
  urutan: number;
  nama: string;
  ringkasan: string;
  ikon: 'list' | 'queue' | 'stack' | 'tree' | 'graph';
  daftarTopik: TopikMateri[];
}

export interface LatihanBerjalan {
  idLatihan: string;
  kodeTopik: string;
  namaTopik: string;
  kodeOperasi: string;
  namaOperasi: string;
  tingkat: number;
  sesiKe: number;
  tahapAktif: number;
  namaTahapAktif: string;
  sesiMandiri: number;
  targetSesiMandiri: number;
  beruntunMandiri: number;
  targetBeruntunMandiri: number;
  kasusWajib: { nama: string; terpenuhi: boolean }[];
}

export interface ProfilMahasiswa {
  nama: string;
  nim: string;
  kelas: string;
  mataKuliah: string;
}

export const PROFIL_MAHASISWA: ProfilMahasiswa = {
  nama: 'Raka Pratama',
  nim: '225150200111001',
  kelas: 'TIF-A',
  mataKuliah: 'CPMK-051 · Algoritma & Struktur Data',
};

export const LATIHAN_BERJALAN_TERAKHIR: LatihanBerjalan = {
  idLatihan: 'lat-sll-rf-04',
  kodeTopik: 'TP-SLL',
  namaTopik: 'Singly Linked List',
  kodeOperasi: 'OP-SLL-REMOVE-FIRST',
  namaOperasi: '`removeFirst()`',
  tingkat: 2,
  sesiKe: 4,
  tahapAktif: 4,
  namaTahapAktif: 'Urutan Langkah',
  sesiMandiri: 2,
  targetSesiMandiri: 3,
  beruntunMandiri: 1,
  targetBeruntunMandiri: 3,
  kasusWajib: [
    { nama: 'Kasus normal', terpenuhi: true },
    { nama: 'List kosong', terpenuhi: false },
    { nama: 'Satu elemen', terpenuhi: true },
  ],
};

export const DAFTAR_KELOMPOK_MATERI: KelompokMateri[] = [
  {
    id: 'linked-list',
    urutan: 1,
    nama: 'Linked List',
    ringkasan:
      'Struktur data dinamis berbasis node dan pointer `head`, `tail`, `next`, serta `prev` untuk pengelolaan memori yang saling terhubung.',
    ikon: 'list',
    daftarTopik: [
      {
        kode: 'TP-SLL',
        nama: 'Singly Linked List',
        deskripsiSingkat: 'Penambahan, penghapusan, penelusuran, dan akses indeks satu arah.',
        renderer: 'singly-list',
        jumlahOperasiTotal: 13,
        jumlahOperasiWajib: 13,
        jumlahOperasiTuntas: 5,
        status: 'berjalan',
        levelTertinggi: 'Tingkat 2',
      },
      {
        kode: 'TP-DLL',
        nama: 'Doubly Linked List',
        deskripsiSingkat: 'Operasi dua arah dengan pointer `next` dan `prev` yang selalu sinkron.',
        renderer: 'doubly-list',
        jumlahOperasiTotal: 9,
        jumlahOperasiWajib: 9,
        jumlahOperasiTuntas: 2,
        status: 'berjalan',
        levelTertinggi: 'Tingkat 1',
      },
      {
        kode: 'TP-CLL',
        nama: 'Circular Linked List',
        deskripsiSingkat: 'Rantai melingkar SLLC serta DLLC berbasis `head` dan kombinasi `head` dengan `tail`.',
        renderer: 'circular-list',
        jumlahOperasiTotal: 12,
        jumlahOperasiWajib: 8,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
    ],
  },
  {
    id: 'queue',
    urutan: 2,
    nama: 'Queue',
    ringkasan:
      'Struktur antrean FIFO pada array dasar, circular array dengan perputaran indeks, linked list, dan antrean prioritas.',
    ikon: 'queue',
    daftarTopik: [
      {
        kode: 'TP-QUE',
        nama: 'Queue',
        deskripsiSingkat: 'Operasi `enqueue`, `dequeue`, circular wraparound, `arrayDoubling()`, dan linked queue.',
        renderer: 'queue-array',
        jumlahOperasiTotal: 8,
        jumlahOperasiWajib: 8,
        jumlahOperasiTuntas: 3,
        prasyaratDisarankan: 'Singly Linked List',
        status: 'berjalan',
        levelTertinggi: 'Tingkat 2',
      },
      {
        kode: 'TP-PQ',
        nama: 'Priority Queue',
        deskripsiSingkat: 'Penyisipan dan pengambilan elemen berdasarkan nomor prioritas `PRN`.',
        renderer: 'priority-list',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
    ],
  },
  {
    id: 'stack',
    urutan: 3,
    nama: 'Stack',
    ringkasan:
      'Struktur tumpukan LIFO memakai array maupun linked list beserta penerapannya pada notasi Infix dan Postfix.',
    ikon: 'stack',
    daftarTopik: [
      {
        kode: 'TP-STKA',
        nama: 'Stack menggunakan Array',
        deskripsiSingkat: 'Operasi `isEmpty()`, `isFull()`, `peek()`, `push()`, `pop()`, dan `resizing()`.',
        renderer: 'stack-array',
        jumlahOperasiTotal: 4,
        jumlahOperasiWajib: 4,
        jumlahOperasiTuntas: 4,
        status: 'tuntas',
        levelTertinggi: 'Tingkat 5',
      },
      {
        kode: 'TP-STKL',
        nama: 'Stack menggunakan Linked List',
        deskripsiSingkat: 'Implementasi `push()`, `pop()`, dan `peek()` pada node `top` tanpa batas kapasitas.',
        renderer: 'stack-list',
        jumlahOperasiTotal: 3,
        jumlahOperasiWajib: 3,
        jumlahOperasiTuntas: 1,
        prasyaratDisarankan: 'Singly Linked List',
        status: 'berjalan',
        levelTertinggi: 'Tingkat 1',
      },
      {
        kode: 'TP-PFX',
        nama: 'Infix / Postfix',
        deskripsiSingkat: 'Konversi ekspresi infix ke postfix dan evaluasi postfix menggunakan tabel jejak.',
        renderer: 'trace-table',
        jumlahOperasiTotal: 3,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Stack menggunakan Array',
        status: 'belum-mulai',
      },
    ],
  },
  {
    id: 'tree',
    urutan: 4,
    nama: 'Tree',
    ringkasan:
      'Struktur pohon mulai dari penelusuran Binary Tree, Complete Binary Tree, Max-Heap, BST, hingga penyeimbangan AVL.',
    ikon: 'tree',
    daftarTopik: [
      {
        kode: 'TP-BT',
        nama: 'Binary Tree',
        deskripsiSingkat: 'Representasi array serta penelusuran preorder, inorder, postorder, dan level order.',
        renderer: 'binary-tree',
        jumlahOperasiTotal: 6,
        jumlahOperasiWajib: 5,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
      {
        kode: 'TP-CBT',
        nama: 'Complete Binary Tree',
        deskripsiSingkat: 'Klasifikasi jenis pohon dan penyisipan node pada posisi level order berikutnya.',
        renderer: 'binary-tree',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
      {
        kode: 'TP-HEAP',
        nama: 'Heap Tree',
        deskripsiSingkat: 'Max-Heap dengan penyesuaian ke atas saat penyisipan dan ke bawah saat penghapusan.',
        renderer: 'binary-tree',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Complete Binary Tree',
        status: 'belum-mulai',
      },
      {
        kode: 'TP-BST',
        nama: 'Binary Search Tree',
        deskripsiSingkat: 'Operasi `insert()`, `search()`, `findMin()`, `findMax()`, dan `delete()` bertingkat.',
        renderer: 'binary-tree',
        jumlahOperasiTotal: 6,
        jumlahOperasiWajib: 6,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
      {
        kode: 'TP-AVL',
        nama: 'AVL Tree',
        deskripsiSingkat: 'Perhitungan balance factor, rotasi tunggal, rotasi ganda, dan penyeimbangan ulang.',
        renderer: 'binary-tree',
        jumlahOperasiTotal: 7,
        jumlahOperasiWajib: 7,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Binary Search Tree',
        status: 'belum-mulai',
      },
    ],
  },
  {
    id: 'graph',
    urutan: 5,
    nama: 'Graph',
    ringkasan:
      'Representasi simpul dan sisi melalui Adjacency Matrix dan Adjacency List serta algoritma BFS dan DFS.',
    ikon: 'graph',
    daftarTopik: [
      {
        kode: 'TP-ADJM',
        nama: 'Adjacency Matrix',
        deskripsiSingkat: 'Representasi graf berarah, tak berarah, berbobot, dan perhitungan derajat simpul.',
        renderer: 'graph',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        status: 'belum-mulai',
      },
      {
        kode: 'TP-ADJL',
        nama: 'Adjacency List',
        deskripsiSingkat: 'Representasi array of Singly Linked List dan penelusuran tetangga simpul.',
        renderer: 'graph',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Singly Linked List',
        status: 'belum-mulai',
      },
      {
        kode: 'TP-BFS',
        nama: 'Breadth First Search',
        deskripsiSingkat: 'Penelusuran graf melebar memakai antrean dengan urutan indeks menaik.',
        renderer: 'graph',
        jumlahOperasiTotal: 1,
        jumlahOperasiWajib: 1,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Queue',
        status: 'belum-mulai',
      },
      {
        kode: 'TP-DFS',
        nama: 'Depth First Search',
        deskripsiSingkat: 'Penelusuran graf mendalam secara iteratif dengan stack maupun secara rekursif.',
        renderer: 'graph',
        jumlahOperasiTotal: 2,
        jumlahOperasiWajib: 2,
        jumlahOperasiTuntas: 0,
        prasyaratDisarankan: 'Stack menggunakan Array',
        status: 'belum-mulai',
      },
    ],
  },
];

export function hitungPersentase(selesai: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((selesai / total) * 100);
}

export function hitungRingkasanKelompok(kelompok: KelompokMateri): {
  operasiWajib: number;
  operasiTuntas: number;
  persentase: number;
  topikTuntas: number;
} {
  const operasiWajib = kelompok.daftarTopik.reduce((acc, t) => acc + t.jumlahOperasiWajib, 0);
  const operasiTuntas = kelompok.daftarTopik.reduce((acc, t) => acc + t.jumlahOperasiTuntas, 0);
  const topikTuntas = kelompok.daftarTopik.filter((t) => t.status === 'tuntas').length;
  return {
    operasiWajib,
    operasiTuntas,
    persentase: hitungPersentase(operasiTuntas, operasiWajib),
    topikTuntas,
  };
}

export function hitungRingkasanKeseluruhan(): {
  totalKelompok: number;
  totalTopik: number;
  topikTuntas: number;
  topikBerjalan: number;
  totalOperasiWajib: number;
  totalOperasiTuntas: number;
  persentaseKeseluruhan: number;
} {
  const semuaTopik = DAFTAR_KELOMPOK_MATERI.flatMap((k) => k.daftarTopik);
  const totalOperasiWajib = semuaTopik.reduce((acc, t) => acc + t.jumlahOperasiWajib, 0);
  const totalOperasiTuntas = semuaTopik.reduce((acc, t) => acc + t.jumlahOperasiTuntas, 0);
  const topikTuntas = semuaTopik.filter((t) => t.status === 'tuntas').length;
  const topikBerjalan = semuaTopik.filter((t) => t.status === 'berjalan').length;

  return {
    totalKelompok: DAFTAR_KELOMPOK_MATERI.length,
    totalTopik: semuaTopik.length,
    topikTuntas,
    topikBerjalan,
    totalOperasiWajib,
    totalOperasiTuntas,
    persentaseKeseluruhan: hitungPersentase(totalOperasiTuntas, totalOperasiWajib),
  };
}

export function labelStatusTopik(status: StatusTopik): string {
  if (status === 'tuntas') return 'Tuntas';
  if (status === 'berjalan') return 'Berjalan';
  return 'Belum mulai';
}
