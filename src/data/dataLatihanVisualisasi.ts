/**
 * Data Ruang Latihan Tahap 2 (Visualisasi) & Tahap 3 (Studi Kasus).
 * Seluruh teks menggunakan bahasa yang akrab bagi mahasiswa, menyorot potongan kode dengan backtick,
 * serta bebas dari istilah riset internal dan tanda kurung penjelas.
 */

export interface NodeVisualSll {
  id: string;
  data: string;
  terputus?: boolean;
  disorot?: 'utama' | 'peringatan' | 'baik';
}

export interface FrameVisualisasiSll {
  kodeLangkah: string;
  judulLangkah: string;
  narasiLengkap: string;
  narasiSingkat: string;
  daftarNode: NodeVisualSll[];
  pointerHead: string | null;
  pointerTail: string | null;
  pointerTemp: string | null;
  ukuran: number;
  nilaiKembali?: string;
}

export interface OpsiButir {
  id: string;
  teks: string;
  penjelasan: string;
}

export interface ButirAsesmen {
  id: string;
  labelTujuan: string;
  pertanyaan: string;
  opsi: OpsiButir[];
  kunciId: string;
  petunjukPemandu: string;
  pesanSalahRingkas: string;
}

export const DAFTAR_TAHAPAN_LATIHAN: string[] = [
  'Konsep',
  'Visualisasi',
  'Studi Kasus',
  'Urutan Langkah',
  'Pseudocode',
  'Kode Java',
];

export const KONTEKS_LATIHAN_AKTIF = {
  topik: 'Singly Linked List',
  kodeTopik: 'TP-SLL',
  operasi: '`removeFirst()`',
  operasiPolos: 'removeFirst()',
  bentukDasar: 'public Node removeFirst()',
  tingkat: 2,
  sesiKe: 4,
  kodeVarian: 'sll-rf-v01',
  tagKasus: 'Kasus normal',
  konteksCerita: 'Antrean cetak dokumen',
  narasiKasus:
    'Printer di laboratorium menyimpan antrean dokumen di dalam Singly Linked List dengan isi `["Laporan", "Tugas", "Surat"]`. Dokumen paling depan selesai dicetak sehingga harus dihapus memakai method `removeFirst()`.',
  dataAwalRingkas: {
    struktur: '`SinglyLinkedList` dengan `head`, `tail`, dan `size`',
    dataAwal: '`["Laporan", "Tugas", "Surat"]`',
    ukuranAwal: 3,
    operasiDipanggil: '`removeFirst()`',
  },
  hasilAkhirDiharapkan: {
    dataAkhir: '`["Tugas", "Surat"]`',
    ukuranAkhir: 2,
    nilaiKembali: '`Node("Laporan")` dengan `next = null`',
  },
  progresUnit: {
    sesiMandiri: 2,
    targetSesiMandiri: 3,
    beruntunMandiri: 1,
    targetBeruntun: 3,
    batasSalahMandiri: 2,
    batasPetunjukMandiri: 1,
    kasusWajib: [
      { tag: 'normal', label: 'Kasus normal', terpenuhi: true },
      { tag: 'kosong', label: 'List kosong', terpenuhi: false },
      { tag: 'satu_elemen', label: 'Satu elemen', terpenuhi: true },
    ],
  },
  ringkasanKonsep: [
    'Pada Singly Linked List, node pertama selalu ditunjuk oleh pointer `head`.',
    'Saat list kosong dengan kondisi `head == null`, tidak ada node yang dihapus dan method mengembalikan `null`.',
    'Saat list hanya berisi satu node dengan kondisi `head == tail`, setelah dihapus list menjadi kosong sehingga `head` dan `tail` sama-sama diubah menjadi `null`.',
    'Saat list berisi lebih dari satu node, simpan `head` ke `temp`, geser `head = head.next`, putuskan `temp.next = null`, lalu jalankan `size--`.',
    'Operasi ini berjalan sangat cepat tanpa menelusuri isi list dari awal hingga akhir.',
  ],
};

