/**
 * Konten Pengantar Materi Konseptual untuk seluruh 5 kelompok dan 17 topik Metacodeon.
 * Disusun dengan pendekatan Sebab-Akibat sebagai pola utama dan Komparatif-Kontradiktif
 * sebagai pendukung, dalam bahasa Indonesia baku (EYD V, KBBI) yang komunikatif.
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
      "Linked List menyimpan sekumpulan data dalam unit terpisah bernama `Node` yang saling terhubung melalui pointer. Mengapa pointer diperlukan? Karena sistem memori tidak mewajibkan setiap `Node` berada pada alamat memori yang berdekatan. Akibatnya, tiap `Node` menyimpan dua bagian utama, yaitu nilai `data` dan referensi menuju `Node` lain, agar urutan antardata tetap terjaga. Jika referensi suatu `Node` bernilai `null`, artinya tidak ada lagi `Node` lanjutan yang terhubung dari arah tersebut.",
      "Mekanisme penautan berbasis referensi ini membuat ukuran Linked List dapat bertambah atau berkurang selama program berjalan. Saat elemen baru disisipkan atau dihapus, program cukup mengubah arah beberapa pointer tanpa menggeser elemen lain di memori. Di dalam kode Java, konsep tersebut diterjemahkan ke dalam kelas `Node` yang menyimpan atribut referensi bertipe kelas itu sendiri, lalu dikelola oleh atribut penunjuk seperti `head` dan `tail`.",
    ],
    analogiSingkat:
      "Pada sistem pemutar daftar putar atau antrean tugas dinamis, setiap entri menyimpan informasi item sekaligus alamat entri berikutnya. Karena hubungan antaritem ditentukan oleh alamat tersebut, penambahan atau penghapusan entri baru cukup memperbarui sambungan tanpa memindahkan seluruh data.",
    perbandinganSingkat:
      "Array dan Linked List sama-sama digunakan untuk menyimpan kumpulan data secara linear, tetapi mekanisme penyimpanannya berbeda. Array menempatkan elemen secara berurutan di memori sehingga mendukung akses langsung berbasis indeks dalam `O(1)`, sedangkan Linked List menyambungkan node melalui pointer sehingga akses elemen ke-k memerlukan penelusuran berurutan `O(n)`. Sebaliknya, penyisipan atau penghapusan pada array sering memaksa pergeseran elemen, sementara Linked List dapat melakukannya dalam `O(1)` apabila posisi pointer sudah diketahui.",
  },
  QUE: {
    kode: "QUE",
    judul: "Apa itu Queue (Antrean)?",
    paragraf: [
      "Queue adalah struktur data linear yang mengatur urutan pemrosesan berdasarkan aturan FIFO (First In, First Out), yaitu elemen yang masuk lebih dahulu akan diproses dan keluar lebih dahulu. Mengapa pembatasan urutan ini diperlukan? Karena banyak proses komputasi menuntut keadilan urutan kedatangan agar permintaan awal tidak tertunda tanpa batas. Oleh karena itu, semua penambahan data diarahkan ke ujung belakang (`rear`), sedangkan pengambilan data hanya dilakukan dari ujung depan (`front`).",
      "Ketika operasi `enqueue()` dijalankan, data baru ditempatkan pada posisi `rear` sehingga panjang antrean bertambah satu. Sebaliknya, operasi `dequeue()` mengambil elemen pada posisi `front` lalu menggeser penanda `front` ke elemen berikutnya. Dalam implementasi Java, kedua ujung tersebut dijaga ketat menggunakan indeks array atau pointer node agar tidak ada elemen di tengah yang dipotong secara sembarang.",
    ],
    analogiSingkat:
      "Pada server printer jaringan atau antrean permintaan layanan web, setiap dokumen yang dikirim lebih dulu harus diproses lebih dulu. Jika antrean tidak memakai aturan FIFO, dokumen yang baru masuk dapat menyerobot dan membuat dokumen lama menunggu terlalu lama.",
    perbandinganSingkat:
      "Queue dan Linked List umum sama-sama menyimpan elemen secara berurutan, tetapi kebebasan aksesnya berbeda. Linked List mengizinkan penambahan dan penghapusan di posisi mana pun, sedangkan Queue membatasi operasi hanya pada `rear` untuk masuk dan `front` untuk keluar. Pembatasan ini memang mengurangi fleksibilitas manipulasi di tengah, namun menjamin urutan kedatangan selalu konsisten sepanjang eksekusi program.",
  },
  STK: {
    kode: "STK",
    judul: "Apa itu Stack (Tumpukan)?",
    paragraf: [
      "Stack adalah struktur data linear yang bekerja dengan prinsip LIFO (Last In, First Out), artinya elemen yang terakhir dimasukkan akan menjadi elemen pertama yang dikeluarkan. Mengapa akses hanya dibuka di satu ujung bernama `top`? Karena banyak masalah pemrograman memerlukan pemrosesan mundur dari langkah paling baru ke langkah yang lebih lama. Akibatnya, baik operasi penambahan (`push`) maupun pengambilan (`pop`) selalu mengubah posisi `top` saja.",
      "Saat `push()` dipanggil, elemen baru diletakkan di puncak tumpukan sehingga elemen sebelumnya berada tepat di bawahnya. Ketika `pop()` dijalankan, elemen puncak dilepas dan elemen di bawahnya kembali menjadi `top` aktif. Di Java, mekanisme ini dapat dibangun menggunakan array dengan indeks `top` atau menggunakan Linked List dengan pointer `top`, tergantung kebutuhan kapasitasnya.",
    ],
    analogiSingkat:
      "Pada fitur Undo di editor teks atau mekanisme call stack saat program memanggil fungsi bersarang, aksi terakhir yang masuk harus dibatalkan atau diselesaikan lebih dulu. Karena kebutuhan urutan terbalik inilah Stack menyimpan setiap status baru tepat di puncak tumpukan.",
    perbandinganSingkat:
      "Stack dan Queue sama-sama membatasi titik akses struktur linear, tetapi arah keluarnya berlawanan. Queue mengeluarkan data paling lama melalui `front` (FIFO), sedangkan Stack mengeluarkan data paling baru melalui `top` (LIFO). Perbedaan arah ini membuat Queue cocok untuk penjadwalan giliran yang adil, sementara Stack lebih tepat untuk pelacakan riwayat, evaluasi ekspresi, dan backtracking.",
  },
  TREE: {
    kode: "TREE",
    judul: "Apa itu Tree (Pohon)?",
    paragraf: [
      "Tree adalah struktur data non-linear yang menyusun elemen secara hierarkis dari satu simpul puncak bernama `root` menuju simpul-simpul cabang (`child`) hingga simpul ujung tanpa anak (`leaf`). Mengapa data perlu disusun bercabang? Karena tidak semua relasi data berbentuk urutan datar, dan percabangan memungkinkan ruang pencarian dipersempit pada setiap tingkat. Konsekuensinya, jalur dari `root` ke setiap simpul di dalam pohon bersifat tunggal dan tidak membentuk siklus.",
      "Saat algoritma menelusuri Tree, pemrosesan bergerak dari induk ke anak secara berulang (sering kali melalui rekursi) mengikuti subpohon yang lebih kecil. Setiap simpul pada pohon biner di Java direpresentasikan oleh objek yang menyimpan nilai `key` serta referensi ke cabang `left` dan `right`, atau dipetakan ke dalam array apabila bentuk pohonnya rapat. Pemisahan cabang ini menjadi dasar berbagai struktur pencarian cepat dan antrean berprioritas.",
    ],
    analogiSingkat:
      "Pada sistem berkas komputer, satu direktori utama bercabang ke beberapa subfolder dan berkas di dalamnya tanpa membentuk jalur melingkar. Struktur bertingkat seperti ini memudahkan sistem menemukan lokasi berkas berdasarkan jalur cabangnya.",
    perbandinganSingkat:
      "Struktur linear seperti Linked List menempatkan setiap elemen dalam satu garis lurus, sedangkan Tree membagi elemen ke dalam cabang bertingkat. Pada struktur linear, pencarian data rata-rata memerlukan pemeriksaan berurutan hingga `O(n)`. Sebaliknya, pada Tree terurut yang seimbang, setiap perbandingan dapat mengeliminasi separuh cabang sehingga pencarian dapat ditekan menjadi `O(log n)`, meski pengelolaan struktur cabangnya lebih kompleks.",
  },
  GRAPH: {
    kode: "GRAPH",
    judul: "Apa itu Graph (Graf)?",
    paragraf: [
      "Graph adalah struktur data non-linear yang terdiri atas himpunan simpul (`vertex`) dan himpunan sisi penghubung (`edge`) yang menyatakan relasi antar-simpul. Mengapa Graph dibutuhkan di luar Tree? Karena relasi nyata seperti jaringan rute, keterhubungan server, atau ketergantungan tugas sering memiliki banyak jalur alternatif dan bahkan jalur melingkar (siklus). Oleh sebab itu, Graph tidak membatasi jumlah hubungan antar-simpul dan tidak mewajibkan keberadaan satu akar tunggal.",
      "Berdasarkan arah hubungannya, Graph dibedakan menjadi graf tidak berarah (sisi berlaku dua arah) dan graf berarah (sisi hanya berlaku dari simpul asal ke simpul tujuan). Karena keberadaan siklus dapat membuat penelusuran berputar tanpa henti, algoritma Graph seperti BFS dan DFS selalu memerlukan penanda `visited[]` untuk mencatat simpul yang sudah disinggahi. Di dalam kode Java, Graph umumnya direpresentasikan menggunakan Adjacency Matrix atau Adjacency List sesuai kepadatan sisinya.",
    ],
    analogiSingkat:
      "Pada sistem navigasi peta jalan atau jaringan komunikasi antarserver, satu lokasi dapat terhubung ke banyak lokasi lain melalui beberapa rute yang saling bersilangan. Karena jalur bisa bercabang dan kembali ke titik semula, pemodelannya membutuhkan Graph.",
    perbandinganSingkat:
      "Tree dan Graph sama-sama tersusun dari simpul dan sisi, tetapi aturan keterhubungannya berbeda. Tree merupakan kasus khusus Graph terhubung yang tidak memiliki siklus sehingga hanya ada satu jalur antar-simpul, sedangkan Graph bebas memuat siklus dan banyak jalur paralel. Fleksibilitas ini membuat Graph mampu memodelkan jaringan kompleks, namun menuntut mekanisme pencegahan kunjungan berulang saat penelusuran.",
  },
};

export const PENGANTAR_TOPIK: Record<string, PengantarTopikMateri> = {
  "TP-SLL": {
    kode: "TP-SLL",
    judul: "Apa itu Singly Linked List?",
    paragraf: [
      "Singly Linked List (SLL) adalah bentuk Linked List paling dasar dengan satu arah sambungan di setiap node, yaitu pointer `next`. Mengapa disebut satu arah? Karena setiap `Node` hanya menyimpan alamat node sesudahnya, sehingga penelusuran selalu bergerak maju dari `head` hingga mencapai `tail` yang nilai `next`-nya adalah `null`. Konsekuensinya, program tidak dapat melangkah mundur langsung dari sebuah node ke node sebelumnya tanpa menelusuri ulang dari `head`.",
      "Karena hanya menyimpan satu pointer per node, SLL menggunakan memori tambahan lebih kecil dibanding variasi dua arah dan sangat cepat saat menambah atau menghapus di awal list (`O(1)`). Namun, ketergantungan pada satu rantai pointer membuat urutan pembaruan referensi menjadi sangat krusial. Jika sambungan `next` diputus sebelum node berikutnya disimpan, sisa node di belakangnya akan kehilangan akses di memori.",
    ],
    analogiNyata:
      "Pada antrean pemutaran lagu mode maju atau log perintah berantai satu arah, program hanya perlu mengetahui item saat ini dan alamat item berikutnya. Jika ingin kembali ke item sebelumnya, program harus menelusuri ulang dari awal rantai.",
    komponenUtama: [
      {
        nama: "Node (data, next)",
        peran: "Menyimpan nilai elemen pada `data` dan alamat node sesudahnya pada `next`, sehingga urutan data tetap terhubung meski lokasi memorinya terpisah.",
      },
      {
        nama: "head",
        peran: "Menjadi titik masuk utama seluruh penelusuran; jika `head == null`, maka list dipastikan kosong.",
      },
      {
        nama: "tail",
        peran: "Menunjuk node paling akhir agar penambahan di belakang (`addLast`) dapat menyambung langsung dalam `O(1)` tanpa menelusuri seluruh list.",
      },
      {
        nama: "size",
        peran: "Mencatat jumlah node aktif pada setiap tambah dan hapus sehingga ukuran list terbaca dalam `O(1)` tanpa perulangan.",
      },
    ],
    kapanDipakai: [
      "Tepat digunakan saat operasi paling dominan adalah penambahan atau penghapusan di ujung depan (`addFirst`, `removeFirst`) dalam `O(1)` dengan penggunaan memori pointer seminimal mungkin.",
      "Kurang ideal jika program sering menghapus node terakhir (`removeLast`) atau membutuhkan penelusuran mundur, karena ketiadaan pointer `prev` memaksa penelusuran `O(n)` dari `head`.",
    ],
  },
  "TP-DLL": {
    kode: "TP-DLL",
    judul: "Apa itu Doubly Linked List?",
    paragraf: [
      "Doubly Linked List (DLL) memperluas Singly Linked List dengan menambahkan pointer kedua bernama `prev` pada setiap `Node2P`. Mengapa pointer `prev` ditambahkan? Karena pada SLL, penghapusan node terakhir (`removeLast`) memaksa program menelusuri dari `head` hanya untuk menemukan node sebelum `tail`. Dengan menyimpan alamat tetangga depan (`prev`) sekaligus tetangga belakang (`next`), program dapat bergerak dua arah dan langsung mengakses `tail.prev` dalam `O(1)`.",
      "Penambahan pointer `prev` membawa konsekuensi langsung pada implementasi kode Java. Setiap kali sebuah node disisipkan atau dihapus, program wajib memperbarui dua arah tautan secara simetris, yaitu `next` dari sisi kiri dan `prev` dari sisi kanan. Jika salah satu arah lupa diperbarui, penelusuran maju mungkin tampak benar, tetapi penelusuran mundur akan terputus atau mengarah ke node yang salah.",
    ],
    analogiNyata:
      "Pada riwayat navigasi peramban web (tombol Back dan Forward) atau navigasi halaman dokumen dua arah, setiap halaman perlu menyimpan tautan ke halaman sebelumnya sekaligus halaman sesudahnya agar perpindahan kedua arah berlangsung seketika.",
    komponenUtama: [
      {
        nama: "Node2P (data, next, prev)",
        peran: "Menyimpan `data` beserta dua pointer berlawanan (`next` ke belakang dan `prev` ke depan) agar navigasi dua arah dimungkinkan.",
      },
      {
        nama: "head & tail",
        peran: "Menjaga kedua ujung list dengan syarat batas `head.prev == null` dan `tail.next == null` saat list tidak kosong.",
      },
      {
        nama: "Invarian simetri tautan",
        peran: "Setiap kali `a.next = b`, maka `b.prev = a` harus terpenuhi; pelanggaran aturan ini merusak konsistensi arah mundur.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding SLL ketika aplikasi membutuhkan navigasi maju-mundur atau penghapusan dari ujung belakang (`removeLast`) dalam waktu konstan `O(1)`.",
      "Perlu dipertimbangkan kebutuhan memorinya karena setiap node membawa satu referensi tambahan (`prev`) dan logika pembaruan pointernya lebih banyak dibanding SLL.",
    ],
  },
  "TP-CLL": {
    kode: "TP-CLL",
    judul: "Apa itu Circular Linked List?",
    paragraf: [
      "Circular Linked List (CLL) adalah variasi Linked List yang menghubungkan pointer `next` milik node terakhir kembali ke node pertama (`tail.next == head`). Mengapa ujung belakang disambungkan kembali ke depan? Karena beberapa proses komputasi berjalan secara siklik dan harus kembali ke elemen awal secara otomatis tanpa perlu mengatur ulang pointer dari luar. Akibatnya, selama list tidak kosong, tidak ada satu pun node yang memiliki `next == null`.",
      "Ketiadaan penanda `null` ini mengubah cara penulisan perulangan di dalam kode Java. Jika traversal tetap memakai kondisi `while (current != null)`, program akan terjebak dalam perulangan tak terbatas (infinite loop). Oleh karena itu, penelusuran pada CLL menggunakan pola `do-while` yang memproses `head` satu kali terlebih dahulu lalu berhenti tepat ketika `current` kembali menunjuk `head`.",
    ],
    analogiNyata:
      "Pada penjadwalan CPU round-robin, setiap proses mendapat jatah waktu secara bergiliran; setelah proses terakhir selesai mendapat giliran, penjadwal otomatis kembali ke proses pertama tanpa memutus antrean.",
    komponenUtama: [
      {
        nama: "Invarian tail.next == head",
        peran: "Menjaga rantai selalu melingkar; setiap operasi tambah atau hapus di ujung list wajib memperbarui `tail.next` agar tetap mengarah ke `head`.",
      },
      {
        nama: "Kasus satu node",
        peran: "Ketika hanya terdapat satu node, `head == tail` dan `head.next == head` (menunjuk dirinya sendiri) agar sifat melingkar tetap sah.",
      },
      {
        nama: "Perulangan do-while",
        peran: "Menjamin `head` dibaca terlebih dahulu sebelum kondisi berhenti `current != head` dievaluasi, sehingga traversal tidak berhenti terlalu awal.",
      },
    ],
    kapanDipakai: [
      "Cocok untuk sistem bergilir (round-robin), daftar putar berulang otomatis, atau buffer melingkar dinamis yang terus berputar dari akhir kembali ke awal.",
      "Kurang disarankan jika data memang memiliki akhir yang tegas, karena pengecekan batas perulangan pada CLL lebih rentan menyebabkan infinite loop bila kondisi berhenti salah ditulis.",
    ],
  },
  "TP-QUE": {
    kode: "TP-QUE",
    judul: "Apa itu Circular Array Queue?",
    paragraf: [
      "Circular Array Queue mengimplementasikan antrean FIFO di atas array berukuran tetap dengan memanfaatkan operasi modulo (`% kapasitas`) untuk menggeser indeks `front` dan `rear`. Mengapa operasi modulo diperlukan? Pada array linear biasa, indeks `rear` akan cepat mentok di ujung array meskipun slot di bagian depan sudah kosong akibat berkali-kali `dequeue()`. Dengan rumus `(indeks + 1) % kapasitas`, indeks otomatis melingkar kembali ke posisi `0` selama masih ada ruang kosong.",
      "Mekanisme melingkar ini membuat operasi `enqueue()` dan `dequeue()` sama-sama berjalan dalam waktu `O(1)` tanpa perlu menggeser seluruh elemen array ke kiri setiap kali data keluar. Dalam implementasi Java, atribut `size` disimpan berdampingan dengan `front` dan `rear` agar program dapat membedakan secara pasti antara kondisi antrean kosong (`size == 0`) dan kondisi antrean penuh (`size == kapasitas`).",
    ],
    analogiNyata:
      "Pada buffer data streaming audio atau paket jaringan berkapasitas tetap, slot memori di bagian awal yang datanya sudah selesai dibaca langsung dipakai ulang untuk menampung paket baru yang datang berikutnya.",
    komponenUtama: [
      {
        nama: "front",
        peran: "Menyimpan indeks elemen terdepan yang akan diambil pada pemanggilan `dequeue()` berikutnya.",
      },
      {
        nama: "rear",
        peran: "Menyimpan indeks posisi masuk elemen baru; bergeser maju dengan rumus `(rear + 1) % kapasitas` agar tidak melampaui batas array.",
      },
      {
        nama: "size & kapasitas",
        peran: "Menghilangkan ambiguitas saat `front == rear`, karena kondisi kosong (`size == 0`) dan penuh (`size == kapasitas`) dibedakan langsung oleh `size`.",
      },
    ],
    kapanDipakai: [
      "Tepat digunakan saat batas maksimum antrean sudah diketahui sejak awal dan dibutuhkan kinerja `O(1)` yang stabil tanpa biaya alokasi objek `Node` baru.",
      "Memiliki keterbatasan kapasitas tetap dibanding Queue berbasis Linked List, sehingga penambahan baru akan ditolak (overflow) ketika `size == kapasitas`.",
    ],
  },
  "TP-PQ": {
    kode: "TP-PQ",
    judul: "Apa itu Priority Queue?",
    paragraf: [
      "Priority Queue adalah variasi antrean di mana setiap elemen membawa nilai tingkat kepentingan (`prn`) selain datanya (`inf`). Mengapa aturan FIFO murni tidak selalu cukup? Karena pada banyak sistem, tugas darurat harus ditangani lebih dahulu meskipun datang belakangan. Pada konvensi materi ini, angka `prn` yang lebih kecil menandakan prioritas yang lebih tinggi (lebih mendesak).",
      "Pada implementasi berbasis Linked List terurut, pekerjaan penyortiran dilakukan tepat saat `enqueue()` dengan menyisipkan node baru di posisi yang sesuai urutan `prn`-nya. Konsekuensinya, `enqueue()` dapat memakan waktu hingga `O(n)` karena perlu mencari posisi sisip, tetapi `head` selalu memegang elemen paling mendesak sehingga `dequeue()` dan `peek()` dapat selesai seketika dalam `O(1)`. Apabila dua elemen memiliki `prn` sama, elemen baru diletakkan setelah elemen lama agar urutan kedatangannya tetap adil (stabil).",
    ],
    analogiNyata:
      "Pada sistem triase antrean layanan darurat atau penjadwalan paket penting di router jaringan, permintaan berkode prioritas 1 langsung diproses sebelum permintaan prioritas 3, sementara dua permintaan dengan prioritas sama tetap dilayani sesuai urutan datangnya.",
    komponenUtama: [
      {
        nama: "PQNode (inf, prn, next)",
        peran: "Menyimpan data (`inf`), angka prioritas (`prn`), dan pointer `next` untuk mempertahankan urutan prioritas antarnode.",
      },
      {
        nama: "head (prioritas tertinggi)",
        peran: "Selalu menunjuk node dengan nilai `prn` terkecil sehingga pengambilan elemen paling mendesak berjalan dalam `O(1)`.",
      },
      {
        nama: "Aturan penyisipan terurut",
        peran: "Membandingkan `prn` selama penelusuran (`current.next.prn <= baru.prn`) agar prioritas lebih tinggi maju ke depan dan prioritas setara tetap stabil.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding Queue FIFO biasa ketika urgensi tugas berbeda-beda, seperti penjadwalan sistem operasi atau algoritma pencarian jalur terpendek.",
      "Dibanding Priority Queue berbasis Heap (`O(log n)` untuk sisip dan hapus), implementasi Linked List terurut ini sederhana dan unggul pada `dequeue()` `O(1)`, tetapi lebih lambat saat `enqueue()` (`O(n)`) pada data berukuran sangat besar.",
    ],
  },
  "TP-STKA": {
    kode: "TP-STKA",
    judul: "Apa itu Stack Menggunakan Array?",
    paragraf: [
      "Stack berbasis Array menyimpan seluruh elemen tumpukan di dalam satu array `data[]` dengan satu indeks penanda puncak bernama `top`. Mengapa `top` diinisialisasi dengan `-1`? Karena indeks array Java dimulai dari `0`, sehingga nilai `-1` menandakan belum ada satu pun elemen yang tersimpan. Ketika elemen pertama dimasukkan lewat `push()`, `top` dinaikkan menjadi `0` lalu data ditulis ke `data[0]`.",
      "Karena indeks `top` langsung menunjukkan lokasi aktif di memori berurutan, operasi `push()`, `pop()`, dan `peek()` semuanya selesai dalam `O(1)` dengan akses memori yang cepat. Namun, ukuran array bersifat tetap sejak awal penciptaan. Akibatnya, program wajib memeriksa `isFull()` (`top == kapasitas - 1`) sebelum `push()` untuk mencegah overflow, serta `isEmpty()` (`top == -1`) sebelum `pop()` untuk mencegah underflow.",
    ],
    analogiNyata:
      "Pada riwayat Undo berkapasitas maksimum tetap atau pemrosesan tanda kurung berpasangan di parser, elemen baru selalu ditaruh di indeks tertinggi yang tersedia dan diambil kembali dari posisi puncak tersebut.",
    komponenUtama: [
      {
        nama: "data[]",
        peran: "Array berindeks `0` hingga `kapasitas - 1` yang menampung seluruh elemen tumpukan secara berdekatan di memori.",
      },
      {
        nama: "top",
        peran: "Penanda indeks puncak aktif; bernilai `-1` saat kosong dan `kapasitas - 1` saat penuh.",
      },
      {
        nama: "Pemeriksaan batas (isEmpty & isFull)",
        peran: "Mencegah galat `ArrayIndexOutOfBoundsException` ketika program mencoba mengakses indeks `-1` atau melampaui kapasitas array.",
      },
    ],
    kapanDipakai: [
      "Tepat digunakan saat batas maksimum tumpukan sudah dapat diperkirakan dan aplikasi mengutamakan efisiensi memori tanpa overhead pointer per elemen.",
      "Kurang fleksibel dibanding Stack Linked List jika jumlah elemen sangat fluktuatif dan melebihi kapasitas awal array.",
    ],
  },
  "TP-STKL": {
    kode: "TP-STKL",
    judul: "Apa itu Stack Menggunakan Linked List?",
    paragraf: [
      "Stack berbasis Linked List menerapkan aturan LIFO yang sama dengan Stack Array, tetapi menyimpan setiap elemen di dalam objek `Node` yang terhubung oleh pointer `next`. Mengapa pointer `top` diposisikan di ujung depan list? Karena penyisipan dan penghapusan di ujung depan Linked List selalu berjalan dalam `O(1)` tanpa perlu menelusuri node di bawahnya. Saat `push()` dijalankan, node baru diarahkan ke `top` lama lalu `top` berpindah ke node baru tersebut.",
      "Dengan mekanisme berbasis node dinamis ini, tinggi tumpukan dapat bertambah selama memori heap masih tersedia, sehingga tidak ada kondisi kapasitas tetap seperti pada array. Di dalam implementasi Java, operasi `push()` identik dengan `addFirst()` dan `pop()` identik dengan `removeFirst()`, disertai pembaruan `size` agar tinggi tumpukan tetap terbaca dalam `O(1)`.",
    ],
    analogiNyata:
      "Pada pemanggilan fungsi rekursif atau pencatatan langkah navigasi yang kedalamannya tidak bisa ditentukan di awal, penggunaan node dinamis memungkinkan tumpukan tumbuh mengikuti kebutuhan program.",
    komponenUtama: [
      {
        nama: "Node (data, next)",
        peran: "Menyimpan satu elemen tumpukan sekaligus referensi `next` menuju elemen tepat di bawahnya.",
      },
      {
        nama: "top",
        peran: "Pointer penunjuk puncak tumpukan; bernilai `null` ketika tidak ada elemen di dalam stack.",
      },
      {
        nama: "size",
        peran: "Menjaga hitungan jumlah node aktif sehingga informasi tinggi stack tersedia langsung dalam `O(1)`.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding Stack Array apabila ukuran maksimum tumpukan tidak diketahui di awal dan risiko array penuh ingin dihindari.",
      "Sebagai konsekuensinya, setiap elemen membutuhkan memori ekstra untuk menyimpan objek `Node` beserta pointer `next` dibanding array biasa.",
    ],
  },
  "TP-PFX": {
    kode: "TP-PFX",
    judul: "Apa itu Notasi Infix dan Postfix?",
    paragraf: [
      "Notasi Infix meletakkan operator di antara dua operand, seperti `3 + 4 * 2`. Meskipun mudah dibaca manusia, notasi ini menimbulkan ambiguitas bagi mesin jika tidak dilengkapi aturan prioritas operator dan tanda kurung. Untuk menghilangkan ambiguitas tersebut, notasi Postfix (Reverse Polish Notation) menempatkan operator tepat setelah operand-nya, misalnya `3 4 2 * +`.",
      "Mengapa notasi Postfix jauh lebih mudah dievaluasi oleh komputer? Karena urutan perhitungannya sudah tersusun tegas dari kiri ke kanan tanpa memerlukan tanda kurung lagi. Saat melakukan konversi Infix ke Postfix, Stack dipakai untuk menahan operator sementara berdasarkan tingkat prioritasnya. Sebaliknya, saat mengevaluasi Postfix, Stack dipakai untuk menyimpan angka operand; begitu simbol operator terbaca, dua angka teratas di-pop (pop pertama sebagai operand kanan `b`, pop kedua sebagai operand kiri `a`), dihitung, lalu hasilnya di-push kembali.",
    ],
    analogiNyata:
      "Pada mesin kalkulator ekspresi, kompilator bahasa pemrograman, dan evaluator rumus spreadsheet, ekspresi Infix dari pengguna diubah dulu ke bentuk Postfix agar mesin dapat menghitungnya dalam satu lintasan linear menggunakan Stack.",
    komponenUtama: [
      {
        nama: "Prioritas operator",
        peran: "Menentukan operator mana yang harus dikeluarkan lebih dulu dari Stack saat konversi: `^` tertinggi, lalu `*` dan `/`, kemudian `+` dan `-`.",
      },
      {
        nama: "Stack operator (konversi)",
        peran: "Menunda penulisan operator berprioritas lebih rendah sampai operator berprioritas lebih tinggi atau isi tanda kurung selesai diproses.",
      },
      {
        nama: "Urutan pop operand (evaluasi)",
        peran: "Karena Stack bersifat LIFO, hasil `pop()` pertama adalah operand kanan (`b`) dan `pop()` kedua adalah operand kiri (`a`); tertukarnya urutan ini menghasilkan nilai salah pada `-` dan `/`.",
      },
    ],
    kapanDipakai: [
      "Digunakan pada pembangunan parser rumus matematika, kalkulator ilmiah, dan tahap analisis ekspresi dalam kompilator.",
      "Memperlihatkan mengapa struktur data Stack berperan langsung menyelesaikan masalah urutan prioritas yang sulit ditangani dengan pembacaan linear biasa tanpa memori bantu.",
    ],
  },
  "TP-BT": {
    kode: "TP-BT",
    judul: "Apa itu Binary Tree?",
    paragraf: [
      "Binary Tree adalah struktur pohon di mana setiap simpul (`TreeNode`) memiliki paling banyak dua cabang anak, yaitu anak kiri (`left`) dan anak kanan (`right`). Mengapa jumlah anak dibatasi maksimal dua? Pembatasan ini membuat representasi setiap simpul di memori menjadi seragam (cukup dua pointer tetap) dan menyederhanakan perancangan algoritma penelusuran maupun struktur lanjutan seperti BST, Heap, dan AVL Tree.",
      "Karena tidak memiliki aturan pengurutan nilai tertentu, cara membaca seluruh isi Binary Tree bergantung pada urutan kunjungannya (traversal). Traversal Preorder mengunjungi akar sebelum anak-anaknya, Inorder mengunjungi akar di antara anak kiri dan kanan, sedangkan Postorder mengunjungi akar setelah kedua subpohon selesai diproses. Di dalam kode Java, sifat pohon yang terdiri atas subpohon serupa membuat ketiga traversal tersebut alami ditulis secara rekursif dengan kondisi dasar `node == null`.",
    ],
    analogiNyata:
      "Pada pohon ekspresi matematika (operator sebagai induk dan operand sebagai anak kiri-kanan) atau pohon keputusan biner Ya/Tidak, setiap titik percabangan memecah proses menjadi paling banyak dua jalur lanjutan.",
    komponenUtama: [
      {
        nama: "TreeNode (key, left, right)",
        peran: "Menyimpan data simpul pada `key` serta dua pointer cabang `left` dan `right` yang bernilai `null` jika anak tidak ada.",
      },
      {
        nama: "root",
        peran: "Menjadi simpul akar tempat setiap traversal dan pemeriksaan tinggi pohon dimulai.",
      },
      {
        nama: "Traversal Preorder, Inorder, Postorder",
        peran: "Menentukan urutan pemrosesan simpul sesuai kebutuhan, misalnya Preorder untuk menyalin struktur pohon dan Postorder untuk menghapus atau mengevaluasi dari bawah ke atas.",
      },
    ],
    kapanDipakai: [
      "Tepat digunakan saat data bercabang dua secara alami (seperti pohon ekspresi dan keputusan) serta menjadi fondasi struktural untuk BST, Complete Binary Tree, dan AVL Tree.",
      "Karena Binary Tree umum tidak memaksakan aturan urutan nilai, pencarian elemen tertentu tetap memerlukan penelusuran hingga `O(n)` simpul pada kasus terburuk.",
    ],
  },
  "TP-CBT": {
    kode: "TP-CBT",
    judul: "Apa itu Complete Binary Tree?",
    paragraf: [
      "Complete Binary Tree (CBT) adalah Binary Tree yang seluruh tingkatannya terisi penuh, kecuali kemungkinan tingkat paling bawah yang wajib diisi rapat dari kiri ke kanan tanpa celah kosong di tengah. Mengapa aturan pengisian rapat ini penting? Karena kepadatan struktur tersebut menjamin tinggi pohon tetap serendah mungkin (sekitar `log2(n)`) dan menghilangkan ruang kosong di antara simpul-simpulnya.",
      "Dampak terbesar dari sifat rapat ini terlihat pada cara implementasinya. Alih-alih membuat objek `TreeNode` dengan pointer `left` dan `right`, seluruh simpul CBT dapat disimpan langsung di dalam array satu dimensi! Posisi anak kiri, anak kanan, dan induk dari indeks `i` (basis 0) cukup dihitung memakai aritmetika indeks sederhana dalam `O(1)`.",
    ],
    analogiNyata:
      "Pada penyimpanan Heap berbasis array di memori komputer, setiap simpul baru selalu ditempatkan di slot indeks kosong paling kiri pada tingkat terbawah agar pemetaan indeks array tidak pernah berlubang.",
    komponenUtama: [
      {
        nama: "Anak kiri: 2 * i + 1",
        peran: "Menemukan indeks anak kiri dari simpul pada posisi `i` secara langsung dalam `O(1)` tanpa pointer `left`.",
      },
      {
        nama: "Anak kanan: 2 * i + 2",
        peran: "Menemukan indeks anak kanan dari simpul pada posisi `i` dalam `O(1)` selama hasilnya masih kurang dari `size`.",
      },
      {
        nama: "Induk: (i - 1) / 2",
        peran: "Memungkinkan lompatan naik langsung ke simpul induk untuk setiap `i > 0` menggunakan pembagian bilangan bulat.",
      },
    ],
    kapanDipakai: [
      "Menjadi syarat struktural wajib bagi penyimpanan Heap Tree berbasis array agar tidak ada ruang array yang terbuang sia-sia.",
      "Dibanding Binary Tree berbasis pointer, representasi array CBT lebih hemat memori untuk pohon padat, tetapi tidak efisien untuk pohon miring (skewed) yang banyak meninggalkan slot kosong.",
    ],
  },
  "TP-HEAP": {
    kode: "TP-HEAP",
    judul: "Apa itu Max-Heap Tree?",
    paragraf: [
      "Max-Heap adalah Complete Binary Tree yang memenuhi sifat urutan parsial: nilai setiap simpul induk selalu lebih besar atau sama dengan nilai kedua anaknya (`parent >= child`). Mengapa sifat ini berguna? Karena aturan tersebut memastikan elemen terbesar di seluruh kumpulan data selalu berada tepat di akar (`heap[0]`), sehingga dapat diakses dalam `O(1)` tanpa harus mengurutkan seluruh data terlebih dahulu.",
      "Setiap kali elemen baru ditambahkan di akhir array (`heap[size]`), sifat Max-Heap bisa terganggu apabila nilai baru lebih besar dari induknya. Oleh karena itu, algoritma menjalankan `heapify-up` (sift-up) dengan menukar elemen ke atas hingga posisinya sah. Sebaliknya, saat `extractMax()` mengambil `heap[0]`, elemen terakhir dipindahkan ke akar lalu diturunkan lewat `heapify-down` (sift-down) ke anak yang lebih besar agar aturan Max-Heap kembali pulih dalam `O(log n)`.",
    ],
    analogiNyata:
      "Pada penjadwalan tugas yang selalu membutuhkan pekerjaan bernilai prioritas tertinggi seketika, Max-Heap menjaga nilai maksimum tetap di puncak sambil memperbarui urutan secara efisien saat tugas baru masuk atau tugas puncak selesai.",
    komponenUtama: [
      {
        nama: "heap[0] (akar maksimum)",
        peran: "Selalu menyimpan nilai terbesar sehingga operasi `peekMax()` berjalan dalam `O(1)`.",
      },
      {
        nama: "Heapify-Up (Sift-Up)",
        peran: "Memulihkan aturan `parent >= child` setelah penyisipan di ujung array dengan membandingkan dan menukar ke arah induk.",
      },
      {
        nama: "Heapify-Down (Sift-Down)",
        peran: "Memulihkan aturan `parent >= child` setelah `extractMax()` dengan menukar simpul akar ke anak yang bernilai paling besar secara bertahap.",
      },
    ],
    kapanDipakai: [
      "Lebih efisien dibanding Linked List terurut untuk membangun Priority Queue berskala besar karena `insert` dan `extractMax` keduanya berjalan dalam `O(log n)`.",
      "Tidak cocok jika program sering mencari nilai acak di tengah data, karena Max-Heap hanya menjamin urutan antara induk dan anak, bukan urutan penuh kiri-ke-kanan seperti BST.",
    ],
  },
  "TP-BST": {
    kode: "TP-BST",
    judul: "Apa itu Binary Search Tree (BST)?",
    paragraf: [
      "Binary Search Tree (BST) adalah Binary Tree yang menerapkan aturan pengurutan pada setiap simpulnya: semua nilai di subpohon kiri harus lebih kecil dari nilai simpul induk, dan semua nilai di subpohon kanan harus lebih besar dari nilai simpul induk. Mengapa aturan ini diterapkan di setiap simpul, bukan hanya di akar? Karena jaminan tersebut memungkinkan algoritma pencarian menyingkirkan satu subpohon penuh pada setiap langkah perbandingan.",
      "Saat mencari atau menyisipkan sebuah `key`, program membandingkannya dengan simpul saat ini lalu langsung melangkah ke cabang kiri jika lebih kecil atau ke cabang kanan jika lebih besar. Akibatnya, pada pohon yang seimbang, pencarian berlangsung dalam `O(log n)`, dan traversal Inorder otomatis menghasilkan seluruh data terurut menaik. Namun, jika data masuk dalam keadaan sudah terurut, BST biasa dapat tumbuh miring menjadi satu garis sehingga kinerjanya menurun menjadi `O(n)`.",
    ],
    analogiNyata:
      "Pada proses pencarian entri di indeks data terurut, setiap kali nilai yang dicari dibandingkan dengan titik tengah, separuh wilayah pencarian yang tidak mungkin memuat target langsung diabaikan.",
    komponenUtama: [
      {
        nama: "Invarian kiri < induk < kanan",
        peran: "Aturan pengurutan yang berlaku rekursif pada setiap subpohon sehingga pencarian selalu terarah ke satu cabang saja.",
      },
      {
        nama: "Traversal Inorder",
        peran: "Mengunjungi kiri, induk, lalu kanan; karena invarian BST, hasilnya selalu terurut dari nilai terkecil ke terbesar.",
      },
      {
        nama: "Inorder Successor",
        peran: "Nilai terkecil di subpohon kanan yang menggantikan simpul beranak dua saat dihapus agar invarian BST tetap terjaga.",
      },
    ],
    kapanDipakai: [
      "Cocok saat data bersifat dinamis (sering ditambah dan dihapus) sekaligus perlu dicari cepat dan dibaca dalam keadaan terurut.",
      "Dibanding Binary Tree biasa, BST memangkas pencarian dari `O(n)` menjadi `O(log n)` pada kondisi seimbang, tetapi tetap membutuhkan mekanisme penyeimbangan seperti AVL Tree apabila urutan input berisiko membuat pohon miring.",
    ],
  },
  "TP-AVL": {
    kode: "TP-AVL",
    judul: "Apa itu AVL Tree?",
    paragraf: [
      "AVL Tree adalah Binary Search Tree yang menjaga keseimbangan tingginya secara otomatis setiap kali terjadi penyisipan atau penghapusan. Mengapa penyeimbangan otomatis ini dibutuhkan? Karena pada BST biasa, masukan data yang terurut (misalnya 10, 20, 30, 40) menghasilkan pohon miring setinggi `n`, sehingga keunggulan pencarian `O(log n)` hilang dan merosot menjadi `O(n)`.",
      "Untuk mencegah kemiringan tersebut, setiap `AvlNode` menyimpan atribut `height` dan menghitung Balance Factor (`BF = height(left) - height(right)`). Selama nilai `BF` berada di rentang `-1`, `0`, atau `+1`, simpul dinyatakan seimbang. Begitu `|BF| > 1`, algoritma langsung menerapkan rotasi tunggal (LL atau RR) maupun rotasi ganda (LR atau RL) untuk menurunkan tinggi pohon tanpa melanggar aturan urutan BST (`kiri < induk < kanan`).",
    ],
    analogiNyata:
      "Pada sistem indeks basis data di memori yang terus menerima penyisipan data berurutan, penyeimbangan ulang lewat rotasi memastikan waktu pencarian tetap stabil dan tidak melambat seiring bertambahnya data.",
    komponenUtama: [
      {
        nama: "height (tinggi simpul)",
        peran: "Disimpan langsung pada setiap `AvlNode` dan diperbarui setelah perubahan anak agar pemeriksaan keseimbangan selesai dalam `O(1)`.",
      },
      {
        nama: "Balance Factor (BF)",
        peran: "Selisih `height(left) - height(right)`; nilai `+2` menandakan sisi kiri terlalu berat, sedangkan `-2` menandakan sisi kanan terlalu berat.",
      },
      {
        nama: "Rotasi LL, RR, LR, RL",
        peran: "Transformasi pointer lokal dalam `O(1)` yang memulihkan keseimbangan pohon sambil mempertahankan urutan Inorder BST.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding BST biasa pada sistem yang menuntut jaminan kinerja pencarian `O(log n)` di kasus terburuk, terutama saat data masuk cenderung terurut.",
      "Sebagai konsekuensinya, biaya kode dan rotasi saat `insert`/`delete` lebih besar dibanding BST biasa, sehingga bila data acak dan operasi tulis sangat dominan, kompleksitas tambahannya perlu diperhitungkan.",
    ],
  },
  "TP-ADJM": {
    kode: "TP-ADJM",
    judul: "Apa itu Adjacency Matrix?",
    paragraf: [
      "Adjacency Matrix (Matriks Ketetanggaan) merepresentasikan Graph menggunakan array dua dimensi `int[][] adj` berukuran `V x V`, dengan `V` menyatakan jumlah simpul. Nilai `adj[u][v] = 1` menandakan terdapat sisi dari simpul `u` menuju `v`, sedangkan `0` menandakan keduanya tidak terhubung langsung. Mengapa bentuk matriks dipakai? Karena akses indeks baris dan kolom memungkinkan pengecekan keterhubungan dua simpul berlangsung seketika dalam `O(1)`.",
      "Pada graf tidak berarah, hubungan antar-simpul berlaku dua arah sehingga penambahan sisi `(u, v)` harus mengisi dua sel secara simetris, yaitu `adj[u][v] = 1` dan `adj[v][u] = 1`. Meski pengecekan sisinya sangat cepat, matriks selalu mengalokasikan `V x V` sel termasuk untuk pasangan simpul yang tidak bertetangga. Akibatnya, kebutuhan memorinya selalu `O(V^2)` dan pencarian seluruh tetangga sebuah simpul memerlukan pemindaian satu baris penuh `O(V)`.",
    ],
    analogiNyata:
      "Pada tabel jadwal koneksi langsung antar-stasiun atau matriks jarak antarkota berbentuk kisi baris-kolom, status sambungan antara dua titik dapat langsung dibaca pada titik potong baris asal dan kolom tujuan.",
    komponenUtama: [
      {
        nama: "adj[u][v]",
        peran: "Menyimpan status sisi (atau bobot) antara simpul `u` dan `v` sehingga pemeriksaan ada-tidaknya sisi berlangsung dalam `O(1)`.",
      },
      {
        nama: "Simetri graf tidak berarah",
        peran: "Pada graf tidak berarah, `adj[u][v]` selalu sama dengan `adj[v][u]`; lupa mengisi salah satu membuat sisi terbaca searah secara keliru.",
      },
      {
        nama: "Derajat simpul (degree)",
        peran: "Dihitung dengan menjumlahkan seluruh angka `1` pada baris `adj[v]`, yang memerlukan `O(V)` pemeriksaan kolom.",
      },
    ],
    kapanDipakai: [
      "Unggul dibanding Adjacency List pada graf padat (jumlah sisi mendekati `V^2`) atau ketika operasi paling sering adalah mengecek apakah dua simpul tertentu bertetangga dalam `O(1)`.",
      "Boros memori pada graf jarang berskala besar karena tetap mengalokasikan `O(V^2)` ruang meskipun sebagian besar isinya bernilai `0`.",
    ],
  },
  "TP-ADJL": {
    kode: "TP-ADJL",
    judul: "Apa itu Adjacency List?",
    paragraf: [
      "Adjacency List (Daftar Ketetanggaan) merepresentasikan Graph dengan menyediakan satu daftar khusus untuk setiap simpul `v` yang hanya berisi simpul-simpul tetangganya. Mengapa pendekatan ini dirancang? Karena sebagian besar graf dunia nyata bersifat jarang (sparse), di mana setiap simpul hanya terhubung ke sebagian kecil simpul lain. Dengan tidak menyimpan pasangan yang bernilai `0`, penggunaan memori ditekan menjadi `O(V + E)`.",
      "Struktur ini juga berdampak langsung pada kecepatan penelusuran tetangga. Ketika algoritma seperti BFS atau DFS perlu mengunjungi semua tetangga simpul `v`, program cukup mengiterasi isi daftar `adj[v]` sesuai derajat simpul tersebut tanpa membuang waktu memeriksa sel kosong. Namun, jika program ingin mengecek apakah sisi `(u, v)` ada, pencarian di dalam daftar `adj[u]` dapat memakan waktu hingga `O(deg(u))`, lebih lambat dibanding `O(1)` pada Adjacency Matrix.",
    ],
    analogiNyata:
      "Pada basis data jaringan pertemanan atau peta ruas jalan antarpersimpangan, setiap simpul hanya menyimpan daftar relasi yang benar-benar ada agar kapasitas penyimpanan tidak habis oleh pasangan yang tidak saling terhubung.",
    komponenUtama: [
      {
        nama: "Array of List (adj[v])",
        peran: "Menyimpan daftar dinamis berisi seluruh tetangga langsung milik simpul `v` pada indeks array ke-`v`.",
      },
      {
        nama: "Efisiensi ruang O(V + E)",
        peran: "Ukuran memori tumbuh proporsional terhadap jumlah simpul (`V`) dan sisi nyata (`E`), bukan kuadrat jumlah simpul.",
      },
      {
        nama: "Iterasi tetangga langsung",
        peran: "Memungkinkan penelusuran semua tetangga simpul `v` dalam `O(deg(v))`, sehingga traversal graf keseluruhan selesai dalam `O(V + E)`.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding Adjacency Matrix untuk graf jarang berskala besar dan sebagai representasi utama pada algoritma BFS serta DFS.",
      "Kurang optimal apabila aplikasi sangat sering menguji keberadaan sisi spesifik `(u, v)` pada graf yang sangat padat, karena pengecekannya membutuhkan penelusuran daftar tetangga.",
    ],
  },
  "TP-BFS": {
    kode: "TP-BFS",
    judul: "Apa itu Breadth-First Search (BFS)?",
    paragraf: [
      "Breadth-First Search (BFS) adalah algoritma penelusuran Graph yang mengunjungi simpul secara melebar lapis demi lapis mulai dari simpul awal. Mengapa BFS menggunakan struktur bantu `Queue` (FIFO)? Karena semua tetangga berjarak 1 sisi harus dimasukkan lebih dahulu dan diproses seluruhnya sebelum program melangkah ke tetangga berjarak 2 sisi, 3 sisi, dan seterusnya.",
      "Selain `Queue`, BFS wajib menggunakan array `visited[]` untuk mencatat simpul yang sudah ditemukan. Mengapa penandaan `visited[tetangga] = true` dilakukan tepat saat simpul dimasukkan ke `Queue` (`enqueue`), bukan saat dikeluarkan (`dequeue`)? Karena jika baru ditandai saat keluar, satu simpul yang terhubung ke banyak tetangga dapat masuk ke antrean berkali-kali. Berkat urutan lapis demi lapis ini, BFS menjamin penemuan jalur dengan jumlah sisi paling sedikit pada graf tidak berbobot dalam `O(V + E)`.",
    ],
    analogiNyata:
      "Pada pencarian rute transit transportasi dengan jumlah perpindahan paling sedikit atau pencarian koneksi terdekat di jaringan sosial, semua simpul pada jarak `d` diperiksa tuntas sebelum membuka jarak `d + 1`.",
    komponenUtama: [
      {
        nama: "Queue (antrean FIFO)",
        peran: "Menjaga urutan kunjungan per lapisan jarak sehingga simpul yang ditemukan lebih awal diproses tetangganya lebih dahulu.",
      },
      {
        nama: "visited[] (ditandai saat enqueue)",
        peran: "Mencegah simpul yang sama masuk ke antrean berulang kali dan mencegah perulangan tak terbatas pada graf bersiklus.",
      },
      {
        nama: "Jalur terpendek tak berbobot",
        peran: "Konsekuensi langsung dari urutan melebar: pertama kali simpul tujuan ditemukan, jarak sisinya dijamin minimum (untuk graf tanpa bobot sisi).",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding DFS saat tujuan utamanya adalah mencari jarak minimum (jumlah langkah paling sedikit) pada graf tidak berbobot atau mengeksplorasi area terdekat terlebih dahulu.",
      "Perlu memperhatikan kebutuhan memori `Queue`, karena pada graf yang bercabang sangat lebar, jumlah simpul dalam satu lapisan bisa besar sekaligus.",
    ],
  },
  "TP-DFS": {
    kode: "TP-DFS",
    judul: "Apa itu Depth-First Search (DFS)?",
    paragraf: [
      "Depth-First Search (DFS) adalah algoritma penelusuran Graph yang melangkah sedalam mungkin menyusuri satu cabang sampai tidak ada lagi tetangga baru yang belum dikunjungi, lalu mundur kembali (backtracking) ke simpul sebelumnya untuk memeriksa cabang lain. Mengapa perilaku mundur ini dapat berjalan teratur? Karena DFS memanfaatkan struktur LIFO, baik secara implisit melalui call stack rekursi Java maupun secara eksplisit menggunakan `Stack`.",
      "Sama seperti BFS, DFS membutuhkan array `visited[]` untuk mencegah kunjungan berulang apabila graf mengandung siklus. Ketika rekursi mencapai simpul yang seluruh tetangganya sudah berstatus `visited == true`, fungsi otomatis kembali (return) ke pemanggil sebelumnya dan melanjutkan pemeriksaan sisa tetangga di tingkat atas. Dengan representasi Adjacency List, DFS mengunjungi setiap simpul dan sisi satu kali sehingga kompleksitas waktunya adalah `O(V + E)`.",
    ],
    analogiNyata:
      "Pada pengecekan deteksi siklus ketergantungan modul, pemeriksaan konektivitas jaringan, atau pencarian jalan keluar labirin, algoritma menelusuri satu lintasan hingga tuntas sebelum mundur ke persimpangan terakhir.",
    komponenUtama: [
      {
        nama: "Rekursi / Stack (LIFO)",
        peran: "Menyimpan lintasan cabang aktif agar simpul terbaru yang ditemukan langsung ditelusuri lebih dalam terlebih dahulu.",
      },
      {
        nama: "visited[]",
        peran: "Memutus potensi siklus tak berujung dengan menandai simpul segera setelah dikunjungi.",
      },
      {
        nama: "Backtracking",
        peran: "Mekanisme mundur otomatis ketika semua tetangga simpul aktif telah selesai dijelajahi.",
      },
    ],
    kapanDipakai: [
      "Lebih tepat dibanding BFS untuk mendeteksi siklus, melakukan pengurutan topologi, atau mengeksplorasi seluruh kemungkinan lintasan hingga ujung cabang.",
      "Tidak menjamin jalur pertama yang ditemukan adalah jalur terpendek (berbeda dengan BFS pada graf tidak berbobot), sehingga pemilihan antara DFS dan BFS harus disesuaikan dengan target masalahnya.",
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
