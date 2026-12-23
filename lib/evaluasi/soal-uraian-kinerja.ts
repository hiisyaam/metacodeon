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
      "Di bawah ini ada 9 kartu langkah acak untuk operasi hapus depan removeFirst() pada Singly Linked List (punya head, tail, dan size). Di antara 9 kartu itu, ada 7 kartu yang benar dan 2 kartu pengecoh. Pilih 7 kartu yang tepat lalu susun urut dari langkah ke-1 sampai ke-7 supaya jalan di semua kondisi (kosong, 1 node, banyak node), lalu tandai 2 kartu pengecohnya.",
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
      "Langkah removeFirst() dimulai dengan cek kosong (K-D), simpan head ke temp (K-F), tangani kasus 1 node (K-H) atau banyak node (K-A), putuskan temp.next = null (K-G), kurangi size (K-E), lalu kembalikan temp (K-C). Pengecohnya adalah K-B (penelusuran sampai sebelum tail cuma dibutuhkan removeLast) dan K-I (hapus node mengurangi size, bukan menambah).",
    rubrik: [
      { skor: 1, kriteria: "Urutan benar kurang dari 3 langkah atau masih memasukkan kedua pengecoh." },
      { skor: 2, kriteria: "3 sampai 4 langkah cocok, tapi pengecekan kosong/satu node atau pengecoh belum tepat." },
      { skor: 3, kriteria: "5 sampai 6 langkah sudah logis, tapi masih ada urutan tertukar atau baru 1 pengecoh tepat." },
      { skor: 4, kriteria: "Semua 7 langkah benar (termasuk variasi sah K-G/K-E), tapi pengecoh belum lengkap." },
      { skor: 5, kriteria: "Semua 7 langkah runtut dan tepat serta kedua pengecoh (K-B, K-I) teridentifikasi benar." },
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
      "Perhatikan method addFirst(Node2P baru) pada kelas DoublyLinkedList di bawah ini. Tiap Node2P punya atribut Object data, Node2P next, dan Node2P prev. Isi keempat bagian rumpang [1], [2], [3], dan [4] pakai ekspresi Java yang tepat supaya head, tail, next, prev, dan size tetap konsisten.",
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
      "Saat list kosong, head dan tail sama-sama menunjuk baru ([1] baru). Saat list sudah berisi, baru.next disambung ke head lama ([2] head), head.prev diarahkan balik ke baru ([3] baru), lalu head pindah ke baru. Terakhir, size bertambah satu ([4] size++).",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang benar." },
      { skor: 2, kriteria: "Tepat 1 dari 4 bagian rumpang benar." },
      { skor: 3, kriteria: "Tepat 2 dari 4 bagian rumpang benar." },
      { skor: 4, kriteria: "Tepat 3 dari 4 bagian rumpang benar." },
      { skor: 5, kriteria: "Semua 4 bagian rumpang ([1] baru, [2] head, [3] baru, [4] size++) tepat dan valid di Java." },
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
      "Tersedia 9 blok pseudocode acak untuk operasi enqueue(x) di Circular Array Queue (atribut: data[], front, rear, count, kapasitas). Ada 7 blok benar dan 2 blok pengecoh. Pilih 7 blok yang benar lalu susun urut menjadi pseudocode yang rapi, serta tandai 2 blok pengecoh yang tidak dipakai.",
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
      "Urutan: P-2 -> P-9 -> P-4 -> P-5 -> P-3 -> P-1 -> P-6. Pengecoh: P-7 (geser front milik dequeue) dan P-8 (kurangi count milik dequeue).",
    pembahasan:
      "Operasi enqueue(x) cek dulu apakah antrean penuh (P-2, P-9, P-4, P-5). Jika masih muat, putar rear pakai modulo (P-3), simpan data[rear] <- x (P-1), lalu tambah count (P-6). Blok P-7 (geser front) dan P-8 (kurangi count) adalah tugas dequeue(), bukan enqueue().",
    rubrik: [
      { skor: 1, kriteria: "Susunan blok belum membentuk alur cek penuh maupun pembaruan rear." },
      { skor: 2, kriteria: "Sebagian blok benar tapi masih memasukkan blok pengecoh." },
      { skor: 3, kriteria: "Mayoritas blok benar tapi urutan P-3 dan P-1 tertukar atau blok JIKA belum rapi." },
      { skor: 4, kriteria: "Semua 7 blok urut dan tepat, tapi pengecoh belum lengkap ditandai." },
      { skor: 5, kriteria: "Semua 7 blok urut tepat (P-2, P-9, P-4, P-5, P-3, P-1, P-6) dan kedua pengecoh (P-7, P-8) benar." },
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
      'Sistem antrean UGD memakai Priority Queue (prn 1 = paling darurat, prn 2 = sedang, prn 3 = ringan; prioritas sama mengikuti FIFO). Saat ini antrean dari head ke belakang berisi: [(Budi, prn=1) -> (Siti, prn=2) -> (Andi, prn=3)]. Lalu berjalan 3 operasi berurutan: 1) enqueue("Rina", prn=2), 2) enqueue("Dono", prn=1), 3) dequeue(). Tentukan pasien yang dipanggil pada langkah ke-3 dan urutan akhir nama pasien dari depan ke belakang!',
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
      "Setelah enqueue(Rina, 2), Rina masuk di belakang Siti (FIFO): [Budi:1, Siti:2, Rina:2, Andi:3]. Setelah enqueue(Dono, 1), Dono masuk di belakang Budi (FIFO): [Budi:1, Dono:1, Siti:2, Rina:2, Andi:3]. Saat dequeue() dipanggil, Budi (prn=1 paling depan) keluar sehingga tersisa: Dono -> Siti -> Rina -> Andi.",
    rubrik: [
      { skor: 1, kriteria: "Pasien dipanggil dan urutan akhir antrean belum tepat." },
      { skor: 2, kriteria: "Baru memahami gambaran input/output, tapi urutan FIFO prioritas sama masih keliru." },
      { skor: 3, kriteria: "Pasien dipanggil benar (Budi), tapi posisi Rina atau Dono tertukar." },
      { skor: 4, kriteria: "Pasien dipanggil dan urutan akhir tepat, tapi uraian input-output masih kurang lengkap." },
      { skor: 5, kriteria: "Input-output jelas, pasien dipanggil Budi, dan urutan akhir Dono -> Siti -> Rina -> Andi tepat." },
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
      "Lihat kelas LinkedStack (punya atribut Node top dan int size) di bawah ini yang menyimpan riwayat langkah gim. Method push(Object x) menaruh elemen di puncak stack (top), sedangkan pop() menghapus dan mengembalikan data paling atas. Lengkapi keempat bagian kosong [1], [2], [3], dan [4] supaya keduanya jalan mulus.",
    pendukung:
      "public void push(Object x) {\n    Node baru = new Node(x);\n    baru.next = [1];\n    top = [2];\n    size++;\n}\n\npublic Object pop() {\n    if ([3]) return null;\n    Object hasil = top.data;\n    top = [4];\n    size--;\n    return hasil;\n}",
    daftarSlot: [
      { nomor: 1, label: "Isian [1] (baru.next menunjuk ke puncak lama)", kunciDiterima: ["top"], contohBenar: "top" },
      { nomor: 2, label: "Isian [2] (puncak baru setelah push)", kunciDiterima: ["baru"], contohBenar: "baru" },
      {
        nomor: 3,
        label: "Isian [3] (cek apakah stack kosong)",
        kunciDiterima: ["top == null", "size == 0", "isEmpty()"],
        contohBenar: "top == null",
      },
      { nomor: 4, label: "Isian [4] (geser top ke node di bawahnya)", kunciDiterima: ["top.next"], contohBenar: "top.next" },
    ],
    kunciRingkas: "[1] top, [2] baru, [3] top == null (atau size == 0 / isEmpty()), [4] top.next.",
    pembahasan:
      "Di push(), node baru dikaitkan ke top lama (baru.next = top) lalu top dipindah ke baru. Di pop(), cek dulu apakah stack kosong (top == null), ambil top.data, lalu geser top = top.next.",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang benar." },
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
      "Telusuri proses konversi ekspresi Infix ini jadi notasi Postfix pakai satu stack operator: ( A + B ) * C - D / E. Isi hasil sementara di 3 titik pemeriksaan penting serta tuliskan hasil akhir ekspresi Postfix lengkapnya.",
    pendukung:
      "Prioritas operator: '*' dan '/' (tinggi) > '+' dan '-' (rendah); asosiatif kiri.",
    kunciTerstruktur: {
      hasilPostfix: "A B + C * D E / -",
      setelahKurungTutup: "AB+",
      saatKetemuMinus: "AB+C*",
      stackSebelumAkhir: "-/",
    },
    kunciRingkas:
      "Setelah ')': AB+; saat ketemu '-': AB+C*; stack setelah '/': -/; hasil akhir Postfix: A B + C * D E / -.",
    pembahasan:
      "Jejak singkat: '(' masuk stack -> A, B ke output, '+' di stack -> ketemu ')' keluarkan '+' jadi AB+ -> '*' masuk stack -> C ke output (AB+C) -> ketemu '-' keluarkan '*' dulu (AB+C*) lalu '-' masuk stack -> D ke output -> '/' masuk stack (lebih tinggi dari '-', stack jadi '-/') -> E ke output -> akhir ekspresi keluarkan '/' lalu '-', hasil akhir: A B + C * D E / -.",
    rubrik: [
      { skor: 1, kriteria: "Hasil Postfix dan jejak penelusuran stack belum tepat." },
      { skor: 2, kriteria: "Baru sebagian jejak benar, penanganan kurung atau prioritas masih keliru." },
      { skor: 3, kriteria: "Tanda kurung (A+B) sudah benar, tapi prioritas '*' atau '/' terhadap '-' masih keliru." },
      { skor: 4, kriteria: "Hasil akhir Postfix benar, namun 1-2 titik jejak stack masih kurang tepat." },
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
      "Tersedia blok pseudocode acak untuk fungsi rekursif insert(node, x) pada Binary Search Tree (nilai lebih kecil masuk anak kiri, lebih besar masuk anak kanan). Pilih blok yang benar lalu susun urut jadi pseudocode rekursif yang lengkap, serta tandai 2 blok pengecohnya.",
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
      "Kasus dasar mengecek apakah node kosong lalu membuat node baru (B-1, B-2, B-8A). Jika tidak kosong, bandingkan x dengan node.key: lebih kecil ke kiri (B-3, B-4), lebih besar ke kanan (B-5, B-6, B-8B), lalu kembalikan node (B-7). B-9 keliru menukar cabang kanan ke kiri, dan B-10 mengembalikan null yang bakal menghapus subtree.",
    rubrik: [
      { skor: 1, kriteria: "Kasus dasar maupun cabang rekursif kiri/kanan belum tepat." },
      { skor: 2, kriteria: "Baru sebagian kasus dasar atau satu cabang, dan masih memasukkan pengecoh." },
      { skor: 3, kriteria: "Kasus dasar dan cabang kiri/kanan sudah ada, tapi lupa mengembalikan node (B-7)." },
      { skor: 4, kriteria: "Seluruh blok urut dan tepat, tapi pengecoh belum lengkap ditandai." },
      { skor: 5, kriteria: "Seluruh blok rekursif urut rapi dan kedua pengecoh (B-9, B-10) teridentifikasi." },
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
      "Perhatikan method insert(int val) pada kelas MaxHeap berbasis array 0-indeks (int[] heap, int size). Elemen baru selalu ditaruh di posisi paling belakang lalu dinaikkan (reheapification upward) selama nilainya lebih besar daripada parent-nya. Lengkapi keempat bagian rumpang [1], [2], [3], dan [4] dengan ekspresi Java yang tepat.",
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
      "Elemen baru val masuk ke heap[size], lalu i mulai di posisi itu. Dalam loop, parent dihitung (i - 1) / 2. Selama heap[i] > heap[parent], nilai ditukar lalu i naik menjadi parent.",
    rubrik: [
      { skor: 1, kriteria: "Belum ada bagian rumpang yang benar." },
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
      "Di bawah ini ada 8 kartu langkah acak untuk penelusuran Breadth-First Search (BFS) mulai dari simpul awal s dengan array boolean[] visited. Ada 6 kartu langkah BFS yang benar dan 2 kartu pengecoh. Pilih 6 kartu yang tepat lalu susun urut dari 1 sampai 6, serta tandai 2 kartu pengecohnya.",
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
      "BFS diawali inisialisasi Queue kosong dan array visited=false (G-7), tandai visited[s]=true (G-2), masukkan s ke Queue (G-5), lalu selama Queue belum kosong dequeue simpul u (G-1), catat u ke hasil kunjungan (G-3), dan enqueue semua tetangga v yang belum dikunjungi sambil menandai visited[v]=true (G-4). Pengecohnya G-6 (Stack adalah ciri DFS) dan G-8 (menghapus sisi tidak dilakukan saat BFS).",
    rubrik: [
      { skor: 1, kriteria: "Urutan tidak membentuk alur BFS dan masih memakai kartu pengecoh." },
      { skor: 2, kriteria: "Baru 2 sampai 3 langkah tepat dan belum membedakan BFS dari DFS." },
      { skor: 3, kriteria: "4 sampai 5 langkah benar, namun posisi loop atau penandaan visited belum tepat." },
      { skor: 4, kriteria: "Semua 6 langkah BFS benar, tapi 2 kartu pengecoh belum lengkap ditandai." },
      { skor: 5, kriteria: "Semua 6 langkah BFS runtut dan kedua pengecoh (G-6, G-8) benar." },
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
      "Potongan kode di bawah ini ditujukan untuk graf tak berarah (undirected) berbasis Adjacency Matrix (int[][] adj ukuran n x n). Di dalamnya ada tepat 1 kesalahan sintaks (gagal kompilasi) dan 1 kesalahan logika (hasil getDegree(v) salah untuk graf tak berarah). Sebutkan baris error sintaks beserta perbaikannya, lalu tuliskan perbaikan logika pada addEdge.",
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
      "a) Error sintaks ada di Baris 8: perintah deg++ belum ditutup titik koma (;), perbaikannya deg++;. b) Error logika ada di method addEdge: untuk graf tak berarah, sisi (u, v) harus simetris sehingga wajib menambahkan adj[v][u] = 1;. Tanpa itu, getDegree(v) tidak ikut menghitung sisi yang masuk lewat addEdge(u, v).",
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
      "Tulis method public Node removeLast() di kelas SinglyLinkedList untuk menghapus dan mengembalikan node paling belakang. Kontrak: 1) Jika kosong, kembalikan null. 2) Jika satu node (head == tail), simpan node itu, atur head = null dan tail = null, kurangi size, lalu kembalikan node. 3) Jika 2 node atau lebih, telusuri sampai node tepat sebelum tail (curr.next != tail), simpan tail ke temp, putuskan curr.next = null, geser tail = curr, kurangi size, lalu kembalikan temp.",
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
      "Kasus tepi penting di removeLast() adalah list kosong dan list satu elemen (head == tail). Untuk dua elemen atau lebih, pointer bantu curr berhenti tepat di node sebelum tail lalu memutus curr.next = null dan menjadikan curr sebagai tail baru.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi (ada error sintaks) atau belum menulis logika penghapusan." },
      { skor: 2, kriteria: "Kode terkompilasi, tapi baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 dari 4 skenario uji (misalnya kasus normal jalan tapi kasus 1 elemen gagal)." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Kode bersih, tanpa error sintaks, dan lulus seluruh 4 skenario uji dengan head, tail, dan size konsisten." },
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
      "Implementasikan method public boolean insertBefore(Object key, Node2P baru) pada kelas DoublyLinkedList untuk menyisipkan node baru tepat di depan node pertama yang datanya sama dengan key. Kontrak: 1) Kembalikan true jika berhasil, dan false jika list kosong atau key tidak ada. 2) Jika key ada di head, sisipkan di depan dan perbarui head. 3) Pastikan tautan dua arah (n.next.prev == n) tetap konsisten di seluruh list dan size bertambah 1.",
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
      "Telusuri list memakai curr sampai menemukan key. Jika curr == null kembalikan false. Jika curr == head, geser head ke baru; selain itu sambungkan 4 pointer dua arah (baru.prev, baru.next, curr.prev.next, curr.prev) secara urut sebelum memutus rantai lama.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak mencari key di list." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (kosong / tidak ditemukan)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi tautan prev putus atau gagal di posisi head." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji dengan konsistensi dua arah terjaga." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji termasuk cek dua arah (n.next.prev == n)." },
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
      "Implementasikan method public boolean enqueue(Object x) dan public Object dequeue() pada kelas ArrayQueue dengan teknik melingkar (wraparound). Kontrak: 1) Awal: front = 0, rear = -1, count = 0. 2) enqueue(x): jika penuh (count == data.length) kembalikan false; selain itu putar rear = (rear + 1) % data.length, simpan x, tambah count, kembalikan true. 3) dequeue(): jika kosong (count == 0) kembalikan null; selain itu ambil data[front], kosongkan slotnya, putar front = (front + 1) % data.length, kurangi count, kembalikan elemen.",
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
      "Kunci Circular Array Queue adalah memakai operator modulo (% data.length) setiap kali menggeser rear maupun front, dan memakai count untuk membedakan kondisi kosong (count == 0) serta penuh (count == data.length).",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau logika antrean belum diterapkan." },
      { skor: 2, kriteria: "Baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi gagal di wraparound (belum pakai modulo)." },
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
      "Implementasikan method public void enqueue(Object inf, int prn) pada kelas PriorityQueueList (one-way linked list). Kontrak: 1) Nilai prn lebih kecil artinya prioritas lebih tinggi dan ditaruh lebih dekat ke head. 2) Kalau ada node dengan prn yang sama, node baru wajib ditaruh setelah semua node ber-prn sama tersebut (aturan FIFO). 3) Perbarui size setiap penyisipan berhasil.",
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
      "Perhatikan tanda perbandingan: pakai prn < head.prn di depan dan curr.next.prn <= prn di loop! Tanda <= membuat node baru selalu melewati semua node lama ber-prn sama, sehingga aturan FIFO terjaga.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak mengurutkan berdasarkan prn." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (kosong)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi gagal di prioritas_sama (melanggar FIFO)." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji atau lupa menambah size." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji termasuk aturan FIFO." },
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
      "Implementasikan method private void resizing() dan public void push(Object x) pada kelas ArrayStack (konvensi top = -1 saat kosong). Kontrak: 1) Jika array penuh (top == data.length - 1), push(x) wajib memanggil resizing() dulu. 2) resizing() membuat array baru ukuran 2 * data.length, menyalin semua elemen lama dari indeks 0 sampai top, lalu mengganti referensi data ke array baru. 3) Naikkan top dan simpan x di data[top].",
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
      "Saat menyalin elemen lama di resizing(), batas perulangannya harus i <= top (bukan i < top) supaya elemen paling atas ikut tersalin ke array baru sebelum referensi data diganti.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak menulis push dan resizing." },
      { skor: 2, kriteria: "Baru lulus Uji 1 (normal), tapi gagal saat stack penuh." },
      { skor: 3, kriteria: "resizing() memperbesar array, tapi salinan elemen lama belum utuh (lulus sebagian)." },
      { skor: 4, kriteria: "Lulus 2 dari 3 skenario uji." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 3 skenario uji (normal, penuh_resize, resize_berulang)." },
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
      'Implementasikan method public int evaluasiPostfix(String[] tokens) menggunakan kelas ArrayStack yang sudah tersedia. Kontrak: 1) Tiap token adalah bilangan bulat (misal "12") atau operator "+", "-", "*", "/". 2) Saat ketemu operator, pop dua operan: pop pertama adalah op2 (sisi kanan) dan pop kedua adalah op1 (sisi kiri), lalu hitung op1 <op> op2 (ingat pengurangan dan pembagian tidak komutatif!). 3) Kembalikan satu nilai akhir dari puncak stack.',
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
      "Kesalahan paling sering pada evaluasi Postfix adalah urutan pop operan yang terbalik. Karena stack bersifat LIFO, angka yang masuk belakangan (operan kanan, op2) keluar duluan saat pop pertama.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak memakai stack untuk memproses token." },
      { skor: 2, kriteria: "Baru lulus 1 dari 4 skenario uji." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi urutan operan '-' atau '/' terbalik." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji dengan urutan operan akurat." },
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
      "Implementasikan method rekursif private TreeNode deleteRec(TreeNode node, int key) (dipanggil oleh public void delete(int key)) pada kelas BinarySearchTree. Kontrak: 1) Kasus 0 anak (daun): kembalikan null. 2) Kasus 1 anak: kembalikan anak yang tidak null (node.left atau node.right). 3) Kasus 2 anak: ganti node.key dengan nilai terkecil di subtree kanan (inorder successor), lalu hapus nilai pengganti itu dari subtree kanan. 4) Pastikan hasil Inorder tetap terurut menaik.",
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
      "Saat menghapus node dengan dua anak, cari inorder successor (node paling kiri di subtree kanan), salin nilainya ke node.key, lalu panggil deleteRec pada node.right untuk menghapus duplikat nilai successor tersebut.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau belum menangani pencarian rekursif." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (tidak ditemukan atau daun)." },
      { skor: 3, kriteria: "Lulus kasus daun dan satu anak, tapi gagal di kasus dua anak." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji dengan urutan Inorder valid." },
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
      "Implementasikan method private TreeNode rotateRight(TreeNode y) pada kelas AVLTree untuk menangani ketidakseimbangan kasus Left-Left. Kontrak: 1) Ambil x = y.left dan T2 = x.right. 2) Putar ke kanan: x.right = y dan y.left = T2. 3) Perbarui height milik y dulu, baru height milik x memakai helper int h(TreeNode n) (bernilai 0 jika null). 4) Kembalikan x sebagai root baru subtree.",
    pendukung:
      "Ilustrasi Rotasi Kanan:\n       y                 x\n      / \\              /   \\\n     x   T3   ===>   T1     y\n    / \\                    / \\\n   T1  T2                 T2  T3\nHelper tersedia: int h(TreeNode n) { return n == null ? 0 : n.height; }",
    kodeAwal:
      "private TreeNode rotateRight(TreeNode y) {\n    // Tulis kodemu di sini\n    \n}",
    daftarKasusUji: [
      { nama: "Uji 1 (normal_di_root)", ringkasan: "[30, 20, 10] -> root baru = 20, height(20) = 2, height(30) = 1" },
      { nama: "Uji 2 (dengan_subtree_tengah)", ringkasan: "y = 30, x = 20, T2 = 25 -> setelah rotasi, 25 jadi y.left" },
      { nama: "Uji 3 (inorder_terjaga)", ringkasan: "urutan Inorder sebelum dan sesudah rotasi identik" },
    ],
    solusiReferensi:
      "private TreeNode rotateRight(TreeNode y) {\n    TreeNode x = y.left;\n    TreeNode T2 = x.right;\n    x.right = y;\n    y.left = T2;\n    y.height = Math.max(h(y.left), h(y.right)) + 1;\n    x.height = Math.max(h(x.left), h(x.right)) + 1;\n    return x;\n}",
    pembahasan:
      "Urutan pembaruan tinggi wajib y terlebih dahulu lalu x, karena setelah rotasi kanan y berada di bawah x. Subtree tengah T2 harus dipindah ke y.left agar sifat BST (Inorder) tidak berubah.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau struktur pointer rotasi belum berubah." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji atau subtree tengah T2 hilang." },
      { skor: 3, kriteria: "Struktur pointer benar, tapi lupa memperbarui height y dan x." },
      { skor: 4, kriteria: "Lulus 2 dari 3 skenario uji (misalnya urutan update height terbalik)." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 3 skenario uji (root baru, T2 utuh, height y lalu x, Inorder terjaga)." },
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
      "Implementasikan method public void addEdge(int u, int v) dan public int getOutDegree(int u) pada kelas GraphList (atribut: int n, SinglyLinkedList[] adj, boolean directed). Kontrak: 1) Validasi indeks: abaikan jika u atau v di luar 0 sampai n - 1. 2) Tambahkan v ke adj[u] lewat adj[u].addLast(new Node(v)). 3) Jika graf tak berarah (!directed) dan bukan self-loop (u != v), tambahkan juga u ke adj[v]. 4) getOutDegree(u) mengembalikan jumlah tetangga di adj[u] (0 jika tidak valid atau terisolasi).",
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
      "Selalu validasi batas indeks (0 <= u < n dan 0 <= v < n) sebelum mengakses array adj agar tidak memicu error saat indeks di luar jangkauan. Pada graf tak berarah, tambahkan sisi balik selama bukan self-loop (u != v).",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak menambahkan elemen ke adj[u]." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji (hanya graf berarah)." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi gagal menangani indeks tidak valid." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji (undirected, directed, terisolasi, indeks tidak valid)." },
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
      'Implementasikan method public String bfs(int start) pada kelas GraphMatrix (atribut: int n, int[][] adj) untuk menelusuri graf secara melebar dari simpul start. Kontrak: 1) Pakai Queue (ArrayQueue) dan array boolean[] visited ukuran n. 2) Cek tetangga v urut dari 0 sampai n - 1. 3) Tandai visited[v] = true tepat saat v di-enqueue supaya tidak dobel di graf bersiklus. 4) Kembalikan urutan simpul dipisahkan satu spasi tanpa spasi akhir (contoh: "0 1 2 3 4").',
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
      "Menandai visited[v] = true tepat saat enqueue (bukan saat dequeue) mencegah simpul yang sama masuk antrean lebih dari sekali pada graf bersiklus.",
    rubrik: [
      { skor: 1, kriteria: "Kode gagal dikompilasi atau tidak memakai Queue dan visited." },
      { skor: 2, kriteria: "Baru lulus 1 skenario uji atau mengalami loop tak hingga pada graf bersiklus." },
      { skor: 3, kriteria: "Lulus 2 skenario uji, tapi masih ada simpul duplikat pada graf bersiklus." },
      { skor: 4, kriteria: "Lulus 3 dari 4 skenario uji." },
      { skor: 5, kriteria: "Terkompilasi bersih dan lulus seluruh 4 skenario uji (terhubung, siklus, tidak terhubung, directed)." },
    ],
  },
];
