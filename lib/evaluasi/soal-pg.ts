/**
 * 20 Soal Pilihan Ganda Evaluasi Metacodeon (PG-01 sampai PG-20)
 * Mencakup 5 kelompok materi: Linked List, Queue, Stack, Tree, dan Graph.
 * Disusun dengan bahasa Indonesia baku yang komunikatif serta pendekatan sebab-akibat.
 */

import type { SoalPilihanGanda } from "./tipe-evaluasi";

export const DAFTAR_SOAL_PILIHAN_GANDA: SoalPilihanGanda[] = [
  // ===================== LINKED LIST (PG-01 .. PG-04) =====================
  {
    kode: "PG-01",
    kategori: "pilihan_ganda",
    nomor: 1,
    urutan: 1,
    kelompokMateri: "Linked List",
    topik: "Singly Linked List",
    judul: "Kondisi Batas Pointer tail pada removeFirst()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I2"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      "Pada Singly Linked List yang memiliki pointer head (menunjuk node pertama) dan tail (menunjuk node terakhir), operasi removeFirst() digunakan untuk menghapus node paling depan. Pada kondisi manakah pointer tail harus ikut diubah nilainya saat removeFirst() dijalankan?",
    pendukung:
      'Struktur Singly Linked List:\n  head -> [data: "A", next] -> [data: "B", next] -> [data: "C", next: null] <- tail\n\nKondisi satu node:\n  head == tail -> [data: "A", next: null]',
    opsi: [
      {
        huruf: "A",
        teks: "Saat list berisi tepat dua node, karena setelah node depan dihapus, head dan tail harus menunjuk node yang sama.",
      },
      {
        huruf: "B",
        teks: "Hanya saat list berisi tepat satu node, karena penghapusan tersebut membuat list menjadi kosong sehingga head dan tail sama-sama harus menjadi null.",
      },
      {
        huruf: "C",
        teks: "Saat list berisi satu atau dua node, agar referensi tail tetap sejajar dengan pergeseran pointer head.",
      },
      {
        huruf: "D",
        teks: "Setiap kali removeFirst() dijalankan pada list yang tidak kosong, agar pointer tail ikut bergeser satu langkah mengikuti head.",
      },
      {
        huruf: "E",
        teks: "Tidak pernah diubah pada kondisi apa pun, karena removeFirst() hanya menyentuh pointer head di bagian depan list.",
      },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Ketika Singly Linked List hanya memiliki satu node, pointer head dan tail menunjuk alamat memori yang sama (head == tail) dengan head.next bernilai null. Saat removeFirst() menggeser head = head.next, nilai head berubah menjadi null yang menandakan list kini kosong. Jika pointer tail tidak ikut diubah menjadi null, tail akan tetap menyimpan referensi ke node yang sudah dihapus (dangling reference) sehingga operasi berikutnya seperti addLast() dapat mengaitkan node baru ke node usang tersebut. Berbeda dengan kondisi dua node atau lebih: karena tail sudah menunjuk node terakhir, pergeseran head ke head.next tidak mengubah posisi ujung belakang sehingga tail tetap valid tanpa perlu dimodifikasi. Pada implementasi Java, kondisi batas ini dijaga dengan pemeriksaan if (head == null) { tail = null; } tepat setelah head digeser.",
  },
  {
    kode: "PG-02",
    kategori: "pilihan_ganda",
    nomor: 2,
    urutan: 2,
    kelompokMateri: "Linked List",
    topik: "Singly Linked List",
    judul: "Telusuri Perubahan Pointer removeFirst()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I4"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      'Sebuah printer laboratorium menyimpan antrean dokumen dalam Singly Linked List: head -> ["Laporan"] -> ["Tugas"] -> ["Surat"] <- tail dengan size = 3. Operasi removeFirst() dijalankan satu kali dengan urutan: simpan head ke temp, geser head = head.next, putuskan temp.next = null, lalu kurangi size. Manakah keadaan akhir list (head, tail, size, dan data yang dikembalikan) yang benar?',
    pendukung:
      'Keadaan Awal (size = 3):\n  head -> ["Laporan"] -> ["Tugas"] -> ["Surat"] <- tail',
    opsi: [
      {
        huruf: "A",
        teks: 'head menunjuk "Tugas", tail menunjuk "Surat", size = 3, dan data yang dikembalikan "Laporan".',
      },
      {
        huruf: "B",
        teks: 'head menunjuk "Tugas", tail menunjuk "Tugas", size = 2, dan data yang dikembalikan "Laporan".',
      },
      {
        huruf: "C",
        teks: 'head menunjuk "Tugas", tail menunjuk "Surat", size = 2, dan data yang dikembalikan "Laporan".',
      },
      {
        huruf: "D",
        teks: 'head menunjuk "Laporan", tail menunjuk "Tugas", size = 2, dan data yang dikembalikan "Surat".',
      },
      {
        huruf: "E",
        teks: 'head menunjuk "Tugas", tail menunjuk null, size = 2, dan data yang dikembalikan "Laporan".',
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      'Operasi removeFirst() perlu menyimpan referensi node depan ke variabel sementara temp terlebih dahulu agar data "Laporan" tidak hilang ketika head bergeser. Saat head = head.next dijalankan, head berpindah menunjuk node "Tugas" sebagai elemen terdepan baru, lalu temp.next = null memutus tautan node lama dari rantai list supaya objeknya dapat dibersihkan oleh garbage collector Java. Karena masih tersisa dua node di dalam list, pointer tail tidak berubah dan tetap menunjuk "Surat", sedangkan size berkurang dari 3 menjadi 2. Sebagai perbandingan terhadap pengecoh: opsi A tidak memperbarui size sehingga jumlah elemen tidak sinkron, opsi B keliru menggeser tail, opsi D menukar mekanisme removeFirst() dengan removeLast(), dan opsi E salah menerapkan aturan kasus satu node (tail = null) pada list yang belum kosong.',
  },
  {
    kode: "PG-03",
    kategori: "pilihan_ganda",
    nomor: 3,
    urutan: 3,
    kelompokMateri: "Linked List",
    topik: "Doubly Linked List",
    judul: "Evaluasi Dampak Urutan Pointer insertAfter()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I5"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Perhatikan pseudocode di bawah ini untuk menyisipkan node baru tepat setelah node curr (di tengah list) pada Doubly Linked List. Evaluasi urutan keempat baris tersebut. Masalah apa yang muncul saat algoritma ini dijalankan pada kasus curr bukan tail?",
    pendukung:
      "Kondisi awal (curr di tengah list):\n  ... <-> [curr] <-> [sesudah] <-> ...\n\nPseudocode penyisipan setelah curr:\n  1. curr.next <- baru\n  2. baru.prev <- curr\n  3. baru.next <- curr.next\n  4. curr.next.prev <- baru",
    opsi: [
      {
        huruf: "A",
        teks: "Referensi ke node sesudah curr langsung hilang pada baris 1 sehingga baris 3 membuat baru.next menunjuk ke dirinya sendiri (baru).",
      },
      {
        huruf: "B",
        teks: "Referensi ke node sebelum curr hilang pada baris 2 sehingga node curr terputus dari bagian depan list.",
      },
      {
        huruf: "C",
        teks: "Baris 4 memicu NullPointerException karena baru.next masih bernilai null saat baris 4 dijalankan.",
      },
      {
        huruf: "D",
        teks: "Tautan arah maju (next) tetap tersambung ke node sesudah curr, hanya tautan arah mundur (prev) dari node sesudah curr yang belum diperbarui.",
      },
      {
        huruf: "E",
        teks: "Keempat baris tersebut sudah benar untuk penyisipan di tengah list dan hanya gagal jika curr berada pada posisi tail.",
      },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Pada Doubly Linked List, node sesudah curr di tengah list hanya dapat diakses melalui pointer curr.next sebelum tautan tersebut diubah. Ketika baris 1 langsung menimpa curr.next dengan baru, alamat memori node sesudah curr seketika terputus karena tidak ada variabel lain yang menyimpannya. Akibatnya, saat baris 3 mengeksekusi baru.next <- curr.next, nilai curr.next sudah berisi baru sehingga baru.next justru menunjuk ke dirinya sendiri (membentuk siklus), sementara sisa list di belakangnya hilang dari rantai. Dibandingkan dengan urutan yang salah tersebut, penyisipan yang benar di Java harus mengaitkan node baru ke tetangga belakang terlebih dahulu (baru.next = curr.next; curr.next.prev = baru;) sebelum mengubah curr.next = baru dan baru.prev = curr.",
  },
  {
    kode: "PG-04",
    kategori: "pilihan_ganda",
    nomor: 4,
    urutan: 4,
    kelompokMateri: "Linked List",
    topik: "Circular Linked List",
    judul: "Temukan Bug Logika addLast() Circular List",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I10"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Perhatikan method addLast(Node baru) untuk Circular Singly Linked List (aturan wajib: tail.next == head) di bawah ini. Kode tersebut lolos kompilasi tanpa galat sintaks, tetapi gagal saat penelusuran melingkar ketika list sudah berisi minimal satu node. Baris manakah yang menjadi sumber bug logikanya?",
    pendukung:
      "1  public void addLast(Node baru) {\n2      if (head == null) {\n3          head = tail = baru;\n4          tail.next = head;\n5      } else {\n6          tail.next = baru;\n7          tail = baru;\n8          tail.next = null;\n9      }\n10     size++;\n11 }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 4, karena saat list hanya berisi satu node, tail.next seharusnya dibiarkan null sampai node kedua masuk.",
      },
      {
        huruf: "B",
        teks: "Baris 6, karena tail.next = baru seharusnya ditulis setelah tail = baru agar pointer tail tidak tertimpa.",
      },
      {
        huruf: "C",
        teks: "Baris 7, karena pointer tail seharusnya tetap berada pada node lama sementara head berpindah ke baru.",
      },
      {
        huruf: "D",
        teks: "Baris 8, karena tail.next diisi null padahal pada list melingkar tail.next harus kembali menunjuk ke head.",
      },
      {
        huruf: "E",
        teks: "Baris 10, karena size++ berada di luar blok if-else sehingga node pertama terhitung dua kali.",
      },
    ],
    kunciJawaban: "D",
    pembahasan:
      "Ciri utama Circular Singly Linked List adalah tidak adanya pointer next yang bernilai null selama list tidak kosong, karena node terakhir wajib terhubung kembali ke node pertama (tail.next == head) agar penelusuran dapat berputar penuh. Pada blok if (list kosong), baris 4 sudah menjaga aturan tersebut dengan tail.next = head. Namun pada blok else (saat list sudah berisi minimal satu node), baris 8 justru mengisi tail.next = null sehingga rantai melingkar langsung terputus dan mengubah strukturnya menjadi Singly Linked List biasa. Konsekuensinya, perulangan melingkar yang berhenti ketika curr == head akan menemui null dan berisiko memicu NullPointerException di Java. Perbaikan yang tepat adalah mengubah baris 8 menjadi tail.next = head;.",
  },

  // ===================== QUEUE (PG-05 .. PG-08) =====================
  {
    kode: "PG-05",
    kategori: "pilihan_ganda",
    nomor: 5,
    urutan: 5,
    kelompokMateri: "Queue",
    topik: "Circular Array Queue",
    judul: "Prediksi Indeks Wraparound Circular Array Queue",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I1"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      'Sebuah gerbang tol menggunakan Circular Array Queue berkapasitas 4 (indeks 0 sampai 3) dengan kondisi awal kosong (front = 0, rear = -1, count = 0). Rumus perputaran melingkarnya adalah rear = (rear + 1) % 4 dan front = (front + 1) % 4. Urutan operasi berikut dijalankan: 1) enqueue("M1"), 2) enqueue("M2"), 3) enqueue("M3"), 4) dequeue(), 5) enqueue("M4"), 6) enqueue("M5"). Di indeks manakah "M5" disimpan, serta berapa nilai front, rear, dan count setelah langkah ke-6?',
    pendukung:
      'Array berkapasitas 4 (indeks 0..3):\n  Setelah langkah 1-3: [0:"M1", 1:"M2", 2:"M3", 3:kosong]\n  (front = 0, rear = 2, count = 3)',
    opsi: [
      {
        huruf: "A",
        teks: 'Elemen "M5" di indeks 0 dengan front = 0, rear = 0, dan count = 4.',
      },
      {
        huruf: "B",
        teks: 'Elemen "M5" di indeks 0 dengan front = 1, rear = 0, dan count = 4.',
      },
      {
        huruf: "C",
        teks: 'Elemen "M5" di indeks 3 dengan front = 1, rear = 3, dan count = 4.',
      },
      {
        huruf: "D",
        teks: 'Elemen "M5" di indeks 1 dengan front = 1, rear = 1, dan count = 4.',
      },
      {
        huruf: "E",
        teks: 'Elemen "M5" ditolak karena rear sudah menyentuh indeks 3 sehingga front = 1, rear = 3, dan count = 3.',
      },
    ],
    kunciJawaban: "B",
    pembahasan:
      'Circular Array Queue memanfaatkan operator modulo (%) agar indeks dapat berputar kembali ke awal array ketika slot depan kosong setelah operasi dequeue(), berbeda dari Linear Array Queue yang langsung menganggap antrean penuh saat rear mencapai indeks terakhir (opsi E). Setelah langkah 1 sampai 3, array berisi M1 (indeks 0), M2 (indeks 1), dan M3 (indeks 2) dengan front = 0, rear = 2, serta count = 3. Pada langkah 4, dequeue() mengeluarkan M1 dan menggeser front = (0 + 1) % 4 = 1 sehingga indeks 0 kembali kosong dan count turun menjadi 2. Pada langkah 5, enqueue("M4") menggeser rear = (2 + 1) % 4 = 3, mengisi data[3] = "M4", dan menaikkan count menjadi 3. Pada langkah 6, karena count < 4, enqueue("M5") memutar rear = (3 + 1) % 4 = 0, menyimpan "M5" di data[0], serta menaikkan count menjadi 4 dengan front tetap di 1.',
  },
  {
    kode: "PG-06",
    kategori: "pilihan_ganda",
    nomor: 6,
    urutan: 6,
    kelompokMateri: "Queue",
    topik: "Priority Queue",
    judul: "Aturan Urutan Prioritas dan FIFO pada Priority Queue",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I2"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      "Unit Gawat Darurat (UGD) rumah sakit menggunakan Priority Queue berbasis one-way linked list. Setiap node menyimpan data pasien (inf) dan angka prioritas (prn) dengan aturan nilai prn lebih kecil menandakan prioritas lebih tinggi (1 = darurat, 2 = sedang, 3 = ringan). Pernyataan manakah yang paling tepat mengenai aturan urutan elemen, termasuk saat dua pasien datang dengan nilai prn yang sama?",
    pendukung:
      "Struktur PQNode memiliki 3 atribut:\n  1. inf (Object) : data pasien\n  2. prn (int)    : nilai prioritas\n  3. next (PQNode): penunjuk ke node berikutnya",
    opsi: [
      {
        huruf: "A",
        teks: "Pasien dengan prn lebih kecil ditempatkan lebih depan, dan jika prn sama, pasien yang datang belakangan dilayani lebih dahulu (LIFO).",
      },
      {
        huruf: "B",
        teks: "Pasien dengan prn lebih besar ditempatkan lebih depan, dan jika prn sama, pasien yang datang lebih awal tetap dilayani lebih dahulu (FIFO).",
      },
      {
        huruf: "C",
        teks: "Pasien dengan prn lebih kecil ditempatkan lebih depan, dan jika prn sama, pasien yang datang lebih awal tetap dilayani lebih dahulu (FIFO).",
      },
      {
        huruf: "D",
        teks: "Pasien selalu ditempatkan di posisi paling belakang saat enqueue(), lalu diurutkan berdasarkan prn terkecil hanya saat antrean penuh.",
      },
      {
        huruf: "E",
        teks: "Pasien dengan nilai prn yang sama hanya boleh disimpan satu kali sehingga pasien baru menggantikan pasien lama.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Priority Queue menggabungkan urutan prioritas dengan prinsip dasar antrean agar data paling mendesak selalu keluar pertama tanpa merusak keadilan waktu kedatangan. Karena angka prn yang lebih kecil menunjukkan tingkat kegawatan lebih tinggi, proses penyisipan menempatkan node dengan prn lebih kecil di bagian depan list sehingga operasi dequeue() langsung mengambil node head dalam O(1). Jika dua pasien memiliki nilai prn yang sama, node baru harus disisipkan setelah seluruh node berprioritas sama yang sudah ada agar prinsip FIFO tetap terjaga, bukan LIFO seperti pada Stack (opsi A). Pada implementasi perulangan traversal Java, syarat geser pointer menggunakan kondisi curr.next.prn <= prnBaru (tanda <=, bukan <) justru untuk memastikan node baru berhenti di belakang node lama yang prioritasnya setara.",
  },
  {
    kode: "PG-07",
    kategori: "pilihan_ganda",
    nomor: 7,
    urutan: 7,
    kelompokMateri: "Queue",
    topik: "Queue Berbasis Linked List",
    judul: "Tipe Data Variabel Penampung pada LinkedQueue.dequeue()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I6"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Pada kelas LinkedQueue dengan atribut Node head, Node tail, dan int size (setiap Node memiliki Object data dan Node next), Anda diminta menulis method public Object dequeue(). Sebelum head digeser ke head.next, isi data node paling depan perlu disimpan terlebih dahulu ke variabel sementara agar dapat dikembalikan pada akhir method. Deklarasi variabel manakah yang paling tepat?",
    pendukung:
      "class Node { Object data; Node next; }\nclass LinkedQueue { Node head; Node tail; int size; }",
    opsi: [
      { huruf: "A", teks: "Object hasil = head.data;" },
      { huruf: "B", teks: "Node hasil = head.data;" },
      { huruf: "C", teks: "Object hasil = head;" },
      { huruf: "D", teks: "Node hasil = head;" },
      { huruf: "E", teks: "Object hasil = head.next.data;" },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Saat dequeue() dijalankan, pointer head harus digeser ke head.next untuk mengeluarkan node paling depan dari antrean. Jika isi data node depan tidak disalin terlebih dahulu ke variabel sementara, referensi terhadap data tersebut akan hilang begitu head berpindah. Karena atribut data di dalam kelas Node bertipe Object dan signature method public Object dequeue() mewajibkan nilai kembalian berupa data elemen (bukan pembungkus Node-nya), deklarasi yang sesuai dengan aturan tipe Java adalah Object hasil = head.data;. Sebagai perbandingan, opsi B memicu galat kompilasi incompatible types karena mencoba memasukkan Object ke variabel bertipe Node, opsi C dan D mengambil objek Node alih-alih isi datanya, sedangkan opsi E keliru mengakses data pada node kedua yang bahkan berisiko memicu NullPointerException saat antrean hanya berisi satu node.",
  },
  {
    kode: "PG-08",
    kategori: "pilihan_ganda",
    nomor: 8,
    urutan: 8,
    kelompokMateri: "Queue",
    topik: "Queue Berbasis Array",
    judul: "Temukan Kesalahan Sintaks pada ArrayQueue.enqueue()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I9"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Perhatikan potongan kode method enqueue(Object x) pada kelas ArrayQueue di bawah ini. Saat dikompilasi menggunakan javac, program langsung gagal karena terdapat satu kesalahan sintaks. Pada baris manakah kesalahan sintaks tersebut berada?",
    pendukung:
      "1  public void enqueue(Object x) {\n2      if (count == data.length) {\n3          return;\n4      }\n5      rear = (rear + 1) % data.length\n6      data[rear] = x;\n7      count++;\n8  }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 2, karena panjang array di Java seharusnya diakses menggunakan data.length(), bukan atribut data.length.",
      },
      {
        huruf: "B",
        teks: "Baris 3, karena method void tidak boleh memiliki pernyataan return; untuk berhenti lebih awal.",
      },
      {
        huruf: "C",
        teks: "Baris 5, karena pernyataan penugasan variabel rear tidak diakhiri tanda titik koma (;).",
      },
      {
        huruf: "D",
        teks: "Baris 6, karena parameter x bertipe Object harus melalui proses casting terlebih dahulu sebelum dimasukkan ke array data.",
      },
      {
        huruf: "E",
        teks: "Baris 7, karena count++ wajib berada di dalam blok else agar dapat dikompilasi.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Dalam tata bahasa (sintaks) Java, setiap pernyataan penugasan wajib ditutup dengan tanda titik koma (;) agar kompiler mengetahui batas akhir instruksi tersebut. Karena baris 5 (rear = (rear + 1) % data.length) tidak memiliki titik koma, proses kompilasi javac langsung terhenti dengan pesan kesalahan ';' expected sebelum program sempat dieksekusi. Sebagai perbandingan terhadap pengecoh: pada Java, panjang array memang diakses melalui field data.length tanpa tanda kurung (berbeda dari String.length() yang berupa method), pernyataan return; tanpa nilai sah digunakan pada method void untuk keluar lebih awal saat antrean penuh, dan penugasan langsung data[rear] = x tidak memerlukan casting karena array data bertipe Object[].",
  },

  // ===================== STACK (PG-09 .. PG-12) =====================
  {
    kode: "PG-09",
    kategori: "pilihan_ganda",
    nomor: 9,
    urutan: 9,
    kelompokMateri: "Stack",
    topik: "Stack Menggunakan Array",
    judul: "Prediksi Output push(), pop(), dan peek() pada Fitur Undo",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I1"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      'Aplikasi editor teks menyimpan riwayat aksi pengguna ke dalam Stack (prinsip LIFO) untuk fitur Undo dengan kondisi awal stack kosong. Urutan perintah berikut dijalankan: 1) push("Ketik Judul"), 2) push("Tebalkan Teks"), 3) push("Sisip Tabel"), 4) String a = pop();, 5) String b = peek();. Berapakah nilai a, nilai b, dan sisa jumlah elemen di dalam stack setelah langkah ke-5?',
    pendukung: null,
    opsi: [
      {
        huruf: "A",
        teks: 'a = "Sisip Tabel", b = "Tebalkan Teks", dan sisa elemen = 1.',
      },
      {
        huruf: "B",
        teks: 'a = "Sisip Tabel", b = "Sisip Tabel", dan sisa elemen = 2.',
      },
      {
        huruf: "C",
        teks: 'a = "Ketik Judul", b = "Tebalkan Teks", dan sisa elemen = 2.',
      },
      {
        huruf: "D",
        teks: 'a = "Sisip Tabel", b = "Tebalkan Teks", dan sisa elemen = 2.',
      },
      {
        huruf: "E",
        teks: 'a = "Tebalkan Teks", b = "Ketik Judul", dan sisa elemen = 1.',
      },
    ],
    kunciJawaban: "D",
    pembahasan:
      'Stack bekerja dengan prinsip Last-In, First-Out (LIFO), artinya elemen yang terakhir masuk selalu berada di puncak (top) dan diakses pertama kali. Setelah tiga kali push, susunan dari bawah ke atas adalah "Ketik Judul", "Tebalkan Teks", lalu "Sisip Tabel" di posisi puncak (top = 2, jumlah elemen = 3). Pada langkah 4, pop() mengambil "Sisip Tabel" ke variabel a sekaligus menghapusnya dari stack dengan menurunkan penunjuk top satu langkah sehingga sisa elemen menjadi 2. Berbeda dengan pop(), perintah peek() pada langkah 5 hanya membaca elemen puncak saat ini ("Tebalkan Teks") ke variabel b tanpa mengubah nilai top, sehingga jumlah elemen tetap 2. Karena perbedaan inilah opsi A keliru (menganggap peek() ikut menghapus elemen) dan opsi B keliru (menganggap pop() tidak menghapus "Sisip Tabel").',
  },
  {
    kode: "PG-10",
    kategori: "pilihan_ganda",
    nomor: 10,
    urutan: 10,
    kelompokMateri: "Stack",
    topik: "Infix dan Postfix",
    judul: "Konversi Ekspresi Infix ke Postfix",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I4"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Ubah ekspresi matematika Infix berikut ke notasi Postfix menggunakan algoritma Stack operator (prioritas * dan / lebih tinggi daripada + dan -): A + B * ( C - D ). Manakah hasil notasi Postfix yang benar?",
    pendukung:
      "Aturan singkat:\n- Operan langsung masuk ke Output.\n- '(' di-push ke Stack; saat menemukan ')', pop operator ke Output sampai bertemu '('.",
    opsi: [
      { huruf: "A", teks: "A B + C D - *" },
      { huruf: "B", teks: "A B C D - * +" },
      { huruf: "C", teks: "A B * C D - +" },
      { huruf: "D", teks: "A B C - D * +" },
      { huruf: "E", teks: "A B C D - + *" },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Algoritma konversi Infix ke Postfix memanfaatkan Stack untuk menunda operator berprioritas lebih rendah dan mengelompokkan subekspresi di dalam tanda kurung agar urutan hitung tetap akurat tanpa perlu tanda kurung pada hasil akhir. Operan A dan B langsung dikirim ke output, sedangkan '+', '*', dan '(' ditahan berurutan di dalam stack karena prioritas '*' lebih tinggi daripada '+' dan '(' menandai awal subekspresi baru. Setelah C dan D masuk ke output, kemunculan ')' memicu pop seluruh operator hingga batas '(' sehingga '-' keluar ke output dan '(' dibuang dari stack. Ketika pembacaan ekspresi selesai, sisa operator di stack dikeluarkan berdasarkan prinsip LIFO: '*' terlebih dahulu lalu '+', menghasilkan A B C D - * +. Berbeda dari opsi A yang memaksa '+' keluar sebelum '*', urutan stack memastikan operasi perkalian dan pengurangan dalam kurung dievaluasi lebih dahulu.",
  },
  {
    kode: "PG-11",
    kategori: "pilihan_ganda",
    nomor: 11,
    urutan: 11,
    kelompokMateri: "Stack",
    topik: "Infix dan Postfix",
    judul: "Telusuri Output Program Evaluasi Postfix",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I8"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      'Perhatikan potongan program evaluasi ekspresi Postfix di bawah ini yang menggunakan stack bilangan bulat (int). Jika program dijalankan dengan masukan "6 2 3 + * 4 -", angka berapakah yang tercetak di layar?',
    pendukung:
      'String[] tokens = {"6", "2", "3", "+", "*", "4", "-"};\nfor (String t : tokens) {\n    if ("+-*".contains(t)) {\n        int op2 = stack.pop();\n        int op1 = stack.pop();\n        if (t.equals("+")) stack.push(op1 + op2);\n        else if (t.equals("-")) stack.push(op1 - op2);\n        else stack.push(op1 * op2);\n    } else {\n        stack.push(Integer.parseInt(t));\n    }\n}\nSystem.out.println(stack.pop());',
    opsi: [
      { huruf: "A", teks: "11" },
      { huruf: "B", teks: "20" },
      { huruf: "C", teks: "-26" },
      { huruf: "D", teks: "30" },
      { huruf: "E", teks: "26" },
    ],
    kunciJawaban: "E",
    pembahasan:
      "Pada evaluasi Postfix, Stack menyimpan operan sementara hingga sebuah operator ditemukan, lalu dua operan teratas di-pop untuk dihitung dan hasilnya di-push kembali ke stack. Pelacakan langkah demi langkahnya: push 6, 2, dan 3 -> saat bertemu '+', pop op2 = 3 dan op1 = 2 lalu push 2 + 3 = 5 (isi stack: [6, 5]) -> saat bertemu '*', pop op2 = 5 dan op1 = 6 lalu push 6 * 5 = 30 (isi stack: [30]) -> push 4 (isi stack: [30, 4]) -> saat bertemu '-', pop op2 = 4 dan op1 = 30 lalu push 30 - 4 = 26. Urutan pengambilan op2 terlebih dahulu baru op1 menentukan hasil akhir pada operator non-komutatif seperti pengurangan (-) dan pembagian (/), karena prinsip LIFO menempatkan operan kanan di puncak stack. Jika urutannya terbalik menjadi op2 - op1 (4 - 30), program justru menghasilkan -26 seperti pada opsi C.",
  },
  {
    kode: "PG-12",
    kategori: "pilihan_ganda",
    nomor: 12,
    urutan: 12,
    kelompokMateri: "Stack",
    topik: "Stack Menggunakan Array",
    judul: "Bug Urutan top-- pada ArrayStack.pop()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I10"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Kelas ArrayStack menggunakan konvensi top = -1 saat stack kosong, dan top menunjuk langsung ke indeks elemen paling atas saat terisi. Perhatikan method pop() di bawah ini. Saat stack hanya memiliki satu elemen di data[0] (top == 0) lalu pop() dipanggil, program langsung memicu ArrayIndexOutOfBoundsException. Manakah penjelasan penyebab bug logika tersebut?",
    pendukung:
      "1  public Object pop() {\n2      if (top == -1) {\n3          return null;\n4      }\n5      top--;\n6      Object item = data[top];\n7      return item;\n8  }",
    opsi: [
      {
        huruf: "A",
        teks: "Urutan baris 5 dan baris 6 terbalik; data[top] harus dibaca terlebih dahulu sebelum nilai top dikurangi 1.",
      },
      {
        huruf: "B",
        teks: "Baris 2 seharusnya memeriksa if (top <= 0) agar indeks 0 tidak diakses saat stack berisi satu elemen.",
      },
      {
        huruf: "C",
        teks: "Baris 5 seharusnya digabung menjadi Object item = data[--top]; agar indeks selalu valid saat top == 0.",
      },
      {
        huruf: "D",
        teks: "Baris 6 seharusnya mengisi data[top] = null; sebelum menyalin item agar tidak terjadi kebocoran memori.",
      },
      {
        huruf: "E",
        teks: "Baris 3 seharusnya melempar EmptyStackException, karena return null memicu ArrayIndexOutOfBoundsException.",
      },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Karena top selalu menunjuk langsung ke indeks elemen puncak yang aktif, nilai pada data[top] harus dibaca terlebih dahulu sebelum top diturunkan satu tingkat. Ketika stack berisi satu elemen (top == 0), eksekusi top-- di baris 5 langsung mengubah nilai top menjadi -1, sehingga baris 6 mencoba membaca data[-1] yang berada di luar rentang indeks array Java (0 sampai length - 1) dan memicu ArrayIndexOutOfBoundsException. Pada kasus elemen lebih dari satu pun urutan ini tetap keliru karena justru mengembalikan elemen di bawah puncak, bukan elemen teratas. Perbandingan penting di Java: opsi C (data[--top]) menggunakan pre-decrement yang tetap mengurangi top sebelum membaca array sehingga menghasilkan bug yang sama, sedangkan bentuk yang benar adalah membaca data[top] lebih dahulu lalu menurunkan top (atau menggunakan post-decrement data[top--]).",
  },

  // ===================== TREE (PG-13 .. PG-16) =====================
  {
    kode: "PG-13",
    kategori: "pilihan_ganda",
    nomor: 13,
    urutan: 13,
    kelompokMateri: "Tree",
    topik: "Binary Tree & Complete Binary Tree",
    judul: "Rumus Indeks Array Complete Binary Tree (0-Indeks)",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I2"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      "Sebuah Complete Binary Tree disimpan dalam array satu dimensi dengan indeks dimulai dari 0 (root berada pada indeks 0), terisi merata per level dari kiri ke kanan. Jika terdapat node X pada indeks i = 3, pada indeks berapakah letak parent, anak kiri (left child), dan anak kanan (right child) dari node X?",
    pendukung:
      "Pola pemetaan Complete Binary Tree ke array berbasis indeks 0:\n          [0]\n         /   \\\n       [1]   [2]\n       / \\   / \\\n     [3] [4][5] [6]\n     / \\\n   [?] [?]",
    opsi: [
      { huruf: "A", teks: "parent = 1, anak kiri = 6, dan anak kanan = 7." },
      { huruf: "B", teks: "parent = 2, anak kiri = 7, dan anak kanan = 8." },
      { huruf: "C", teks: "parent = 2, anak kiri = 6, dan anak kanan = 7." },
      { huruf: "D", teks: "parent = 1, anak kiri = 5, dan anak kanan = 6." },
      { huruf: "E", teks: "parent = 1, anak kiri = 7, dan anak kanan = 8." },
    ],
    kunciJawaban: "E",
    pembahasan:
      "Complete Binary Tree dapat direpresentasikan secara ringkas di dalam array tanpa pointer eksplisit karena setiap level terisi penuh dari kiri ke kanan tanpa celah, sehingga posisi relatif node di memori mengikuti pola aritmetika tetap. Pada array 0-indeks, setiap node pada indeks i memiliki dua anak yang berada pada posisi 2 * i + 1 (anak kiri) dan 2 * i + 2 (anak kanan), sedangkan induknya diperoleh dengan kebalikan operasi pembagian bilangan bulat parent = (i - 1) / 2. Untuk i = 3, perhitungannya menghasilkan parent = (3 - 1) / 2 = 1, anak kiri = 2 * 3 + 1 = 7, dan anak kanan = 2 * 3 + 2 = 8. Sebagai perbandingan, opsi A (anak kiri = 6, anak kanan = 7) muncul karena keliru menggunakan rumus array 1-indeks (2 * i dan 2 * i + 1) yang mengasumsikan root diletakkan di indeks 1.",
  },
  {
    kode: "PG-14",
    kategori: "pilihan_ganda",
    nomor: 14,
    urutan: 14,
    kelompokMateri: "Tree",
    topik: "Binary Search Tree",
    judul: "Telusuri Urutan Postorder Traversal pada BST",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I4"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Bilangan bulat berikut dimasukkan secara berurutan ke Binary Search Tree (BST) kosong: 50, 30, 70, 20, 40, 60, 80. Jika pohon tersebut ditelusuri menggunakan Postorder (Kiri -> Kanan -> Root), urutan angka manakah yang dihasilkan?",
    pendukung:
      "        50\n      /    \\\n    30      70\n   /  \\    /  \\\n  20  40  60  80",
    opsi: [
      { huruf: "A", teks: "50, 30, 20, 40, 70, 60, 80" },
      { huruf: "B", teks: "20, 30, 40, 50, 60, 70, 80" },
      { huruf: "C", teks: "50, 30, 70, 20, 40, 60, 80" },
      { huruf: "D", teks: "20, 40, 30, 60, 80, 70, 50" },
      { huruf: "E", teks: "20, 40, 60, 80, 30, 70, 50" },
    ],
    kunciJawaban: "D",
    pembahasan:
      "Pada Postorder traversal (Kiri -> Kanan -> Root), setiap node baru boleh diproses setelah seluruh anak di subtree kiri dan subtree kanannya selesai dikunjungi secara rekursif. Karena aturan tersebut, penelusuran turun terlebih dahulu ke subtree kiri dari 50: di subtree berakar 30, urutan keluarnya adalah anak kiri 20, anak kanan 40, lalu 30. Selanjutnya penelusuran berpindah ke subtree kanan berakar 70 yang menghasilkan 60, 80, lalu 70, sebelum akhirnya mencetak root utama 50 sehingga total urutannya 20, 40, 30, 60, 80, 70, 50. Sebagai perbandingan antarmetode traversal pada BST yang sama: opsi A (50, 30, 20, 40, 70, 60, 80) adalah hasil Preorder (Root -> Kiri -> Kanan), opsi B (20, 30, 40, 50, 60, 70, 80) adalah Inorder yang selalu menghasilkan data terurut menaik pada BST, dan opsi C adalah Level-order berbasis Queue.",
  },
  {
    kode: "PG-15",
    kategori: "pilihan_ganda",
    nomor: 15,
    urutan: 15,
    kelompokMateri: "Tree",
    topik: "AVL Tree",
    judul: "Identifikasi Kasus Ketidakseimbangan dan Rotasi AVL",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I5"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Data 30, 10, lalu 20 dimasukkan secara berurutan ke AVL Tree kosong sehingga terbentuk struktur: 30 (root) memiliki anak kiri 10, dan 10 memiliki anak kanan 20. Node 30 menjadi tidak seimbang (Balance Factor = +2). Kasus ketidakseimbangan apa yang terjadi, dan urutan rotasi manakah yang tepat untuk menyeimbangkannya?",
    pendukung:
      "    30 (BF = +2)\n   /\n  10 (BF = -1)\n    \\\n    20 (BF = 0)",
    opsi: [
      {
        huruf: "A",
        teks: "Kasus Left-Left (LL); lakukan satu kali rotasi kanan pada node 30 agar node 10 menjadi root.",
      },
      {
        huruf: "B",
        teks: "Kasus Left-Right (LR); lakukan rotasi kiri pada node 10 terlebih dahulu, lalu rotasi kanan pada node 30 agar node 20 menjadi root.",
      },
      {
        huruf: "C",
        teks: "Kasus Left-Right (LR); lakukan rotasi kanan pada node 30 terlebih dahulu, lalu rotasi kiri pada node 10 agar node 20 menjadi root.",
      },
      {
        huruf: "D",
        teks: "Kasus Left-Right (LR); lakukan rotasi kanan pada node 20 terlebih dahulu, lalu rotasi kiri pada node 30 agar node 10 menjadi root.",
      },
      {
        huruf: "E",
        teks: "Kasus Right-Left (RL); lakukan rotasi kanan pada node 10 terlebih dahulu, lalu rotasi kiri pada node 30 agar node 20 menjadi root.",
      },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Ketidakseimbangan pada AVL Tree terjadi ketika selisih tinggi subtree kiri dan kanan (Balance Factor) keluar dari rentang -1 sampai +1, yang berpotensi menurunkan efisiensi pencarian dari O(log n) menuju O(n). Karena node 20 disisipkan sebagai anak kanan dari anak kiri node 30, jalur ketidakseimbangannya membentuk pola siku Left-Right (LR) dengan BF(30) = +2 dan BF(10) = -1. Berbeda dengan kasus garis lurus Left-Left (LL) yang cukup diselesaikan dengan satu rotasi kanan (opsi A), pola siku LR tidak dapat langsung diseimbangkan oleh rotasi tunggal pada root karena node 20 berada di sisi dalam. Oleh karena itu, diperlukan rotasi ganda LR: pertama, rotasi kiri pada anak kiri (node 10) untuk meluruskan struktur menjadi garis kiri (30 -> 20 -> 10); kedua, rotasi kanan pada node tak seimbang (node 30) sehingga 20 naik menjadi root baru dengan anak kiri 10 dan anak kanan 30, tetap menjaga sifat BST (10 < 20 < 30).",
  },
  {
    kode: "PG-16",
    kategori: "pilihan_ganda",
    nomor: 16,
    urutan: 16,
    kelompokMateri: "Tree",
    topik: "Heap Tree",
    judul: "Variabel Parent dan Swap pada Reheapification Max-Heap",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I6"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Sebuah Max-Heap berbasis indeks 0 menyimpan skor tertinggi dalam array int[] heap dengan penanda jumlah elemen int size. Saat menyisipkan elemen baru di indeks i, program menaikkan elemen tersebut (reheapification upward) dengan menukar heap[i] dan heap[parent] selama heap[i] > heap[parent]. Kombinasi deklarasi variabel manakah yang paling tepat untuk menghitung indeks parent dan menyimpan nilai sementara saat pertukaran (swap)?",
    pendukung: "class MaxHeap {\n    int[] heap;\n    int size;\n}",
    opsi: [
      { huruf: "A", teks: "int parent = (i - 1) / 2; dan int temp = heap[i];" },
      { huruf: "B", teks: "int parent = i / 2; dan int temp = heap[i];" },
      { huruf: "C", teks: "int parent = (i - 1) / 2; dan int temp = i;" },
      {
        huruf: "D",
        teks: "double parent = (i - 1) / 2.0; dan int temp = heap[i];",
      },
      {
        huruf: "E",
        teks: "int parent = (i + 1) / 2; dan int temp = heap[parent];",
      },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Pada Max-Heap berbasis array 0-indeks, setiap elemen baru diletakkan di indeks akhir lalu dinaikkan menuju root selama nilainya lebih besar daripada parent agar sifat heap (nilai parent >= anak) tetap terjaga. Untuk menemukan indeks induk dari posisi i, digunakan pembagian bilangan bulat int parent = (i - 1) / 2;, sedangkan pertukaran nilai di memori membutuhkan variabel sementara bertipe int yang menyalin isi elemennya (int temp = heap[i];) supaya nilai awal heap[i] tidak hilang saat ditimpa heap[parent]. Sebagai perbandingan terhadap pengecoh: opsi B menggunakan rumus i / 2 yang hanya cocok untuk array 1-indeks (bukan 0-indeks), opsi C keliru menyimpan nomor indeks i alih-alih isi array heap[i], dan opsi D menggunakan tipe double yang ditolak kompiler Java karena indeks array harus bertipe bilangan bulat.",
  },

  // ===================== GRAPH (PG-17 .. PG-20) =====================
  {
    kode: "PG-17",
    kategori: "pilihan_ganda",
    nomor: 17,
    urutan: 17,
    kelompokMateri: "Graph",
    topik: "Adjacency Matrix",
    judul: "Properti Adjacency Matrix Graf Tak Berarah",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I2"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      "Sebuah jaringan komputer dimodelkan sebagai graf tak berarah (undirected graph) sederhana tanpa self-loop yang memiliki 5 simpul (vertex) dan 6 sisi (edge), lalu disimpan ke dalam Adjacency Matrix bernilai 0 atau 1. Pernyataan manakah yang tepat mengenai ukuran matriks, sifat simetri, diagonal utama, dan jumlah derajat total semua simpulnya?",
    pendukung: null,
    opsi: [
      {
        huruf: "A",
        teks: "Matriks 5 x 5, bersifat simetris, diagonal utama bernilai 0, dan jumlah derajat total semua simpul adalah 6.",
      },
      {
        huruf: "B",
        teks: "Matriks 5 x 5, tidak harus simetris, diagonal utama bernilai 0, dan jumlah angka 1 dalam matriks tepat 6.",
      },
      {
        huruf: "C",
        teks: "Matriks 5 x 5, bersifat simetris, semua diagonal utama bernilai 1, dan jumlah derajat total semua simpul adalah 12.",
      },
      {
        huruf: "D",
        teks: "Matriks 5 x 5, tidak simetris, diagonal utama bernilai 0, dan jumlah derajat total semua simpul adalah 12.",
      },
      {
        huruf: "E",
        teks: "Matriks 5 x 5, bersifat simetris (adj[u][v] == adj[v][u]), diagonal utama bernilai 0, dan jumlah derajat total semua simpul adalah 12.",
      },
    ],
    kunciJawaban: "E",
    pembahasan:
      "Adjacency Matrix memetakan hubungan ketetanggaan antarsimpul ke dalam larik dua dimensi berukuran V x V, sehingga graf dengan 5 simpul membutuhkan matriks 5 x 5. Karena graf bersifat tak berarah, setiap sisi antara simpul u dan v berlaku dua arah sehingga harus dicatat pada dua sel secara simetris, yaitu adj[u][v] = 1 dan adj[v][u] = 1 (berbeda dengan graf berarah yang matriksnya tidak harus simetris). Ketiadaan self-loop berarti tidak ada simpul yang terhubung langsung ke dirinya sendiri sehingga seluruh elemen diagonal utama adj[i][i] bernilai 0. Akibat pencatatan dua arah untuk 6 sisi tersebut, terdapat 2 x 6 = 12 sel bernilai 1 yang sekaligus menyatakan jumlah derajat total seluruh simpul sesuai Handshaking Lemma (sehingga opsi A keliru karena hanya menghitung 6).",
  },
  {
    kode: "PG-18",
    kategori: "pilihan_ganda",
    nomor: 18,
    urutan: 18,
    kelompokMateri: "Graph",
    topik: "Breadth-First Search (BFS)",
    judul: "Telusuri Urutan Kunjungan BFS dari Simpul 0",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I4"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Perhatikan daftar ketetanggaan (Adjacency List) graf tak berarah dengan 5 simpul (0 sampai 4) di bawah ini. Penelusuran Breadth-First Search (BFS) dimulai dari simpul 0 dengan aturan: tetangga yang belum dikunjungi dimasukkan ke dalam Queue secara berurutan dari indeks kecil ke besar. Urutan kunjungan simpul manakah yang dihasilkan?",
    pendukung:
      "Daftar ketetanggaan (Adjacency List):\n  0 : [1, 2]\n  1 : [0, 3, 4]\n  2 : [0, 4]\n  3 : [1]\n  4 : [1, 2]",
    opsi: [
      { huruf: "A", teks: "0, 1, 3, 4, 2" },
      { huruf: "B", teks: "0, 1, 2, 4, 3" },
      { huruf: "C", teks: "0, 2, 1, 4, 3" },
      { huruf: "D", teks: "0, 1, 2, 3, 4" },
      { huruf: "E", teks: "0, 1, 2, 3, 4, 4" },
    ],
    kunciJawaban: "D",
    pembahasan:
      "BFS menggunakan Queue (prinsip FIFO) dan array visited[] agar penelusuran melebar lapis demi lapis sesuai jarak sisi dari simpul awal, sekaligus mencegah kunjungan berulang pada graf bersiklus. Prosesnya dimulai dengan menandai dan mengeluarkan simpul 0 lalu memasukkan tetangganya ke Queue: [1, 2]. Berikutnya, simpul 1 di-dequeue dan tetangganya yang belum dikunjungi (3 dan 4) segera ditandai visited lalu masuk ke Queue: [2, 3, 4]. Ketika simpul 2 di-dequeue, tetangganya (0 dan 4) sudah berstatus visited sehingga tidak dimasukkan lagi, mencegah duplikasi seperti pada opsi E. Setelah itu simpul 3 dan 4 di-dequeue secara berurutan, menghasilkan 0, 1, 2, 3, 4. Berbeda dengan opsi A (0, 1, 3, 4, 2) yang merupakan pola penelusuran mendalam milik DFS, sifat FIFO pada Queue menjaga semua simpul di level 1 (1 dan 2) selesai diproses sebelum level 2 (3 dan 4).",
  },
  {
    kode: "PG-19",
    kategori: "pilihan_ganda",
    nomor: 19,
    urutan: 19,
    kelompokMateri: "Graph",
    topik: "Depth-First Search (DFS)",
    judul: "Telusuri Output Program DFS Rekursif pada Graf Bersiklus",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I8"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Perhatikan method dfs(int u) di bawah ini dan graf berarah dengan daftar tetangga: simpul 0 ke [1, 3], simpul 1 ke [2], simpul 2 ke [0, 3], serta simpul 3 tidak memiliki tetangga keluar []. Jika dipanggil dfs(0) dengan seluruh nilai awal visited[] adalah false, keluaran apakah yang tercetak di layar?",
    pendukung:
      'void dfs(int u) {\n    visited[u] = true;\n    System.out.print(u + " ");\n    for (int v = 0; v < n; v++) {\n        if (adj[u][v] == 1 && !visited[v]) {\n            dfs(v);\n        }\n    }\n}',
    opsi: [
      { huruf: "A", teks: "0 1 3 2" },
      { huruf: "B", teks: "0 3 1 2" },
      { huruf: "C", teks: "0 1 2 3 3" },
      { huruf: "D", teks: "0 1 2 0 3" },
      { huruf: "E", teks: "0 1 2 3" },
    ],
    kunciJawaban: "E",
    pembahasan:
      "DFS rekursif memanfaatkan call stack untuk menelusuri satu cabang sedalam mungkin sebelum mundur (backtrack) ke cabang lain, sementara array visited[] berfungsi memutus siklus agar rekursi tidak berjalan tanpa henti. Saat dfs(0) dijalankan, 0 ditandai visited dan dicetak, lalu perulangan menemukan tetangga pertama v = 1 sehingga langsung masuk ke dfs(1) (mencetak 1) dan berlanjut ke dfs(2) (mencetak 2). Dari simpul 2, tetangga 0 sudah berstatus visited sehingga dilewati (menghindari keluaran berulang seperti opsi D), lalu rekursi lanjut ke dfs(3) yang mencetak 3. Setelah dfs(3) selesai dan kendali kembali ke dfs(0), pemeriksaan tetangga v = 3 pada simpul 0 juga ditolak karena visited[3] sudah true (mencegah duplikasi seperti opsi C), sehingga keluaran akhirnya adalah 0 1 2 3.",
  },
  {
    kode: "PG-20",
    kategori: "pilihan_ganda",
    nomor: 20,
    urutan: 20,
    kelompokMateri: "Graph",
    topik: "Adjacency List",
    judul: "Temukan Kesalahan Sintaks Inisialisasi Array pada GraphList",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I9"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Perhatikan potongan konstruktor kelas GraphList di bawah ini yang menyiapkan array of SinglyLinkedList sebanyak n simpul. Saat dikompilasi, javac langsung melaporkan kesalahan sintaks. Baris manakah yang menyebabkan kegagalan kompilasi?",
    pendukung:
      "1  public class GraphList {\n2      int n;\n3      SinglyLinkedList[] adj;\n4      public GraphList(int n) {\n5          this.n = n;\n6          adj = new SinglyLinkedList(n);\n7          for (int i = 0; i < n; i++) {\n8              adj[i] = new SinglyLinkedList();\n9          }\n10     }\n11 }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 3, karena deklarasi array objek harus langsung mencantumkan ukuran seperti SinglyLinkedList[n] adj;.",
      },
      {
        huruf: "B",
        teks: "Baris 4, karena deklarasi konstruktor GraphList tidak menuliskan tipe kembalian void di depannya.",
      },
      {
        huruf: "C",
        teks: "Baris 6, karena membuat array berukuran n di Java harus menggunakan kurung siku new SinglyLinkedList[n], bukan kurung biasa (n).",
      },
      {
        huruf: "D",
        teks: "Baris 7, karena batas perulangan untuk n simpul seharusnya i <= n agar simpul terakhir ikut dibuat.",
      },
      {
        huruf: "E",
        teks: "Baris 8, karena adj[i] = new SinglyLinkedList(); tidak diperlukan lagi setelah array dialokasikan pada baris 6.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Di Java, alokasi objek array berukuran n wajib menggunakan tanda kurung siku new SinglyLinkedList[n] agar kompiler mengalokasikan wadah memori untuk n referensi objek. Ketika baris 6 ditulis dengan kurung biasa new SinglyLinkedList(n), kompiler menafsirkannya sebagai pemanggilan konstruktor satu objek tunggal SinglyLinkedList berparameter int, yang bertentangan dengan tipe variabel array adj (SinglyLinkedList[]) sehingga kompilasi gagal. Sebagai perbandingan terhadap pengecoh: pada Java, deklarasi array tidak mencantumkan ukuran (opsi A), konstruktor memang tidak memiliki tipe kembalian termasuk void (opsi B), batas i < n sudah tepat untuk indeks 0 hingga n - 1 (opsi D), dan inisialisasi per elemen adj[i] = new SinglyLinkedList() di baris 8 tetap wajib dilakukan karena alokasi array objek pada baris 6 mula-mula hanya mengisi setiap slot dengan nilai null.",
  },
];
