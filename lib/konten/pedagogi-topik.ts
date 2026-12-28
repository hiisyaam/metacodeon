/**
 * Peta Pedagogi Terpusat untuk seluruh 5 kelompok dan 17 topik Metacodeon.
 * Mencakup:
 * 1. Tujuan pembelajaran spesifik (kata kerja operasional terukur) per topik.
 * 2. Sistem prasyarat 2 tingkat:
 *    - Tingkat 1 (Fundamental): Pemanasan Pointer, hanya untuk topik berbasis referensi/node.
 *    - Tingkat 2 (Kontekstual): hubungan materi yang saling berkaitan antartopik beserta alasannya.
 * 3. Peran pedagogis & keterkaitan peta kompetensi.
 * 4. Estimasi durasi belajar berbasis jumlah langkah nyata (pengantar + operasi inti + uji akhir).
 */

export type PeranPedagogisTopik =
  | "Fondasi"
  | "Pengembangan"
  | "Mekanisme Baru"
  | "Integrasi Konsep";

export interface PrasyaratKontekstual {
  kode: string;
  nama: string;
  alasan: string;
}

export interface ProfilPedagogiTopik {
  kode: string;
  nomorUrut: string;
  peranPedagogis: PeranPedagogisTopik;
  kompetensiRingkas: string;
  tujuanPembelajaran: string[];
  butuhPemanasanPointer: boolean;
  alasanPemanasanPointer?: string;
  prasyaratTopik: PrasyaratKontekstual[];
  posisiPeta: string;
}

