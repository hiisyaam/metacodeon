/**
 * Data Peta Operasi & 6 Tingkat Latihan untuk Halaman Topik.
 * Seluruh teks dirancang langsung untuk mahasiswa tanpa kode internal penelitian.
 */

export type StatusUnitLevel = 'dikuasai' | 'berjalan' | 'terbuka' | 'terkunci';

export interface DeskripsiTingkat {
  tingkat: number;
  kode: string;
  julukan: string;
  ringkasan: string;
  konsep: string;
  visualisasi: string;
  studiKasus: string;
  identifikasi: string;
  pseudocode: string;
  kodeJava: string;
  petunjuk: string;
  visibilitasUji: string;
  targetSesiMandiri: number;
  targetBeruntun: number;
  batasPetunjukMandiri: string;
}

export interface ProgresKasusWajib {
  tag: string;
  label: string;
  terpenuhi: boolean;
}

export interface DataUnitLevel {
  tingkat: number;
  status: StatusUnitLevel;
  alasanTerkunci?: string;
  sesiMandiri: number;
  targetSesiMandiri: number;
  beruntunMandiri: number;
  targetBeruntun: number;
  kasusWajib: ProgresKasusWajib[];
  sesiBerjalanKe?: number;
}

export interface OperasiTopik {
  id: string;
  nama: string;
  ringkasan: string;
  wajib: boolean;
  prasyaratNama?: string;
  daftarLevel: DataUnitLevel[];
}

export interface DetailTopikPeta {
  kode: string;
  nama: string;
  kelompok: string;
  renderer: string;
  kerangkaKelas: string;
  levelBukaOperasiBerikut: number;
  daftarOperasi: OperasiTopik[];
}