export const FRAME_VISUALISASI_REMOVE_FIRST: FrameVisualisasiSll[] = [
  {
    kodeLangkah: 'Langkah 1',
    judulLangkah: 'Kondisi Awal dan Cek List Kosong',
    narasiLengkap:
      'Periksa dulu apakah list kosong dengan kondisi `head == null`. Karena `head` menunjuk node `"Laporan"`, list tidak kosong sehingga penghapusan bisa lanjut.',
    narasiSingkat: 'Cek kosong: `head != null`',
    daftarNode: [
      { id: 'n1', data: 'Laporan', disorot: 'utama' },
      { id: 'n2', data: 'Tugas' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n1',
    pointerTail: 'n3',
    pointerTemp: null,
    ukuran: 3,
  },
  {
    kodeLangkah: 'Langkah 2',
    judulLangkah: 'Tandai Node Pertama dengan `temp`',
    narasiLengkap:
      'Pointer `temp` menyimpan node pertama `"Laporan"` supaya datanya tidak hilang ketika `head` dipindahkan ke node berikutnya.',
    narasiSingkat: '`temp = head;`',
    daftarNode: [
      { id: 'n1', data: 'Laporan', disorot: 'peringatan' },
      { id: 'n2', data: 'Tugas' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n1',
    pointerTail: 'n3',
    pointerTemp: 'n1',
    ukuran: 3,
  },
  {
    kodeLangkah: 'Langkah 3',
    judulLangkah: 'Geser Pointer `head` ke Node Berikutnya',
    narasiLengkap:
      'Karena list berisi lebih dari satu node dengan `head != tail`, pointer `head` pindah ke `head.next` yaitu `"Tugas"`. Pointer `tail` tetap menunjuk `"Surat"`.',
    narasiSingkat: '`head = head.next;`',
    daftarNode: [
      { id: 'n1', data: 'Laporan', disorot: 'peringatan' },
      { id: 'n2', data: 'Tugas', disorot: 'baik' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n2',
    pointerTail: 'n3',
    pointerTemp: 'n1',
    ukuran: 3,
  },
  {
    kodeLangkah: 'Langkah 4',
    judulLangkah: 'Putuskan Sambungan Node Lama',
    narasiLengkap:
      'Isi `temp.next = null` supaya node `"Laporan"` terlepas penuh dari rantai list yang tersisa.',
    narasiSingkat: '`temp.next = null;`',
    daftarNode: [
      { id: 'n1', data: 'Laporan', terputus: true, disorot: 'peringatan' },
      { id: 'n2', data: 'Tugas', disorot: 'baik' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n2',
    pointerTail: 'n3',
    pointerTemp: 'n1',
    ukuran: 3,
  },
  {
    kodeLangkah: 'Langkah 5',
    judulLangkah: 'Kurangi Jumlah Node dengan `size--`',
    narasiLengkap: 'Jumlah elemen aktif pada Singly Linked List berkurang satu, dari `3` menjadi `2`.',
    narasiSingkat: '`size--;` dari `3` menjadi `2`',
    daftarNode: [
      { id: 'n1', data: 'Laporan', terputus: true },
      { id: 'n2', data: 'Tugas', disorot: 'baik' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n2',
    pointerTail: 'n3',
    pointerTemp: 'n1',
    ukuran: 2,
  },
  {
    kodeLangkah: 'Langkah 6',
    judulLangkah: 'Kembalikan Node yang Dihapus',
    narasiLengkap:
      'Method menjalankan `return temp;` sehingga mengembalikan `Node("Laporan")`. Antrean kini tersisa `["Tugas", "Surat"]` dengan `size = 2`.',
    narasiSingkat: '`return temp;`',
    daftarNode: [
      { id: 'n2', data: 'Tugas', disorot: 'baik' },
      { id: 'n3', data: 'Surat' },
    ],
    pointerHead: 'n2',
    pointerTail: 'n3',
    pointerTemp: null,
    ukuran: 2,
    nilaiKembali: 'Node("Laporan")',
  },
];

export const BUTIR_JEJAK_VISUALISASI: ButirAsesmen = {
  id: 'btr-vis-jejak',
  labelTujuan: 'Telusur Pergeseran Pointer',
  pertanyaan:
    'Setelah baris `head = head.next;` dijalankan pada antrean `["Laporan", "Tugas", "Surat"]`, pointer `head` dan `tail` menunjuk ke node mana?',
  opsi: [
    {
      id: 'a',
      teks: '`head` menunjuk `"Tugas"` dan `tail` tetap menunjuk `"Surat"`',
      penjelasan:
        'Tepat! `head` bergeser satu langkah ke `head.next`, sedangkan `tail` tidak berubah selama list berisi lebih dari satu node.',
    },
    {
      id: 'b',
      teks: '`head` menunjuk `"Laporan"` dan `tail` bergeser ke `"Tugas"`',
      penjelasan: 'Belum pas: operasi `removeFirst()` memindahkan `head`, bukan `tail`.',
    },
    {
      id: 'c',
      teks: '`head` menunjuk `null` dan `tail` menunjuk `null`',
      penjelasan:
        'Kondisi `head` dan `tail` bernilai `null` hanya terjadi bila list awalnya hanya berisi satu node.',
    },
    {
      id: 'd',
      teks: '`head` menunjuk `"Surat"` dan `tail` menunjuk `"Surat"`',
      penjelasan:
        'Belum pas: `head` hanya maju satu langkah ke node kedua, tidak langsung melompat ke `tail`.',
    },
  ],
  kunciId: 'a',
  petunjukPemandu:
    'Lihat kembali posisi panah `head` pada Langkah 3: node manakah yang berada tepat setelah `"Laporan"`?',
  pesanSalahRingkas: 'Coba periksa lagi arah pergeseran pointer setelah baris `head = head.next;` dijalankan.',
};

export const BUTIR_PREDIKSI_HASIL: ButirAsesmen = {
  id: 'btr-kasus-hasil',
  labelTujuan: 'Tebak Hasil Akhir',
  pertanyaan:
    'Dari antrean cetak `["Laporan", "Tugas", "Surat"]`, bagaimana isi list terakhir dan nilai kembaliannya setelah `removeFirst()` dipanggil satu kali?',
  opsi: [
    {
      id: 'a',
      teks: 'List menjadi `["Laporan", "Tugas"]`, `size = 2`, mengembalikan `Node("Surat")`',
      penjelasan: 'Itu hasil dari `removeLast()`, bukan `removeFirst()`.',
    },
    {
      id: 'b',
      teks: 'List menjadi `["Tugas", "Surat"]`, `size = 2`, mengembalikan `Node("Laporan")`',
      penjelasan:
        'Benar! Dokumen paling depan `"Laporan"` dikeluarkan dan dikembalikan, lalu `"Tugas"` menjadi `head` baru.',
    },
    {
      id: 'c',
      teks: 'List menjadi `["Tugas", "Surat"]`, `size = 3`, mengembalikan `null`',
      penjelasan: 'Belum tepat: `size` harus berkurang menjadi `2` dan node yang dihapus dikembalikan.',
    },
  ],
  kunciId: 'b',
  petunjukPemandu: 'Perhatikan elemen mana yang berada di posisi paling depan pada antrean awal.',
  pesanSalahRingkas: 'Periksa kembali elemen terdepan yang dihapus dan perubahan nilai `size`.',
};

export const BUTIR_ATURAN_BATAS: ButirAsesmen = {
  id: 'btr-kasus-batas',
  labelTujuan: 'Aturan & Kondisi Batas',
  pertanyaan:
    'Manakah aturan nilai kembalian dan kondisi batas yang wajib dijaga oleh `public Node removeFirst()`?',
  opsi: [
    {
      id: 'a',
      teks: 'Tipe kembalian `void` dan tidak perlu memeriksa list kosong',
      penjelasan:
        'Belum tepat: method ini mengembalikan `Node` dan wajib memeriksa kondisi `head == null` terlebih dahulu.',
    },
    {
      id: 'b',
      teks: 'Mengembalikan `Node` atau `null` bila kosong, memutus `temp.next = null`, serta menyetel `head` dan `tail` menjadi `null` saat tersisa satu node',
      penjelasan: 'Tepat! Semua syarat hasil akhir dan kondisi batas sudah terjaga.',
    },
    {
      id: 'c',
      teks: 'Mengembalikan nilai `int` untuk `size` dan cukup memajukan `head = head.next` pada semua kasus',
      penjelasan:
        'Belum tepat: nilai kembaliannya berupa `Node`, dan kasus list kosong maupun satu elemen butuh perlakuan khusus.',
    },
  ],
  kunciId: 'b',
  petunjukPemandu:
    'Cek kembali kepala method `public Node removeFirst()` serta tiga kondisi utama pada panel Konsep.',
  pesanSalahRingkas: 'Cermati tipe kembalian method serta penanganan khusus saat list kosong dan berisi satu node.',
};
