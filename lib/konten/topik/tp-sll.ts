import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_NODE,
  KELAS_NODE_2P,
  KELAS_PQ_NODE,
  buatList,
  buatQueue,
  buatStack,
  buatTrace,
} from "./bantu-visual";

export const TOPIK_TP_SLL: DefinisiJalurTopik = {
  kode: "TP-SLL",
  kelompokKode: "LL",
  kelompokNama: "Linked List",
  urutanKelompok: 1,
  urutanTopik: 1,
  nama: "Singly Linked List",
  deskripsi:
    "Rantai node satu arah dengan pointer head, tail, dan next. Kuasai tambah dan hapus node sebelum lanjut ke struktur dinamis lain.",
  prasyaratDisarankan: [],
  jenisVisual: "singly-list",
  kerangkaKelasJava: `class Node {
  Object data;
  Node next;
  Node(Object data) { this.data = data; }
}

class SinglyLinkedList {
  Node head;
  Node tail;
  int size;
}`,
  pengantarMateri:
    "Singly Linked List menyimpan data dalam node yang saling terhubung lewat satu pointer next. Kamu akan melatih 4 operasi inti secara berurutan, lalu menutup topik ini dengan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-SLL-DASAR",
      urutan: 1,
      nama: "isEmpty() & size()",
      signature: "public boolean isEmpty()",
      ringkasan: "Mengecek apakah list kosong dan membaca jumlah node saat ini dalam waktu O(1).",
      penjelasanKonsep:
        "Setiap objek SinglyLinkedList menyimpan tiga atribut utama: head (node pertama), tail (node terakhir), dan size (jumlah node). List dinyatakan kosong saat head bernilai null atau size sama dengan 0. Karena atribut ini langsung tersedia, pengecekan tidak butuh perulangan.",
      poinPenting: [
        "List kosong ditandai oleh head == null dan tail == null.",
        "Method isEmpty() hanya mengembalikan boolean tanpa mengubah isi list.",
        "Kompleksitas waktu isEmpty() dan size() adalah O(1).",
      ],
      contohKodeJava: `public boolean isEmpty() {
  return head == null;
}

public int size() {
  return size;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("singly-list", []),
          sorotan: [],
          kodeTerkait: "head == null // true",
          narasi: "Saat list baru dibuat, head dan tail sama-sama menunjuk null sehingga isEmpty() mengembalikan true.",
        },
        {
          langkahId: "f2",
          state: buatList("singly-list", [10, 20, 30]),
          sorotan: ["n0"],
          kodeTerkait: "head != null // false, size = 3",
          narasi: "Ketika sudah ada node, head menunjuk node 10, tail menunjuk 30, dan size bernilai 3.",
        },
      ],
      soalGrinding: [
        {
          id: "SLL-D-1",
          indikator: "I2",
          pertanyaan: "Kondisi apa yang pasti benar saat Singly Linked List masih kosong?",
          opsi: [
            { id: "a", teks: "head == null dan size == 0", benar: true, alasan: "Tepat! Tidak ada node yang ditunjuk head sehingga ukuran list nol." },
            { id: "b", teks: "head.next == null dan size == 1", alasan: "Itu kondisi saat ada 1 node, bukan list kosong." },
            { id: "c", teks: "tail != null dan head == null", alasan: "Pada list valid, head dan tail harus sinkron." },
          ],
          petunjuk: "Ingat ke mana head menunjuk sebelum node pertama ditambahkan.",
        },
        {
          id: "SLL-D-2",
          indikator: "I5",
          pertanyaan: "Mengapa isEmpty() memakai pengecekan head == null alih-alih menghitung node pakai loop?",
          opsi: [
            { id: "a", teks: "Lebih cepat karena langsung selesai dalam O(1)", benar: true, alasan: "Benar! Satu perbandingan langsung memberi jawaban tanpa menelusuri seluruh list." },
            { id: "b", teks: "Karena Java tidak mendukung loop while di Linked List", alasan: "Java mendukung loop, tapi loop tidak efisien untuk sekadar cek kosong." },
            { id: "c", teks: "Karena size selalu bernilai 0", alasan: "Nilai size berubah setiap kali tambah atau hapus node." },
          ],
          petunjuk: "Bandingkan jumlah langkah yang dibutuhkan jika list berisi 10.000 node.",
        },
        {
          id: "SLL-D-3",
          indikator: "I6",
          pertanyaan: "Tipe kembalian (return type) yang tepat untuk method isEmpty() di Java adalah...",
          opsi: [
            { id: "a", teks: "boolean", benar: true, alasan: "Benar! isEmpty() mengembalikan true atau false." },
            { id: "b", teks: "void", alasan: "void tidak mengembalikan nilai." },
            { id: "c", teks: "Node", alasan: "Node dipakai jika method mengembalikan simpul data." },
          ],
          petunjuk: "Method ini menjawab pertanyaan ya atau tidak.",
        },
      ],
    },
    {
      kode: "OP-SLL-ADD-FIRST",
      urutan: 2,
      nama: "addFirst(Node input)",
      signature: "public void addFirst(Node input)",
      ringkasan: "Menyisipkan node baru tepat di bagian paling depan list lalu memindahkan head.",
      penjelasanKonsep:
        "Saat menyisipkan node baru di depan, ada dua kasus yang wajib dibedakan. Jika list masih kosong, head dan tail langsung menunjuk input. Jika list sudah berisi node, sambungkan input.next ke head lama terlebih dulu, barulah pindahkan head ke input agar rantai lama tidak hilang.",
      poinPenting: [
        "Urutan wajib saat list berisi: input.next = head dulu, baru head = input.",
        "Jangan lupa memperbarui size++ di akhir operasi.",
        "Saat list kosong, baik head maupun tail harus menunjuk node baru.",
      ],
      contohKodeJava: `public void addFirst(Node input) {
  if (isEmpty()) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("singly-list", [20, 30]),
          sorotan: ["n0"],
          kodeTerkait: "// Keadaan awal: [20 -> 30]",
          narasi: "List awal memiliki head di 20 dan tail di 30. Kita ingin menyisipkan node baru bernilai 10 di depan.",
        },
        {
          langkahId: "f2",
          state: buatList("singly-list", [10, 20, 30], { headIdx: 1, tailIdx: 2, baruIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "input.next = head;",
          narasi: "Sambungkan panah next milik node baru (10) agar menunjuk head lama (20).",
        },
        {
          langkahId: "f3",
          state: buatList("singly-list", [10, 20, 30], { headIdx: 0, tailIdx: 2 }),
          sorotan: ["n0"],
          kodeTerkait: "head = input; size++;",
          narasi: "Pindahkan head ke node 10 dan naikkan size menjadi 3. Pointer tail tetap di 30.",
        },
      ],
      soalGrinding: [
        {
          id: "SLL-AF-1",
          indikator: "I4",
          pertanyaan: "List berisi [20 -> 30]. Apa yang terjadi jika kita menulis head = input SEBELUM input.next = head?",
          opsi: [
            { id: "a", teks: "Referensi ke node 20 dan 30 hilang karena head sudah tertimpa", benar: true, alasan: "Tepat! Begitu head pindah lebih dulu, alamat node lama lepas dari jangkauan." },
            { id: "b", teks: "List tetap tersambung otomatis oleh Java", alasan: "Pointer tidak menyambung otomatis; urutan assignment menentukan rantai." },
            { id: "c", teks: "tail otomatis berubah menjadi null", alasan: "tail tidak berubah, tetapi rantai dari head terputus." },
          ],
          petunjuk: "Bayangkan kamu melepas pegangan tangan sebelum memegang rantai barunya.",
        },
        {
          id: "SLL-AF-2",
          indikator: "I2",
          pertanyaan: "Ketika addFirst(input) dipanggil pada list kosong, pointer apa saja yang berubah?",
          opsi: [
            { id: "a", teks: "head dan tail sama-sama menunjuk input", benar: true, alasan: "Benar! Node tunggal adalah node pertama sekaligus terakhir." },
            { id: "b", teks: "Hanya head yang berubah, tail tetap null", alasan: "Jika tail dibiarkan null, addLast berikutnya akan error." },
            { id: "c", teks: "Hanya tail yang berubah", alasan: "head wajib menunjuk node pertama." },
          ],
          petunjuk: "Kalau cuma ada 1 gerbong kereta, gerbong mana yang paling depan dan paling belakang?",
        },
        {
          id: "SLL-AF-3",
          indikator: "I3",
          pertanyaan: "Setelah menambahkan node 5 ke depan list [15 -> 25], urutan elemen dari head ke tail adalah...",
          opsi: [
            { id: "a", teks: "[5 -> 15 -> 25] dengan size = 3", benar: true, alasan: "Tepat! Node baru selalu menempati posisi paling depan." },
            { id: "b", teks: "[15 -> 25 -> 5] dengan size = 3", alasan: "Itu hasil addLast, bukan addFirst." },
            { id: "c", teks: "[5 -> 15 -> 25] dengan size = 2", alasan: "size harus bertambah 1 menjadi 3." },
          ],
          petunjuk: "Ingat arti kata First pada addFirst.",
        },
      ],
    },
    {
      kode: "OP-SLL-ADD-LAST",
      urutan: 3,
      nama: "addLast(Node input)",
      signature: "public void addLast(Node input)",
      ringkasan: "Menambahkan node baru di belakang list langsung melalui pointer tail dalam waktu O(1).",
      penjelasanKonsep:
        "Karena SinglyLinkedList menyimpan pointer tail, kita tidak perlu menelusuri dari head ke belakang. Cukup sambungkan tail.next = input lalu geser tail = input. Jika list awalnya kosong, arahkan head dan tail ke input.",
      poinPenting: [
        "Keberadaan pointer tail membuat addLast bekerja dalam O(1).",
        "Sambungkan tail.next = input dulu, baru pindahkan tail = input.",
        "Pointer head tidak berubah bila list sebelumnya tidak kosong.",
      ],
      contohKodeJava: `public void addLast(Node input) {
  if (isEmpty()) {
      head = input;
      tail = input;
  } else {
      tail.next = input;
      tail = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("singly-list", [10, 20]),
          sorotan: ["n1"],
          kodeTerkait: "// Keadaan awal: [10 -> 20]",
          narasi: "Head di 10 dan tail di 20. Node baru bernilai 30 siap disambungkan di belakang.",
        },
        {
          langkahId: "f2",
          state: buatList("singly-list", [10, 20, 30], { headIdx: 0, tailIdx: 1, baruIdx: 2 }),
          sorotan: ["n1", "n2"],
          kodeTerkait: "tail.next = input;",
          narasi: "Panah next dari tail lama (20) diarahkan ke node baru (30).",
        },
        {
          langkahId: "f3",
          state: buatList("singly-list", [10, 20, 30], { headIdx: 0, tailIdx: 2 }),
          sorotan: ["n2"],
          kodeTerkait: "tail = input; size++;",
          narasi: "Pointer tail bergeser ke 30 dan size menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "SLL-AL-1",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu addLast(input) jika class SinglyLinkedList memiliki pointer tail?",
          opsi: [
            { id: "a", teks: "O(1) karena langsung mengakses tail", benar: true, alasan: "Benar! Kita langsung menyambung ke tail.next tanpa loop." },
            { id: "b", teks: "O(n) karena tetap harus jalan dari head", alasan: "O(n) hanya terjadi jika class tidak menyimpan tail." },
            { id: "c", teks: "O(log n)", alasan: "Linked List tidak memakai pencarian biner." },
          ],
          petunjuk: "Perhatikan apakah kode addLast memakai loop while atau tidak.",
        },
        {
          id: "SLL-AL-2",
          indikator: "I10",
          pertanyaan: "Jika setelah tail.next = input kita lupa menulis tail = input, apa dampaknya?",
          opsi: [
            { id: "a", teks: "tail masih menunjuk node lama sehingga addLast berikutnya menimpa node baru", benar: true, alasan: "Tepat! Posisi ekor tidak bergeser ke node terbaru." },
            { id: "b", teks: "Program gagal dikompilasi oleh javac", alasan: "Ini kesalahan logika (I10), bukan kesalahan sintaks." },
            { id: "c", teks: "head ikut berpindah ke belakang", alasan: "head tidak terpengaruh oleh baris tersebut." },
          ],
          petunjuk: "Bayangkan apa yang terjadi saat addLast dipanggil kedua kalinya.",
        },
        {
          id: "SLL-AL-3",
          indikator: "I1",
          pertanyaan: "Pada list [10 -> 20], setelah addLast(new Node(30)) selesai, nilai head.data dan tail.data berturut-turut adalah...",
          opsi: [
            { id: "a", teks: "head = 10, tail = 30", benar: true, alasan: "Benar! Head tetap di 10 dan tail pindah ke node baru 30." },
            { id: "b", teks: "head = 30, tail = 20", alasan: "addLast menambah di belakang, bukan depan." },
            { id: "c", teks: "head = 20, tail = 30", alasan: "head tidak bergeser." },
          ],
          petunjuk: "AddLast hanya mengubah bagian ekor list.",
        },
      ],
    },
    {
      kode: "OP-SLL-REMOVE-FIRST",
      urutan: 4,
      nama: "removeFirst()",
      signature: "public Node removeFirst()",
      ringkasan: "Melepas node terdepan, menggeser head ke node berikutnya, dan merapikan kasus satu elemen.",
      penjelasanKonsep:
        "Menghapus node depan terlihat simpel, tapi punya dua kasus tepi penting: list kosong (langsung kembalikan null) dan list berisi tepat satu node (head == tail, maka keduanya harus direset ke null). Jangan lupa simpan head lama di temp, putuskan temp.next = null, dan kurangi size.",
      poinPenting: [
        "Cek isEmpty() terlebih dulu agar tidak terjadi NullPointerException.",
        "Jika hanya ada 1 node (head == tail), set head = null dan tail = null.",
        "Putuskan temp.next = null sebelum mengembalikan temp agar node lepas bersih.",
      ],
      contohKodeJava: `public Node removeFirst() {
  if (isEmpty()) return null;
  Node temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
  }
  temp.next = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("singly-list", [10, 20, 30]),
          sorotan: ["n0"],
          kodeTerkait: "Node temp = head;",
          narasi: "Simpan referensi node terdepan (10) ke variabel sementara temp.",
        },
        {
          langkahId: "f2",
          state: buatList("singly-list", [10, 20, 30], { headIdx: 1, tailIdx: 2, tempIdx: 0 }),
          sorotan: ["n0", "n1"],
          kodeTerkait: "head = head.next;",
          narasi: "Geser pointer head ke node berikutnya (20).",
        },
        {
          langkahId: "f3",
          state: buatList("singly-list", [20, 30], { headIdx: 0, tailIdx: 1 }),
          sorotan: ["n0"],
          kodeTerkait: "temp.next = null; size--; return temp;",
          narasi: "Lepas node 10, turunkan size menjadi 2, dan kembalikan node 10.",
        },
      ],
      soalGrinding: [
        {
          id: "SLL-RF-1",
          indikator: "I2",
          pertanyaan: "Apa yang harus dilakukan removeFirst() ketika list berisi tepat satu node [99]?",
          opsi: [
            { id: "a", teks: "Atur head = null dan tail = null lalu size menjadi 0", benar: true, alasan: "Tepat! Setelah node tunggal dihapus, list menjadi kosong sempurna." },
            { id: "b", teks: "Cukup head = head.next, biarkan tail tetap di 99", alasan: "Membiarkan tail di node yang sudah dihapus membuat state rusak." },
            { id: "c", teks: "Kembalikan null tanpa menghapus node", alasan: "Node tunggal tetap harus dihapus dan dikembalikan." },
          ],
          petunjuk: "Periksa apa yang masih menunjuk ke node 99 kalau hanya head yang diubah.",
        },
        {
          id: "SLL-RF-2",
          indikator: "I10",
          pertanyaan: "Mengapa kita perlu menyimpan head ke Node temp sebelum menulis head = head.next?",
          opsi: [
            { id: "a", teks: "Supaya node yang dihapus masih bisa diputuskan next-nya dan dikembalikan", benar: true, alasan: "Benar! Tanpa temp, kita kehilangan referensi ke node lama." },
            { id: "b", teks: "Agar size bisa bertambah otomatis", alasan: "temp tidak memengaruhi perhitungan size." },
            { id: "c", teks: "Karena Java melarang head = head.next secara langsung", alasan: "Java mengizinkannya, tapi nilai return tidak akan bisa diambil." },
          ],
          petunjuk: "Lihat tipe kembalian method removeFirst().",
        },
        {
          id: "SLL-RF-3",
          indikator: "I4",
          pertanyaan: "Pada list [A -> B -> C], setelah removeFirst() dipanggil 1 kali, apa isi list yang tersisa?",
          opsi: [
            { id: "a", teks: "[B -> C] dengan head = B, tail = C, size = 2", benar: true, alasan: "Tepat! Node A dilepas sehingga B menjadi head baru." },
            { id: "b", teks: "[A -> B] dengan size = 2", alasan: "Itu hasil removeLast, bukan removeFirst." },
            { id: "c", teks: "[C] dengan size = 1", alasan: "Hanya 1 node depan yang dihapus." },
          ],
          petunjuk: "removeFirst() selalu menghapus satu node paling depan.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menghapus Elemen Terdepan (removeFirst)",
    konteksKasus: "Antrean Tugas Kuliah",
    narasiKasus:
      "Daftar tugas disimpan dalam Singly Linked List dengan urutan [10 -> 20 -> 30]. Buat implementasi lengkap removeFirst() yang aman untuk list berisi banyak node, satu node, maupun list kosong.",
    ringkasanKonsep:
      "removeFirst() melepas node head, menggeser head ke head.next, mereset tail saat list tinggal 1 node, memutus temp.next = null, dan mengurangi size.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("singly-list", [10, 20, 30]),
        sorotan: ["n0"],
        kodeTerkait: "if (isEmpty()) return null;",
        narasi: "Pastikan list tidak kosong. Saat ini head di 10, tail di 30, size = 3.",
      },
      {
        langkahId: "u2",
        state: buatList("singly-list", [10, 20, 30], { headIdx: 0, tailIdx: 2, tempIdx: 0 }),
        sorotan: ["n0"],
        kodeTerkait: "Node temp = head;",
        narasi: "Simpan node 10 ke temp sebelum head bergeser.",
      },
      {
        langkahId: "u3",
        state: buatList("singly-list", [10, 20, 30], { headIdx: 1, tailIdx: 2, tempIdx: 0 }),
        sorotan: ["n1"],
        kodeTerkait: "head = head.next;",
        narasi: "Pointer head pindah ke 20.",
      },
      {
        langkahId: "u4",
        state: buatList("singly-list", [20, 30], { headIdx: 0, tailIdx: 1 }),
        sorotan: ["n0"],
        kodeTerkait: "temp.next = null; size--; return temp;",
        narasi: "Node 10 dilepas bersih, size menjadi 2, dan node 10 dikembalikan.",
      },
    ],
    keadaanAwal: buatList("singly-list", [10, 20, 30]),
    keadaanAkhir: buatList("singly-list", [20, 30]),
    soalTahap1: {
      id: "UA-SLL-1",
      indikator: "I2",
      pertanyaan: "Kondisi batas apa saja yang wajib ditangani secara aman pada removeFirst()?",
      opsi: [
        { id: "a", teks: "List kosong (head == null) dan list satu elemen (head == tail)", benar: true, alasan: "Benar! Dua kasus tepi ini mencegah NullPointerException dan pointer tail yang menggantung." },
        { id: "b", teks: "Hanya list dengan lebih dari 10 elemen", alasan: "Jumlah elemen besar tetap mengikuti alur normal." },
        { id: "c", teks: "Tidak perlu cek kondisi batas karena Java otomatis aman", alasan: "Mengakses head.next saat head null akan memicu NullPointerException." },
      ],
      petunjuk: "Ingat dua kondisi minimal pada list: 0 node dan 1 node.",
    },
    soalTahap2: {
      id: "UA-SLL-2",
      indikator: "I4",
      pertanyaan: "Pada langkah tepat setelah baris head = head.next; dijalankan untuk [10 -> 20 -> 30], ke mana pointer head dan temp menunjuk?",
      opsi: [
        { id: "a", teks: "head menunjuk 20, temp masih menunjuk 10", benar: true, alasan: "Tepat! temp menjaga referensi node lama sementara head sudah maju." },
        { id: "b", teks: "head dan temp sama-sama menunjuk 20", alasan: "temp tidak ikut bergeser saat head diperbarui." },
        { id: "c", teks: "head menunjuk null, temp menunjuk 30", alasan: "head hanya maju satu langkah ke 20." },
      ],
      petunjuk: "Amati label pointer pada frame ke-3 visualisasi di atas.",
    },
    soalTahap3I1: {
      id: "UA-SLL-3A",
      indikator: "I1",
      pertanyaan: "Untuk list awal [10 -> 20 -> 30], apa nilai kembalian dan keadaan akhir setelah removeFirst() selesai?",
      opsi: [
        { id: "a", teks: "Mengembalikan Node(10), sisa list [20 -> 30]", benar: true, alasan: "Benar! Node terdepan dikeluarkan dan sisanya dimulai dari 20." },
        { id: "b", teks: "Mengembalikan Node(30), sisa list [10 -> 20]", alasan: "Node 30 berada di belakang, bukan di depan." },
        { id: "c", teks: "Mengembalikan null, sisa list [10 -> 20 -> 30]", alasan: "null hanya dikembalikan jika list kosong." },
      ],
      petunjuk: "Cek data yang berada di posisi head.",
    },
    soalTahap3I2: {
      id: "UA-SLL-3B",
      indikator: "I2",
      pertanyaan: "Atribut class SinglyLinkedList mana saja yang pasti berubah saat removeFirst() berhasil pada list 1 elemen?",
      opsi: [
        { id: "a", teks: "head menjadi null, tail menjadi null, dan size berkurang 1 menjadi 0", benar: true, alasan: "Tepat! Ketiga atribut harus sinkron kembali ke keadaan kosong." },
        { id: "b", teks: "Hanya head yang berubah menjadi null", alasan: "tail dan size juga wajib diperbarui." },
        { id: "c", teks: "Hanya size yang berubah menjadi 0", alasan: "head dan tail tidak boleh tetap menunjuk node yang sudah dilepas." },
      ],
      petunjuk: "Periksa semua field pada class SinglyLinkedList: head, tail, dan size.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah list kosong; jika ya langsung kembalikan null." },
      { id: "L2", teks: "Simpan node head saat ini ke variabel sementara temp." },
      { id: "L3", teks: "Jika hanya ada 1 node, set head dan tail ke null; selain itu geser head ke head.next." },
      { id: "L4", teks: "Putuskan temp.next ke null, kurangi size sebesar 1, lalu kembalikan temp." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Telusuri list dari head sampai tail menggunakan loop while.", alasan: "removeFirst tidak membutuhkan traversal." },
    ],
    petunjukIdentifikasi: "Mulai dari pengecekan list kosong, simpan temp, geser head, lalu rapikan temp dan size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA head = null MAKA KEMBALIKAN null", indent: 0 },
      { id: "P2", teks: "temp <- head", indent: 0 },
      { id: "P3", teks: "JIKA head = tail MAKA head <- null; tail <- null", indent: 0 },
      { id: "P4", teks: "SELAIN ITU head <- head.next", indent: 0 },
      { id: "P5", teks: "temp.next <- null; size <- size - 1; KEMBALIKAN temp", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "tail <- head.next", alasan: "Mengubah tail di kasus banyak elemen merusak pointer ekor." },
    ],
    petunjukPseudocode: "Tangani kasus kosong dan satu elemen sebelum menggeser head.",
    soalEvaluasiAlgoritma: {
      id: "UA-SLL-5",
      indikator: "I5",
      pertanyaan: "Jika seorang teman menulis removeFirst() tanpa cabang 'JIKA head = tail', pada kasus uji mana algoritmanya gagal?",
      opsi: [
        { id: "a", teks: "Kasus satu elemen, karena tail tetap menunjuk node yang sudah dihapus", benar: true, alasan: "Tepat! head menjadi null tetapi tail masih menunjuk node lama." },
        { id: "b", teks: "Kasus banyak elemen", alasan: "Pada banyak elemen, tail memang tidak perlu berubah." },
        { id: "c", teks: "Algoritma tetap benar untuk semua kasus", alasan: "Gagal pada kasus tepat 1 elemen." },
      ],
      petunjuk: "Uji di kepala dengan list [50] saja.",
    },
    soalVariabelTipe: {
      id: "UA-SLL-6A",
      indikator: "I6",
      pertanyaan: "Deklarasi variabel lokal yang benar untuk menyimpan node head sementara di Java adalah...",
      opsi: [
        { id: "a", teks: "Node temp = head;", benar: true, alasan: "Benar! Tipe head adalah Node sehingga temp juga bertipe Node." },
        { id: "b", teks: "int temp = head;", alasan: "head adalah objek Node, bukan bilangan bulat int." },
        { id: "c", teks: "String temp = head;", alasan: "Tipe String tidak cocok untuk menyimpan referensi Node." },
      ],
      petunjuk: "Samakan tipe temp dengan tipe atribut head.",
    },
    namaBerkasJava: "SinglyLinkedList.java",
    kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE }],
    modeKode: "isian",
    templateKodeJava: `public Node removeFirst() {
  if ({{b:1}}) {
      return null;
  }
  Node temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = {{b:2}};
  }
  temp.next = null;
  {{b:3}};
  return temp;
}`,
    isianJava: {
      "1": { jawaban: "head == null", petunjuk: "Kondisi saat list kosong (boleh juga isEmpty())." },
      "2": { jawaban: "head.next", petunjuk: "Pointer menuju node setelah head." },
      "3": { jawaban: "size--", petunjuk: "Kurangi jumlah elemen sebesar 1." },
    },
    solusiReferensiJava: `public Node removeFirst() {
  if (head == null) {
      return null;
  }
  Node temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
  }
  temp.next = null;
  size--;
  return temp;
}`,
    kasusUjiJava: [
      { nama: "list_normal", tag: "normal", ringkasanInput: "[10, 20, 30]", argumenEksekusi: { elemenAwal: [10, 20, 30] }, hasilDiharapkan: { elemen: [20, 30], returnVal: 10, size: 2 } },
      { nama: "satu_elemen", tag: "satu_elemen", ringkasanInput: "[99]", argumenEksekusi: { elemenAwal: [99] }, hasilDiharapkan: { elemen: [], returnVal: 99, size: 0 } },
      { nama: "list_kosong", tag: "kosong", ringkasanInput: "[]", argumenEksekusi: { elemenAwal: [] }, hasilDiharapkan: { elemen: [], returnVal: null, size: 0 } },
    ],
    evaluasiKodeSandbox: "sll",
    soalUjiProgramI8: {
      id: "UA-SLL-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika list berisi [4 -> 8 -> 12] lalu dipanggil System.out.println(list.removeFirst().data); dan System.out.println(list.size);, output yang tercetak adalah...",
      opsi: [
        { id: "a", teks: "4 lalu 2", benar: true, alasan: "Benar! Node 4 dikembalikan dan sisa elemen menjadi 2." },
        { id: "b", teks: "12 lalu 2", alasan: "12 adalah tail, bukan head." },
        { id: "c", teks: "4 lalu 3", alasan: "size berkurang 1 setelah penghapusan." },
      ],
      petunjuk: "Ikuti nilai return dari removeFirst() dan perubahan variabel size.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-SLL-6D-I9",
      pertanyaan: "Temukan nomor baris yang mengandung kesalahan sintaks Java pada potongan kode berikut:",
      kodeBaris: [
        "public Node removeFirst() {",
        "    if (head == null) return null;",
        "    Node temp = head",
        "    head = head.next;",
        "    return temp;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) di akhir pernyataan Node temp = head.",
      petunjuk: "Cek akhir setiap pernyataan deklarasi variabel.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-SLL-6D-I10",
      pertanyaan: "Kode berikut bisa dikompilasi, tetapi mengandung kesalahan logika. Baris mana yang bermasalah?",
      kodeBaris: [
        "public Node removeFirst() {",
        "    if (head == null) return null;",
        "    Node temp = head;",
        "    head = tail;",
        "    temp.next = null;",
        "    size--; return temp;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 salah menggeser head langsung ke tail, padahal seharusnya head = head.next.",
      petunjuk: "Perhatikan ke mana pointer head digeser setelah menyimpan temp.",
    },
  },
};