export const DESKRIPSI_ENAM_TINGKAT: DeskripsiTingkat[] = [
  {
    tingkat: 0,
    kode: 'L0',
    julukan: 'Panduan Penuh',
    ringkasan: 'Kamu dibantu penuh di tiap langkah agar cepat paham alur dasarnya.',
    konsep: 'Materi konsep tampil utuh saat latihan pertama.',
    visualisasi: 'Animasi jalan otomatis lengkap dengan penjelasan tiap tahap.',
    studiKasus: 'Data awal dan hasil akhir sudah tampil, tinggal kelompokkan bagian soalnya.',
    identifikasi: 'Urutan langkah sudah jadi, cukup lengkapi 1 bagian dari 2 pilihan.',
    pseudocode: 'Lengkapi 1 sampai 2 baris kosong dengan indentasi siap pakai.',
    kodeJava: 'Struktur kelas utuh, kamu cukup isi 1 sampai 2 celah kode.',
    petunjuk: 'Tersedia 3 tingkat petunjuk bertahap dan tombol lihat solusi.',
    visibilitasUji: 'Semua data uji ditampilkan lengkap.',
    targetSesiMandiri: 2,
    targetBeruntun: 2,
    batasPetunjukMandiri: 'Bebas pakai petunjuk',
  },
  {
    tingkat: 1,
    kode: 'L1',
    julukan: 'Bantuan Bertahap',
    ringkasan: 'Bantuan mulai dikurangi agar kamu terbiasa mengisi logika dan sintaks sendiri.',
    konsep: 'Tampil sebagai panel ringkas.',
    visualisasi: 'Animasi jalan otomatis dengan keterangan singkat per langkah.',
    studiKasus: 'Data awal dan hasil akhir tampil agar kamu fokus menentukan aturan utamanya.',
    identifikasi: 'Isi 2 sampai 3 langkah yang kosong di antara 1 kartu pengecoh.',
    pseudocode: 'Lengkapi 2 sampai 3 baris logika yang masih kosong.',
    kodeJava: 'Lengkapi 3 sampai 4 celah ekspresi di dalam method.',
    petunjuk: 'Tersedia 3 tingkat petunjuk bertahap dan tombol lihat solusi.',
    visibilitasUji: 'Semua kasus uji bisa kamu lihat jelas.',
    targetSesiMandiri: 3,
    targetBeruntun: 2,
    batasPetunjukMandiri: 'Maksimal 2 petunjuk',
  },
  {
    tingkat: 2,
    kode: 'L2',
    julukan: 'Mulai Mandiri',
    ringkasan: 'Hasil akhir mulai kamu tebak sendiri dan sebagian logika ditulis dari komentar.',
    konsep: 'Tampil sebagai panel ringkas.',
    visualisasi: 'Animasi kamu kontrol sendiri langkah demi langkah.',
    studiKasus: 'Hasil akhir disembunyikan untuk kamu tebak lewat pilihan jawaban.',
    identifikasi: 'Isi separuh urutan langkah di antara 2 kartu pengecoh.',
    pseudocode: 'Lengkapi separuh baris kode lalu jawab soal cek logika cabang.',
    kodeJava: 'Tulis 2 sampai 4 baris kode utuh mengikuti komentar panduan.',
    petunjuk: 'Tersedia 2 petunjuk bertahap dan tombol lihat solusi.',
    visibilitasUji: 'Semua kasus uji tampil jelas sebelum dikumpulkan.',
    targetSesiMandiri: 3,
    targetBeruntun: 3,
    batasPetunjukMandiri: 'Maksimal 1 petunjuk',
  },
  {
    tingkat: 3,
    kode: 'L3',
    julukan: 'Rangkai Logika',
    ringkasan: 'Kamu menyusun seluruh langkah dari awal dan menulis isi method berbekal komentar alur.',
    konsep: 'Tampil sebagai panel ringkas.',
    visualisasi: 'Hanya kondisi awal dan hasil akhir yang tampil sebagai acuan.',
    studiKasus: 'Tebak hasil akhir dan tentukan aturan batasnya secara mandiri.',
    identifikasi: 'Susun semua urutan langkah dari awal di antara 2 kartu pengecoh.',
    pseudocode: 'Rangkai semua baris logika ke dalam blok `JIKA` dan `SELAIN ITU`.',
    kodeJava: 'Isi badan method yang masih kosong berpanduan komentar alur.',
    petunjuk: 'Tersedia 2 tingkat petunjuk tanpa tombol lihat solusi.',
    visibilitasUji: 'Kasus normal tampil terbuka, sedangkan kasus khusus hanya tampil namanya.',
    targetSesiMandiri: 3,
    targetBeruntun: 3,
    batasPetunjukMandiri: 'Maksimal 1 petunjuk',
  },
  {
    tingkat: 4,
    kode: 'L4',
    julukan: 'Kasus Cerita',
    ringkasan: 'Tanpa komentar panduan, kamu memilih operasi yang tepat langsung dari cerita kasus.',
    konsep: 'Hanya menampilkan definisi singkat.',
    visualisasi: 'Hanya menampilkan kondisi awal struktur data.',
    studiKasus: 'Baca cerita kasus tanpa nama method, lalu pilih operasinya dan tebak hasilnya.',
    identifikasi: 'Susun semua langkah ringkas di tengah 3 kartu pengecoh.',
    pseudocode: 'Susun semua baris sekaligus struktur cabangnya bersama 2 pengecoh.',
    kodeJava: 'Disediakan kepala method dan satu komentar tujuan saja.',
    petunjuk: 'Hanya tersedia 1 petunjuk singkat tanpa lihat solusi.',
    visibilitasUji: 'Satu contoh uji terlihat, sisanya hanya tampil nama kasusnya.',
    targetSesiMandiri: 3,
    targetBeruntun: 3,
    batasPetunjukMandiri: 'Tanpa petunjuk',
  },
  {
    tingkat: 5,
    kode: 'L5',
    julukan: 'Mandiri Penuh',
    ringkasan: 'Tantangan penuh tanpa bantuan dengan pengujian kasus tersembunyi.',
    konsep: 'Konsep disembunyikan agar kamu menguji ingatan secara penuh.',
    visualisasi: 'Hanya menampilkan kondisi awal untuk dianalisis sendiri.',
    studiKasus: 'Tentukan operasi, hasil akhir, dan semua aturan batas langsung dari cerita.',
    identifikasi: 'Susun semua langkah tanpa bantuan nomor urut bersama pengecoh lengkap.',
    pseudocode: 'Susun baris logika, percabangan, hingga indentasinya secara mandiri.',
    kodeJava: 'Hanya tersedia kepala method dan spesifikasi singkat soal.',
    petunjuk: 'Tanpa petunjuk, cek kesalahan lewat pesan kompilasi dan hasil uji.',
    visibilitasUji: 'Satu contoh uji tampil, sedangkan kasus lainnya dirahasiakan.',
    targetSesiMandiri: 3,
    targetBeruntun: 3,
    batasPetunjukMandiri: 'Tanpa petunjuk',
  },
];

function labelKasus(tag: string): string {
  const peta: Record<string, string> = {
    normal: 'Kasus normal',
    kosong: 'List kosong',
    satu_elemen: 'Satu elemen',
    dua_elemen: 'Dua elemen',
    penuh: 'Kapasitas penuh',
    belum_penuh: 'Belum penuh',
    key_di_tail: 'Kunci di tail',
    key_di_head: 'Kunci di head',
    key_tidak_ada: 'Kunci tidak ada',
  };
  return peta[tag] ?? tag;
}

