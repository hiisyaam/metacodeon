/**
 * 10 Soal Uraian Terstruktur (UR-01 sampai UR-10) dan
 * 10 Soal Praktik Kode Java / Penilaian Kinerja (PK-01 sampai PK-10)
 * Mencakup semua 5 kelompok materi: Linked List, Queue, Stack, Tree, dan Graph.
 */

import type { SoalKinerja, SoalUraian } from "./tipe-evaluasi";

export const DAFTAR_SOAL_URAIAN: SoalUraian[] = [
  // ===================== LINKED LIST (UR-01 .. UR-02) =====================
  {
    kode: "UR-01",
    kategori: "uraian",
    nomor: 1,
    urutan: 21,
    kelompokMateri: "Linked List",
    topik: "Singly Linked List",
    judul: "Susun 7 Langkah Operasi removeFirst() dan Pisahkan Pengecoh",
    bentukInteraksi: "susun_langkah",
    indikator: ["I3"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Di bawah ini tersedia 9 kartu langkah acak untuk operasi penghapusan depan removeFirst() pada Singly Linked List yang memiliki head, tail, dan size. Di antara 9 kartu tersebut, terdapat 7 kartu langkah yang benar dan 2 kartu pengecoh. Pilih 7 kartu yang tepat lalu susun secara berurutan dari langkah ke-1 sampai ke-7 agar algoritma berjalan aman pada semua kondisi (list kosong, 1 node, maupun banyak node), serta tandai 2 kartu pengecohnya.",
    pendukung: null,
    daftarKartu: [
      { id: "K-A", teks: "Jika list berisi lebih dari satu node, pindahkan head ke head.next." },
      { id: "K-B", teks: "Telusuri list dari head hingga node sebelum tail.", pengecoh: true },
      { id: "K-C", teks: "Kembalikan variabel temp sebagai node yang dihapus." },
      { id: "K-D", teks: "Periksa apakah list kosong; jika kosong, kembalikan null." },
      { id: "K-E", teks: "Kurangi nilai size sebesar 1." },
      { id: "K-F", teks: "Simpan node head ke variabel sementara temp." },
      { id: "K-G", teks: "Putuskan node lama dari list dengan mengisi temp.next = null." },
      { id: "K-H", teks: "Jika list berisi tepat satu node (head == tail), atur head = null dan tail = null." },
      { id: "K-I", teks: "Tambah nilai size sebesar 1.", pengecoh: true },
    ],
    urutanBenar: ["K-D", "K-F", "K-H", "K-A", "K-G", "K-E", "K-C"],
    grupSetara: [["K-G", "K-E"]],
    kartuPengecoh: ["K-B", "K-I"],
    kunciRingkas:
      "Urutan: K-D -> K-F -> K-H -> K-A -> K-G -> K-E -> K-C (K-G dan K-E boleh bertukar). Pengecoh: K-B dan K-I.",
    pembahasan:
      "Operasi removeFirst() wajib diawali pemeriksaan list kosong (K-D) agar program tidak mengakses properti pada referensi null yang memicu NullPointerException di Java. Setelah dipastikan berisi data, referensi head disimpan ke variabel sementara temp (K-F) sebelum head digeser; jika urutan ini dibalik, alamat node pertama hilang sehingga node tersebut tidak dapat dikembalikan ataupun diputus tautannya. Selanjutnya, kasus satu node (head == tail) harus mengosongkan head dan tail sekaligus (K-H) agar tail tidak tetap menunjuk node yang sudah dihapus, sedangkan pada banyak node pointer head cukup digeser ke head.next (K-A). Tautan temp.next diputus ke null (K-G) agar node keluar tidak menahan referensi ke sisa list, size dikurangi satu (K-E), lalu temp dikembalikan (K-C). Berbeda dengan removeLast() yang berbiaya O(n) karena harus menelusuri list hingga sebelum tail, removeFirst() bekerja dalam O(1) sehingga K-B menjadi pengecoh, begitu pula K-I yang justru menambah size padahal jumlah elemen berkurang.",
    rubrik: [
      { skor: 1, kriteria: "Urutan benar kurang dari 3 langkah atau masih memasukkan kedua kartu pengecoh." },
      { skor: 2, kriteria: "Terdapat 3 sampai 4 langkah yang cocok, tetapi pemeriksaan kosong/satu node atau pengecoh belum tepat." },
      { skor: 3, kriteria: "Terdapat 5 sampai 6 langkah yang logis, tetapi masih ada urutan tertukar atau baru 1 pengecoh tepat." },
      { skor: 4, kriteria: "Semua 7 langkah benar (termasuk variasi sah K-G dan K-E), tetapi identifikasi pengecoh belum lengkap." },
      { skor: 5, kriteria: "Semua 7 langkah runtut dan tepat serta kedua pengecoh (K-B, K-I) teridentifikasi dengan benar." },
    ],
  },
  {
    kode: "UR-02",
    kategori: "uraian",
    nomor: 2,
    urutan: 22,
    kelompokMateri: "Linked List",
    topik: "Doubly Linked List",
    judul: "Lengkapi 4 Bagian Kosong Method addFirst(Node2P baru)",
    bentukInteraksi: "isian_kode",
    indikator: ["I7"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Perhatikan method addFirst(Node2P baru) pada kelas DoublyLinkedList di bawah ini. Setiap Node2P memiliki atribut Object data, Node2P next, dan Node2P prev. Lengkapi keempat bagian rumpang [1], [2], [3], dan [4] menggunakan ekspresi Java yang tepat agar referensi head, tail, tautan dua arah next dan prev, serta nilai size tetap konsisten.",
    pendukung:
      "public void addFirst(Node2P baru) {\n    if (head == null) {\n        head = baru;\n        tail = [1];\n    } else {\n        baru.next = [2];\n        head.prev = [3];\n        head = baru;\n    }\n    [4];\n}",
    daftarSlot: [
      { nomor: 1, label: "Isian [1] (tail saat list kosong)", kunciDiterima: ["baru"], contohBenar: "baru" },
      { nomor: 2, label: "Isian [2] (tautan maju dari baru)", kunciDiterima: ["head"], contohBenar: "head" },
      { nomor: 3, label: "Isian [3] (tautan mundur dari head lama)", kunciDiterima: ["baru"], contohBenar: "baru" },
      {
        nomor: 4,
        label: "Isian [4] (perbarui jumlah node)",
        kunciDiterima: ["size++", "++size", "size = size + 1", "size += 1"],
        contohBenar: "size++",
      },
    ],
    kunciRingkas: "[1] baru, [2] head, [3] baru, [4] size++ (atau size = size + 1).",
    pembahasan:
      "Ketika Doubly Linked List masih kosong (head == null), node yang baru masuk menjadi satu-satunya elemen sehingga head dan tail sama-sama harus menunjuk baru ([1] baru); jika tail dibiarkan null, operasi penyisipan atau penghapusan dari belakang akan gagal. Pada kondisi list sudah berisi, node baru harus menyambungkan pointer maju ke elemen terdepan lama lewat baru.next = head ([2] head), lalu elemen terdepan lama menyambungkan pointer mundur kembali ke node baru melalui head.prev = baru ([3] baru) sebelum head dipindahkan ke baru. Urutan ini penting karena memindahkan head terlebih dahulu akan menghilangkan akses ke head lama sehingga tautan mundur putus. Berbeda dengan Singly Linked List yang cukup memperbarui satu tautan maju, Doubly Linked List menuntut sinkronisasi kedua arah agar penelusuran dari tail ke head tetap utuh, kemudian jumlah elemen diperbarui dengan size++ ([4] size++).",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang diisi dengan benar." },
      { skor: 2, kriteria: "Tepat 1 dari 4 bagian rumpang benar." },
      { skor: 3, kriteria: "Tepat 2 dari 4 bagian rumpang benar." },
      { skor: 4, kriteria: "Tepat 3 dari 4 bagian rumpang benar." },
      { skor: 5, kriteria: "Semua 4 bagian rumpang ([1] baru, [2] head, [3] baru, [4] size++) tepat dan valid pada Java." },
    ],
  },

  // ===================== QUEUE (UR-03 .. UR-04) =====================
  {
    kode: "UR-03",
    kategori: "uraian",
    nomor: 3,
    urutan: 23,
    kelompokMateri: "Queue",
    topik: "Circular Array Queue",
    judul: "Susun Pseudocode enqueue(x) pada Circular Array Queue",
    bentukInteraksi: "susun_pseudocode",
    indikator: ["I3"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Tersedia 9 blok pseudocode acak untuk operasi enqueue(x) pada Circular Array Queue dengan atribut data[], front, rear, count, dan kapasitas. Di antara 9 blok tersebut, terdapat 7 blok yang benar dan 2 blok pengecoh. Pilih 7 blok yang benar lalu susun secara berurutan menjadi pseudocode yang utuh, serta tandai 2 blok pengecoh yang tidak digunakan.",
    pendukung: null,
    daftarKartu: [
      { id: "P-1", teks: "data[rear] <- x" },
      { id: "P-2", teks: "JIKA count = kapasitas MAKA" },
      { id: "P-3", teks: "rear <- (rear + 1) MOD kapasitas" },
      { id: "P-4", teks: "    KEMBALIKAN (antrean penuh)" },
      { id: "P-5", teks: "AKHIR JIKA" },
      { id: "P-6", teks: "count <- count + 1" },
      { id: "P-7", teks: "front <- (front + 1) MOD kapasitas", pengecoh: true },
      { id: "P-8", teks: "count <- count - 1", pengecoh: true },
      { id: "P-9", teks: '    TAMPILKAN "Antrean penuh"' },
    ],
    urutanBenar: ["P-2", "P-9", "P-4", "P-5", "P-3", "P-1", "P-6"],
    grupSetara: [],
    kartuPengecoh: ["P-7", "P-8"],
    kunciRingkas:
      "Urutan: P-2 -> P-9 -> P-4 -> P-5 -> P-3 -> P-1 -> P-6. Pengecoh: P-7 (pergeseran front milik dequeue) dan P-8 (pengurangan count milik dequeue).",
    pembahasan:
      "Operasi enqueue(x) harus memeriksa apakah count sudah mencapai kapasitas (P-2, P-9, P-4, P-5) terlebih dahulu; tanpa penjagaan ini, data baru akan menimpa elemen terdepan yang belum sempat diproses. Jika ruang masih tersedia, indeks rear digeser secara melingkar dengan rumus (rear + 1) MOD kapasitas (P-3) sebelum nilai x ditulis ke data[rear] (P-1). Jika P-1 dijalankan sebelum P-3, nilai x justru menimpa elemen terakhir yang sudah tersimpan atau memicu kesalahan indeks saat rear masih bernilai -1. Setelah data masuk, count dinaikkan satu (P-6) sebagai penanda jumlah elemen aktif yang langsung dapat diterjemahkan ke Java dengan operator modulo (%). Dibandingkan array linear biasa yang menyisakan ruang kosong tidak terpakai di indeks awal setelah dequeue(), mekanisme melingkar mendaur ulang slot tersebut dalam O(1), sedangkan P-7 (menggeser front) dan P-8 (mengurangi count) merupakan tanggung jawab dequeue() sehingga keduanya menjadi pengecoh.",
    rubrik: [
      { skor: 1, kriteria: "Susunan blok belum membentuk alur pemeriksaan penuh maupun pembaruan indeks rear." },
      { skor: 2, kriteria: "Sebagian blok benar, tetapi masih memasukkan blok pengecoh." },
      { skor: 3, kriteria: "Sebagian besar blok benar, tetapi urutan P-3 dan P-1 tertukar atau blok JIKA belum lengkap." },
      { skor: 4, kriteria: "Semua 7 blok berurutan dengan tepat, tetapi identifikasi pengecoh belum lengkap." },
      { skor: 5, kriteria: "Semua 7 blok tersusun tepat (P-2, P-9, P-4, P-5, P-3, P-1, P-6) dan kedua pengecoh (P-7, P-8) benar." },
    ],
  },
  {
    kode: "UR-04",
    kategori: "uraian",
    nomor: 4,
    urutan: 24,
    kelompokMateri: "Queue",
    topik: "Priority Queue",
    judul: "Prediksi Input-Output dan Urutan Antrean UGD",
    bentukInteraksi: "prediksi_io",
    indikator: ["I1"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      'Sistem antrean UGD menggunakan Priority Queue dengan ketentuan prn 1 = paling darurat, prn 2 = sedang, dan prn 3 = ringan, sedangkan pasien dengan prioritas sama mengikuti aturan FIFO. Saat ini antrean dari head ke belakang berisi: [(Budi, prn=1) -> (Siti, prn=2) -> (Andi, prn=3)]. Selanjutnya dijalankan tiga operasi berurutan: 1) enqueue("Rina", prn=2), 2) enqueue("Dono", prn=1), dan 3) dequeue(). Tentukan pasien yang dipanggil pada langkah ke-3 beserta urutan akhir nama pasien dari depan ke belakang.',
    pendukung:
      "Keadaan awal Priority Queue:\n  head -> (Budi, prn=1) -> (Siti, prn=2) -> (Andi, prn=3) -> null",
    kunciTerstruktur: {
      pasienDipanggil: "Budi",
      urutanAkhir: ["Dono", "Siti", "Rina", "Andi"],
      ringkasInputOutput: "keadaan awal, enqueue, dequeue, pasien dipanggil, urutan akhir",
    },
    kunciRingkas:
      "Pasien dipanggil: Budi (prn=1). Urutan akhir: Dono (1) -> Siti (2) -> Rina (2) -> Andi (3).",
    pembahasan:
      "Berbeda dengan Queue biasa yang selalu menempatkan elemen baru di bagian paling belakang tanpa melihat tingkat urgensi, Priority Queue menempatkan elemen berdasarkan nilai prn terkecil agar kasus paling darurat selalu berada di head. Ketika enqueue(\"Rina\", prn=2) dijalankan, pointer penelusuran melewati Budi (prn=1) dan Siti (prn=2) lalu menyisipkan Rina di belakang Siti karena prioritasnya setara sehingga aturan FIFO tetap terjaga: [Budi:1, Siti:2, Rina:2, Andi:3]. Saat enqueue(\"Dono\", prn=1) masuk, Dono ditempatkan tepat di belakang Budi dan di depan Siti: [Budi:1, Dono:1, Siti:2, Rina:2, Andi:3]. Jika syarat penyisipan tidak menjaga FIFO (misalnya menempatkan elemen berprioritas sama di depan elemen lama), Budi akan tergeser oleh Dono meskipun datang lebih awal. Pada langkah ketiga, dequeue() selalu mengambil elemen pada head, yakni Budi (prn=1), lalu menggeser head ke Dono sehingga urutan akhir menjadi Dono -> Siti -> Rina -> Andi.",
    rubrik: [
      { skor: 1, kriteria: "Pasien yang dipanggil dan urutan akhir antrean belum tepat." },
      { skor: 2, kriteria: "Gambaran input-output mulai terlihat, tetapi urutan FIFO untuk prioritas sama masih keliru." },
      { skor: 3, kriteria: "Pasien yang dipanggil benar (Budi), tetapi posisi Rina atau Dono masih tertukar." },
      { skor: 4, kriteria: "Pasien yang dipanggil dan urutan akhir tepat, tetapi uraian input-output masih kurang lengkap." },
      { skor: 5, kriteria: "Uraian input-output jelas, pasien dipanggil Budi, dan urutan akhir Dono -> Siti -> Rina -> Andi tepat." },
    ],
  },

  // ===================== STACK (UR-05 .. UR-06) =====================
  {
    kode: "UR-05",
    kategori: "uraian",
    nomor: 5,
    urutan: 25,
    kelompokMateri: "Stack",
    topik: "Stack Menggunakan Linked List",
    judul: "Lengkapi 4 Bagian Kosong push() dan pop() pada LinkedStack",
    bentukInteraksi: "isian_kode",
    indikator: ["I7"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Perhatikan kelas LinkedStack (dengan atribut Node top dan int size) di bawah ini yang menyimpan riwayat langkah permainan. Method push(Object x) menempatkan elemen baru di puncak stack (top), sedangkan pop() menghapus dan mengembalikan data paling atas. Lengkapi keempat bagian rumpang [1], [2], [3], dan [4] agar kedua operasi bekerja sesuai prinsip LIFO tanpa memutus rantai node.",
    pendukung:
      "public void push(Object x) {\n    Node baru = new Node(x);\n    baru.next = [1];\n    top = [2];\n    size++;\n}\n\npublic Object pop() {\n    if ([3]) return null;\n    Object hasil = top.data;\n    top = [4];\n    size--;\n    return hasil;\n}",
    daftarSlot: [
      { nomor: 1, label: "Isian [1] (baru.next menunjuk ke puncak lama)", kunciDiterima: ["top"], contohBenar: "top" },
      { nomor: 2, label: "Isian [2] (puncak baru setelah push)", kunciDiterima: ["baru"], contohBenar: "baru" },
      {
        nomor: 3,
        label: "Isian [3] (pemeriksaan apakah stack kosong)",
        kunciDiterima: ["top == null", "size == 0", "isEmpty()"],
        contohBenar: "top == null",
      },
      { nomor: 4, label: "Isian [4] (geser top ke node di bawahnya)", kunciDiterima: ["top.next"], contohBenar: "top.next" },
    ],
    kunciRingkas: "[1] top, [2] baru, [3] top == null (atau size == 0 / isEmpty()), [4] top.next.",
    pembahasan:
      "Pada method push(Object x), tautan baru.next diarahkan ke top lama ([1] top) terlebih dahulu sebelum referensi top dipindahkan ke baru ([2] baru). Urutan dua baris tersebut tidak boleh dibalik karena memindahkan top ke baru lebih dahulu akan menghilangkan referensi ke seluruh elemen lama di memori sehingga riwayat stack terputus. Pada method pop(), kondisi kosong wajib diperiksa melalui top == null ([3] top == null, atau padanannya size == 0 / isEmpty()) agar perintah top.data tidak memicu NullPointerException saat stack kosong. Setelah data puncak diamankan ke variabel hasil, referensi top digeser ke node tepat di bawahnya melalui top = top.next ([4] top.next). Dibandingkan ArrayStack yang memerlukan resizing ketika kapasitas array penuh, LinkedStack tumbuh secara dinamis lewat pointer dalam waktu O(1) dengan konsekuensi tambahan memori per node untuk menyimpan referensi next.",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang diisi dengan benar." },
      { skor: 2, kriteria: "Tepat 1 dari 4 bagian rumpang benar." },
      { skor: 3, kriteria: "Tepat 2 dari 4 bagian rumpang benar." },
      { skor: 4, kriteria: "Tepat 3 dari 4 bagian rumpang benar." },
      { skor: 5, kriteria: "Semua 4 bagian rumpang ([1] top, [2] baru, [3] top == null, [4] top.next) tepat." },
    ],
  },
  {
    kode: "UR-06",
    kategori: "uraian",
    nomor: 6,
    urutan: 26,
    kelompokMateri: "Stack",
    topik: "Infix dan Postfix",
    judul: "Jejak Konversi Infix (A + B) * C - D / E ke Postfix",
    bentukInteraksi: "jejak_output",
    indikator: ["I8"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Telusuri proses konversi ekspresi Infix berikut menjadi notasi Postfix menggunakan satu stack operator: ( A + B ) * C - D / E. Tuliskan keadaan keluaran sementara pada 3 titik pemeriksaan penting serta hasil akhir ekspresi Postfix secara lengkap.",
    pendukung:
      "Prioritas operator: '*' dan '/' (tinggi) > '+' dan '-' (rendah); asosiatif kiri.",
    kunciTerstruktur: {
      hasilPostfix: "A B + C * D E / -",
      setelahKurungTutup: "AB+",
      saatKetemuMinus: "AB+C*",
      stackSebelumAkhir: "-/",
    },
    kunciRingkas:
      "Setelah ')': AB+; saat bertemu '-': AB+C*; stack setelah '/': -/; hasil akhir Postfix: A B + C * D E / -.",
    pembahasan:
      "Konversi Infix ke Postfix memanfaatkan sifat LIFO pada stack untuk menunda penulisan operator hingga kedua operannya tercetak sesuai aturan prioritas. Tanda '(' masuk ke stack sebagai batas blok kurung, A dan B langsung dikirim ke keluaran, sedangkan '+' ditahan di stack; ketika tanda ')' dibaca, operator '+' dikeluarkan hingga batas '(' terbuang sehingga keluaran sementara menjadi AB+. Berikutnya '*' masuk ke stack dan C menuju keluaran (AB+C); saat operator '-' terbaca, prioritas '-' lebih rendah daripada '*' di puncak stack sehingga '*' wajib di-pop ke keluaran (AB+C*) sebelum '-' masuk agar perkalian dievaluasi lebih dahulu daripada pengurangan. Ketika D dicetak dan '/' dibaca, prioritas '/' lebih tinggi daripada '-' sehingga '-' tidak dikeluarkan dan isi stack menjadi '-/'. Setelah E dicetak di akhir pembacaan, seluruh sisa stack dikeluarkan dari puncak ('/' lalu '-'), menghasilkan A B + C * D E / - yang bebas tanda kurung sehingga komputer cukup mengevaluasinya dalam satu lintasan kiri-ke-kanan.",
    rubrik: [
      { skor: 1, kriteria: "Hasil Postfix dan jejak penelusuran stack belum tepat." },
      { skor: 2, kriteria: "Baru sebagian jejak benar, sedangkan penanganan tanda kurung atau prioritas masih keliru." },
      { skor: 3, kriteria: "Penanganan tanda kurung (A+B) sudah benar, tetapi prioritas '*' atau '/' terhadap '-' masih keliru." },
      { skor: 4, kriteria: "Hasil akhir Postfix benar, tetapi 1 sampai 2 titik jejak stack masih kurang tepat." },
      { skor: 5, kriteria: "Seluruh titik jejak stack dan hasil akhir A B + C * D E / - tepat." },
    ],
  },

  // ===================== TREE (UR-07 .. UR-08) =====================
  {
    kode: "UR-07",
    kategori: "uraian",
    nomor: 7,
    urutan: 27,
    kelompokMateri: "Tree",
    topik: "Binary Search Tree",
    judul: "Susun Pseudocode Rekursif insert(node, x) pada BST",
    bentukInteraksi: "susun_pseudocode",
    indikator: ["I3"],
    levelTaksonomi: "C5",
    skorMaks: 5,
    narasi:
      "Tersedia sejumlah blok pseudocode acak untuk fungsi rekursif insert(node, x) pada Binary Search Tree dengan aturan nilai lebih kecil ditempatkan di anak kiri dan nilai lebih besar di anak kanan. Pilih blok yang benar lalu susun secara berurutan menjadi pseudocode rekursif yang lengkap, serta tandai 2 blok pengecohnya.",
    pendukung: null,
    daftarKartu: [
      { id: "B-1", teks: "JIKA node = null MAKA" },
      { id: "B-2", teks: "    KEMBALIKAN TreeNodeBaru(x)" },
      { id: "B-8A", teks: "AKHIR JIKA (penutup cek null)" },
      { id: "B-3", teks: "JIKA x < node.key MAKA" },
      { id: "B-4", teks: "    node.left <- insert(node.left, x)" },
      { id: "B-5", teks: "SELAIN JIKA x > node.key MAKA" },
      { id: "B-6", teks: "    node.right <- insert(node.right, x)" },
      { id: "B-8B", teks: "AKHIR JIKA (penutup perbandingan x)" },
      { id: "B-7", teks: "KEMBALIKAN node" },
      { id: "B-9", teks: "    node.right <- insert(node.left, x)", pengecoh: true },
      { id: "B-10", teks: "KEMBALIKAN null", pengecoh: true },
    ],
    urutanBenar: ["B-1", "B-2", "B-8A", "B-3", "B-4", "B-5", "B-6", "B-8B", "B-7"],
    grupSetara: [],
    kartuPengecoh: ["B-9", "B-10"],
    kunciRingkas:
      "Urutan: B-1 -> B-2 -> B-8A -> B-3 -> B-4 -> B-5 -> B-6 -> B-8B -> B-7. Pengecoh: B-9 dan B-10.",
    pembahasan:
      "Penyisipan rekursif pada Binary Search Tree harus dimulai dari kasus dasar pemeriksaan node == null (B-1, B-2, B-8A) karena titik kosong itulah posisi sah bagi TreeNodeBaru(x) untuk terbentuk dan menghentikan rekursi. Selama node belum null, nilai x dibandingkan dengan node.key untuk menjaga invarian BST: nilai lebih kecil diarahkan ke anak kiri dengan menampung kembali hasil rekursinya pada node.left (B-3, B-4), sedangkan nilai lebih besar diarahkan ke anak kanan pada node.right (B-5, B-6, B-8B). Di akhir fungsi, node wajib dikembalikan (B-7) agar pemanggil di tingkat atas tetap mempertahankan tautan ke subtree tersebut; jika baris ini diganti dengan mengembalikan null seperti pada pengecoh B-10, seluruh subtree di bawahnya akan terputus dan hilang dari pohon. Sementara itu, pengecoh B-9 keliru karena menelusuri cabang kiri tetapi menyimpan hasilnya ke node.right sehingga merusak keterurutan BST. Dibandingkan versi iteratif yang membutuhkan pointer parent tambahan, pola kembalian node ini membuat kode Java jauh lebih ringkas dan konsisten untuk operasi pohon lainnya.",
    rubrik: [
      { skor: 1, kriteria: "Kasus dasar maupun cabang rekursif kiri dan kanan belum tepat." },
      { skor: 2, kriteria: "Baru menyusun sebagian kasus dasar atau satu cabang, dan masih memasukkan pengecoh." },
      { skor: 3, kriteria: "Kasus dasar dan cabang kiri/kanan sudah tepat, tetapi lupa mengembalikan node (B-7)." },
      { skor: 4, kriteria: "Seluruh blok tersusun berurutan dengan tepat, tetapi identifikasi pengecoh belum lengkap." },
      { skor: 5, kriteria: "Seluruh blok rekursif tersusun runtut dan kedua pengecoh (B-9, B-10) teridentifikasi benar." },
    ],
  },
  {
    kode: "UR-08",
    kategori: "uraian",
    nomor: 8,
    urutan: 28,
    kelompokMateri: "Tree",
    topik: "Heap Tree",
    judul: "Lengkapi 4 Bagian Kosong Reheapification Upward Max-Heap",
    bentukInteraksi: "isian_kode",
    indikator: ["I7"],
    levelTaksonomi: "C5",
    skorMaks: 5,
    narasi:
      "Perhatikan method insert(int val) pada kelas MaxHeap berbasis array 0-indeks (dengan atribut int[] heap dan int size). Elemen baru selalu ditempatkan di posisi paling belakang untuk mempertahankan bentuk pohon biner lengkap, lalu dinaikkan (reheapification upward) selama nilainya lebih besar daripada parent-nya. Lengkapi keempat bagian rumpang [1], [2], [3], dan [4] dengan ekspresi Java yang tepat.",
    pendukung:
      "public void insert(int val) {\n    heap[size] = [1];\n    int i = size;\n    size++;\n    while (i > 0) {\n        int parent = [2];\n        if ([3]) {\n            int temp = heap[i];\n            heap[i] = heap[parent];\n            heap[parent] = temp;\n            i = [4];\n        } else {\n            break;\n        }\n    }\n}",
    daftarSlot: [
      { nomor: 1, label: "Isian [1] (nilai baru yang disimpan)", kunciDiterima: ["val"], contohBenar: "val" },
      {
        nomor: 2,
        label: "Isian [2] (rumus indeks parent 0-indeks)",
        kunciDiterima: ["(i - 1) / 2", "(i-1)/2"],
        contohBenar: "(i - 1) / 2",
      },
      {
        nomor: 3,
        label: "Isian [3] (syarat tukar Max-Heap)",
        kunciDiterima: ["heap[i] > heap[parent]", "heap[parent] < heap[i]"],
        contohBenar: "heap[i] > heap[parent]",
      },
      { nomor: 4, label: "Isian [4] (naikkan posisi i ke parent)", kunciDiterima: ["parent"], contohBenar: "parent" },
    ],
    kunciRingkas: "[1] val, [2] (i - 1) / 2, [3] heap[i] > heap[parent], [4] parent.",
    pembahasan:
      "Elemen baru val harus diletakkan terlebih dahulu di heap[size] ([1] val) sebelum size dinaikkan agar struktur pohon tetap lengkap tanpa celah di tengah array. Karena array menggunakan pengindeksan mulai dari 0, indeks parent dari node di posisi i dihitung dengan pembagian bilangan bulat (i - 1) / 2 ([2] (i - 1) / 2); berbeda dari representasi 1-indeks yang memakai i / 2, rumus tanpa pengurangan 1 pada 0-indeks akan menunjuk parent yang keliru bagi anak kanan (indeks genap). Untuk menegakkan aturan Max-Heap bahwa setiap parent tidak boleh lebih kecil daripada anaknya, pertukaran dijalankan saat heap[i] > heap[parent] ([3] heap[i] > heap[parent]), berkebalikan dengan Min-Heap yang memakai tanda <. Setelah nilai ditukar, posisi pelacakan i wajib naik ke parent ([4] parent) agar evaluasi berlanjut hingga akar atau berhenti lewat break ketika posisi sudah memenuhi sifat heap dalam waktu O(log n).",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang diisi dengan benar." },
      { skor: 2, kriteria: "Tepat 1 dari 4 bagian rumpang benar." },
      { skor: 3, kriteria: "Tepat 2 dari 4 bagian rumpang benar." },
      { skor: 4, kriteria: "Tepat 3 dari 4 bagian rumpang benar." },
      { skor: 5, kriteria: "Semua 4 bagian rumpang ([1] val, [2] (i - 1) / 2, [3] heap[i] > heap[parent], [4] parent) benar." },
    ],
  },

  // ===================== GRAPH (UR-09 .. UR-10) =====================
  {
    kode: "UR-09",
    kategori: "uraian",
    nomor: 9,
    urutan: 29,
    kelompokMateri: "Graph",
    topik: "Breadth-First Search (BFS)",
    judul: "Susun 6 Langkah Algoritma Breadth-First Search (BFS)",
    bentukInteraksi: "susun_langkah",
    indikator: ["I3"],
    levelTaksonomi: "C5",
    skorMaks: 5,
    narasi:
      "Di bawah ini tersedia 8 kartu langkah acak untuk penelusuran Breadth-First Search (BFS) mulai dari simpul awal s menggunakan array boolean[] visited. Di antara 8 kartu tersebut, terdapat 6 kartu langkah BFS yang benar dan 2 kartu pengecoh. Pilih 6 kartu yang tepat lalu susun secara berurutan dari langkah ke-1 sampai ke-6, serta tandai 2 kartu pengecohnya.",
    pendukung: null,
    daftarKartu: [
      { id: "G-1", teks: "Selama Queue belum kosong, keluarkan simpul terdepan u (dequeue)." },
      { id: "G-2", teks: "Tandai visited[s] = true." },
      { id: "G-3", teks: "Masukkan u ke dalam daftar urutan hasil kunjungan BFS." },
      { id: "G-4", teks: "Untuk setiap tetangga v dari u yang belum dikunjungi, tandai visited[v] = true lalu masukkan v ke Queue." },
      { id: "G-5", teks: "Masukkan simpul awal s ke dalam Queue (enqueue)." },
      { id: "G-6", teks: "Gunakan Stack (LIFO) untuk menyimpan seluruh tetangga simpul u.", pengecoh: true },
      { id: "G-7", teks: "Siapkan Queue kosong dan array boolean visited bernilai false untuk semua simpul." },
      { id: "G-8", teks: "Hapus seluruh sisi yang terhubung ke simpul u setelah u dikunjungi.", pengecoh: true },
    ],
    urutanBenar: ["G-7", "G-2", "G-5", "G-1", "G-3", "G-4"],
    grupSetara: [["G-2", "G-5"]],
    kartuPengecoh: ["G-6", "G-8"],
    kunciRingkas:
      "Urutan: G-7 -> G-2 -> G-5 -> G-1 -> G-3 -> G-4 (G-2 dan G-5 boleh bertukar). Pengecoh: G-6 (Stack milik DFS) dan G-8 (menghapus sisi merusak graf).",
    pembahasan:
      "BFS menelusuri graf lapis demi lapis berdasarkan jarak sisi dari simpul awal s sehingga langkah pertama harus menyiapkan Queue kosong beserta array visited bernilai false untuk semua simpul (G-7). Simpul awal s segera ditandai visited[s] = true (G-2) dan dimasukkan ke Queue (G-5) agar tidak pernah diproses ulang jika graf memiliki siklus. Selama Queue masih berisi simpul, elemen terdepan u dikeluarkan dengan prinsip FIFO (G-1), dicatat ke daftar kunjungan (G-3), lalu seluruh tetangga v yang belum dikunjungi langsung ditandai visited[v] = true sebelum di-enqueue (G-4); penandaan saat enqueue mencegah simpul yang sama masuk antrean berkali-kali melalui jalur berbeda. Berbeda dengan Depth-First Search (DFS) yang memakai Stack (LIFO) untuk menelusuri satu cabang sedalam mungkin, penggunaan Stack pada G-6 mengubah perilaku BFS sehingga menjadi pengecoh, sedangkan G-8 keliru karena penelusuran graf hanya membaca struktur tanpa menghapus sisi yang ada.",
    rubrik: [
      { skor: 1, kriteria: "Urutan tidak membentuk alur BFS dan masih memasukkan kartu pengecoh." },
      { skor: 2, kriteria: "Baru 2 sampai 3 langkah tepat dan belum membedakan BFS dari DFS." },
      { skor: 3, kriteria: "Terdapat 4 sampai 5 langkah benar, tetapi posisi perulangan atau penandaan visited belum tepat." },
      { skor: 4, kriteria: "Semua 6 langkah BFS benar, tetapi 2 kartu pengecoh belum lengkap ditandai." },
      { skor: 5, kriteria: "Semua 6 langkah BFS tersusun runtut dan kedua pengecoh (G-6, G-8) benar." },
    ],
  },
  {
    kode: "UR-10",
    kategori: "uraian",
    nomor: 10,
    urutan: 30,
    kelompokMateri: "Graph",
    topik: "Adjacency Matrix",
    judul: "Temukan dan Perbaiki 1 Error Sintaks + 1 Error Logika Graf",
    bentukInteraksi: "perbaiki_error",
    indikator: ["I9", "I10"],
    levelTaksonomi: "C5",
    skorMaks: 5,
    narasi:
      "Potongan kode di bawah ini ditujukan untuk graf tak berarah (undirected) berbasis Adjacency Matrix (int[][] adj berukuran n x n). Di dalamnya terdapat tepat 1 kesalahan sintaks yang menyebabkan gagal kompilasi dan 1 kesalahan logika yang membuat hasil getDegree(v) keliru pada graf tak berarah. Sebutkan nomor baris kesalahan sintaks beserta perbaikannya, lalu tuliskan perbaikan logika pada method addEdge.",
    pendukung:
      "1  public void addEdge(int u, int v) {\n2      adj[u][v] = 1;\n3  }\n4  public int getDegree(int u) {\n5      int deg = 0;\n6      for (int i = 0; i < n; i++) {\n7          if (adj[u][i] == 1) {\n8              deg++\n9          }\n10     }\n11     return deg;\n12 }",
    kunciTerstruktur: {
      barisSintaks: "8",
      perbaikanSintaks: "deg++;",
      perbaikanLogika: "adj[v][u] = 1;",
    },
    kunciRingkas:
      "Sintaks: Baris 8 kurang titik koma -> deg++;. Logika: addEdge belum simetris -> tambahkan adj[v][u] = 1;.",
    pembahasan:
      "Pada analisis kesalahan kode Java, penting membedakan kesalahan sintaks yang langsung ditolak kompiler dengan kesalahan logika yang tetap bisa dijalankan tetapi menghasilkan keluaran salah. Kesalahan sintaks terletak pada baris 8 karena pernyataan deg++ tidak diakhiri tanda titik koma (;), sehingga kompiler gagal mengenali batas pernyataan dan perbaikannya adalah deg++;. Kesalahan logika berada pada method addEdge(int u, int v): berbeda dengan graf berarah yang hanya mengisi satu entri adj[u][v] = 1, graf tak berarah mensyaratkan matriks ketetanggaan yang simetris sehingga wajib menambahkan adj[v][u] = 1;. Tanpa baris simetri tersebut, pemanggilan addEdge(0, 1) hanya mengisi baris 0 dan membiarkan adj[1][0] bernilai 0, akibatnya getDegree(1) tidak menghitung sisi yang terhubung dari simpul 0.",
    rubrik: [
      { skor: 1, kriteria: "Belum menemukan kesalahan sintaks maupun kesalahan logika." },
      { skor: 2, kriteria: "Baru menemukan lokasi salah satu kesalahan tanpa perbaikan yang tepat." },
      { skor: 3, kriteria: "Berhasil menemukan dan memperbaiki salah satu kesalahan (sintaks atau logika saja)." },
      { skor: 4, kriteria: "Menemukan dan memperbaiki keduanya, tetapi penjelasan dampak logika masih kurang." },
      { skor: 5, kriteria: "Menemukan baris 8 (deg++;) dan perbaikan simetri addEdge (adj[v][u] = 1;) beserta dampaknya." },
    ],
  },
];

export const DAFTAR_SOAL_KINERJA: SoalKinerja[] = [
  // ===================== LINKED LIST (PK-01 .. PK-02) =====================
  {
    kode: "PK-01",
    kategori: "kinerja",
    nomor: 1,
    urutan: 31,
    kelompokMateri: "Linked List",
    topik: "Singly Linked List",
    judul: "Implementasi removeLast() pada SinglyLinkedList",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I9", "I10"],
    levelTaksonomi: "P2",
    skorMaks: 5,
    narasi:
      "Tulis method public Node removeLast() pada kelas SinglyLinkedList untuk menghapus dan mengembalikan node paling belakang. Kontrak: 1) Jika list kosong, kembalikan null. 2) Jika berisi satu node (head == tail), simpan node tersebut, atur head = null dan tail = null, kurangi size, lalu kembalikan node. 3) Jika berisi 2 node atau lebih, telusuri sampai node tepat sebelum tail (curr.next != tail), simpan tail ke temp, putuskan curr.next = null, geser tail = curr, kurangi size, lalu kembalikan temp.",
    pendukung:
      "class Node { Object data; Node next; }\nclass SinglyLinkedList { Node head; Node tail; int size; }",
    kodeAwal:
      "public Node removeLast() {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (kosong)", ringkasan: "[] -> return null, size = 0" },
      { nama: "Uji 2 (satu_elemen)", ringkasan: "[42] -> return 42, head = null, tail = null, size = 0" },
      { nama: "Uji 3 (dua_elemen)", ringkasan: "[10, 20] -> return 20, head = 10, tail = 10, tail.next = null, size = 1" },
      { nama: "Uji 4 (normal)", ringkasan: "[A, B, C, D] -> return D, list = [A, B, C], tail = C, size = 3" },
    ],
    solusiReferensi:
      "public Node removeLast() {\n    if (head == null) return null;\n    Node temp = tail;\n    if (head == tail) {\n        head = null;\n        tail = null;\n    } else {\n        Node curr = head;\n        while (curr.next != tail) {\n            curr = curr.next;\n        }\n        curr.next = null;\n        tail = curr;\n    }\n    size--;\n    return temp;\n}",
    pembahasan:
      "Pada Singly Linked List, setiap node hanya menyimpan pointer satu arah (next) sehingga tidak tersedia akses mundur dari tail ke node sebelumnya. Akibatnya, berbeda dengan removeFirst() pada Singly Linked List atau removeLast() pada Doubly Linked List yang berjalan dalam O(1), operasi removeLast() di sini memerlukan pointer bantu curr untuk menelusuri rantai dari head hingga berhenti tepat saat curr.next == tail dengan kompleksitas O(n). Sebelum perulangan berjalan, dua kasus tepi wajib ditangani: list kosong langsung mengembalikan null agar tidak terjadi NullPointerException, dan list satu elemen (head == tail) mengosongkan head serta tail sekaligus karena pada kondisi itu curr.next bernilai null dan tidak pernah sama dengan tail. Pada list berisi dua elemen atau lebih, pemutusan curr.next = null harus dilakukan agar node baru yang menjadi tail tidak lagi menunjuk node lama yang telah dihapus.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi (ada kesalahan sintaks) atau belum menulis logika penghapusan." },
      { skor: 2, kriteria: "Kode berhasil dikompilasi, tetapi baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 dari 4 skenario uji (misalnya kasus normal berhasil, tetapi kasus 1 elemen gagal)." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Kode bersih, bebas kesalahan sintaks, dan lulus seluruh 4 skenario uji dengan head, tail, serta size konsisten." },
    ],
  },
  {
    kode: "PK-02",
    kategori: "kinerja",
    nomor: 2,
    urutan: 32,
    kelompokMateri: "Linked List",
    topik: "Doubly Linked List",
    judul: "Implementasi insertBefore(Object key, Node2P baru) pada DoublyLinkedList",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P3",
    skorMaks: 5,
    narasi:
      "Implementasikan method public boolean insertBefore(Object key, Node2P baru) pada kelas DoublyLinkedList untuk menyisipkan node baru tepat di depan node pertama yang datanya sama dengan key. Kontrak: 1) Kembalikan true jika berhasil, dan false jika list kosong atau key tidak ditemukan. 2) Jika key berada di head, sisipkan di depan dan perbarui head. 3) Pastikan tautan dua arah (n.next.prev == n) tetap konsisten di seluruh list dan nilai size bertambah 1.",
    pendukung:
      "class Node2P { Object data; Node2P next, prev; }\nclass DoublyLinkedList { Node2P head, tail; int size; }",
    kodeAwal:
      "public boolean insertBefore(Object key, Node2P baru) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (normal)", ringkasan: "[A, C, D], insertBefore(C, B) -> [A, B, C, D], return true" },
      { nama: "Uji 2 (key_di_head)", ringkasan: "[B, C], insertBefore(B, A) -> [A, B, C], head = A, return true" },
      { nama: "Uji 3 (key_tidak_ada)", ringkasan: "[A, B], insertBefore(Z, X) -> [A, B], return false" },
      { nama: "Uji 4 (kosong)", ringkasan: "[], insertBefore(A, X) -> [], return false" },
    ],
    solusiReferensi:
      "public boolean insertBefore(Object key, Node2P baru) {\n    Node2P curr = head;\n    while (curr != null && !curr.data.equals(key)) {\n        curr = curr.next;\n    }\n    if (curr == null) return false;\n    if (curr == head) {\n        baru.next = head;\n        head.prev = baru;\n        head = baru;\n    } else {\n        baru.prev = curr.prev;\n        baru.next = curr;\n        curr.prev.next = baru;\n        curr.prev = baru;\n    }\n    size++;\n    return true;\n}",
    pembahasan:
      "Penelusuran dimulai dari head menggunakan curr sambil memeriksa curr != null sebelum memanggil curr.data.equals(key) agar tidak terjadi NullPointerException ketika list kosong atau key tidak ada. Apabila curr == head, node tidak memiliki pendahulu (curr.prev bernilai null) sehingga cukup memperbarui dua tautan (baru.next = head dan head.prev = baru) lalu memindahkan head ke baru. Sebaliknya, pada posisi tengah atau akhir, penyisipan harus menyambungkan 4 pointer dengan urutan aman: kaitkan baru.prev = curr.prev dan baru.next = curr terlebih dahulu, lalu arahkan curr.prev.next = baru sebelum akhirnya mengubah curr.prev = baru. Jika curr.prev diubah lebih awal sebelum curr.prev.next diperbarui, alamat node pendahulu hilang sehingga rantai maju terputus dan sifat dua arah n.next.prev == n rusak.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak melakukan pencarian key di dalam list." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (kasus kosong atau key tidak ditemukan)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi tautan prev terputus atau gagal saat key berada di head." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji dengan konsistensi dua arah tetap terjaga." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji termasuk pemeriksaan dua arah (n.next.prev == n)." },
    ],
  },

  // ===================== QUEUE (PK-03 .. PK-04) =====================
  {
    kode: "PK-03",
    kategori: "kinerja",
    nomor: 3,
    urutan: 33,
    kelompokMateri: "Queue",
    topik: "Circular Array Queue",
    judul: "Implementasi enqueue() & dequeue() Circular ArrayQueue",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P3",
    skorMaks: 5,
    narasi:
      "Implementasikan method public boolean enqueue(Object x) dan public Object dequeue() pada kelas ArrayQueue dengan teknik melingkar (wraparound). Kontrak: 1) Keadaan awal: front = 0, rear = -1, count = 0. 2) enqueue(x): jika penuh (count == data.length), kembalikan false; selain itu putar rear = (rear + 1) % data.length, simpan x, tambah count, lalu kembalikan true. 3) dequeue(): jika kosong (count == 0), kembalikan null; selain itu ambil data[front], kosongkan slotnya menjadi null, putar front = (front + 1) % data.length, kurangi count, lalu kembalikan elemen tersebut.",
    pendukung:
      "class ArrayQueue { Object[] data; int front = 0, rear = -1, count = 0; }",
    kodeAwal:
      "public boolean enqueue(Object x) {\n    // Tulis kodemu di sini\n    \n}\n\npublic Object dequeue() {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (kosong)", ringkasan: "dequeue() saat antrean kosong -> return null" },
      { nama: "Uji 2 (normal)", ringkasan: "enqueue 3 data lalu dequeue 1 -> urutan FIFO tepat" },
      { nama: "Uji 3 (wraparound)", ringkasan: "kapasitas 3, enqueue 3, dequeue 2, enqueue 2 -> rear memutar ke indeks 0 dan 1" },
      { nama: "Uji 4 (penuh)", ringkasan: "enqueue saat count == data.length -> return false, data lama aman" },
    ],
    solusiReferensi:
      "public boolean enqueue(Object x) {\n    if (count == data.length) return false;\n    rear = (rear + 1) % data.length;\n    data[rear] = x;\n    count++;\n    return true;\n}\n\npublic Object dequeue() {\n    if (count == 0) return null;\n    Object item = data[front];\n    data[front] = null;\n    front = (front + 1) % data.length;\n    count--;\n    return item;\n}",
    pembahasan:
      "Pada antrean berbasis array linear biasa, indeks rear yang mencapai data.length - 1 segera dianggap penuh meskipun indeks awal sudah kosong akibat beberapa kali dequeue() (kondisi false overflow). Circular Array Queue mengatasi masalah tersebut dengan operator modulo (% data.length) setiap kali menggeser rear maupun front sehingga indeks memutar kembali ke 0 dalam waktu O(1). Karena posisi front dan rear bisa bertemu pada kondisi kosong maupun penuh, atribut count berperan membedakan keduanya secara tegas: kosong saat count == 0 dan penuh saat count == data.length. Pada dequeue(), mengosongkan data[front] = null sebelum menggeser front juga penting di Java agar referensi objek yang sudah keluar tidak tertahan di array dan dapat dibersihkan oleh garbage collector.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau logika antrean belum diterapkan." },
      { skor: 2, kriteria: "Baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi gagal pada kasus wraparound karena belum menggunakan modulo." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Lulus seluruh 4 skenario uji (kosong, normal, wraparound, penuh) secara bersih." },
    ],
  },
  {
    kode: "PK-04",
    kategori: "kinerja",
    nomor: 4,
    urutan: 34,
    kelompokMateri: "Queue",
    topik: "Priority Queue",
    judul: "Implementasi enqueue(Object inf, int prn) pada PriorityQueueList",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P3",
    skorMaks: 5,
    narasi:
      "Implementasikan method public void enqueue(Object inf, int prn) pada kelas PriorityQueueList (one-way linked list). Kontrak: 1) Nilai prn yang lebih kecil menandakan prioritas lebih tinggi sehingga ditempatkan lebih dekat ke head. 2) Apabila sudah ada node dengan nilai prn yang sama, node baru wajib diletakkan setelah seluruh node ber-prn sama tersebut (aturan FIFO). 3) Perbarui size setiap kali penyisipan berhasil.",
    pendukung:
      "class PQNode { Object inf; int prn; PQNode next; PQNode(Object inf, int prn) { this.inf = inf; this.prn = prn; } }\nclass PriorityQueueList { PQNode head; int size; }",
    kodeAwal:
      "public void enqueue(Object inf, int prn) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (kosong)", ringkasan: 'enqueue("A", 2) -> [A:2]' },
      { nama: "Uji 2 (prioritas_tertinggi)", ringkasan: 'enqueue("B", 1) -> [B:1, A:2]' },
      { nama: "Uji 3 (prioritas_sama)", ringkasan: 'enqueue("C", 1) -> [B:1, C:1, A:2] (FIFO terjaga)' },
      { nama: "Uji 4 (prioritas_terendah)", ringkasan: 'enqueue("D", 5) -> [B:1, C:1, A:2, D:5]' },
    ],
    solusiReferensi:
      "public void enqueue(Object inf, int prn) {\n    PQNode baru = new PQNode(inf, prn);\n    if (head == null || prn < head.prn) {\n        baru.next = head;\n        head = baru;\n    } else {\n        PQNode curr = head;\n        while (curr.next != null && curr.next.prn <= prn) {\n            curr = curr.next;\n        }\n        baru.next = curr.next;\n        curr.next = baru;\n    }\n    size++;\n}",
    pembahasan:
      "Penyisipan terurut pada PriorityQueueList membuat dequeue() cukup mengambil head dalam O(1), dengan konsekuensi enqueue() menelusuri list hingga O(n) untuk menemukan posisi yang tepat. Ketepatan aturan FIFO pada prioritas sama sangat bergantung pada pembedaan dua operator perbandingan: syarat di depan harus memakai prn < head.prn (bukan <=) agar elemen baru berprioritas sama tidak mendahului head, sedangkan syarat perulangan memakai curr.next.prn <= prn agar curr terus maju melewati seluruh node lama dengan prn setara. Jika perulangan keliru memakai tanda <, node baru akan menyusup di depan node lama berprioritas sama dan melanggar prinsip FIFO. Setelah curr berhenti pada node pendahulu yang tepat, tautan baru.next = curr.next harus dipasang sebelum curr.next = baru agar sisa antrean tidak terputus, lalu size ditambah satu.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak mengurutkan node berdasarkan prn." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (kasus antrean kosong)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi gagal pada kasus prioritas_sama karena melanggar FIFO." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji atau lupa memperbarui nilai size." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji termasuk aturan FIFO." },
    ],
  },

  // ===================== STACK (PK-05 .. PK-06) =====================
  {
    kode: "PK-05",
    kategori: "kinerja",
    nomor: 5,
    urutan: 35,
    kelompokMateri: "Stack",
    topik: "Stack Menggunakan Array",
    judul: "Implementasi resizing() dan push(Object x) pada ArrayStack",
    bentukInteraksi: "kode_java",
    indikator: ["I6", "I7", "I9", "I10"],
    levelTaksonomi: "P2",
    skorMaks: 5,
    narasi:
      "Implementasikan method private void resizing() dan public void push(Object x) pada kelas ArrayStack dengan konvensi top = -1 saat kosong. Kontrak: 1) Jika array penuh (top == data.length - 1), push(x) wajib memanggil resizing() terlebih dahulu. 2) resizing() membuat array baru berukuran 2 * data.length, menyalin seluruh elemen lama dari indeks 0 sampai top, lalu mengganti referensi data ke array baru tersebut. 3) Naikkan nilai top sebesar 1 lalu simpan x pada data[top].",
    pendukung: "class ArrayStack { Object[] data; int top = -1; }",
    kodeAwal:
      "private void resizing() {\n    // Gandakan kapasitas array data\n    \n}\n\npublic void push(Object x) {\n    // Panggil resizing() jika penuh, lalu masukkan x\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (normal)", ringkasan: 'kapasitas awal 2, push("A"), push("B") -> top = 1, data.length = 2' },
      { nama: "Uji 2 (penuh_resize)", ringkasan: 'lanjut push("C") -> data.length = 4, top = 2, isi = [A, B, C]' },
      { nama: "Uji 3 (resize_berulang)", ringkasan: "push 6 elemen berturut-turut -> data.length = 8, urutan utuh" },
    ],
    solusiReferensi:
      "private void resizing() {\n    Object[] baru = new Object[data.length * 2];\n    for (int i = 0; i <= top; i++) {\n        baru[i] = data[i];\n    }\n    data = baru;\n}\n\npublic void push(Object x) {\n    if (top == data.length - 1) {\n        resizing();\n    }\n    data[++top] = x;\n}",
    pembahasan:
      "Ukuran array pada Java bersifat tetap sejak dialokasikan di memori, sehingga saat top mencapai data.length - 1, operasi push(x) tidak dapat langsung menulis elemen tanpa memicu ArrayIndexOutOfBoundsException. Method resizing() memecahkan batas ini dengan mengalokasikan array baru berkapasitas dua kali lipat, menyalin isi lama, lalu memindahkan referensi data ke array baru. Pada proses penyalinan, batas perulangan wajib menggunakan i <= top (bukan i < top) karena indeks top menyimpan elemen puncak yang valid; kesalahan memakai i < top akan menyebabkan elemen paling atas hilang menjadi null setelah ukuran array membesar. Dibandingkan penambahan kapasitas secara tetap (misalnya +1 setiap kali penuh yang membuat penyalinan berulang berbiaya kuadratik), penggandaan kapasitas menjaga biaya rata-rata (amortized) push(x) tetap O(1).",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak mengimplementasikan push dan resizing." },
      { skor: 2, kriteria: "Baru lulus Uji 1 (normal), tetapi gagal saat kapasitas stack penuh." },
      { skor: 3, kriteria: "resizing() memperbesar array, tetapi salinan elemen lama belum utuh sehingga hanya lulus sebagian." },
      { skor: 4, kriteria: "Lulus 2 dari 3 skenario uji." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 3 skenario uji (normal, penuh_resize, resize_berulang)." },
    ],
  },
  {
    kode: "PK-06",
    kategori: "kinerja",
    nomor: 6,
    urutan: 36,
    kelompokMateri: "Stack",
    topik: "Infix dan Postfix",
    judul: "Implementasi evaluasiPostfix(String[] tokens) dengan Stack",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P4",
    skorMaks: 5,
    narasi:
      'Implementasikan method public int evaluasiPostfix(String[] tokens) menggunakan kelas ArrayStack yang sudah tersedia. Kontrak: 1) Setiap token berupa bilangan bulat (misalnya "12") atau operator "+", "-", "*", "/". 2) Saat menemukan operator, lakukan pop dua operan: pop pertama menjadi op2 (sisi kanan) dan pop kedua menjadi op1 (sisi kiri), lalu hitung op1 <op> op2 karena pengurangan dan pembagian tidak bersifat komutatif. 3) Kembalikan satu nilai akhir yang tersisa di puncak stack.',
    pendukung:
      "Kelas tersedia: ArrayStack st = new ArrayStack(tokens.length); // punya push(Object), pop(), isEmpty()",
    kodeAwal:
      "public int evaluasiPostfix(String[] tokens) {\n    ArrayStack st = new ArrayStack(tokens.length);\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (satu_operator)", ringkasan: '{"9", "4", "-"} -> 5' },
      { nama: "Uji 2 (normal)", ringkasan: '{"6", "2", "3", "+", "*", "4", "-"} -> 26' },
      { nama: "Uji 3 (hasil_negatif)", ringkasan: '{"3", "8", "-", "2", "*"} -> -10' },
      { nama: "Uji 4 (pembagian)", ringkasan: '{"20", "4", "/", "2", "+"} -> 7' },
    ],
    solusiReferensi:
      'public int evaluasiPostfix(String[] tokens) {\n    ArrayStack st = new ArrayStack(tokens.length);\n    for (String t : tokens) {\n        if ("+-*/".contains(t)) {\n            int op2 = (int) st.pop();\n            int op1 = (int) st.pop();\n            switch (t) {\n                case "+": st.push(op1 + op2); break;\n                case "-": st.push(op1 - op2); break;\n                case "*": st.push(op1 * op2); break;\n                case "/": st.push(op1 / op2); break;\n            }\n        } else {\n            st.push(Integer.parseInt(t));\n        }\n    }\n    return (int) st.pop();\n}',
    pembahasan:
      "Pada evaluasi Postfix, setiap token bilangan diubah ke integer lewat Integer.parseInt(t) dan disimpan ke stack hingga operator yang mengolahnya terbaca. Karena stack mengikuti prinsip LIFO, bilangan yang masuk lebih akhir (operan kanan, op2) berada di puncak dan pasti keluar pada pemanggilan pop() pertama, sedangkan operan kiri (op1) keluar pada pop() kedua. Berbeda dengan penjumlahan (+) dan perkalian (*) yang komutatif sehingga urutan terbalik tidak mengubah angka, pengurangan (-) dan pembagian (/) menghasilkan nilai keliru bila op1 dan op2 tertukar (misalnya 9 - 4 menjadi 4 - 9 = -5). Setelah hasil sementara di-push kembali ke stack sebagai operan bagi operator berikutnya, seluruh token habis diproses dalam satu lintasan O(n) dan satu nilai akhir ditarik dari puncak stack.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak menggunakan stack untuk memproses token." },
      { skor: 2, kriteria: "Baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi urutan operan pada '-' atau '/' masih terbalik." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji dengan urutan operan akurat." },
    ],
  },

  // ===================== TREE (PK-07 .. PK-08) =====================
  {
    kode: "PK-07",
    kategori: "kinerja",
    nomor: 7,
    urutan: 37,
    kelompokMateri: "Tree",
    topik: "Binary Search Tree",
    judul: "Implementasi Rekursif deleteRec(TreeNode node, int key) pada BST",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P4",
    skorMaks: 5,
    narasi:
      "Implementasikan method rekursif private TreeNode deleteRec(TreeNode node, int key) yang dipanggil oleh public void delete(int key) pada kelas BinarySearchTree. Kontrak: 1) Kasus 0 anak (daun): kembalikan null. 2) Kasus 1 anak: kembalikan anak yang tidak null (node.left atau node.right). 3) Kasus 2 anak: ganti node.key dengan nilai terkecil pada subtree kanan (Inorder Successor), lalu hapus nilai pengganti tersebut dari subtree kanan. 4) Pastikan hasil traversal Inorder tetap terurut menaik.",
    pendukung:
      "class TreeNode { int key; TreeNode left, right; }\nclass BinarySearchTree { TreeNode root; public void delete(int key) { root = deleteRec(root, key); } }",
    kodeAwal:
      "private TreeNode deleteRec(TreeNode node, int key) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (daun)", ringkasan: "BST [50,30,70,20,40,60,80], delete(20) -> Inorder [30, 40, 50, 60, 70, 80]" },
      { nama: "Uji 2 (satu_anak)", ringkasan: "lanjut delete(30) -> Inorder [40, 50, 60, 70, 80]" },
      { nama: "Uji 3 (dua_anak_root)", ringkasan: "delete(50) -> root baru = 60, Inorder [40, 60, 70, 80]" },
      { nama: "Uji 4 (tidak_ditemukan)", ringkasan: "delete(999) -> struktur pohon tidak berubah" },
    ],
    solusiReferensi:
      "private TreeNode deleteRec(TreeNode node, int key) {\n    if (node == null) return null;\n    if (key < node.key) {\n        node.left = deleteRec(node.left, key);\n    } else if (key > node.key) {\n        node.right = deleteRec(node.right, key);\n    } else {\n        if (node.left == null) return node.right;\n        if (node.right == null) return node.left;\n        TreeNode succ = node.right;\n        while (succ.left != null) succ = succ.left;\n        node.key = succ.key;\n        node.right = deleteRec(node.right, succ.key);\n    }\n    return node;\n}",
    pembahasan:
      "Penghapusan node pada BST harus mempertahankan invarian bahwa seluruh nilai di subtree kiri lebih kecil dan seluruh nilai di subtree kanan lebih besar daripada node induk. Kasus 0 anak (daun) dan 1 anak dapat disatukan lewat dua pemeriksaan ringkas (if (node.left == null) return node.right; if (node.right == null) return node.left;) karena jika kedua anak null maka nilai yang dikembalikan otomatis null, sedangkan jika memiliki satu anak maka anak tersebut langsung naik menggantikan parent-nya. Berbeda dari dua kasus sederhana tersebut, node dengan dua anak tidak dapat langsung dilepas tanpa memutus salah satu subpohon, sehingga nilainya diganti dengan Inorder Successor (node paling kiri di subtree kanan). Nilai Inorder Successor dijamin lebih besar daripada seluruh subtree kiri sekaligus lebih kecil daripada sisa subtree kanan, dan karena tidak memiliki anak kiri, penghapusan duplikatnya lewat deleteRec(node.right, succ.key) pasti jatuh ke kasus 0 atau 1 anak sehingga urutan Inorder tetap terurut menaik.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau belum menangani pencarian rekursif." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (key tidak ditemukan atau kasus daun)." },
      { skor: 3, kriteria: "Lulus kasus daun dan satu anak, tetapi gagal pada kasus dua anak." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji dengan urutan Inorder valid." },
    ],
  },
  {
    kode: "PK-08",
    kategori: "kinerja",
    nomor: 8,
    urutan: 38,
    kelompokMateri: "Tree",
    topik: "AVL Tree",
    judul: "Implementasi Rotasi Kanan rotateRight(TreeNode y) pada AVLTree",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P4",
    skorMaks: 5,
    narasi:
      "Implementasikan method private TreeNode rotateRight(TreeNode y) pada kelas AVLTree untuk memperbaiki ketidakseimbangan kasus Left-Left. Kontrak: 1) Simpan referensi x = y.left dan T2 = x.right. 2) Lakukan rotasi ke kanan dengan mengatur x.right = y dan y.left = T2. 3) Perbarui atribut height milik y terlebih dahulu, baru kemudian height milik x menggunakan helper int h(TreeNode n) yang mengembalikan 0 bila null. 4) Kembalikan x sebagai root baru subtree.",
    pendukung:
      "Ilustrasi Rotasi Kanan:\n       y                 x\n      / \\              /   \\\n     x   T3   ===>   T1     y\n    / \\                    / \\\n   T1  T2                 T2  T3\nHelper tersedia: int h(TreeNode n) { return n == null ? 0 : n.height; }",
    kodeAwal:
      "private TreeNode rotateRight(TreeNode y) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (normal_di_root)", ringkasan: "[30, 20, 10] -> root baru = 20, height(20) = 2, height(30) = 1" },
      { nama: "Uji 2 (dengan_subtree_tengah)", ringkasan: "y = 30, x = 20, T2 = 25 -> setelah rotasi, 25 menjadi y.left" },
      { nama: "Uji 3 (inorder_terjaga)", ringkasan: "urutan Inorder sebelum dan sesudah rotasi identik" },
    ],
    solusiReferensi:
      "private TreeNode rotateRight(TreeNode y) {\n    TreeNode x = y.left;\n    TreeNode T2 = x.right;\n    x.right = y;\n    y.left = T2;\n    y.height = Math.max(h(y.left), h(y.right)) + 1;\n    x.height = Math.max(h(x.left), h(x.right)) + 1;\n    return x;\n}",
    pembahasan:
      "Ketidakseimbangan Left-Left terjadi ketika subtree kiri dari y terlalu tinggi (Balance Factor > 1), sehingga rotasi kanan mengangkat x menjadi akar baru dan menurunkan y sebagai anak kanan dari x. Sebelum x.right diarahkan ke y, subtree tengah T2 = x.right wajib diamankan lalu dipasang ke y.left; karena setiap kunci pada T2 bernilai lebih besar daripada x tetapi lebih kecil daripada y, pemindahan ini menjaga sifat BST sehingga urutan Inorder tetap identik dan data di T2 tidak hilang. Setelah pointer selesai diputar, pembaruan tinggi wajib dimulai dari y terlebih dahulu baru x, sebab y kini berada di bawah x sebagai x.right. Jika urutan pembaruan tinggi dibalik (x lebih dahulu daripada y), perhitungan height milik x akan membaca nilai y.height yang masih usang sehingga Balance Factor berikutnya menjadi keliru.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau struktur pointer rotasi belum berubah." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji atau subtree tengah T2 hilang." },
      { skor: 3, kriteria: "Struktur pointer sudah benar, tetapi lupa memperbarui height milik y dan x." },
      { skor: 4, kriteria: "Lulus 2 dari 3 skenario uji (misalnya urutan pembaruan height terbalik)." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 3 skenario uji (root baru, T2 utuh, height y lalu x, Inorder terjaga)." },
    ],
  },

  // ===================== GRAPH (PK-09 .. PK-10) =====================
  {
    kode: "PK-09",
    kategori: "kinerja",
    nomor: 9,
    urutan: 39,
    kelompokMateri: "Graph",
    topik: "Adjacency List",
    judul: "Implementasi addEdge() dan getOutDegree() pada GraphList",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I9", "I10"],
    levelTaksonomi: "P3",
    skorMaks: 5,
    narasi:
      "Implementasikan method public void addEdge(int u, int v) dan public int getOutDegree(int u) pada kelas GraphList dengan atribut int n, SinglyLinkedList[] adj, dan boolean directed. Kontrak: 1) Validasi batas indeks terlebih dahulu: abaikan operasi jika u atau v berada di luar rentang 0 sampai n - 1. 2) Tambahkan v ke adj[u] melalui adj[u].addLast(new Node(v)). 3) Jika graf tak berarah (!directed) dan bukan self-loop (u != v), tambahkan pula u ke adj[v]. 4) getOutDegree(u) mengembalikan jumlah tetangga pada adj[u], atau 0 jika indeks tidak valid maupun simpul terisolasi.",
    pendukung:
      "class GraphList { int n; SinglyLinkedList[] adj; boolean directed; }",
    kodeAwal:
      "public void addEdge(int u, int v) {\n    // Tulis kodemu di sini\n    \n}\n\npublic int getOutDegree(int u) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (undirected)", ringkasan: "addEdge(0, 1) -> 1 ada di adj[0] dan 0 ada di adj[1], outDegree keduanya = 1" },
      { nama: "Uji 2 (directed)", ringkasan: "addEdge(0, 1) -> 1 ada di adj[0], adj[1] tetap kosong" },
      { nama: "Uji 3 (vertex_terisolasi)", ringkasan: "simpul 3 tanpa sisi -> getOutDegree(3) == 0" },
      { nama: "Uji 4 (indeks_tidak_valid)", ringkasan: "addEdge(-1, 5) dan getOutDegree(99) -> aman tanpa exception" },
    ],
    solusiReferensi:
      "public void addEdge(int u, int v) {\n    if (u < 0 || u >= n || v < 0 || v >= n) return;\n    adj[u].addLast(new Node(v));\n    if (!directed && u != v) {\n        adj[v].addLast(new Node(u));\n    }\n}\n\npublic int getOutDegree(int u) {\n    if (u < 0 || u >= n) return 0;\n    return adj[u].size;\n}",
    pembahasan:
      "Validasi batas indeks (0 <= u < n dan 0 <= v < n) harus dijalankan sebelum mengakses array adj agar masukan di luar rentang langsung dihentikan dan tidak memicu ArrayIndexOutOfBoundsException di Java. Untuk graf berarah (directed == true), sisi hanya dicatat satu arah dari u ke v, sedangkan pada graf tak berarah (!directed) sisi balik u juga harus ditambahkan ke adj[v] agar ketetanggaan bersifat simetris. Syarat tambahan u != v pada cabang tak berarah mencegah pencatatan ganda ketika terjadi self-loop pada simpul yang sama. Dibandingkan Adjacency Matrix yang membutuhkan perulangan sepanjang n kolom (O(n)) untuk menghitung derajat simpul, Adjacency List cukup membaca adj[u].size dalam O(1) sekaligus lebih hemat memori (O(V + E)) untuk graf jarang.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak menambahkan elemen ke adj[u]." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (hanya menangani graf berarah)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi gagal menangani indeks yang tidak valid." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji (undirected, directed, terisolasi, indeks tidak valid)." },
    ],
  },
  {
    kode: "PK-10",
    kategori: "kinerja",
    nomor: 10,
    urutan: 40,
    kelompokMateri: "Graph",
    topik: "Breadth-First Search (BFS)",
    judul: "Implementasi Breadth-First Search bfs(int start) pada GraphMatrix",
    bentukInteraksi: "kode_java",
    indikator: ["I7", "I10"],
    levelTaksonomi: "P4",
    skorMaks: 5,
    narasi:
      'Implementasikan method public String bfs(int start) pada kelas GraphMatrix (atribut int n dan int[][] adj) untuk menelusuri graf secara melebar mulai dari simpul start. Kontrak: 1) Gunakan Queue (ArrayQueue) dan array boolean[] visited berukuran n. 2) Periksa kandidat tetangga v secara berurutan dari 0 sampai n - 1. 3) Tandai visited[v] = true tepat ketika v di-enqueue agar tidak terjadi duplikasi pada graf bersiklus. 4) Kembalikan urutan simpul dipisahkan satu spasi tanpa spasi di akhir (contoh: "0 1 2 3 4").',
    pendukung:
      "class GraphMatrix { int n; int[][] adj; }\nTersedia: ArrayQueue q = new ArrayQueue(n); // enqueue(x), dequeue(), isEmpty()",
    kodeAwal:
      "public String bfs(int start) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (normal_terhubung)", ringkasan: 'graf 5 simpul dari 0 -> "0 1 2 3 4"' },
      { nama: "Uji 2 (ada_siklus)", ringkasan: 'graf segitiga 0-1-2-0 dari 0 -> "0 1 2" (tidak mengulang)' },
      { nama: "Uji 3 (tidak_terhubung)", ringkasan: 'komponen {0,1} terpisah dari {2,3}, bfs(0) -> "0 1"' },
      { nama: "Uji 4 (directed)", ringkasan: '0->2, 2->1, bfs(0) -> "0 2 1"' },
    ],
    solusiReferensi:
      'public String bfs(int start) {\n    boolean[] visited = new boolean[n];\n    ArrayQueue q = new ArrayQueue(n);\n    StringBuilder sb = new StringBuilder();\n    visited[start] = true;\n    q.enqueue(start);\n    while (!q.isEmpty()) {\n        int u = (int) q.dequeue();\n        if (sb.length() > 0) sb.append(" ");\n        sb.append(u);\n        for (int v = 0; v < n; v++) {\n            if (adj[u][v] != 0 && !visited[v]) {\n                visited[v] = true;\n                q.enqueue(v);\n            }\n        }\n    }\n    return sb.toString();\n}',
    pembahasan:
      "Algoritma BFS memanfaatkan antrean FIFO (ArrayQueue) agar semua tetangga berjarak satu sisi dari start diproses lebih dahulu sebelum melangkah ke lapisan berikutnya, sedangkan array visited[] mencatat simpul yang telah ditemukan supaya graf bersiklus tidak memicu perulangan tak hingga. Penandaan visited[v] = true wajib dilakukan tepat saat v di-enqueue, bukan ditunda sampai v di-dequeue; jika ditunda hingga dequeue, dua simpul berbeda pada lapisan yang sama dapat sama-sama melihat v sebagai belum dikunjungi lalu memasukkannya berkali-kali ke antrean hingga kapasitas ArrayQueue berukuran n meluap atau menghasilkan keluaran ganda. Pada representasi Adjacency Matrix, seluruh kolom v dari 0 sampai n - 1 diperiksa untuk setiap simpul u sehingga kompleksitas waktunya O(V^2), berbeda dengan Adjacency List yang hanya menelusuri tetangga aktif dalam O(V + E). Selain itu, penambahan spasi hanya ketika sb.length() > 0 memastikan format string bersih tanpa spasi berlebih di ujung keluaran.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak menggunakan Queue dan array visited." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji atau mengalami perulangan tak hingga pada graf bersiklus." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tetapi masih muncul simpul ganda pada graf bersiklus." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Berhasil dikompilasi bersih dan lulus seluruh 4 skenario uji (terhubung, siklus, tidak terhubung, directed)." },
    ],
  },
];
