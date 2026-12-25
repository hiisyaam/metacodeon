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

export const TOPIK_TP_CLL: DefinisiJalurTopik = {
  kode: "TP-CLL",
  kelompokKode: "LL",
  kelompokNama: "Linked List",
  urutanKelompok: 1,
  urutanTopik: 3,
  nama: "Circular Linked List",
  deskripsi:
    "Linked list melingkar di mana tail.next selalu kembali menunjuk ke head tanpa ujung null, cocok untuk playlist berulang dan penjadwalan round-robin.",
  prasyaratDisarankan: ["Doubly Linked List"],
  jenisVisual: "circular-list",
  kerangkaKelasJava: `class CircularSinglyLinkedList {
  Node head;
  Node tail;
  int size;
  // Invarian: jika tidak kosong, tail.next == head
}`,
  pengantarMateri:
    "Pada Circular Linked List, ujung belakang (tail) tidak menunjuk null melainkan melingkar kembali ke head. Latih 3 operasi intinya secara berurutan lalu selesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-CLL-ADD-FIRST",
      urutan: 1,
      nama: "addFirst(Node input)",
      signature: "public void addFirst(Node input)",
      ringkasan: "Menyisipkan node di depan list melingkar sekaligus memperbarui tail.next ke head baru.",
      penjelasanKonsep:
        "Saat list melingkar kosong, node pertama menunjuk dirinya sendiri (input.next = input). Saat sudah berisi, sambungkan input.next = head, pindahkan head = input, lalu wajib perbarui tail.next = head agar lingkaran tetap tersambung.",
      poinPenting: [
        "Jika hanya 1 node, head == tail dan head.next == head.",
        "Setiap kali head berubah, tail.next wajib diarahkan ke head baru.",
      ],
      contohKodeJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
      tail.next = head;
  } else {
      input.next = head;
      head = input;
      tail.next = head;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n0", "n1"],
          kodeTerkait: "// Awal: Lagu A -> Lagu B -> (kembali ke Lagu A)",
          narasi: "Circular list berisi 2 lagu dengan tail.next menunjuk kembali ke Lagu A.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
          sorotan: ["n0", "n2"],
          kodeTerkait: "input.next = head; head = input; tail.next = head;",
          narasi: "Intro menjadi head baru dan Lagu B (tail) kini menunjuk kembali ke Intro.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-AF-1",
          indikator: "I2",
          pertanyaan: "Apa perbedaan utama Circular Linked List dibanding Singly Linked List biasa?",
          opsi: [
            { id: "a", teks: "tail.next menunjuk kembali ke head (bukan null)", benar: true, alasan: "Benar! Itulah yang membentuk struktur melingkar." },
            { id: "b", teks: "Tidak memiliki pointer head", alasan: "CLL tetap memakai head sebagai titik masuk." },
            { id: "c", teks: "Hanya bisa menyimpan angka bulat", alasan: "Node bisa menyimpan Object apa pun." },
          ],
          petunjuk: "Perhatikan ke mana panah next dari node terakhir mengarah.",
        },
        {
          id: "CLL-AF-2",
          indikator: "I10",
          pertanyaan: "Jika setelah addFirst pada CLL kita lupa memperbarui tail.next = head;, apa yang salah?",
          opsi: [
            { id: "a", teks: "tail masih menunjuk head lama sehingga node baru tidak pernah tercapai saat berputar", benar: true, alasan: "Tepat! Lingkaran melompati node baru." },
            { id: "b", teks: "Program langsung gagal kompilasi", alasan: "Ini kesalahan logika, bukan sintaks." },
            { id: "c", teks: "size tidak ikut naik", alasan: "size tetap naik jika size++ dijalankan." },
          ],
          petunjuk: "Bayangkan traversal berputar dari tail kembali ke awal.",
        },
        {
          id: "CLL-AF-3",
          indikator: "I4",
          pertanyaan: "Pada CLL dengan 1 node saja [X], ke mana X.next menunjuk?",
          opsi: [
            { id: "a", teks: "Menunjuk X itu sendiri (head)", benar: true, alasan: "Benar! tail.next == head, dan karena hanya 1 node maka X.next == X." },
            { id: "b", teks: "null", alasan: "Pada CLL yang valid tidak ada pointer next bernilai null." },
            { id: "c", teks: "Node kosong tersembunyi", alasan: "Tidak ada node tersembunyi." },
          ],
          petunjuk: "Ingat syarat tail.next == head saat head == tail.",
        },
      ],
    },
    {
      kode: "OP-CLL-ADD-LAST",
      urutan: 2,
      nama: "addLast(Node input)",
      signature: "public void addLast(Node input)",
      ringkasan: "Menambah node di belakang list melingkar dan menyambungkan tail baru ke head.",
      penjelasanKonsep:
        "Tambahkan node baru setelah tail lama (tail.next = input), geser tail = input, lalu tutup lingkaran dengan tail.next = head.",
      poinPenting: [
        "Semua penyisipan di CLL menjaga tail.next == head.",
        "Traversal pada CLL berhenti memakai do-while (current != head), bukan while (current != null).",
      ],
      contohKodeJava: `public void addLast(Node input) {
  if (head == null) {
      head = input;
      tail = input;
      tail.next = head;
  } else {
      tail.next = input;
      tail = input;
      tail.next = head;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n1"],
          kodeTerkait: "// Awal: Lagu A -> Lagu B -> head",
          narasi: "Kita akan menambahkan Lagu C di belakang Lagu B.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Lagu A", "Lagu B", "Lagu C"]),
          sorotan: ["n2", "n0"],
          kodeTerkait: "tail.next = input; tail = input; tail.next = head;",
          narasi: "Lagu C menjadi tail baru dan panah next-nya langsung menutup lingkaran ke Lagu A.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-AL-1",
          indikator: "I5",
          pertanyaan: "Mengapa traversal di Circular Linked List tidak boleh memakai syarat while (cur != null)?",
          opsi: [
            { id: "a", teks: "Akan menjadi infinite loop karena tidak ada next yang bernilai null", benar: true, alasan: "Tepat! Traversal CLL harus berhenti saat kembali bertemu head." },
            { id: "b", teks: "Karena head selalu null", alasan: "head hanya null saat list kosong." },
            { id: "c", teks: "Karena loop hanya jalan 1 kali", alasan: "Justru tidak pernah berhenti." },
          ],
          petunjuk: "Apakah ada node yang next-nya null di list melingkar?",
        },
        {
          id: "CLL-AL-2",
          indikator: "I4",
          pertanyaan: "Setelah addLast(C) pada CLL [A -> B -> A], apa nilai tail.next.data?",
          opsi: [
            { id: "a", teks: "A", benar: true, alasan: "Benar! tail adalah C dan tail.next kembali menunjuk head yaitu A." },
            { id: "b", teks: "B", alasan: "B adalah node tengah." },
            { id: "c", teks: "null", alasan: "CLL selalu melingkar kembali ke head." },
          ],
          petunjuk: "Ingat siapa head pada list tersebut.",
        },
        {
          id: "CLL-AL-3",
          indikator: "I3",
          pertanyaan: "Baris terakhir sebelum size++ pada addLast CLL adalah...",
          opsi: [
            { id: "a", teks: "tail.next = head;", benar: true, alasan: "Benar! Ini menutup lingkaran kembali ke head." },
            { id: "b", teks: "tail.next = null;", alasan: "Ini memutus sifat circular." },
            { id: "c", teks: "head = tail;", alasan: "head tidak boleh pindah ke tail." },
          ],
          petunjuk: "Pastikan ekor baru menyambung ke kepala.",
        },
      ],
    },
    {
      kode: "OP-CLL-REMOVE-FIRST",
      urutan: 3,
      nama: "removeFirst()",
      signature: "public Node removeFirst()",
      ringkasan: "Melepas head pada list melingkar dan mengarahkan tail.next ke head baru.",
      penjelasanKonsep:
        "Jika hanya ada satu node (head == tail), reset head = null dan tail = null. Jika lebih dari satu node, geser head = head.next lalu perbarui tail.next = head agar lingkaran tetap utuh.",
      poinPenting: [
        "Wajib perbarui tail.next = head setelah head berpindah.",
        "Putuskan temp.next = null supaya node terlepas dari lingkaran.",
      ],
      contohKodeJava: `public Node removeFirst() {
  if (head == null) return null;
  Node temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
      tail.next = head;
  }
  temp.next = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"], { tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Node temp = head;",
          narasi: "Simpan Intro di temp sebelum dilepas.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n0", "n1"],
          kodeTerkait: "head = head.next; tail.next = head;",
          narasi: "Head pindah ke Lagu A dan Lagu B (tail) kini menunjuk ke Lagu A.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-RF-1",
          indikator: "I2",
          pertanyaan: "Setelah removeFirst() pada CLL [10 -> 20 -> 30 -> 10], ke mana tail.next menunjuk?",
          opsi: [
            { id: "a", teks: "Node 20 (head baru)", benar: true, alasan: "Benar! Lingkaran tetap menyambung dari 30 ke head baru 20." },
            { id: "b", teks: "Node 10", alasan: "Node 10 sudah dihapus." },
            { id: "c", teks: "null", alasan: "CLL tidak punya next bernilai null selama masih ada isi." },
          ],
          petunjuk: "Siapa head baru setelah 10 dilepas?",
        },
        {
          id: "CLL-RF-2",
          indikator: "I10",
          pertanyaan: "Pada kasus 1 node di CLL, kenapa kita harus menulis if (head == tail)?",
          opsi: [
            { id: "a", teks: "Karena head.next menunjuk dirinya sendiri sehingga tanpa cabang itu list tidak pernah jadi kosong", benar: true, alasan: "Tepat! Pada CLL 1 node, head = head.next hanya menunjuk ke node yang sama terus-menerus." },
            { id: "b", teks: "Supaya size tetap 1", alasan: "size justru harus menjadi 0." },
            { id: "c", teks: "Tidak perlu cabang itu", alasan: "Tanpa cabang itu, penghapusan node terakhir gagal." },
          ],
          petunjuk: "Coba jalankan head = head.next ketika X.next == X.",
        },
        {
          id: "CLL-RF-3",
          indikator: "I1",
          pertanyaan: "Apa nilai kembalian removeFirst() saat CLL kosong?",
          opsi: [
            { id: "a", teks: "null", benar: true, alasan: "Benar!" },
            { id: "b", teks: "head", alasan: "head sendiri bernilai null, tapi langsung return null lebih jelas." },
            { id: "c", teks: "false", alasan: "Tipe kembaliannya Node, bukan boolean." },
          ],
          petunjuk: "Cek tipe return method.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Depan Circular Linked List (addFirst)",
    konteksKasus: "Playlist Musik Berulang",
    narasiKasus:
      "Playlist melingkar berisi [Lagu A -> Lagu B -> Lagu A]. Implementasikan addFirst(Node input) untuk menambahkan Intro di depan sekaligus menjaga invarian tail.next == head.",
    ringkasanKonsep:
      "Menyisipkan di depan CLL selalu menggeser head ke input lalu menyambungkan tail.next = head.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("circular-list", ["Lagu A", "Lagu B"]),
        sorotan: ["n0"],
        kodeTerkait: "// Awal: Lagu A -> Lagu B -> head",
        narasi: "Playlist awal berisi Lagu A dan Lagu B yang saling melingkar.",
      },
      {
        langkahId: "u2",
        state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
        sorotan: ["n0", "n2"],
        kodeTerkait: "input.next = head; head = input; tail.next = head;",
        narasi: "Intro menjadi head baru dan tail.next (Lagu B) mengarah ke Intro.",
      },
    ],
    keadaanAwal: buatList("circular-list", ["Lagu A", "Lagu B"]),
    keadaanAkhir: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
    soalTahap1: {
      id: "UA-CLL-1",
      indikator: "I2",
      pertanyaan: "Invarian wajib pada Circular Singly Linked List yang tidak kosong adalah...",
      opsi: [
        { id: "a", teks: "tail.next == head", benar: true, alasan: "Tepat! Pointer next dari node ekor selalu kembali ke kepala." },
        { id: "b", teks: "tail.next == null", alasan: "Itu untuk SLL biasa." },
        { id: "c", teks: "head.next == null", alasan: "Tidak ada next null di CLL berisi." },
      ],
      petunjuk: "Apa yang membuat list disebut melingkar (circular)?",
    },
    soalTahap2: {
      id: "UA-CLL-2",
      indikator: "I4",
      pertanyaan: "Setelah Intro ditambahkan di depan [Lagu A, Lagu B], ke mana Lagu B.next menunjuk?",
      opsi: [
        { id: "a", teks: "Intro", benar: true, alasan: "Benar! Lagu B adalah tail sehingga next-nya menunjuk head baru (Intro)." },
        { id: "b", teks: "Lagu A", alasan: "Lagu A bukan lagi head." },
        { id: "c", teks: "null", alasan: "CLL selalu tertutup." },
      ],
      petunjuk: "Ingat siapa head setelah operasi selesai.",
    },
    soalTahap3I1: {
      id: "UA-CLL-3A",
      indikator: "I1",
      pertanyaan: "Jika list awal [Lagu A, Lagu B] menerima addFirst(new Node(\"Intro\")), hasil urutannya adalah...",
      opsi: [
        { id: "a", teks: "Intro -> Lagu A -> Lagu B -> (kembali ke Intro)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Lagu A -> Lagu B -> Intro -> null", alasan: "Itu SLL addLast." },
        { id: "c", teks: "Intro -> null", alasan: "Lagu lama tidak dihapus." },
      ],
      petunjuk: "Node baru masuk di depan dan lingkaran tetap tertutup.",
    },
    soalTahap3I2: {
      id: "UA-CLL-3B",
      indikator: "I2",
      pertanyaan: "Pada kondisi awal kosong, apa yang harus dilakukan agar 1 node tetap memenuhi sifat circular?",
      opsi: [
        { id: "a", teks: "head = input; tail = input; tail.next = head;", benar: true, alasan: "Tepat! Node tunggal menunjuk dirinya sendiri." },
        { id: "b", teks: "head = input; tail = null;", alasan: "tail tidak boleh null." },
        { id: "c", teks: "input.next = null;", alasan: "Tidak melingkar." },
      ],
      petunjuk: "Sambungkan tail.next kembali ke head.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Cek apakah list kosong (head == null)." },
      { id: "L2", teks: "Jika kosong, set head dan tail ke input lalu sambungkan tail.next ke head." },
      { id: "L3", teks: "Jika berisi, sambungkan input.next ke head, pindah head ke input, lalu perbarui tail.next ke head." },
      { id: "L4", teks: "Naikkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Atur tail.next menjadi null.", alasan: "CLL tidak boleh berakhir di null." },
    ],
    petunjukIdentifikasi: "Pastikan tail.next selalu kembali menunjuk head di kedua cabang.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA head = null MAKA head <- input; tail <- input", indent: 0 },
      { id: "P2", teks: "SELAIN ITU input.next <- head; head <- input", indent: 0 },
      { id: "P3", teks: "tail.next <- head", indent: 0 },
      { id: "P4", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "head.next <- null", alasan: "Memutus rantai list." },
    ],
    petunjukPseudocode: "Karena kedua cabang butuh tail.next <- head, baris itu bisa ditaruh tepat setelah percabangan.",
    soalEvaluasiAlgoritma: {
      id: "UA-CLL-5",
      indikator: "I5",
      pertanyaan: "Apakah menulis tail.next = head; satu kali setelah if-else sudah valid untuk kasus kosong maupun berisi?",
      opsi: [
        { id: "a", teks: "Ya, lebih ringkas dan tetap menjaga invarian di kedua kasus", benar: true, alasan: "Benar! Di kedua kasus tail sudah tidak null dan menunjuk ekor yang benar." },
        { id: "b", teks: "Tidak, akan error saat list kosong", alasan: "Saat kosong, cabang if sudah mengisi tail = input sebelum baris tersebut." },
        { id: "c", teks: "Salah karena head menjadi null", alasan: "head sudah diisi input." },
      ],
      petunjuk: "Telusuri nilai head dan tail tepat sebelum baris tail.next = head.",
    },
    soalVariabelTipe: {
      id: "UA-CLL-6A",
      indikator: "I6",
      pertanyaan: "Tipe atribut head dan tail pada CircularSinglyLinkedList adalah...",
      opsi: [
        { id: "a", teks: "Node", benar: true, alasan: "Benar!" },
        { id: "b", teks: "int", alasan: "int hanya untuk size." },
        { id: "c", teks: "Node[]", alasan: "Bukan array." },
      ],
      petunjuk: "Lihat kerangka class CircularSinglyLinkedList.",
    },
    namaBerkasJava: "CircularSinglyLinkedList.java",
    kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = {{b:1}};
      head = input;
  }
  tail.next = {{b:2}};
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "head", petunjuk: "Hubungkan input.next ke head lama." },
      "2": { jawaban: "head", petunjuk: "Tutup lingkaran kembali ke head baru." },
      "3": { jawaban: "size++", petunjuk: "Tambah jumlah node." },
    },
    solusiReferensiJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head = input;
  }
  tail.next = head;
  size++;
}`,
    kasusUjiJava: [
      { nama: "list_normal", tag: "normal", ringkasanInput: "[Lagu A, Lagu B] + Intro", argumenEksekusi: { elemenAwal: ["Lagu A", "Lagu B"], nilaiBaru: "Intro" }, hasilDiharapkan: { elemen: ["Intro", "Lagu A", "Lagu B"], circular: true, size: 3 } },
      { nama: "list_kosong", tag: "kosong", ringkasanInput: "[] + Intro", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Intro" }, hasilDiharapkan: { elemen: ["Intro"], circular: true, size: 1 } },
    ],
    evaluasiKodeSandbox: "cll",
    soalUjiProgramI8: {
      id: "UA-CLL-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah addFirst(10) lalu addFirst(20) pada CLL kosong, apa output System.out.println(tail.next.data)?",
      opsi: [
        { id: "a", teks: "20", benar: true, alasan: "Benar! Head adalah 20, tail adalah 10, dan tail.next menunjuk head (20)." },
        { id: "b", teks: "10", alasan: "10 adalah tail." },
        { id: "c", teks: "null", alasan: "CLL selalu melingkar." },
      ],
      petunjuk: "Ingat tail.next selalu sama dengan head.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-CLL-6D-I9",
      pertanyaan: "Temukan nomor baris yang mengalami kesalahan sintaks pada kode CLL berikut:",
      kodeBaris: [
        "public void addFirst(Node input) {",
        "    input.next = head;",
        "    head = input;",
        "    tail.next = head",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa titik koma (;) setelah tail.next = head.",
      petunjuk: "Cek tanda baca di ujung tiap baris.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-CLL-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode CLL berikut:",
      kodeBaris: [
        "public void addFirst(Node input) {",
        "    if (head == null) { head = input; tail = input; }",
        "    else { input.next = head; head = input; }",
        "    tail.next = null;",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 mengisi tail.next = null yang memutus lingkaran; seharusnya tail.next = head.",
      petunjuk: "Periksa baris yang mengatur tail.next.",
    },
  },
};