function buatUnitDikuasai(tingkat: number, kasus: string[]): DataUnitLevel {
  const desk = DESKRIPSI_ENAM_TINGKAT[tingkat] ?? DESKRIPSI_ENAM_TINGKAT[0];
  return {
    tingkat,
    status: 'dikuasai',
    sesiMandiri: desk.targetSesiMandiri,
    targetSesiMandiri: desk.targetSesiMandiri,
    beruntunMandiri: desk.targetBeruntun,
    targetBeruntun: desk.targetBeruntun,
    kasusWajib: kasus.map((tag) => ({ tag, label: labelKasus(tag), terpenuhi: true })),
  };
}

function buatUnitTerkunci(tingkat: number, alasanTerkunci: string, kasus: string[]): DataUnitLevel {
  const desk = DESKRIPSI_ENAM_TINGKAT[tingkat] ?? DESKRIPSI_ENAM_TINGKAT[0];
  return {
    tingkat,
    status: 'terkunci',
    alasanTerkunci,
    sesiMandiri: 0,
    targetSesiMandiri: desk.targetSesiMandiri,
    beruntunMandiri: 0,
    targetBeruntun: desk.targetBeruntun,
    kasusWajib: kasus.map((tag) => ({ tag, label: labelKasus(tag), terpenuhi: false })),
  };
}

function buatUnitTerbuka(tingkat: number, kasus: string[]): DataUnitLevel {
  const desk = DESKRIPSI_ENAM_TINGKAT[tingkat] ?? DESKRIPSI_ENAM_TINGKAT[0];
  return {
    tingkat,
    status: 'terbuka',
    sesiMandiri: 0,
    targetSesiMandiri: desk.targetSesiMandiri,
    beruntunMandiri: 0,
    targetBeruntun: desk.targetBeruntun,
    kasusWajib: kasus.map((tag) => ({ tag, label: labelKasus(tag), terpenuhi: false })),
  };
}

