/**
 * Konten Pengantar Materi Konseptual untuk seluruh 5 kelompok dan 17 topik Metacodeon.
 * Disajikan di Langkah 0 (Pengantar Materi) sebelum mahasiswa masuk ke Operasi 1,
 * agar mahasiswa memahami dulu apa itu kelompok struktur data dan topik yang dipelajari.
 */

export interface PengantarKelompokMateri {
  kode: "LL" | "QUE" | "STK" | "TREE" | "GRAPH";
  judul: string;
  paragraf: string[];
  analogiSingkat: string;
  perbandinganSingkat: string;
}

export interface KomponenStrukturRingkas {
  nama: string;
  peran: string;
}

export interface PengantarTopikMateri {
  kode: string;
  judul: string;
  paragraf: string[];
  analogiNyata: string;
  komponenUtama: KomponenStrukturRingkas[];
  kapanDipakai: string[];
}

export const PENGANTAR_KELOMPOK: Record<
  PengantarKelompokMateri["kode"],
  PengantarKelompokMateri
> = {
  LL: {
    kode: "LL",
    judul: "Apa itu Linked List?",
    paragraf: [
      "Linked List adalah struktur data linear yang menyimpan sekumpulan elemen di dalam wadah terpisah bernama `Node`. Berbeda dengan array yang menempatkan semua data berdempetan dalam satu blok memori, setiap `Node` pada Linked List boleh tersebar di mana saja di memori selama ia menyimpan alamat (referensi/pointer) menuju `Node` berikutnya.",
      "Karena tiap elemen saling terhubung lewat pointer, ukuran Linked List bersifat dinamis. Kamu bisa menambah atau menghapus data di awal maupun di tengah tanpa perlu menggeser seluruh elemen lain atau membuat array baru dengan kapasitas lebih besar.",
    ],
    analogiSingkat:
      "Bayangkan rangkaian gerbong kereta atau petunjuk permainan berburu harta karun: tiap gerbong membawa muatan (`data`) sekaligus kait (`next`) yang menunjuk gerbong berikutnya.",
    perbandinganSingkat:
      "Array unggul saat kamu ingin lompat langsung ke indeks ke-i dalam `O(1)`, sedangkan Linked List unggul saat kamu sering menyisipkan atau menghapus elemen tanpa menggeser isi array.",
  },
  QUE: {
    kode: "QUE",
    judul: "Apa itu Queue (Antrean)?",
    paragraf: [
      "Queue adalah struktur data linear yang mengikuti aturan FIFO (First In, First Out): data yang masuk lebih dulu akan diproses dan keluar lebih dulu. Data baru selalu masuk lewat ujung belakang (`rear`), sedangkan pengambilan data selalu dilakukan dari ujung depan (`front`).",
      "Aturan satu arah ini membuat Queue sangat cocok untuk mengatur giliran kerja secara adil, misalnya antrean dokumen printer, permintaan layanan server, atau penjadwalan proses di sistem operasi.",
    ],
    analogiSingkat:
      "Seperti antrean kasir minimarket: pembeli yang datang paling awal dilayani lebih dulu dari depan, dan pembeli baru berdiri di barisan paling belakang.",
    perbandinganSingkat:
      "Berbeda dengan list bebas yang boleh menyisipkan di mana saja, Queue membatasi akses hanya pada `front` dan `rear` agar urutan giliran selalu terjaga.",
  },
  STK: {
    kode: "STK",
    judul: "Apa itu Stack (Tumpukan)?",
    paragraf: [
      "Stack adalah struktur data linear yang mengikuti aturan LIFO (Last In, First Out): data yang terakhir masuk justru menjadi data pertama yang keluar. Semua aksi tambah (`push`) dan hapus (`pop`) hanya terjadi pada satu ujung yang sama, yaitu puncak tumpukan (`top`).",
      "Sifat pembalikan urutan ini membuat Stack dipakai di banyak mekanisme penting dalam pemrograman, seperti fitur Undo/Redo, tombol Back pada browser, pemanggilan fungsi (call stack), serta evaluasi ekspresi matematika.",
    ],
    analogiSingkat:
      "Seperti tumpukan piring bersih di kantin: piring baru selalu ditaruh di paling atas, dan saat butuh piring kamu juga mengambil piring yang paling atas.",
    perbandinganSingkat:
      "Jika Queue melayani yang datang paling awal (FIFO), Stack melayani yang masuk paling akhir (LIFO) sehingga sangat cocok untuk melacak riwayat langkah terakhir.",
  },
  TREE: {
    kode: "TREE",
    judul: "Apa itu Tree (Pohon)?",
    paragraf: [
      "Tree adalah struktur data hierarkis (non-linear) yang menyusun data secara bertingkat dari atas ke bawah. Simpul paling atas disebut akar (`root`), setiap simpul bisa memiliki simpul anak (`child`), dan simpul tanpa anak disebut daun (`leaf`).",
      "Berbeda dengan Linked List, Stack, atau Queue yang tersusun lurus dalam satu jalur, Tree bercabang sehingga sangat efisien untuk merepresentasikan struktur bertingkat seperti folder komputer, pohon keputusan, serta pencarian data cepat.",
    ],
    analogiSingkat:
      "Seperti struktur folder di laptop atau bagan organisasi kampus: ada satu induk utama di puncak, lalu bercabang ke subbagian di bawahnya tanpa membentuk lingkaran.",
    perbandinganSingkat:
      "Pada struktur linear pencarian bisa memakan waktu `O(n)`, sedangkan pada pohon terurut yang seimbang pencarian dapat dipangkas hingga `O(log n)`.",
  },
  GRAPH: {
    kode: "GRAPH",
    judul: "Apa itu Graph (Graf)?",
    paragraf: [
      "Graph adalah struktur data non-linear yang terdiri atas himpunan simpul (vertex) dan sisi penghubung (edge). Berbeda dengan Tree yang tidak boleh membentuk siklus dan selalu punya satu akar, Graph bebas menghubungkan simpul mana saja bahkan membentuk jalur melingkar (siklus).",
      "Graph dapat bersifat tidak berarah (hubungan dua arah seperti pertemanan) maupun berarah (hubungan satu arah seperti jalan searah atau akun yang saling follow). Struktur ini menjadi dasar peta navigasi, jaringan sosial, dan rute komputer.",
    ],
    analogiSingkat:
      "Seperti peta jalur transportasi antar kota: setiap kota adalah simpul (vertex) dan setiap jalan yang menghubungkan dua kota adalah sisi (edge).",
    perbandinganSingkat:
      "Tree sebenarnya adalah kasus khusus dari Graph yang terhubung tanpa siklus; Graph memberi kebebasan penuh untuk memodelkan jaringan dunia nyata yang saling silang.",
  },
};

