/**
 * 20 Soal Pilihan Ganda Evaluasi Metacodeon (PG-01 sampai PG-20)
 * Mencakup 5 kelompok materi: Linked List, Queue, Stack, Tree, dan Graph.
 * Bahasa dibuat santai, jelas, dan mudah dipahami tanpa istilah formal kurikulum.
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
      "Di Singly Linked List yang punya pointer head (nunjuk node pertama) dan tail (nunjuk node terakhir), operasi removeFirst() dipakai buat menghapus node paling depan. Di kondisi mana pointer tail harus ikut diubah nilainya waktu removeFirst() dijalankan?",
    pendukung:
      'Struktur Singly Linked List:\n  head -> [data: "A", next] -> [data: "B", next] -> [data: "C", next: null] <- tail\n\nKondisi satu node:\n  head == tail -> [data: "A", next: null]',
    opsi: [
      {
        huruf: "A",
        teks: "Saat list berisi tepat dua node, karena setelah node depan dihapus head dan tail harus menunjuk node yang sama.",
      },
      {
        huruf: "B",
        teks: "Hanya saat list berisi tepat satu node, karena penghapusan itu bikin list kosong sehingga head dan tail sama-sama jadi null.",
      },
      {
        huruf: "C",
        teks: "Saat list berisi satu atau dua node, supaya referensi tail tetap sejajar dengan pergeseran pointer head.",
      },
      {
        huruf: "D",
        teks: "Setiap kali removeFirst() dijalankan di list yang tidak kosong, supaya pointer tail ikut bergeser satu langkah mengikuti head.",
      },
      {
        huruf: "E",
        teks: "Tidak pernah diubah di kondisi apa pun, karena removeFirst() cuma menyentuh pointer head di depan list.",
      },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Saat list cuma punya satu node (head == tail), menghapus node itu bikin list jadi kosong sehingga head dan tail harus sama-sama diisi null. Kalau isinya dua node, tail sudah nunjuk node kedua jadi cukup head yang digeser ke head.next.",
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
      'Sebuah printer lab menyimpan antrean dokumen dalam Singly Linked List: head -> ["Laporan"] -> ["Tugas"] -> ["Surat"] <- tail dengan size = 3. Operasi removeFirst() dijalankan sekali dengan urutan: simpan head ke temp, geser head = head.next, putuskan temp.next = null, lalu kurangi size. Mana keadaan akhir list (head, tail, size, dan data yang dikembalikan) yang benar?',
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
      'Node "Laporan" disimpan ke variabel temp lalu dilepas. Pointer head pindah ke "Tugas", tail tetap di "Surat", dan size turun dari 3 jadi 2. Opsi A lupa mengurangi size, opsi B keliru geser tail, opsi D tertukar dengan removeLast(), dan opsi E salah menerapkan kasus satu node.',
  },
  {
    kode: "PG-03",
    kategori: "pilihan_ganda",
    nomor: 3,
    urutan: 3,
    kelompokMateri: "Linked List",
    topik: "Doubly Linked List",
    judul: "Cek Dampak Urutan Pointer insertAfter()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I5"],
    levelTaksonomi: "C4",
    skorMaks: 5,
    narasi:
      "Lihat pseudocode di bawah ini untuk menyisipkan node baru tepat setelah node curr (di tengah list) pada Doubly Linked List. Coba evaluasi urutan 4 baris tersebut. Masalah apa yang muncul saat algoritma ini dijalankan pada kasus curr bukan tail?",
    pendukung:
      "Kondisi awal (curr di tengah list):\n  ... <-> [curr] <-> [sesudah] <-> ...\n\nPseudocode penyisipan setelah curr:\n  1. curr.next <- baru\n  2. baru.prev <- curr\n  3. baru.next <- curr.next\n  4. curr.next.prev <- baru",
    opsi: [
      {
        huruf: "A",
        teks: "Referensi ke node sesudah curr langsung hilang di baris 1 sehingga baris 3 membuat baru.next menunjuk ke dirinya sendiri (baru).",
      },
      {
        huruf: "B",
        teks: "Referensi ke node sebelum curr hilang di baris 2 sehingga node curr terputus dari bagian depan list.",
      },
      {
        huruf: "C",
        teks: "Baris 4 memicu NullPointerException karena baru.next masih null saat baris 4 dijalankan.",
      },
      {
        huruf: "D",
        teks: "Tautan arah maju (next) tetap nyambung ke node sesudah curr, cuma tautan arah mundur (prev) dari node sesudah curr yang belum diperbarui.",
      },
      {
        huruf: "E",
        teks: "Keempat baris itu sudah benar untuk penyisipan di tengah list, cuma gagal kalau curr ada di posisi tail.",
      },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Baris 1 langsung menimpa curr.next jadi baru sebelum kita menyambungkan node sesudahnya. Akibatnya, di baris 3 (baru.next <- curr.next), baru.next malah menunjuk ke baru sendiri dan sisa list di belakang hilang. Urutan yang benar harus mengaitkan baru.next <- curr.next dulu sebelum curr.next diubah.",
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
      "Perhatikan method addLast(Node baru) untuk Circular Singly Linked List (aturan wajib: tail.next == head) di bawah ini. Kodenya lolos kompilasi tanpa error sintaks, tapi gagal saat penelusuran melingkar ketika list sudah berisi minimal satu node. Baris mana yang jadi sumber bug logikanya?",
    pendukung:
      "1  public void addLast(Node baru) {\n2      if (head == null) {\n3          head = tail = baru;\n4          tail.next = head;\n5      } else {\n6          tail.next = baru;\n7          tail = baru;\n8          tail.next = null;\n9      }\n10     size++;\n11 }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 4, karena saat list cuma berisi satu node, tail.next seharusnya dibiarkan null sampai node kedua masuk.",
      },
      {
        huruf: "B",
        teks: "Baris 6, karena tail.next = baru seharusnya ditulis setelah tail = baru supaya pointer tail tidak ketimpa.",
      },
      {
        huruf: "C",
        teks: "Baris 7, karena pointer tail seharusnya tetap di node lama sementara head pindah ke baru.",
      },
      {
        huruf: "D",
        teks: "Baris 8, karena tail.next diisi null padahal di list melingkar tail.next harus balik menunjuk ke head.",
      },
      {
        huruf: "E",
        teks: "Baris 10, karena size++ ada di luar if-else sehingga node pertama terhitung dua kali.",
      },
    ],
    kunciJawaban: "D",
    pembahasan:
      "Di Circular Singly Linked List, tail.next harus selalu mengarah balik ke head (tail.next = head;), bukan null. Begitu diisi null di baris 8, rantai melingkarnya langsung putus saat list berisi lebih dari satu node.",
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
      'Sebuah gerbang tol memakai Circular Array Queue berkapasitas 4 (indeks 0 sampai 3) dengan kondisi awal kosong (front = 0, rear = -1, count = 0). Rumus putar melingkarnya: rear = (rear + 1) % 4 dan front = (front + 1) % 4. Urutan operasi dijalankan: 1) enqueue("M1"), 2) enqueue("M2"), 3) enqueue("M3"), 4) dequeue(), 5) enqueue("M4"), 6) enqueue("M5"). Di indeks mana "M5" disimpan, dan berapa nilai front, rear, serta count setelah langkah ke-6?',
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
      'Setelah langkah 1-3, array berisi M1 (0), M2 (1), M3 (2) dengan front = 0, rear = 2, count = 3. Langkah 4 (dequeue) melepas M1 sehingga front = 1, count = 2. Langkah 5 (enqueue M4) mengisi indeks 3 (rear = 3, count = 3). Langkah 6 (enqueue M5) memutar rear = (3 + 1) % 4 = 0, mengisi data[0] = "M5", dan count jadi 4.',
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
      "UGD rumah sakit memakai Priority Queue berbasis one-way linked list. Tiap node menyimpan data pasien (inf) dan angka prioritas (prn), di mana prn lebih kecil artinya prioritas lebih tinggi (1 = darurat, 2 = sedang, 3 = ringan). Pernyataan mana yang paling pas tentang aturan urutan elemen, termasuk kalau dua pasien datang dengan nilai prn yang sama?",
    pendukung:
      "Struktur PQNode punya 3 atribut:\n  1. inf (Object) : data pasien\n  2. prn (int)    : nilai prioritas\n  3. next (PQNode): penunjuk ke node berikutnya",
    opsi: [
      {
        huruf: "A",
        teks: "Pasien dengan prn lebih kecil ditaruh lebih depan, dan kalau prn sama, pasien yang datang belakangan dilayani duluan (LIFO).",
      },
      {
        huruf: "B",
        teks: "Pasien dengan prn lebih besar ditaruh lebih depan, dan kalau prn sama, pasien yang datang duluan tetap dilayani duluan (FIFO).",
      },
      {
        huruf: "C",
        teks: "Pasien dengan prn lebih kecil ditaruh lebih depan, dan kalau prn sama, pasien yang datang duluan tetap dilayani duluan (FIFO).",
      },
      {
        huruf: "D",
        teks: "Pasien selalu ditaruh di paling belakang saat enqueue(), lalu diurutkan berdasarkan prn terkecil hanya saat antrean penuh.",
      },
      {
        huruf: "E",
        teks: "Pasien dengan nilai prn sama cuma boleh disimpan satu kali sehingga pasien baru menggantikan pasien lama.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Priority Queue punya dua aturan inti: elemen dengan prioritas lebih tinggi (angka prn lebih kecil) diproses lebih dulu, dan kalau prioritasnya sama persis, urutan kedatangan tetap dijaga (FIFO).",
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
      "Di kelas LinkedQueue dengan atribut Node head, Node tail, dan int size (tiap Node punya Object data dan Node next), kamu diminta menulis method public Object dequeue(). Sebelum head digeser ke head.next, isi data node paling depan perlu disimpan dulu ke variabel sementara supaya bisa dikembalikan di akhir method. Deklarasi variabel mana yang paling tepat?",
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
      "Karena atribut data bertipe Object dan method public Object dequeue() mengembalikan nilai data (bukan objek Node-nya), variabel sementara harus bertipe Object dengan nilai head.data. Opsi B bikin error incompatible types, C dan D mengambil objek Node, sedangkan E mengambil node kedua.",
  },
  {
    kode: "PG-08",
    kategori: "pilihan_ganda",
    nomor: 8,
    urutan: 8,
    kelompokMateri: "Queue",
    topik: "Queue Berbasis Array",
    judul: "Cari Error Sintaks pada ArrayQueue.enqueue()",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I9"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Lihat potongan kode method enqueue(Object x) pada kelas ArrayQueue di bawah ini. Saat dikompilasi pakai javac, program langsung gagal karena ada satu kesalahan sintaks. Di baris mana kesalahan sintaksnya?",
    pendukung:
      "1  public void enqueue(Object x) {\n2      if (count == data.length) {\n3          return;\n4      }\n5      rear = (rear + 1) % data.length\n6      data[rear] = x;\n7      count++;\n8  }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 2, karena panjang array di Java seharusnya dipanggil pakai data.length(), bukan atribut data.length.",
      },
      {
        huruf: "B",
        teks: "Baris 3, karena method void tidak boleh punya perintah return; untuk berhenti lebih awal.",
      },
      {
        huruf: "C",
        teks: "Baris 5, karena baris penugasan variabel rear tidak ditutup tanda titik koma (;).",
      },
      {
        huruf: "D",
        teks: "Baris 6, karena parameter x bertipe Object harus di-casting dulu sebelum masuk array data.",
      },
      {
        huruf: "E",
        teks: "Baris 7, karena count++ wajib ada di dalam blok else supaya bisa dikompilasi.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Di Java, setiap pernyataan penugasan wajib ditutup titik koma (;). Baris 5 bakal memunculkan error kompilasi ';' expected. Sementara data.length (tanpa kurung) dan early return; di method void adalah sintaks Java yang sah.",
  },

  // ===================== STACK (PG-09 .. PG-12) =====================
  {
    kode: "PG-09",
    kategori: "pilihan_ganda",
    nomor: 9,
    urutan: 9,
    kelompokMateri: "Stack",
    topik: "Stack Menggunakan Array",
    judul: "Prediksi Output push(), pop(), dan peek() Fitur Undo",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I1"],
    levelTaksonomi: "C2",
    skorMaks: 5,
    narasi:
      'Aplikasi editor teks menyimpan riwayat aksi pengguna ke dalam Stack (prinsip LIFO) untuk fitur Undo. Kondisi awal stack kosong. Urutan perintah dijalankan: 1) push("Ketik Judul"), 2) push("Tebalkan Teks"), 3) push("Sisip Tabel"), 4) String a = pop();, 5) String b = peek();. Berapa nilai a, nilai b, dan sisa jumlah elemen di stack setelah langkah ke-5?',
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
      'Setelah 3 kali push, elemen paling atas adalah "Sisip Tabel". Perintah pop() mengambil sekaligus menghapusnya ke variabel a (sisa 2 elemen). Lalu peek() cuma mengintip puncak baru ("Tebalkan Teks") ke variabel b tanpa menghapusnya, jadi jumlah elemen tetap 2.',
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
      "Ubah ekspresi matematika Infix berikut ke notasi Postfix pakai algoritma Stack operator (prioritas * dan / lebih tinggi daripada + dan -): A + B * ( C - D ). Mana hasil notasi Postfix yang benar?",
    pendukung:
      "Aturan singkat:\n- Operan langsung masuk ke Output.\n- '(' di-push ke Stack; saat ketemu ')', pop operator ke Output sampai ketemu '('.",
    opsi: [
      { huruf: "A", teks: "A B + C D - *" },
      { huruf: "B", teks: "A B C D - * +" },
      { huruf: "C", teks: "A B * C D - +" },
      { huruf: "D", teks: "A B C - D * +" },
      { huruf: "E", teks: "A B C D - + *" },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Operan A dan B langsung masuk output, sedangkan '+', '*', dan '(' masuk stack. Setelah C dan D masuk output, tanda ')' mengeluarkan '-' lalu membuang '('. Di akhir ekspresi, sisa stack dikeluarkan berurutan: '*' lalu '+', menghasilkan A B C D - * +.",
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
      'Lihat potongan program evaluasi ekspresi Postfix di bawah ini yang memakai stack angka bulat (int). Kalau program dijalankan dengan masukan "6 2 3 + * 4 -", angka berapa yang tercetak di layar?',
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
      "Jejak stack: push 6, 2, 3 -> ketemu '+' pop op2=3, op1=2 -> push 5 (stack [6, 5]) -> ketemu '*' pop op2=5, op1=6 -> push 30 (stack [30]) -> push 4 (stack [30, 4]) -> ketemu '-' pop op2=4, op1=30 -> push 30 - 4 = 26. Opsi C (-26) cuma muncul kalau urutannya kebalik jadi op2 - op1.",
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
      "Kelas ArrayStack memakai aturan top = -1 saat stack kosong, dan top menunjuk langsung ke indeks elemen paling atas saat terisi. Lihat method pop() di bawah ini. Waktu stack cuma punya satu elemen di data[0] (top == 0) lalu pop() dipanggil, program langsung error ArrayIndexOutOfBoundsException. Mana penjelasan penyebab bug logika ini?",
    pendukung:
      "1  public Object pop() {\n2      if (top == -1) {\n3          return null;\n4      }\n5      top--;\n6      Object item = data[top];\n7      return item;\n8  }",
    opsi: [
      {
        huruf: "A",
        teks: "Urutan baris 5 dan baris 6 kebalik; data[top] harus dibaca dulu sebelum nilai top dikurangi 1.",
      },
      {
        huruf: "B",
        teks: "Baris 2 seharusnya mengecek if (top <= 0) supaya indeks 0 tidak diakses waktu stack berisi satu elemen.",
      },
      {
        huruf: "C",
        teks: "Baris 5 seharusnya digabung jadi Object item = data[--top]; supaya indeks selalu valid saat top == 0.",
      },
      {
        huruf: "D",
        teks: "Baris 6 seharusnya mengisi data[top] = null; sebelum menyalin item agar tidak bocor memori.",
      },
      {
        huruf: "E",
        teks: "Baris 3 seharusnya melempar EmptyStackException, karena return null memicu ArrayIndexOutOfBoundsException.",
      },
    ],
    kunciJawaban: "A",
    pembahasan:
      "Saat top == 0, menjalankan top-- duluan langsung bikin top jadi -1. Akibatnya baris 6 mengakses data[-1] yang pasti melempar ArrayIndexOutOfBoundsException. Opsi C (data[--top]) urutannya sama saja: mengurangi dulu baru baca, jadi tetap gagal.",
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
      "Sebuah Complete Binary Tree disimpan dalam array satu dimensi yang indeksnya mulai dari 0 (root ada di indeks 0), terisi rata per level dari kiri ke kanan. Kalau ada node X di indeks i = 3, di indeks berapa letak parent, anak kiri (left child), dan anak kanan (right child) dari node X?",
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
      "Di array 0-indeks, rumusnya adalah parent = (i - 1) / 2, anak kiri = 2 * i + 1, dan anak kanan = 2 * i + 2. Untuk i = 3 hasilnya parent = (3-1)/2 = 1, anak kiri = 7, dan anak kanan = 8. Opsi A keliru memakai rumus 1-indeks.",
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
      "Angka bulat berikut dimasukkan berurutan ke Binary Search Tree (BST) kosong: 50, 30, 70, 20, 40, 60, 80. Kalau pohon ini ditelusuri pakai Postorder (Kiri -> Kanan -> Root), urutan angka mana yang keluar?",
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
      "Postorder selalu menyelesaikan subtree kiri sampai habis dulu (20, 40, 30), lanjut subtree kanan (60, 80, 70), baru terakhir root (50). Sebagai pembanding: A itu Preorder, B itu Inorder, dan C itu Level-order.",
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
      "Data 30, 10, lalu 20 dimasukkan berurutan ke AVL Tree kosong sehingga terbentuk struktur: 30 (root) punya anak kiri 10, dan 10 punya anak kanan 20. Node 30 jadi tidak seimbang (balance factor = +2). Kasus ketidakseimbangan apa yang terjadi, dan urutan rotasi mana yang tepat untuk menyeimbangkannya?",
    pendukung:
      "    30 (BF = +2)\n   /\n  10 (BF = -1)\n    \\\n    20 (BF = 0)",
    opsi: [
      {
        huruf: "A",
        teks: "Kasus Left-Left (LL); lakukan sekali rotasi kanan di node 30 supaya node 10 jadi root.",
      },
      {
        huruf: "B",
        teks: "Kasus Left-Right (LR); lakukan rotasi kiri di node 10 dulu, lalu rotasi kanan di node 30 supaya node 20 jadi root.",
      },
      {
        huruf: "C",
        teks: "Kasus Left-Right (LR); lakukan rotasi kanan di node 30 dulu, lalu rotasi kiri di node 10 supaya node 20 jadi root.",
      },
      {
        huruf: "D",
        teks: "Kasus Left-Right (LR); lakukan rotasi kanan di node 20 dulu, lalu rotasi kiri di node 30 supaya node 10 jadi root.",
      },
      {
        huruf: "E",
        teks: "Kasus Right-Left (RL); lakukan rotasi kanan di node 10 dulu, lalu rotasi kiri di node 30 supaya node 20 jadi root.",
      },
    ],
    kunciJawaban: "B",
    pembahasan:
      "Node 20 masuk sebagai anak kanan dari anak kiri 30, membentuk belokan siku Left-Right (LR). Cara meluruskannya pakai rotasi ganda LR: rotasi kiri dulu di anak kiri (node 10), lalu rotasi kanan di node tak seimbang (node 30) sehingga 20 naik jadi root dengan anak kiri 10 dan anak kanan 30.",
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
      "Sebuah Max-Heap berbasis indeks 0 menyimpan skor tertinggi dalam array int[] heap dengan penanda jumlah elemen int size. Saat menyisipkan elemen baru di indeks i, program menaikkan elemen (reheapification upward) dengan menukar heap[i] dan heap[parent] selama heap[i] > heap[parent]. Kombinasi deklarasi variabel mana yang paling tepat untuk menghitung indeks parent dan menyimpan nilai sementara saat swap?",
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
      "Pada array 0-indeks, indeks parent dihitung pakai pembagian bulat int parent = (i - 1) / 2;, dan nilai yang mau ditukar disimpan di int temp = heap[i];. Opsi B pakai rumus 1-indeks, opsi C malah menyimpan indeks bukan nilainya, dan opsi D pakai double yang tidak bisa jadi indeks array Java.",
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
      "Sebuah jaringan komputer dimodelkan sebagai graf tak berarah (undirected graph) sederhana tanpa self-loop yang punya 5 simpul (vertex) dan 6 sisi (edge), lalu disimpan ke Adjacency Matrix bernilai 0 atau 1. Pernyataan mana yang tepat mengenai ukuran matriks, sifat simetri, diagonal utama, dan jumlah derajat total semua simpulnya?",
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
      "Graf 5 simpul butuh matriks 5 x 5. Karena tak berarah dan tanpa self-loop, setiap sisi (u, v) mengisi dua sel simetris adj[u][v] = 1 dan adj[v][u] = 1, diagonal utamanya 0, dan jumlah derajat totalnya 2 x 6 = 12 (Handshaking Lemma).",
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
      "Lihat daftar ketetanggaan (Adjacency List) graf tak berarah dengan 5 simpul (0 sampai 4) di bawah ini. Penelusuran Breadth-First Search (BFS) mulai dari simpul 0 dengan aturan: tetangga yang belum dikunjungi dimasukkan ke Queue urut dari indeks kecil ke besar. Urutan kunjungan simpul mana yang dihasilkan?",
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
      "BFS menelusuri graf per lapisan: mulai dari 0 (queue: [1, 2]) -> kunjungi 1 (masukkan 3 dan 4, queue: [2, 3, 4]) -> kunjungi 2 (4 sudah ditandai visited jadi tidak dobel) -> kunjungi 3 -> kunjungi 4. Hasil akhirnya 0, 1, 2, 3, 4.",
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
      "Perhatikan method dfs(int u) di bawah dan graf berarah dengan daftar tetangga: simpul 0 ke [1, 3], simpul 1 ke [2], simpul 2 ke [0, 3], dan simpul 3 tidak punya tetangga keluar []. Jika dipanggil dfs(0) (semua visited[] awalnya false), output apa yang tercetak di layar?",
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
      "dfs(0) mencetak 0 lalu memanggil dfs(1) -> mencetak 1 dan memanggil dfs(2) -> mencetak 2; tetangga 0 sudah visited jadi lanjut ke 3 -> dfs(3) mencetak 3. Saat balik ke simpul 0, tetangga 3 juga sudah visited sehingga tidak dicetak ulang.",
  },
  {
    kode: "PG-20",
    kategori: "pilihan_ganda",
    nomor: 20,
    urutan: 20,
    kelompokMateri: "Graph",
    topik: "Adjacency List",
    judul: "Cari Error Sintaks Inisialisasi Array pada GraphList",
    bentukInteraksi: "pilihan_ganda",
    indikator: ["I9"],
    levelTaksonomi: "C3",
    skorMaks: 5,
    narasi:
      "Lihat potongan konstruktor kelas GraphList di bawah ini yang menyiapkan array of SinglyLinkedList sebanyak n simpul. Saat dikompilasi, javac langsung melaporkan error sintaks. Baris mana yang bikin gagal kompilasi?",
    pendukung:
      "1  public class GraphList {\n2      int n;\n3      SinglyLinkedList[] adj;\n4      public GraphList(int n) {\n5          this.n = n;\n6          adj = new SinglyLinkedList(n);\n7          for (int i = 0; i < n; i++) {\n8              adj[i] = new SinglyLinkedList();\n9          }\n10     }\n11 }",
    opsi: [
      {
        huruf: "A",
        teks: "Baris 3, karena deklarasi array objek harus langsung mencantumkan ukuran seperti SinglyLinkedList[n] adj;.",
      },
      {
        huruf: "B",
        teks: "Baris 4, karena deklarasi konstruktor GraphList tidak menulis tipe kembalian void di depannya.",
      },
      {
        huruf: "C",
        teks: "Baris 6, karena membuat array berukuran n di Java harus pakai kurung siku new SinglyLinkedList[n], bukan kurung biasa (n).",
      },
      {
        huruf: "D",
        teks: "Baris 7, karena batas loop untuk n simpul seharusnya i <= n supaya simpul terakhir ikut dibuat.",
      },
      {
        huruf: "E",
        teks: "Baris 8, karena adj[i] = new SinglyLinkedList(); tidak perlu lagi setelah array dialokasikan di baris 6.",
      },
    ],
    kunciJawaban: "C",
    pembahasan:
      "Untuk membuat array berukuran n di Java wajib pakai kurung siku: adj = new SinglyLinkedList[n];. Kalau pakai kurung biasa (n), kompiler membacanya sebagai pemanggilan konstruktor satu objek SinglyLinkedList, bukan array.",
  },
];
