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

export const TOPIK_TP_STKL: DefinisiJalurTopik = {
  kode: "TP-STKL",
  kelompokKode: "STK",
  kelompokNama: "Stack",
  urutanKelompok: 3,
  urutanTopik: 2,
  nama: "Stack menggunakan Linked List",
  deskripsi:
    "Implementasi Stack LIFO berbasis node dinamis dengan satu pointer top, tanpa batas kapasitas tetap.",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "stack-list",
  kerangkaKelasJava: `class LinkedStack {
  Node top;
  int size;
  // push = sisip depan, pop = hapus depan (keduanya O(1))
}`,
  pengantarMateri:
    "Stack berbasis Linked List tidak pernah penuh selama memori tersedia. Semua operasi (push, pop, peek) bekerja di ujung top dengan kompleksitas O(1).",
  operasiInti: [
    {
      kode: "OP-STKL-PUSH",
      urutan: 1,
      nama: "push(Object data)",
      signature: "public void push(Object data)",
      ringkasan: "Membuat node baru, mengarahkan baru.next = top, lalu memindahkan top = baru.",
      penjelasanKonsep:
        "Operasi push pada LinkedStack sama persis seperti addFirst pada Singly Linked List, bahkan lebih simpel karena kita tidak perlu mengelola tail! Cukup baru.next = top, top = baru, dan size++.",
      poinPenting: [
        "Berjalan O(1) dan tidak pernah overflow (tidak perlu resizing).",
        "Urutan wajib: baru.next = top dulu, baru top = baru.",
      ],
      contohKodeJava: `public void push(Object data) {
  Node baru = new Node(data);
  baru.next = top;
  top = baru;
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("stack-list", ["Hapus", "Ketik"]),
          sorotan: ["n0"],
          kodeTerkait: "// Puncak (top) saat ini: Hapus",
          narasi: "Riwayat undo menyimpan Hapus di puncak, diikuti Ketik di bawahnya.",
        },
        {
          langkahId: "f2",
          state: buatList("stack-list", ["Bold", "Hapus", "Ketik"]),
          sorotan: ["n0"],
          kodeTerkait: "baru.next = top; top = baru; size++;",
          narasi: "Aksi Bold masuk di puncak sebagai top baru dan menunjuk ke Hapus.",
        },
      ],
      soalGrinding: [
        {
          id: "STKL-PU-1",
          indikator: "I5",
          pertanyaan: "Apa keuntungan utama LinkedStack dibanding ArrayStack?",
          opsi: [
            { id: "a", teks: "Ukuran dinamis tanpa batas kapasitas tetap dan tidak perlu resizing array", benar: true, alasan: "Benar! Node baru cukup dialokasikan saat dibutuhkan." },
            { id: "b", teks: "Bisa mengakses elemen tengah lewat indeks O(1)", alasan: "Linked List tidak punya akses indeks langsung." },
            { id: "c", teks: "Tidak membutuhkan pointer sama sekali", alasan: "LinkedStack tetap memakai pointer top dan next." },
          ],
          petunjuk: "Bandingkan saat data terus bertambah banyak.",
        },
        {
          id: "STKL-PU-2",
          indikator: "I4",
          pertanyaan: "Saat LinkedStack kosong (top == null), apakah kode baru.next = top; top = baru; tetap aman?",
          opsi: [
            { id: "a", teks: "Ya, baru.next menjadi null dan top menunjuk baru", benar: true, alasan: "Tepat! Tidak perlu cabang if-else terpisah." },
            { id: "b", teks: "Tidak, terjadi NullPointerException", alasan: "Membaca variabel top bernilai null tidak memicu NPE selama tidak memanggil top.next." },
            { id: "c", teks: "top tetap null", alasan: "top langsung diisi baru." },
          ],
          petunjuk: "Substitusikan top = null ke baris baru.next = top.",
        },
        {
          id: "STKL-PU-3",
          indikator: "I1",
          pertanyaan: "Urutan push(\"A\") lalu push(\"B\") pada LinkedStack menghasilkan top.data bernilai...",
          opsi: [
            { id: "a", teks: "\"B\"", benar: true, alasan: "Benar! B masuk terakhir sehingga berada di puncak." },
            { id: "b", teks: "\"A\"", alasan: "A berada di bawah B." },
            { id: "c", teks: "null", alasan: "Stack sudah berisi 2 node." },
          ],
          petunjuk: "Ingat sifat LIFO.",
        },
      ],
    },
    {
      kode: "OP-STKL-POP",
      urutan: 2,
      nama: "pop()",
      signature: "public Object pop()",
      ringkasan: "Mengambil data di node top lalu menggeser top ke top.next.",
      penjelasanKonsep:
        "Periksa dulu apakah top == null. Jika tidak kosong, simpan hasil = top.data, geser top = top.next, kurangi size--, lalu kembalikan hasil.",
      poinPenting: [
        "Cek top == null di awal untuk mencegah NullPointerException.",
        "Sama seperti removeFirst pada SLL tetapi tanpa tail.",
      ],
      contohKodeJava: `public Object pop() {
  if (top == null) return null;
  Object hasil = top.data;
  top = top.next;
  size--;
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("stack-list", ["Bold", "Hapus", "Ketik"], { tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Object hasil = top.data;",
          narasi: "Ambil data puncak yaitu Bold.",
        },
        {
          langkahId: "f2",
          state: buatList("stack-list", ["Hapus", "Ketik"]),
          sorotan: ["n0"],
          kodeTerkait: "top = top.next; size--; return hasil;",
          narasi: "Pointer top turun ke Hapus dan size menjadi 2.",
        },
      ],
      soalGrinding: [
        {
          id: "STKL-PO-1",
          indikator: "I2",
          pertanyaan: "Apa yang terjadi saat pop() dipanggil pada LinkedStack kosong?",
          opsi: [
            { id: "a", teks: "Mengembalikan null tanpa mengubah size", benar: true, alasan: "Benar!" },
            { id: "b", teks: "size menjadi -1", alasan: "Harus berhenti sebelum size--." },
            { id: "c", teks: "Menghapus node baru", alasan: "Tidak ada node." },
          ],
          petunjuk: "Cek baris if (top == null).",
        },
        {
          id: "STKL-PO-2",
          indikator: "I4",
          pertanyaan: "Jika LinkedStack hanya punya 1 node [\"Ketik\"], setelah pop() dipanggil, nilai top adalah...",
          opsi: [
            { id: "a", teks: "null", benar: true, alasan: "Benar! top.next bernilai null sehingga top otomatis jadi null." },
            { id: "b", teks: "\"Ketik\"", alasan: "Node sudah dilepas." },
            { id: "c", teks: "-1", alasan: "top adalah referensi Node, bukan int." },
          ],
          petunjuk: "Apa nilai top.next pada node tunggal?",
        },
        {
          id: "STKL-PO-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu pop() pada LinkedStack?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(n)", alasan: "Tidak ada traversal." },
            { id: "c", teks: "O(log n)", alasan: "Langsung dari top." },
          ],
          petunjuk: "Ada berapa langkah pointer di pop()?",
        },
      ],
    },
    {
      kode: "OP-STKL-PEEK",
      urutan: 3,
      nama: "peek()",
      signature: "public Object peek()",
      ringkasan: "Membaca top.data tanpa mengubah pointer top maupun size.",
      penjelasanKonsep:
        "peek() hanya melihat elemen paling atas. Pastikan cek top == null dulu agar tidak crash saat stack kosong.",
      poinPenting: [
        "Tidak mengubah top maupun size.",
        "Mengembalikan null saat stack kosong.",
      ],
      contohKodeJava: `public Object peek() {
  if (top == null) return null;
  return top.data;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("stack-list", ["Hapus", "Ketik"]),
          sorotan: ["n0"],
          kodeTerkait: "return top.data; // \"Hapus\"",
          narasi: "peek() mengembalikan Hapus tanpa melepas node dari stack.",
        },
      ],
      soalGrinding: [
        {
          id: "STKL-PK-1",
          indikator: "I1",
          pertanyaan: "Perbedaan utama peek() dan pop() pada LinkedStack adalah...",
          opsi: [
            { id: "a", teks: "peek() hanya membaca top.data, sedangkan pop() juga melepas node dan mengurangi size", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "peek() membaca elemen paling bawah", alasan: "Keduanya membaca top." },
            { id: "c", teks: "peek() menghapus semua isi stack", alasan: "peek() bersifat read-only." },
          ],
          petunjuk: "Bandingkan apakah top dan size berubah.",
        },
        {
          id: "STKL-PK-2",
          indikator: "I2",
          pertanyaan: "Jika stack kosong dan dipanggil peek() tanpa if (top == null), error apa yang muncul di Java?",
          opsi: [
            { id: "a", teks: "NullPointerException", benar: true, alasan: "Benar! Mengakses .data dari objek null memicu NPE." },
            { id: "b", teks: "ArrayIndexOutOfBoundsException", alasan: "LinkedStack tidak memakai array." },
            { id: "c", teks: "StackOverflowError", alasan: "Tidak ada rekursi." },
          ],
          petunjuk: "Error standar saat mengakses field dari null.",
        },
        {
          id: "STKL-PK-3",
          indikator: "I4",
          pertanyaan: "Jika peek() dipanggil 3 kali berturut-turut pada stack [X -> Y], nilai yang dikembalikan adalah...",
          opsi: [
            { id: "a", teks: "X, X, X (tetap sama)", benar: true, alasan: "Benar! peek() tidak melepas elemen." },
            { id: "b", teks: "X, Y, null", alasan: "Itu hasil 3 kali pop()." },
            { id: "c", teks: "Y, X, null", alasan: "X ada di puncak." },
          ],
          petunjuk: "Apakah isi stack berubah setelah peek()?",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Push pada Stack Linked List",
    konteksKasus: "Riwayat Undo Editor Teks",
    narasiKasus:
      "Stack undo berbasis Linked List berisi [Hapus -> Ketik]. Lengkapi method push(Object data) agar aksi baru Bold menempati posisi top dengan benar.",
    ringkasanKonsep:
      "Buat Node baru, sambungkan baru.next = top, geser top = baru, dan naikkan size++.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("stack-list", ["Hapus", "Ketik"]),
        sorotan: ["n0"],
        kodeTerkait: "Node baru = new Node(data);",
        narasi: "Node baru Bold disiapkan di atas top (Hapus).",
      },
      {
        langkahId: "u2",
        state: buatList("stack-list", ["Bold", "Hapus", "Ketik"]),
        sorotan: ["n0"],
        kodeTerkait: "baru.next = top; top = baru; size++;",
        narasi: "Bold kini menjadi puncak stack dan size = 3.",
      },
    ],
    keadaanAwal: buatList("stack-list", ["Hapus", "Ketik"]),
    keadaanAkhir: buatList("stack-list", ["Bold", "Hapus", "Ketik"]),
    soalTahap1: {
      id: "UA-STKL-1",
      indikator: "I2",
      pertanyaan: "Mengapa push() pada LinkedStack tidak memerlukan pengecekan isFull()?",
      opsi: [
        { id: "a", teks: "Karena alokasi node bersifat dinamis, tidak terikat ukuran array tetap", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Karena maksimal hanya 10 node", alasan: "Tidak ada batas 10 node." },
        { id: "c", teks: "Karena node lama otomatis ditimpa", alasan: "Node lama tetap tersimpan di bawah top." },
      ],
      petunjuk: "Bandingkan Linked List dengan Array.",
    },
    soalTahap2: {
      id: "UA-STKL-2",
      indikator: "I4",
      pertanyaan: "Setelah push(\"Bold\") pada [Hapus -> Ketik], apa nilai top.next.data?",
      opsi: [
        { id: "a", teks: "Hapus", benar: true, alasan: "Benar! Node tepat di bawah Bold adalah Hapus." },
        { id: "b", teks: "Ketik", alasan: "Ketik ada dua langkah di bawah Bold." },
        { id: "c", teks: "null", alasan: "Hapus masih tersambung." },
      ],
      petunjuk: "Lihat panah keluar dari top baru.",
    },
    soalTahap3I1: {
      id: "UA-STKL-3A",
      indikator: "I1",
      pertanyaan: "Hasil urutan dari top ke bawah setelah push(\"Bold\") pada [Hapus -> Ketik] adalah...",
      opsi: [
        { id: "a", teks: "Bold -> Hapus -> Ketik (size = 3)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Hapus -> Ketik -> Bold (size = 3)", alasan: "Elemen baru harus di puncak (top)." },
        { id: "c", teks: "Bold (size = 1)", alasan: "Elemen lama tetap ada." },
      ],
      petunjuk: "push selalu menaruh di bagian paling atas.",
    },
    soalTahap3I2: {
      id: "UA-STKL-3B",
      indikator: "I2",
      pertanyaan: "Saat LinkedStack kosong (top == null), setelah push(\"Ketik\") nilai top.next adalah...",
      opsi: [
        { id: "a", teks: "null", benar: true, alasan: "Benar! Karena baru.next = top (yang tadinya null)." },
        { id: "b", teks: "top", alasan: "Stack tidak melingkar." },
        { id: "c", teks: "Error", alasan: "Aman tanpa error." },
      ],
      petunjuk: "Nilai top lama sebelum push adalah null.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Buat objek Node baru yang menyimpan data." },
      { id: "L2", teks: "Arahkan pointer next node baru ke top saat ini." },
      { id: "L3", teks: "Pindahkan pointer top ke node baru." },
      { id: "L4", teks: "Tambahkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Telusuri dari top ke node paling bawah.", alasan: "Push di stack selalu O(1) di puncak." },
    ],
    petunjukIdentifikasi: "Buat node -> sambungkan ke top -> geser top -> naikkan size.",
    blokPseudocode: [
      { id: "P1", teks: "baru <- Node(data)", indent: 0 },
      { id: "P2", teks: "baru.next <- top", indent: 0 },
      { id: "P3", teks: "top <- baru", indent: 0 },
      { id: "P4", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "top.next <- baru", alasan: "Salah arah dan akan error saat top null." },
    ],
    petunjukPseudocode: "4 baris berurutan tanpa percabangan.",
    soalEvaluasiAlgoritma: {
      id: "UA-STKL-5",
      indikator: "I5",
      pertanyaan: "Jika P2 dan P3 ditukar (top <- baru dulu baru baru.next <- top), apa yang terjadi?",
      opsi: [
        { id: "a", teks: "baru.next menunjuk dirinya sendiri (siklus) dan seluruh stack lama hilang", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Tetap berjalan normal", alasan: "Rantai ke node lama putus." },
        { id: "c", teks: "size menjadi negatif", alasan: "Masalahnya di pointer, bukan size." },
      ],
      petunjuk: "Lacak nilai top sebelum baru.next diisi.",
    },
    soalVariabelTipe: {
      id: "UA-STKL-6A",
      indikator: "I6",
      pertanyaan: "Deklarasi pembuatan node baru di dalam method push(Object data) adalah...",
      opsi: [
        { id: "a", teks: "Node baru = new Node(data);", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Object baru = new Node(data);", alasan: "Jika bertipe Object, kita tidak bisa mengakses baru.next." },
        { id: "c", teks: "int baru = data;", alasan: "Salah tipe." },
      ],
      petunjuk: "Kita butuh mengakses properti .next dari variabel baru.",
    },
    namaBerkasJava: "LinkedStack.java",
    kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void push(Object data) {
  Node baru = new Node(data);
  baru.next = {{b:1}};
  top = {{b:2}};
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "top", petunjuk: "Arahkan ke puncak lama." },
      "2": { jawaban: "baru", petunjuk: "Pindahkan puncak ke node baru." },
      "3": { jawaban: "size++", petunjuk: "Naikkan penghitung size." },
    },
    solusiReferensiJava: `public void push(Object data) {
  Node baru = new Node(data);
  baru.next = top;
  top = baru;
  size++;
}`,
    kasusUjiJava: [
      { nama: "normal", tag: "normal", ringkasanInput: "[Hapus, Ketik] + Bold", argumenEksekusi: { elemenAwal: ["Hapus", "Ketik"], nilaiBaru: "Bold" }, hasilDiharapkan: { elemen: ["Bold", "Hapus", "Ketik"], size: 3 } },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + Ketik", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Ketik" }, hasilDiharapkan: { elemen: ["Ketik"], size: 1 } },
    ],
    evaluasiKodeSandbox: "stack-list",
    soalUjiProgramI8: {
      id: "UA-STKL-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah push(10), push(20), pop(), apa output System.out.println(top.data)?",
      opsi: [
        { id: "a", teks: "10", benar: true, alasan: "Benar! 20 keluar saat pop sehingga 10 kembali di puncak." },
        { id: "b", teks: "20", alasan: "20 sudah di-pop." },
        { id: "c", teks: "null", alasan: "Masih ada 10." },
      ],
      petunjuk: "Telusuri 3 operasi tersebut.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-STKL-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode LinkedStack berikut:",
      kodeBaris: [
        "public void push(Object data) {",
        "    Node baru = new Node(data)",
        "    baru.next = top;",
        "    top = baru;",
        "    size++;",
        "}",
      ],
      barisKunci: 2,
      alasanKunci: "Baris 2 lupa titik koma (;) setelah new Node(data).",
      petunjuk: "Periksa akhir baris 2.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-STKL-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode LinkedStack berikut:",
      kodeBaris: [
        "public void push(Object data) {",
        "    Node baru = new Node(data);",
        "    baru.next = top;",
        "    top = top.next;",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 salah menggeser top ke top.next (malah seperti pop); seharusnya top = baru.",
      petunjuk: "Periksa ke mana top diarahkan pada baris 4.",
    },
  },
};