export const PENGANTAR_TOPIK: Record<string, PengantarTopikMateri> = {
  "TP-SLL": {
    kode: "TP-SLL",
    judul: "Apa itu Singly Linked List?",
    paragraf: [
      "Singly Linked List (SLL) adalah bentuk Linked List paling dasar di mana setiap `Node` hanya punya satu pointer arah maju bernama `next`. Artinya, kita hanya bisa melangkah maju dari node pertama (`head`) menuju node terakhir (`tail`) yang field `next` miliknya menunjuk `null`.",
      "Karena hanya menyimpan satu pointer per node, SLL hemat memori dan mudah dipahami sebagai pondasi sebelum belajar struktur pointer yang lebih kompleks. Tantangan utamanya adalah menjaga urutan pembaruan pointer agar tidak ada node yang terputus dan hilang dari memori.",
    ],
    analogiNyata:
      "Daftar putar lagu (playlist) mode maju saja: kamu tahu lagu yang sedang diputar dan lagu berikutnya, tetapi tidak ada tombol mundur langsung ke lagu sebelumnya tanpa mengulang dari awal.",
    komponenUtama: [
      {
        nama: "Node (data, next)",
        peran: "Unit penyimpan nilai `data` dan referensi `next` ke node selanjutnya.",
      },
      {
        nama: "head",
        peran: "Pointer penunjuk node paling awal; bernilai `null` jika list kosong.",
      },
      {
        nama: "tail",
        peran: "Pointer penunjuk node paling akhir agar penambahan di belakang berlangsung cepat.",
      },
      {
        nama: "size",
        peran: "Penghitung jumlah node aktif agar `size()` langsung diketahui dalam `O(1)`.",
      },
    ],
    kapanDipakai: [
      "Saat data sering bertambah atau berkurang dari sisi depan (`addFirst` dan `removeFirst`) dalam waktu `O(1)`.",
      "Saat kapasitas data tidak pasti sejak awal dan hanya butuh penelusuran satu arah.",
    ],
  },
  "TP-DLL": {
    kode: "TP-DLL",
    judul: "Apa itu Doubly Linked List?",
    paragraf: [
      "Doubly Linked List (DLL) memperluas Singly Linked List dengan menambahkan satu pointer tambahan bernama `prev` di setiap node. Jadi setiap `Node2P` menyimpan tiga hal: `data`, pointer `next` ke node sesudahnya, dan pointer `prev` ke node sebelumnya.",
      "Dengan dua arah ini, penelusuran bisa berjalan maju maupun mundur. Keuntungan terbesarnya terlihat saat menghapus node terakhir (`removeLast`): kita cukup melompat ke `tail.prev` dalam `O(1)` tanpa perlu berjalan dari `head` seperti pada SLL.",
    ],
    analogiNyata:
      "Riwayat halaman pada peramban web (browser): kamu bisa menekan tombol Next untuk maju ke halaman berikutnya maupun tombol Back untuk kembali ke halaman sebelumnya.",
    komponenUtama: [
      {
        nama: "Node2P (data, next, prev)",
        peran: "Node dua arah yang mengenal tetangga depan (`prev`) sekaligus tetangga belakang (`next`).",
      },
      {
        nama: "head & tail",
        peran: "Penunjuk ujung awal (`head.prev == null`) dan ujung akhir (`tail.next == null`).",
      },
      {
        nama: "Simetri tautan",
        peran: "Setiap kali `a.next = b`, pasangan baliknya `b.prev = a` wajib ikut disambungkan.",
      },
    ],
    kapanDipakai: [
      "Saat aplikasi membutuhkan navigasi maju-mundur (misalnya riwayat browser atau pemutar musik).",
      "Saat operasi hapus dari ujung belakang (`removeLast`) atau hapus node tertentu harus cepat `O(1)`.",
    ],
  },
  "TP-CLL": {
    kode: "TP-CLL",
    judul: "Apa itu Circular Linked List?",
    paragraf: [
      "Circular Linked List (CLL) adalah Linked List yang ujung belakangnya tidak menunjuk `null`, melainkan melingkar kembali ke node pertama (`tail.next == head`). Tidak ada ujung buntu di dalam rantai node yang tidak kosong.",
      "Karena membentuk lingkaran tertutup, kamu harus berhati-hati saat melakukan perulangan (traversal). Alih-alih berhenti saat `current == null`, perulangan pada CLL memakai pola `do-while` dan berhenti tepat ketika `current` kembali ke `head`.",
    ],
    analogiNyata:
      "Giliran pemain dalam permainan papan (seperti monopoli atau kartu): setelah pemain terakhir selesai mengambil giliran, giliran otomatis kembali berputar ke pemain pertama.",
    komponenUtama: [
      {
        nama: "tail.next == head",
        peran: "Aturan wajib (invarian) CLL: node terakhir selalu menyambung kembali ke `head`.",
      },
      {
        nama: "Kasus 1 node",
        peran: "Saat hanya ada 1 node, `head == tail` dan node itu menunjuk dirinya sendiri (`head.next == head`).",
      },
      {
        nama: "Loop do-while",
        peran: "Menjamin `head` diproses sekali dulu lalu berhenti saat pointer kembali menyentuh `head`.",
      },
    ],
    kapanDipakai: [
      "Penjadwalan bergilir (round-robin) proses CPU atau giliran pemain dalam gim.",
      "Daftar putar lagu mode repeat-all yang otomatis berulang tanpa henti.",
    ],
  },
  "TP-QUE": {
    kode: "TP-QUE",
    judul: "Apa itu Circular Array Queue?",
    paragraf: [
      "Circular Array Queue mengimplementasikan antrean FIFO di atas array berukuran tetap dengan memanfaatkan operasi modulo (`% kapasitas`). Ketika indeks `rear` atau `front` mencapai ujung array, indeksnya melingkar kembali ke indeks `0` selama slot depan sudah kosong.",
      "Pendekatan melingkar ini menyelesaikan kelemahan array biasa yang cepat dianggap penuh meskipun slot di bagian depan sudah banyak yang keluar setelah `dequeue`.",
    ],
    analogiNyata:
      "Meja putar restoran sushi atau tempat parkir melingkar bernomor 0 sampai 4: ketika slot terakhir terisi tetapi slot 0 sudah kosong, mobil baru dapat menempati slot 0 lagi.",
    komponenUtama: [
      {
        nama: "front",
        peran: "Indeks elemen paling depan yang akan diambil berikutnya lewat `dequeue()`.",
      },
      {
        nama: "rear",
        peran: "Indeks posisi masuk elemen baru lewat `enqueue()` dengan rumus `(rear + 1) % kapasitas`.",
      },
      {
        nama: "size & kapasitas",
        peran: "Membedakan secara pasti apakah antrean kosong (`size == 0`) atau penuh (`size == kapasitas`).",
      },
    ],
    kapanDipakai: [
      "Buffer data streaming, antrean pesan jaringan, dan antrean printer dengan kapasitas terukur.",
      "Saat kamu ingin operasi `enqueue()` dan `dequeue()` berjalan konstan `O(1)` tanpa alokasi objek node baru.",
    ],
  },
  "TP-PQ": {
    kode: "TP-PQ",
    judul: "Apa itu Priority Queue?",
    paragraf: [
      "Priority Queue adalah pengembangan dari antrean biasa di mana setiap elemen membawa nilai prioritas (`prn`). Elemen yang keluar lebih dulu bukan semata yang datang paling awal, melainkan yang memiliki tingkat prioritas paling tinggi (pada konvensi kita, angka `prn` lebih kecil berarti lebih mendesak).",
      "Pada implementasi berbasis Linked List terurut, proses penyisipan (`enqueue`) langsung menempatkan node baru sesuai urutan prioritasnya sehingga node terdepan (`head`) selalu siap dilayani paling dulu saat `dequeue()` dipanggil.",
    ],
    analogiNyata:
      "Unit Gawat Darurat (IGD) rumah sakit: pasien kondisi darurat (prioritas 1) langsung ditangani lebih dulu dibanding pasien luka ringan (prioritas 3), meski datang belakangan.",
    komponenUtama: [
      {
        nama: "PQNode (inf, prn, next)",
        peran: "Node yang menyimpan isi data `inf`, nilai prioritas `prn`, dan pointer `next`.",
      },
      {
        nama: "head (prioritas tertinggi)",
        peran: "Selalu menunjuk elemen paling mendesak sehingga `dequeue()` cukup `O(1)`.",
      },
      {
        nama: "Penyisipan terurut",
        peran: "Menjaga urutan prioritas stabil: elemen dengan prioritas sama tetap mengikuti urutan datang.",
      },
    ],
    kapanDipakai: [
      "Sistem triase layanan darurat, penjadwalan tugas penting di server, dan algoritma rute terpendek.",
      "Saat urutan pelayanan ditentukan oleh tingkat urgensi, bukan sekadar waktu kedatangan.",
    ],
  },
  "TP-STKA": {
    kode: "TP-STKA",
    judul: "Apa itu Stack Menggunakan Array?",
    paragraf: [
      "Stack berbasis Array menyimpan seluruh elemen tumpukan di dalam array satu dimensi dengan satu indeks penanda puncak bernama `top`. Ketika stack masih kosong, `top` bernilai `-1`.",
      "Setiap kali `push(x)` dipanggil, `top` dinaikkan satu langkah lalu `data[top] = x`. Sebaliknya, saat `pop()` dipanggil, nilai pada `data[top]` diambil lalu `top` diturunkan satu langkah. Karena kapasitas array tetap, kita selalu mengecek kondisi penuh (overflow) dan kosong (underflow).",
    ],
    analogiNyata:
      "Tabung kok bulu tangkis atau wadah koin dengan tinggi tetap: kamu selalu melihat dari paling atas, tidak bisa melebihi tinggi tabung, dan tidak bisa mengambil jika tabung kosong.",
    komponenUtama: [
      {
        nama: "data[]",
        peran: "Array penyimpan elemen tumpukan dari indeks `0` hingga `kapasitas - 1`.",
      },
      {
        nama: "top",
        peran: "Indeks elemen paling atas; bernilai `-1` saat stack kosong dan `kapasitas - 1` saat penuh.",
      },
      {
        nama: "push, pop, peek",
        peran: "Tiga operasi inti LIFO yang semuanya selesai dalam waktu konstan `O(1)`.",
      },
    ],
    kapanDipakai: [
      "Saat batas maksimum tumpukan sudah diketahui dan dibutuhkan akses memori yang sangat cepat serta ringkas.",
      "Implementasi undo berkapasitas tetap atau pengecekan tanda kurung berpasangan.",
    ],
  },
  "TP-STKL": {
    kode: "TP-STKL",
    judul: "Apa itu Stack Menggunakan Linked List?",
    paragraf: [
      "Stack berbasis Linked List menerapkan perilaku LIFO yang sama persis dengan Stack Array, tetapi elemennya disimpan dalam `Node` yang saling terhubung. Pointer `top` berperan persis seperti `head` pada Singly Linked List.",
      "Keunggulan utamanya adalah ukuran tumpukan bisa tumbuh dan menyusut secara dinamis mengikuti memori yang tersedia tanpa batas kapasitas tetap seperti array. Operasi `push` identik dengan `addFirst` dan `pop` identik dengan `removeFirst`.",
    ],
    analogiNyata:
      "Tumpukan catatan tempel (sticky notes) yang terus bisa ditambah ke atas selama kertas masih ada, tanpa dibatasi tinggi tabung.",
    komponenUtama: [
      {
        nama: "Node (data, next)",
        peran: "Menyimpan data dan menunjuk tepat ke node yang berada satu tingkat di bawahnya.",
      },
      {
        nama: "top",
        peran: "Pointer ke puncak tumpukan; bernilai `null` ketika stack kosong.",
      },
      {
        nama: "size",
        peran: "Menghitung tinggi tumpukan saat ini secara langsung dalam `O(1)`.",
      },
    ],
    kapanDipakai: [
      "Saat jumlah elemen tumpukan tidak bisa diprediksi sebelumnya dan tidak ingin repot memperbesar array.",
      "Saat kamu ingin operasi `push()` dan `pop()` tetap `O(1)` tanpa risiko array penuh.",
    ],
  },
  "TP-PFX": {
    kode: "TP-PFX",
    judul: "Apa itu Notasi Infix dan Postfix?",
    paragraf: [
      "Notasi Infix adalah cara manusia biasa menulis rumus matematika dengan operator di tengah dua angka, seperti `3 + 4 * 2`. Meski nyaman dibaca manusia, komputer butuh aturan prioritas dan tanda kurung agar tidak salah urutan hitung.",
      "Notasi Postfix (Reverse Polish Notation) menempatkan operator setelah operand, seperti `3 4 2 * +`. Keunggulannya, ekspresi Postfix tidak butuh tanda kurung sama sekali dan dapat dievaluasi komputer dalam satu kali baca dari kiri ke kanan menggunakan bantuan Stack.",
    ],
    analogiNyata:
      "Seperti menyiapkan bahan dulu di meja lalu langsung memasaknya: angka-angka ditumpuk dulu di Stack, dan begitu bertemu simbol operator (`+`, `-`, `*`, `/`), dua angka teratas langsung dihitung.",
    komponenUtama: [
      {
        nama: "Prioritas operator",
        peran: "Tingkat kekuatan hitung: `^` tertinggi, lalu `*` dan `/`, kemudian `+` dan `-`.",
      },
      {
        nama: "Stack operator (konversi)",
        peran: "Menahan sementara operator saat mengubah ekspresi Infix menjadi Postfix.",
      },
      {
        nama: "Stack operand (evaluasi)",
        peran: "Menyimpan angka sementara; urutan pop pertama adalah operand kanan (`b`), pop kedua adalah operand kiri (`a`).",
      },
    ],
    kapanDipakai: [
      "Mesin kalkulator ekspresi, kompilator bahasa pemrograman, dan parser rumus spreadsheet.",
      "Menunjukkan penerapan nyata struktur data Stack dalam menyelesaikan masalah algoritmik.",
    ],
  },
  "TP-BT": {
    kode: "TP-BT",
    judul: "Apa itu Binary Tree?",
    paragraf: [
      "Binary Tree adalah struktur pohon di mana setiap simpul (`TreeNode`) memiliki paling banyak dua anak, yaitu anak kiri (`left`) dan anak kanan (`right`). Tidak ada aturan pengurutan nilai khusus pada Binary Tree umum.",
      "Hal paling penting saat bekerja dengan Binary Tree adalah cara menelusuri seluruh simpulnya secara teratur (traversal): Preorder (akar-kiri-kanan), Inorder (kiri-akar-kanan), Postorder (kiri-kanan-akar), dan Level-order (per tingkat dari atas ke bawah).",
    ],
    analogiNyata:
      "Bagan pertandingan sistem gugur atau pohon keputusan Ya/Tidak: setiap titik bercabang paling banyak menjadi dua pilihan, kiri dan kanan.",
    komponenUtama: [
      {
        nama: "TreeNode (key, left, right)",
        peran: "Simpul pohon yang menyimpan nilai `key` serta dua cabang pointer `left` dan `right`.",
      },
      {
        nama: "root",
        peran: "Simpul paling puncak sebagai pintu masuk semua operasi penelusuran pohon.",
      },
      {
        nama: "Traversal (Pre/In/Post)",
        peran: "Tiga urutan baku mengunjungi seluruh simpul secara rekursif sesuai posisi kunjungan akar.",
      },
    ],
    kapanDipakai: [
      "Pohon ekspresi matematika, pohon keputusan (decision tree), dan dasar bagi BST, Heap, serta AVL Tree.",
      "Saat data memiliki percabangan biner alami yang perlu diproses secara rekursif.",
    ],
  },
  "TP-CBT": {
    kode: "TP-CBT",
    judul: "Apa itu Complete Binary Tree?",
    paragraf: [
      "Complete Binary Tree (CBT) adalah Binary Tree yang seluruh tingkatannya terisi penuh, kecuali mungkin tingkat paling bawah yang wajib diisi rapat dari kiri ke kanan tanpa ada lubang di tengah.",
      "Karena bentuknya selalu rapat dari kiri ke kanan, CBT dapat disimpan di dalam array biasa tanpa perlu pointer `left` dan `right` sama sekali! Posisi anak dan induk dihitung langsung dengan rumus indeks sederhana.",
    ],
    analogiNyata:
      "Penataan kursi bioskop per baris dari depan ke belakang dan dari kiri ke kanan: baris baru tidak dibuka sebelum baris sebelumnya penuh.",
    komponenUtama: [
      {
        nama: "Anak kiri: 2 * i + 1",
        peran: "Rumus cepat menemukan posisi anak kiri dari simpul pada indeks array `i` (basis 0).",
      },
      {
        nama: "Anak kanan: 2 * i + 2",
        peran: "Rumus cepat menemukan posisi anak kanan dari simpul pada indeks array `i`.",
      },
      {
        nama: "Induk: (i - 1) / 2",
        peran: "Rumus pembagian bulat untuk melompat naik ke simpul orang tua dari indeks `i > 0`.",
      },
    ],
    kapanDipakai: [
      "Sebagai struktur dasar penyimpanan Heap Tree di dalam array tanpa pemborosan ruang pointer.",
      "Menjaga tinggi pohon selalu serendah mungkin, yakni sekitar `log2(n)`.",
    ],
  },
  "TP-HEAP": {
    kode: "TP-HEAP",
    judul: "Apa itu Max-Heap Tree?",
    paragraf: [
      "Max-Heap adalah Complete Binary Tree yang memenuhi satu aturan tambahan: nilai setiap simpul induk selalu lebih besar atau sama dengan nilai kedua anaknya (`parent >= child`). Akibatnya, nilai terbesar di seluruh data selalu berada tepat di akar (`heap[0]`).",
      "Setiap kali elemen baru dimasukkan di ujung belakang, ia naik ke atas (heapify-up) jika lebih besar dari induknya. Sebaliknya, saat nilai puncak diambil (`extractMax`), elemen terakhir dipindah ke puncak lalu turun (heapify-down) hingga aturan Max-Heap pulih.",
    ],
    analogiNyata:
      "Papan peringkat turnamen di mana juara dengan skor tertinggi selalu duduk di puncak kursi nomor 1, dan setiap skor baru dibandingkan ke atas hingga posisi yang sesuai.",
    komponenUtama: [
      {
        nama: "heap[0] (nilai maksimum)",
        peran: "Akar pohon yang selalu menyimpan elemen terbesar sehingga bisa diintip dalam `O(1)`.",
      },
      {
        nama: "Heapify-Up (Sift-Up)",
        peran: "Menukar elemen baru ke atas menuju induknya selama nilainya masih lebih besar.",
      },
      {
        nama: "Heapify-Down (Sift-Down)",
        peran: "Menurunkan elemen puncak ke anak terbesar agar aturan Max-Heap kembali terpenuhi.",
      },
    ],
    kapanDipakai: [
      "Implementasi Priority Queue berkinerja tinggi (`O(log n)` untuk insert dan extractMax).",
      "Algoritma Heap Sort dan pencarian K nilai terbesar dari kumpulan data besar.",
    ],
  },
  "TP-BST": {
    kode: "TP-BST",
    judul: "Apa itu Binary Search Tree (BST)?",
    paragraf: [
      "Binary Search Tree (BST) adalah Binary Tree yang menerapkan aturan pengurutan pada setiap simpulnya: seluruh nilai di subpohon kiri selalu lebih kecil dari nilai induknya, dan seluruh nilai di subpohon kanan selalu lebih besar dari nilai induknya.",
      "Berkat aturan ini, pencarian data tidak perlu mengecek semua simpul. Di tiap langkah kamu cukup membandingkan nilai target dengan `key` saat ini lalu memilih cabang kiri atau kanan saja. Bonusnya, traversal Inorder pada BST otomatis menghasilkan data terurut menaik!",
    ],
    analogiNyata:
      "Mencari kata di kamus cetak: jika kata yang dicari lebih awal secara abjad, kamu langsung membuka separuh kiri buku dan mengabaikan separuh kanan.",
    komponenUtama: [
      {
        nama: "Aturan kiri < root < kanan",
        peran: "Invarian utama BST yang berlaku pada setiap simpul, bukan hanya pada akar utama.",
      },
      {
        nama: "Inorder terurut",
        peran: "Traversal kiri-akar-kanan selalu mencetak seluruh isi BST dari kecil ke besar.",
      },
      {
        nama: "Inorder Successor",
        peran: "Nilai terkecil di subpohon kanan yang dipakai menggantikan simpul beranak dua saat dihapus.",
      },
    ],
    kapanDipakai: [
      "Saat kamu perlu mencari, menambah, dan menghapus data dinamis sambil menjaga urutan data tetap rapi.",
      "Fondasi utama sebelum mempelajari pohon seimbang otomatis seperti AVL Tree.",
    ],
  },
  "TP-AVL": {
    kode: "TP-AVL",
    judul: "Apa itu AVL Tree?",
    paragraf: [
      "AVL Tree adalah Binary Search Tree yang bisa menyeimbangkan dirinya sendiri secara otomatis. Pada BST biasa, jika data dimasukkan sudah terurut (misalnya 10, 20, 30, 40), pohon akan miring seperti Linked List sehingga pencarian melambat menjadi `O(n)`.",
      "AVL Tree mencegah hal itu dengan menjaga agar selisih tinggi subpohon kiri dan kanan (Balance Factor) di setiap simpul selalu berada di rentang `-1`, `0`, atau `+1`. Jika melanggar, pohon langsung melakukan rotasi tunggal (LL/RR) atau ganda (LR/RL).",
    ],
    analogiNyata:
      "Timbangan dua lengan yang otomatis menggeser titik tumpunya begitu salah satu sisi mulai terlalu berat lebih dari satu tingkat.",
    komponenUtama: [
      {
        nama: "height (tinggi simpul)",
        peran: "Disimpan di tiap `AvlNode` agar keseimbangan bisa dihitung cepat tanpa mengukur ulang dari daun.",
      },
      {
        nama: "Balance Factor (BF)",
        peran: "Dihitung dengan rumus `height(left) - height(right)`; sah jika bernilai `-1`, `0`, atau `+1`.",
      },
      {
        nama: "Rotasi LL, RR, LR, RL",
        peran: "Empat pola perputaran pointer untuk memulihkan keseimbangan tanpa merusak aturan urutan BST.",
      },
    ],
    kapanDipakai: [
      "Sistem indeks basis data dan kamus memori yang banyak melakukan pencarian dan butuh jaminan waktu `O(log n)` di segala kasus.",
    ],
  },
  "TP-ADJM": {
    kode: "TP-ADJM",
    judul: "Apa itu Adjacency Matrix?",
    paragraf: [
      "Adjacency Matrix (Matriks Ketetanggaan) adalah cara merepresentasikan Graph menggunakan array dua dimensi `int[][] adj` berukuran `V x V` (dengan `V` adalah jumlah simpul). Nilai `adj[u][v] = 1` berarti ada sisi dari simpul `u` ke simpul `v`, sedangkan `0` berarti tidak terhubung.",
      "Pada graf tidak berarah, matriks ini selalu simetris (`adj[u][v] == adj[v][u]`). Kelebihan terbesarnya adalah pengecekan apakah dua simpul bertetangga berlangsung seketika dalam `O(1)`, meskipun memakan ruang memori `O(V^2)`.",
    ],
    analogiNyata:
      "Tabel jadwal rute penerbangan antar kota berbentuk kisi baris-kolom: cukup lihat perpotongan baris kota asal dan kolom kota tujuan untuk tahu ada rute langsung atau tidak.",
    komponenUtama: [
      {
        nama: "adj[u][v]",
        peran: "Sel matriks bernilai `1` jika simpul `u` terhubung ke `v`, atau `0` jika tidak ada sisi.",
      },
      {
        nama: "Simetri graf tak berarah",
        peran: "Menambah sisi `(u, v)` berarti mengisi `adj[u][v] = 1` sekaligus `adj[v][u] = 1`.",
      },
      {
        nama: "Derajat simpul (degree)",
        peran: "Jumlah tetangga simpul `v` diperoleh dengan menjumlahkan seluruh angka `1` pada baris `adj[v]`.",
      },
    ],
    kapanDipakai: [
      "Graf padat (dense graph) yang jumlah sisinya banyak mendekati `V^2`.",
      "Saat aplikasi sangat sering mengecek keterhubungan dua simpul tertentu dalam `O(1)`.",
    ],
  },
  "TP-ADJL": {
    kode: "TP-ADJL",
    judul: "Apa itu Adjacency List?",
    paragraf: [
      "Adjacency List (Daftar Ketetanggaan) merepresentasikan Graph dengan menyimpan daftar tetangga khusus untuk setiap simpul. Alih-alih menyimpan banyak angka `0` seperti pada matriks, setiap simpul `v` hanya mencatat simpul-simpul yang benar-benar terhubung langsung dengannya.",
      "Representasi ini jauh lebih hemat memori (`O(V + E)`) untuk graf jarang (sparse graph) dan membuat penelusuran seluruh tetangga sebuah simpul sangat efisien karena tidak perlu melewati sel kosong.",
    ],
    analogiNyata:
      "Daftar kontak atau teman di profil media sosial: tiap akun hanya menyimpan daftar orang yang benar-benar berteman dengannya, bukan daftar seluruh penduduk dunia.",
    komponenUtama: [
      {
        nama: "Array of List (adj[v])",
        peran: "Setiap indeks `v` memegang daftar (Linked List / ArrayList) berisi semua simpul tetangga `v`.",
      },
      {
        nama: "Memori O(V + E)",
        peran: "Hanya memakai ruang sebanding dengan jumlah simpul dan sisi yang benar-benar ada.",
      },
      {
        nama: "Iterasi tetangga cepat",
        peran: "Cukup menelusuri elemen di `adj[v]` sebanyak derajat simpul `v` saja.",
      },
    ],
    kapanDipakai: [
      "Jaringan sosial, peta jalan raya, dan graf berskala besar yang jumlah sisinya relatif sedikit dibanding `V^2`.",
      "Representasi standar untuk menjalankan algoritma BFS, DFS, dan jalur terpendek.",
    ],
  },
  "TP-BFS": {
    kode: "TP-BFS",
    judul: "Apa itu Breadth-First Search (BFS)?",
    paragraf: [
      "Breadth-First Search (BFS) adalah teknik penelusuran Graph yang menyebar melebar lapis demi lapis dari simpul awal. Semua tetangga berjarak 1 langkah dikunjungi lebih dulu sebelum melangkah ke simpul berjarak 2 langkah, 3 langkah, dan seterusnya.",
      "Agar urutan lapis demi lapis ini terjaga, BFS menggunakan struktur bantu `Queue` (FIFO) serta array `visited[]` untuk menandai simpul yang sudah masuk antrean supaya graf bersiklus tidak membuat program berputar tanpa akhir.",
    ],
    analogiNyata:
      "Riak air di kolam saat sebuah batu dijatuhkan: gelombang menyebar melingkar secara merata dari titik pusat ke lapisan luar.",
    komponenUtama: [
      {
        nama: "Queue (antrean FIFO)",
        peran: "Menjamin simpul yang ditemukan lebih dulu diproses tetangganya lebih dulu.",
      },
      {
        nama: "visited[]",
        peran: "Array boolean penanda simpul yang sudah ditemukan; wajib ditandai saat `enqueue` agar tidak masuk ganda.",
      },
      {
        nama: "Jalur terpendek tak berbobot",
        peran: "BFS menjamin jumlah langkah paling sedikit dari simpul awal ke simpul tujuan pada graf tak berbobot.",
      },
    ],
    kapanDipakai: [
      "Mencari jarak paling sedikit (minimum hops) di peta rute, jejaring pertemanan (derajat kedekatan), atau teka-teki labirin.",
    ],
  },
  "TP-DFS": {
    kode: "TP-DFS",
    judul: "Apa itu Depth-First Search (DFS)?",
    paragraf: [
      "Depth-First Search (DFS) adalah teknik penelusuran Graph yang melangkah sedalam mungkin menyusuri satu cabang sampai mentok, baru mundur kembali (backtrack) untuk memeriksa cabang lain yang belum dikunjungi.",
      "DFS dapat ditulis secara rekursif (memanfaatkan call stack bahasa Java) maupun secara iteratif dengan struktur bantu `Stack` (LIFO). Sama seperti BFS, array `visited[]` wajib dipakai agar penelusuran tidak terjebak di siklus graf.",
    ],
    analogiNyata:
      "Menjelajahi lorong labirin: kamu terus berjalan maju memilih satu belokan sampai menemui jalan buntu, lalu mundur ke persimpangan terakhir untuk mencoba jalur lain.",
    komponenUtama: [
      {
        nama: "Stack / Rekursi (LIFO)",
        peran: "Menyimpan jalur cabang aktif agar penelusuran langsung masuk ke tetangga terbaru lebih dulu.",
      },
      {
        nama: "visited[]",
        peran: "Mencegah kunjungan ulang pada simpul yang sudah dijelajahi ketika graf memiliki siklus.",
      },
      {
        nama: "Backtracking",
        peran: "Proses mundur otomatis ke simpul sebelumnya saat seluruh tetangga simpul aktif sudah dikunjungi.",
      },
    ],
    kapanDipakai: [
      "Mendeteksi siklus dalam graf, memeriksa keterhubungan komponen, pengurutan topologi, serta penyelesaian teka-teki labirin.",
    ],
  },
};

export function ambilPengantarLengkapTopik(
  kodeTopik: string,
  kelompokKode: PengantarKelompokMateri["kode"],
) {
  return {
    kelompok: PENGANTAR_KELOMPOK[kelompokKode],
    topik: PENGANTAR_TOPIK[kodeTopik] || null,
  };
}