export const PETA_PEDAGOGI_TOPIK: Record<string, ProfilPedagogiTopik> = {
  // =========================================================================
  // KELOMPOK 1: LINKED LIST
  // =========================================================================
  "TP-SLL": {
    kode: "TP-SLL",
    nomorUrut: "1.1",
    peranPedagogis: "Fondasi",
    kompetensiRingkas:
      "Menelusuri perubahan pointer head, tail, dan next pada operasi tambah dan hapus satu arah lalu menerapkannya di Java.",
    tujuanPembelajaran: [
      "Mengidentifikasi komponen penyusun Node (data dan next) serta atribut pengelolaan list (head, tail, dan size).",
      "Menjelaskan alasan penggunaan pointer pada Singly Linked List dan konsekuensinya dibandingkan penyimpanan berurutan pada array.",
      "Menelusuri perubahan arah pointer pada operasi isEmpty(), addFirst(), addLast(), dan removeFirst() termasuk kondisi list kosong dan satu node.",
      "Mengimplementasikan operasi dasar Singly Linked List ke dalam method Java yang lulus kasus uji batas.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Operasi Singly Linked List bergantung pada penyalinan referensi objek dan pengecekan null agar rantai node tidak terputus.",
    prasyaratTopik: [],
    posisiPeta:
      "Menjadi fondasi utama seluruh struktur berbasis node dan pointer (Doubly Linked List, Circular Linked List, Linked Stack, Priority Queue, dan Binary Tree).",
  },
  "TP-DLL": {
    kode: "TP-DLL",
    nomorUrut: "1.2",
    peranPedagogis: "Pengembangan",
    kompetensiRingkas:
      "Menjaga simetri tautan dua arah (next dan prev) agar navigasi mundur dan hapus belakang berjalan dalam O(1).",
    tujuanPembelajaran: [
      "Membedakan struktur Node2P (data, next, prev) pada Doubly Linked List dengan Node satu arah pada Singly Linked List.",
      "Menjelaskan mengapa penambahan pointer prev memangkas operasi removeLast() dari O(n) menjadi O(1).",
      "Menelusuri urutan pembaruan tautan maju dan mundur pada addFirst(), addLast(), removeFirst(), dan removeLast() tanpa merusak simetri pointer.",
      "Mengimplementasikan operasi Doubly Linked List di Java sambil menjaga syarat batas head.prev == null dan tail.next == null.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Manipulasi dua pointer berlawanan (next dan prev) menuntut pemahaman jelas atas referensi objek di memori.",
    prasyaratTopik: [
      {
        kode: "TP-SLL",
        nama: "Singly Linked List",
        alasan:
          "Doubly Linked List memperluas rantai satu arah SLL dengan menambahkan pointer balik prev pada setiap node.",
      },
    ],
    posisiPeta:
      "Mengembangkan Singly Linked List dari penelusuran satu arah menjadi dua arah dengan konsekuensi pemeliharaan simetri tautan.",
  },
  "TP-CLL": {
    kode: "TP-CLL",
    nomorUrut: "1.3",
    peranPedagogis: "Pengembangan",
    kompetensiRingkas:
      "Mempertahankan aturan melingkar tail.next == head dan menyusun penelusuran do-while tanpa infinite loop.",
    tujuanPembelajaran: [
      "Membedakan kondisi akhir rantai pada Circular Linked List (tail.next == head) dengan Linked List non-melingkar (tail.next == null).",
      "Menjelaskan mengapa perulangan while (current != null) menyebabkan infinite loop pada CLL dan mengapa pola do-while dibutuhkan.",
      "Menelusuri pembaruan pointer pada addFirst(), addLast(), dan removeFirst() termasuk kasus satu node yang menunjuk dirinya sendiri.",
      "Mengimplementasikan operasi Circular Linked List di Java dengan menjaga aturan tail.next == head tetap konsisten.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Ketiadaan penanda null pada rantai melingkar memerlukan ketelitian melacak alamat referensi head dan tail.",
    prasyaratTopik: [
      {
        kode: "TP-SLL",
        nama: "Singly Linked List",
        alasan:
          "Circular Linked List memodifikasi ujung belakang SLL sehingga pemahaman dasar head, tail, dan traversal SLL perlu dikuasai lebih dulu.",
      },
    ],
    posisiPeta:
      "Mengembangkan Singly Linked List untuk skenario akses bergilir (round-robin) dengan mengganti ujung null menjadi sambungan melingkar.",
  },

  // =========================================================================
  // KELOMPOK 2: QUEUE
  // =========================================================================
  "TP-QUE": {
    kode: "TP-QUE",
    nomorUrut: "2.1",
    peranPedagogis: "Fondasi",
    kompetensiRingkas:
      "Menerapkan aturan FIFO melingkar berbasis array menggunakan indeks front, rear, size, dan operator modulo.",
    tujuanPembelajaran: [
      "Menjelaskan prinsip FIFO (First In, First Out) serta alasan pemisahan ujung masuk (rear) dan ujung keluar (front).",
      "Menganalisis mengapa operator modulo (% kapasitas) mencegah pemborosan slot depan pada array biasa.",
      "Menelusuri pergerakan indeks front, rear, dan size pada operasi enqueue(), dequeue(), dan peek() termasuk kondisi kosong serta penuh.",
      "Mengimplementasikan Circular Array Queue di Java dengan pemeriksaan batas overflow dan underflow.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [],
    posisiPeta:
      "Dapat dipelajari mandiri sebagai fondasi antrean FIFO berbasis array; menjadi bekal langsung untuk Priority Queue dan penelusuran BFS pada Graph.",
  },
  "TP-PQ": {
    kode: "TP-PQ",
    nomorUrut: "2.2",
    peranPedagogis: "Integrasi Konsep",
    kompetensiRingkas:
      "Menggabungkan konsep antrean keluar-depan dengan penyisipan node terurut berdasarkan nilai prioritas (prn).",
    tujuanPembelajaran: [
      "Membedakan aturan urutan layanan pada Priority Queue berbasis tingkat urgensi (prn) dengan Queue FIFO biasa.",
      "Menjelaskan konsekuensi pemilihan Linked List terurut: enqueue() berjalan hingga O(n) agar dequeue() dan peek() tetap O(1).",
      "Menelusuri penyisipan node PQNode pada posisi depan, tengah, maupun belakang sambil menjaga stabilitas urutan untuk prioritas setara.",
      "Mengimplementasikan penyisipan terurut dan pengambilan prioritas tertinggi ke dalam kode Java.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Priority Queue pada modul ini menggunakan PQNode dan pointer next untuk menyisipkan elemen di tengah rantai.",
    prasyaratTopik: [
      {
        kode: "TP-QUE",
        nama: "Queue",
        alasan:
          "Priority Queue memperluas mekanisme antrean keluar dari ujung depan dengan menambahkan kriteria prioritas.",
      },
      {
        kode: "TP-SLL",
        nama: "Singly Linked List",
        alasan:
          "Penyisipan terurut pada modul ini menyambungkan pointer next di antara node-node PQNode.",
      },
    ],
    posisiPeta:
      "Mengintegrasikan konsep antrean (Queue) dengan penautan node terurut (Linked List), serta membuka jalan perbandingan kinerja terhadap Max-Heap.",
  },

  // =========================================================================
  // KELOMPOK 3: STACK
  // =========================================================================
  "TP-STKA": {
    kode: "TP-STKA",
    nomorUrut: "3.1",
    peranPedagogis: "Fondasi",
    kompetensiRingkas:
      "Menerapkan prinsip LIFO berbasis array melalui indeks top (-1 saat kosong) beserta penanganan penuh dan kosong.",
    tujuanPembelajaran: [
      "Menjelaskan prinsip LIFO (Last In, First Out) dan membedakannya dengan prinsip FIFO pada Queue.",
      "Menjelaskan alasan inisialisasi top = -1 pada array berindeks 0 serta peran pemeriksaan isEmpty() dan isFull().",
      "Menelusuri perubahan isi array data[] dan posisi indeks top pada operasi push(), pop(), dan peek().",
      "Mengimplementasikan Stack berbasis Array di Java dengan kompleksitas O(1) per operasi tanpa galat indeks.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [],
    posisiPeta:
      "Dapat dipelajari mandiri sebagai fondasi mekanisme LIFO; menjadi bekal untuk Stack Linked List, Infix/Postfix, dan penelusuran DFS.",
  },
  "TP-STKL": {
    kode: "TP-STKL",
    nomorUrut: "3.2",
    peranPedagogis: "Integrasi Konsep",
    kompetensiRingkas:
      "Menerapkan Stack dinamis berbasis Node dan pointer top tanpa batas kapasitas tetap array.",
    tujuanPembelajaran: [
      "Membandingkan kelebihan dan keterbatasan Stack berbasis Linked List (kapasitas dinamis, butuh ruang pointer) terhadap Stack berbasis Array.",
      "Menjelaskan alasan posisi pointer top diletakkan di ujung depan list agar push() dan pop() tetap berjalan dalam O(1).",
      "Menelusuri pembaruan pointer top dan atribut size pada operasi push(), pop(), dan peek().",
      "Mengimplementasikan Stack Linked List di Java dengan penanganan kondisi kosong (top == null).",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Stack Linked List memanfaatkan pembaruan referensi top dan node.next secara langsung di memori.",
    prasyaratTopik: [
      {
        kode: "TP-STKA",
        nama: "Stack Menggunakan Array",
        alasan:
          "Memahami kontrak perilaku LIFO (push, pop, peek) lebih dulu memudahkan fokus pada perubahan bentuk penyimpanan memori.",
      },
      {
        kode: "TP-SLL",
        nama: "Singly Linked List",
        alasan:
          "Operasi push() dan pop() pada Stack Linked List menerapkan mekanisme penautan ujung depan seperti addFirst() dan removeFirst().",
      },
    ],
    posisiPeta:
      "Mengintegrasikan prinsip LIFO milik Stack dengan bentuk penyimpanan node dinamis milik Singly Linked List.",
  },
  "TP-PFX": {
    kode: "TP-PFX",
    nomorUrut: "3.3",
    peranPedagogis: "Mekanisme Baru",
    kompetensiRingkas:
      "Mengonversi ekspresi Infix ke Postfix berdasarkan prioritas operator dan mengevaluasi Postfix memakai Stack.",
    tujuanPembelajaran: [
      "Membedakan notasi Infix dan Postfix serta menjelaskan mengapa Postfix menghilangkan kebutuhan tanda kurung saat dievaluasi mesin.",
      "Menganalisis aturan prioritas operator dan tanda kurung dalam proses konversi Infix ke Postfix menggunakan Stack operator.",
      "Menelusuri evaluasi ekspresi Postfix dengan urutan pop yang tepat (pop pertama sebagai operand kanan, pop kedua sebagai operand kiri).",
      "Mengimplementasikan fungsi konversi atau evaluasi Postfix berbasis Stack ke dalam kode Java.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-STKA",
        nama: "Stack Menggunakan Array",
        alasan:
          "Algoritma konversi dan evaluasi Postfix bergantung langsung pada operasi push, pop, dan peek milik Stack.",
      },
    ],
    posisiPeta:
      "Memperkenalkan penerapan algoritmik Stack untuk menyelesaikan masalah urutan prioritas ekspresi matematika.",
  },

  // =========================================================================
  // KELOMPOK 4: TREE
  // =========================================================================
  "TP-BT": {
    kode: "TP-BT",
    nomorUrut: "4.1",
    peranPedagogis: "Fondasi",
    kompetensiRingkas:
      "Mengidentifikasi struktur percabangan TreeNode (left, right) dan menelusuri pohon lewat Preorder, Inorder, serta Postorder.",
    tujuanPembelajaran: [
      "Mengidentifikasi komponen struktur pohon biner (root, parent, child, leaf, dan subtree) pada kelas TreeNode.",
      "Membedakan struktur bertingkat Binary Tree dengan struktur linear seperti Linked List serta dampaknya pada cara penelusuran.",
      "Menelusuri urutan kunjungan simpul menggunakan traversal Preorder, Inorder, dan Postorder secara rekursif.",
      "Mengimplementasikan fungsi traversal atau perhitungan properti pohon biner di Java dengan kasus dasar node == null.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Setiap TreeNode menghubungkan cabang kiri dan kanan lewat dua referensi objek (left dan right).",
    prasyaratTopik: [],
    posisiPeta:
      "Menjadi fondasi seluruh kelompok Tree: bercabang ke jalur pohon rapat berbasis array (CBT -> Heap) dan jalur pencarian terurut (BST -> AVL).",
  },
  "TP-CBT": {
    kode: "TP-CBT",
    nomorUrut: "4.2",
    peranPedagogis: "Mekanisme Baru",
    kompetensiRingkas:
      "Memetakan pohon biner rapat kiri-ke-kanan ke dalam array satu dimensi lewat rumus indeks anak dan induk.",
    tujuanPembelajaran: [
      "Membedakan Complete Binary Tree dengan Binary Tree umum berdasarkan syarat pengisian rapat dari kiri ke kanan.",
      "Menjelaskan alasan CBT dapat disimpan di dalam array tanpa pointer left dan right serta dampaknya terhadap efisiensi memori.",
      "Menghitung posisi indeks anak kiri (2*i + 1), anak kanan (2*i + 2), dan induk ((i - 1) / 2) secara akurat.",
      "Menerapkan pemetaan dan penyisipan level-order Complete Binary Tree berbasis array di Java.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-BT",
        nama: "Binary Tree",
        alasan:
          "Complete Binary Tree adalah bentuk khusus Binary Tree dengan batasan kepadatan tingkat agar dapat dipetakan ke array.",
      },
    ],
    posisiPeta:
      "Memperkenalkan bentuk penyimpanan pohon berbasis array yang menjadi prasyarat langsung bagi struktur Max-Heap.",
  },
  "TP-HEAP": {
    kode: "TP-HEAP",
    nomorUrut: "4.3",
    peranPedagogis: "Pengembangan",
    kompetensiRingkas:
      "Menjaga sifat Max-Heap (parent >= child) melalui mekanisme heapify-up saat insert dan heapify-down saat extractMax.",
    tujuanPembelajaran: [
      "Menjelaskan dua syarat wajib Max-Heap (struktur Complete Binary Tree dan sifat urutan parent >= child) serta posisinya pada heap[0].",
      "Membandingkan efisiensi Max-Heap (O(log n) untuk insert dan extractMax) terhadap Priority Queue berbasis Linked List terurut.",
      "Menelusuri proses pertukaran indeks pada heapify-up (sift-up) saat penyisipan dan heapify-down (sift-down) saat penghapusan puncak.",
      "Mengimplementasikan operasi insert atau extractMax Max-Heap berbasis array di Java.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-CBT",
        nama: "Complete Binary Tree",
        alasan:
          "Max-Heap menggunakan rumus indeks anak dan induk milik Complete Binary Tree untuk memindahkan elemen ke atas maupun ke bawah.",
      },
    ],
    posisiPeta:
      "Mengembangkan Complete Binary Tree menjadi struktur prioritas berkinerja O(log n) yang sangat efisien untuk akses nilai maksimum.",
  },
  "TP-BST": {
    kode: "TP-BST",
    nomorUrut: "4.4",
    peranPedagogis: "Pengembangan",
    kompetensiRingkas:
      "Menerapkan aturan kiri < induk < kanan pada pencarian, penyisipan, dan penghapusan (termasuk Inorder Successor).",
    tujuanPembelajaran: [
      "Menjelaskan aturan pengurutan Binary Search Tree dan mengapa traversal Inorder pada BST selalu menghasilkan data terurut menaik.",
      "Menganalisis perbandingan pencarian BST pada pohon seimbang O(log n) terhadap pohon miring O(n).",
      "Menelusuri operasi search(), insert(), serta tiga kasus delete() (daun, satu anak, dan dua anak menggunakan Inorder Successor).",
      "Mengimplementasikan operasi pencarian, penyisipan, atau penghapusan BST ke dalam kode Java.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Operasi BST mengubah sambungan pointer left dan right pada subpohon secara rekursif maupun iteratif.",
    prasyaratTopik: [
      {
        kode: "TP-BT",
        nama: "Binary Tree",
        alasan:
          "BST dibangun langsung di atas struktur TreeNode dan traversal milik Binary Tree dengan menambahkan aturan pengurutan nilai.",
      },
    ],
    posisiPeta:
      "Mengembangkan Binary Tree menjadi struktur pencarian terurut sekaligus memperlihatkan masalah pohon miring yang diselesaikan oleh AVL Tree.",
  },
  "TP-AVL": {
    kode: "TP-AVL",
    nomorUrut: "4.5",
    peranPedagogis: "Integrasi Konsep",
    kompetensiRingkas:
      "Menghitung height dan Balance Factor serta memulihkan keseimbangan BST lewat rotasi LL, RR, LR, dan RL.",
    tujuanPembelajaran: [
      "Menjelaskan alasan AVL Tree diperlukan untuk mengatasi penurunan kinerja O(n) pada BST yang miring akibat masukan terurut.",
      "Menghitung tinggi simpul (height) dan Balance Factor (height(left) - height(right)) untuk mendeteksi ketidakseimbangan (|BF| > 1).",
      "Membedakan empat pola ketidakseimbangan (LL, RR, LR, RL) dan menelusuri perubahan pointer pada rotasi tunggal maupun ganda.",
      "Mengimplementasikan pembaruan tinggi dan rotasi keseimbangan AVL Tree di Java tanpa melanggar aturan BST.",
    ],
    butuhPemanasanPointer: true,
    alasanPemanasanPointer:
      "Rotasi AVL memindahkan ulang beberapa referensi anak (left/right) secara simultan sambil memperbarui atribut height.",
    prasyaratTopik: [
      {
        kode: "TP-BST",
        nama: "Binary Search Tree",
        alasan:
          "AVL Tree mempertahankan seluruh aturan pengurutan BST sambil menambahkan mekanisme rotasi penyeimbang tinggi.",
      },
    ],
    posisiPeta:
      "Puncak kelompok Tree yang mengintegrasikan pengurutan BST dengan jaminan keseimbangan tinggi O(log n) pada kasus terburuk.",
  },

  // =========================================================================
  // KELOMPOK 5: GRAPH
  // =========================================================================
  "TP-ADJM": {
    kode: "TP-ADJM",
    nomorUrut: "5.1",
    peranPedagogis: "Fondasi",
    kompetensiRingkas:
      "Merepresentasikan Graph dengan matriks V x V untuk pengecekan sisi O(1) dan penghitungan derajat simpul.",
    tujuanPembelajaran: [
      "Mengidentifikasi konsep simpul (vertex), sisi (edge), arah sisi, dan derajat simpul (degree) pada struktur Graph.",
      "Menjelaskan bentuk penyimpanan Adjacency Matrix berukuran V x V beserta sifat simetrisnya pada graf tidak berarah.",
      "Membandingkan trade-off Adjacency Matrix (cek sisi O(1), memori O(V^2)) terhadap kebutuhan ruang graf jarang.",
      "Mengimplementasikan penambahan sisi, pengecekan ketetanggaan, dan penghitungan derajat pada array 2D Java.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [],
    posisiPeta:
      "Dapat dipelajari mandiri sebagai fondasi bentuk penyimpanan Graph berbasis array 2D untuk memahami struktur keterhubungan simpul.",
  },
  "TP-ADJL": {
    kode: "TP-ADJL",
    nomorUrut: "5.2",
    peranPedagogis: "Mekanisme Baru",
    kompetensiRingkas:
      "Merepresentasikan graf jarang secara hemat memori O(V + E) menggunakan daftar tetangga per simpul.",
    tujuanPembelajaran: [
      "Membedakan bentuk penyimpanan Adjacency List dengan Adjacency Matrix dari sisi struktur penyimpanan, memori O(V + E), dan biaya iterasi tetangga.",
      "Menjelaskan alasan Adjacency List menjadi pilihan utama untuk graf jarang dan algoritma penelusuran BFS/DFS.",
      "Menelusuri perubahan daftar tetangga adj[u] saat menambah sisi pada graf tidak berarah maupun berarah.",
      "Mengimplementasikan operasi dasar Adjacency List di Java untuk membaca tetangga dan menghitung derajat simpul.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-ADJM",
        nama: "Adjacency Matrix",
        alasan:
          "Mengenal terminologi vertex, edge, dan derajat simpul terlebih dahulu memudahkan perbandingan langsung dengan Adjacency List.",
      },
    ],
    posisiPeta:
      "Memperkenalkan bentuk penyimpanan hemat memori O(V + E) yang langsung dipakai sebagai masukan penelusuran BFS dan DFS.",
  },
  "TP-BFS": {
    kode: "TP-BFS",
    nomorUrut: "5.3",
    peranPedagogis: "Integrasi Konsep",
    kompetensiRingkas:
      "Menelusuri Graph lapis demi lapis memakai Queue (FIFO) dan array visited[] untuk menjamin jarak minimum tak berbobot.",
    tujuanPembelajaran: [
      "Menjelaskan alasan BFS memakai Queue (FIFO) untuk mengunjungi simpul berdasarkan lapisan jarak dari simpul awal.",
      "Menganalisis mengapa penandaan visited[tetangga] = true wajib dilakukan saat enqueue dan bukan saat dequeue.",
      "Menelusuri isi Queue, array visited[], dan urutan kunjungan BFS pada graf yang memiliki cabang maupun siklus.",
      "Mengimplementasikan algoritma BFS pada bentuk penyimpanan Graph di Java dengan kompleksitas O(V + E).",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-ADJL",
        nama: "Adjacency List",
        alasan:
          "BFS menelusuri daftar tetangga tiap simpul dari bentuk penyimpanan Graph dalam waktu O(V + E).",
      },
      {
        kode: "TP-QUE",
        nama: "Queue",
        alasan:
          "Urutan melebar lapis demi lapis pada BFS dikendalikan langsung oleh sifat FIFO milik Queue.",
      },
    ],
    posisiPeta:
      "Mengintegrasikan bentuk penyimpanan Graph (Adjacency List) dengan struktur bantu Queue untuk penelusuran melebar dan jarak minimum tak berbobot.",
  },
  "TP-DFS": {
    kode: "TP-DFS",
    nomorUrut: "5.4",
    peranPedagogis: "Integrasi Konsep",
    kompetensiRingkas:
      "Menelusuri Graph sedalam mungkin lewat rekursi atau Stack (LIFO) dengan backtracking dan penanda visited[].",
    tujuanPembelajaran: [
      "Membedakan pola penelusuran mendalam DFS (LIFO / rekursi) dengan pola penelusuran melebar BFS (FIFO) beserta implikasinya.",
      "Menjelaskan mekanisme backtracking saat seluruh tetangga simpul aktif telah berstatus visited == true.",
      "Menelusuri urutan pemanggilan rekursif atau isi Stack serta status array visited[] pada graf bersiklus.",
      "Mengimplementasikan penelusuran DFS di Java secara rekursif atau iteratif dengan pencegahan siklus.",
    ],
    butuhPemanasanPointer: false,
    prasyaratTopik: [
      {
        kode: "TP-ADJL",
        nama: "Adjacency List",
        alasan:
          "DFS memeriksa tetangga tiap simpul dari bentuk penyimpanan Graph untuk masuk ke cabang berikutnya.",
      },
      {
        kode: "TP-STKA",
        nama: "Stack Menggunakan Array",
        alasan:
          "Mekanisme mundur (backtracking) pada DFS mengikuti prinsip LIFO milik Stack (baik langsung maupun call stack rekursi).",
      },
    ],
    posisiPeta:
      "Mengintegrasikan bentuk penyimpanan Graph dengan prinsip LIFO Stack untuk penelusuran mendalam, backtracking, dan deteksi siklus.",
  },
};

export function ambilProfilPedagogiTopik(kodeTopik: string): ProfilPedagogiTopik | null {
  return PETA_PEDAGOGI_TOPIK[kodeTopik] || null;
}

/**
 * Estimasi durasi belajar berbasis jumlah langkah nyata:
 * 3 menit Pengantar Materi + 5 menit per operasi inti (materi + simulasi + 3 soal) + 10 menit Uji Akhir 6 Tahap.
 */
export function hitungEstimasiDurasiMenit(jumlahOperasi: number): number {
  return 3 + jumlahOperasi * 5 + 10;
}