export const DAFTAR_TOPIK_PETA: DetailTopikPeta[] = [
  {
    kode: 'TP-SLL',
    nama: 'Singly Linked List',
    kelompok: 'Linked List',
    renderer: 'singly-list',
    kerangkaKelas:
      'class Node { Object data; Node next; }\nclass SinglyLinkedList { Node head; Node tail; int size; }',
    levelBukaOperasiBerikut: 1,
    daftarOperasi: [
      {
        id: 'OP-SLL-DASAR',
        nama: '`inisialisasi()`, `isEmpty()`, `size()`',
        ringkasan: 'Inisialisasi list kosong serta pengecekan kondisi `head`, `tail`, dan `size`.',
        wajib: true,
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          buatUnitDikuasai(1, ['normal']),
          buatUnitDikuasai(2, ['normal', 'kosong']),
          buatUnitDikuasai(3, ['normal', 'kosong']),
          buatUnitDikuasai(4, ['normal', 'kosong']),
          buatUnitDikuasai(5, ['normal', 'kosong']),
        ],
      },
      {
        id: 'OP-SLL-ADD-FIRST',
        nama: '`addFirst(Node)`',
        ringkasan: 'Menambahkan node baru di posisi `head` beserta pembaruan `tail` saat list masih kosong.',
        wajib: true,
        prasyaratNama: '`inisialisasi()`, `isEmpty()`, `size()`',
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          buatUnitDikuasai(1, ['normal']),
          buatUnitDikuasai(2, ['normal', 'kosong']),
          buatUnitDikuasai(3, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(4, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(5, ['normal', 'kosong', 'satu_elemen']),
        ],
      },
      {
        id: 'OP-SLL-ADD-LAST',
        nama: '`addLast(Node)`',
        ringkasan: 'Menambahkan node baru di posisi `tail` dan menjaga sambungan `head`.',
        wajib: true,
        prasyaratNama: '`addFirst(Node)`',
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          buatUnitDikuasai(1, ['normal']),
          buatUnitDikuasai(2, ['normal', 'kosong']),
          buatUnitDikuasai(3, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(4, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(5, ['normal', 'kosong', 'satu_elemen']),
        ],
      },
      {
        id: 'OP-SLL-CETAK',
        nama: '`cetakLinkedlist()`',
        ringkasan: 'Penelusuran dari `head` hingga `tail` menggunakan pointer bantu.',
        wajib: true,
        prasyaratNama: '`addLast(Node)`',
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          buatUnitDikuasai(1, ['normal']),
          buatUnitDikuasai(2, ['normal', 'kosong']),
          buatUnitDikuasai(3, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(4, ['normal', 'kosong', 'satu_elemen']),
          buatUnitDikuasai(5, ['normal', 'kosong', 'satu_elemen']),
        ],
      },
      {
        id: 'OP-SLL-REMOVE-FIRST',
        nama: '`removeFirst()`',
        ringkasan: 'Menghapus node paling depan termasuk penanganan kasus list kosong dan satu elemen.',
        wajib: true,
        prasyaratNama: '`cetakLinkedlist()`',
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          buatUnitDikuasai(1, ['normal']),
          {
            tingkat: 2,
            status: 'berjalan',
            sesiMandiri: 2,
            targetSesiMandiri: 3,
            beruntunMandiri: 1,
            targetBeruntun: 3,
            kasusWajib: [
              { tag: 'normal', label: 'Kasus normal', terpenuhi: true },
              { tag: 'kosong', label: 'List kosong', terpenuhi: false },
              { tag: 'satu_elemen', label: 'Satu elemen', terpenuhi: true },
            ],
            sesiBerjalanKe: 4,
          },
          buatUnitTerkunci(3, 'Kuasai `removeFirst()` Level 2 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
          ]),
          buatUnitTerkunci(4, 'Kuasai `removeFirst()` Level 3 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
          ]),
          buatUnitTerkunci(5, 'Kuasai `removeFirst()` Level 4 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
          ]),
        ],
      },
      {
        id: 'OP-SLL-REMOVE-LAST',
        nama: '`removeLast()`',
        ringkasan: 'Menelusuri hingga node sebelum `tail` lalu memutus node terakhir.',
        wajib: true,
        prasyaratNama: '`removeFirst()`',
        daftarLevel: [
          buatUnitDikuasai(0, ['normal']),
          {
            tingkat: 1,
            status: 'berjalan',
            sesiMandiri: 1,
            targetSesiMandiri: 3,
            beruntunMandiri: 1,
            targetBeruntun: 2,
            kasusWajib: [{ tag: 'normal', label: 'Kasus normal', terpenuhi: true }],
            sesiBerjalanKe: 2,
          },
          buatUnitTerbuka(2, ['normal', 'kosong', 'satu_elemen']),
          buatUnitTerkunci(3, 'Kuasai `removeLast()` Level 2 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
            'dua_elemen',
          ]),
          buatUnitTerkunci(4, 'Kuasai `removeLast()` Level 3 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
            'dua_elemen',
          ]),
          buatUnitTerkunci(5, 'Kuasai `removeLast()` Level 4 terlebih dahulu.', [
            'normal',
            'kosong',
            'satu_elemen',
            'dua_elemen',
          ]),
        ],
      },
      {
        id: 'OP-SLL-INSERT-AFTER',
        nama: '`insertAfter(key, Node)`',
        ringkasan: 'Menyisipkan node baru tepat setelah node yang memiliki nilai `key`.',
        wajib: true,
        prasyaratNama: '`removeLast()`',
        daftarLevel: [
          buatUnitTerkunci(0, 'Kuasai `removeLast()` minimal di Level 1 terlebih dahulu.', ['normal']),
          buatUnitTerkunci(1, 'Kuasai `insertAfter(key, Node)` Level 0 terlebih dahulu.', ['normal']),
          buatUnitTerkunci(2, 'Kuasai `insertAfter(key, Node)` Level 1 terlebih dahulu.', [
            'normal',
            'key_di_tail',
          ]),
          buatUnitTerkunci(3, 'Kuasai `insertAfter(key, Node)` Level 2 terlebih dahulu.', [
            'normal',
            'key_di_tail',
            'key_tidak_ada',
          ]),
          buatUnitTerkunci(4, 'Kuasai `insertAfter(key, Node)` Level 3 terlebih dahulu.', [
            'normal',
            'key_di_tail',
            'key_tidak_ada',
          ]),
          buatUnitTerkunci(5, 'Kuasai `insertAfter(key, Node)` Level 4 terlebih dahulu.', [
            'normal',
            'key_di_tail',
            'key_tidak_ada',
          ]),
        ],
      },
      {
        id: 'OP-SLL-REMOVE-KEY',
        nama: '`remove(key)`',
        ringkasan: 'Mencari dan menghapus node berdasarkan nilai `key` di `head`, tengah, atau `tail`.',
        wajib: true,
        prasyaratNama: '`insertAfter(key, Node)`',
        daftarLevel: [
          buatUnitTerkunci(0, 'Kuasai `insertAfter(key, Node)` minimal di Level 1 terlebih dahulu.', [
            'normal',
          ]),
          buatUnitTerkunci(1, 'Kuasai `remove(key)` Level 0 terlebih dahulu.', ['normal']),
          buatUnitTerkunci(2, 'Kuasai `remove(key)` Level 1 terlebih dahulu.', ['normal', 'key_di_head']),
          buatUnitTerkunci(3, 'Kuasai `remove(key)` Level 2 terlebih dahulu.', [
            'normal',
            'key_di_head',
            'key_di_tail',
            'key_tidak_ada',
          ]),
          buatUnitTerkunci(4, 'Kuasai `remove(key)` Level 3 terlebih dahulu.', [
            'normal',
            'key_di_head',
            'key_di_tail',
            'key_tidak_ada',
          ]),
          buatUnitTerkunci(5, 'Kuasai `remove(key)` Level 4 terlebih dahulu.', [
            'normal',
            'key_di_head',
            'key_di_tail',
            'key_tidak_ada',
          ]),
        ],
      },
    ],
  },
  {
    kode: 'TP-STKA',
    nama: 'Stack menggunakan Array',
    kelompok: 'Stack',
    renderer: 'stack-array',
    kerangkaKelas: 'class ArrayStack { Object[] data; int top; // top = -1 saat kosong }',
    levelBukaOperasiBerikut: 1,
    daftarOperasi: [
      {
        id: 'OP-STKA-DASAR',
        nama: '`isEmpty()`, `isFull()`, `peek()`',
        ringkasan: 'Pemeriksaan kapasitas stack array dan pembacaan elemen paling atas.',
        wajib: true,
        daftarLevel: [0, 1, 2, 3, 4, 5].map((l) => buatUnitDikuasai(l, ['normal', 'kosong', 'penuh'])),
      },
      {
        id: 'OP-STKA-PUSH',
        nama: '`push(data)`',
        ringkasan: 'Menambah elemen ke indeks `top + 1` sambil menjaga batas kapasitas array.',
        wajib: true,
        prasyaratNama: '`isEmpty()`, `isFull()`, `peek()`',
        daftarLevel: [0, 1, 2, 3, 4, 5].map((l) => buatUnitDikuasai(l, ['normal', 'kosong', 'penuh'])),
      },
      {
        id: 'OP-STKA-POP',
        nama: '`pop()`',
        ringkasan: 'Mengambil elemen puncak dan menurunkan nilai `top` saat stack tidak kosong.',
        wajib: true,
        prasyaratNama: '`push(data)`',
        daftarLevel: [0, 1, 2, 3, 4, 5].map((l) =>
          buatUnitDikuasai(l, ['normal', 'kosong', 'satu_elemen']),
        ),
      },
      {
        id: 'OP-STKA-RESIZE',
        nama: '`resizing()`',
        ringkasan: 'Memperbesar kapasitas array saat stack penuh dan menyalin seluruh elemen.',
        wajib: true,
        prasyaratNama: '`pop()`',
        daftarLevel: [0, 1, 2, 3, 4, 5].map((l) =>
          buatUnitDikuasai(l, ['normal', 'belum_penuh']),
        ),
      },
    ],
  },
];

export function hitungProgresTopikPeta(topik: DetailTopikPeta): {
  operasiTuntas: number;
  totalOperasiWajib: number;
  unitDikuasai: number;
  totalUnit: number;
  persentase: number;
} {
  const operasiWajib = topik.daftarOperasi.filter((op) => op.wajib);
  const operasiTuntas = operasiWajib.filter((op) =>
    op.daftarLevel.every((lvl) => lvl.status === 'dikuasai'),
  ).length;
  const totalUnit = operasiWajib.length * 6;
  const unitDikuasai = operasiWajib.reduce(
    (acc, op) => acc + op.daftarLevel.filter((lvl) => lvl.status === 'dikuasai').length,
    0,
  );
  return {
    operasiTuntas,
    totalOperasiWajib: operasiWajib.length,
    unitDikuasai,
    totalUnit,
    persentase: totalUnit > 0 ? Math.round((unitDikuasai / totalUnit) * 100) : 0,
  };
}

export function labelStatusUnit(status: StatusUnitLevel): string {
  if (status === 'dikuasai') return 'Dikuasai';
  if (status === 'berjalan') return 'Sedang Berjalan';
  if (status === 'terbuka') return 'Siap Dikerjakan';
  return 'Belum Terbuka';
}
