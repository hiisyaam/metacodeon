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

export const TOPIK_TP_DLL: DefinisiJalurTopik = {
  kode: "TP-DLL",
  kelompokKode: "LL",
  kelompokNama: "Linked List",
  urutanKelompok: 1,
  urutanTopik: 2,
  nama: "Doubly Linked List",
  deskripsi:
    "Linked list dua arah dengan pointer next dan prev. Memudahkan penelusuran maju-mundur dan hapus belakang dalam O(1).",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "doubly-list",
  kerangkaKelasJava: `class Node2P {
  Object data;
  Node2P next;
  Node2P prev;
  Node2P(Object data) { this.data = data; }
}

class DoublyLinkedList {
  Node2P head;
  Node2P tail;
  int size;
}`,
  pengantarMateri:
    "Berbeda dari Singly Linked List, setiap node pada Doubly Linked List punya dua panah: next (ke depan) dan prev (ke belakang). Kamu akan melatih 4 operasi inti secara berurutan lalu menyelesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-DLL-ADD-FIRST",
      urutan: 1,
      nama: "addFirst(Node2P input)",
      signature: "public void addFirst(Node2P input)",
      ringkasan: "Menyisipkan node baru di depan sambil menyambungkan dua arah (input.next dan head.prev).",
      penjelasanKonsep:
        "Pada Doubly Linked List, menambahkan node di depan tidak cukup hanya menyambungkan input.next = head. Kamu juga wajib mengarahkan head.prev = input supaya panah balik dari node lama menunjuk ke node baru. Setelah kedua arah tersambung, pindahkan head = input.",
      poinPenting: [
        "Invarian wajib DLL: setiap pasangan bersebelahan memenuhi a.next == b dan b.prev == a.",
        "Head selalu punya head.prev == null.",
        "Saat list kosong, head = input dan tail = input.",
      ],
      contohKodeJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head.prev = input;
      head = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "// List awal: B <-> C",
          narasi: "Head berada di B dan tail di C. Node baru A akan disisipkan di depan.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B", "C"], { headIdx: 1, tailIdx: 2, baruIdx: 0 }),
          sorotan: ["n0", "n1"],
          kodeTerkait: "input.next = head; head.prev = input;",
          narasi: "Sambungkan A.next ke B sekaligus B.prev ke A agar tautan dua arah terbentuk.",
        },
        {
          langkahId: "f3",
          state: buatList("doubly-list", ["A", "B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "head = input; size++;",
          narasi: "Geser head ke A dan perbarui size menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-AF-1",
          indikator: "I2",
          pertanyaan: "Setelah addFirst(input) pada DLL yang sudah berisi [B <-> C], apa nilai input.prev dan B.prev?",
          opsi: [
            { id: "a", teks: "input.prev == null dan B.prev == input", benar: true, alasan: "Benar! Node paling depan selalu memiliki prev bernilai null, sedangkan node lama menunjuk balik ke input." },
            { id: "b", teks: "input.prev == tail dan B.prev == null", alasan: "DLL tidak melingkar, jadi input.prev harus null." },
            { id: "c", teks: "Keduanya null", alasan: "Jika B.prev masih null, penelusuran mundur akan terputus di B." },
          ],
          petunjuk: "Ingat arah panah prev dari node ke-2 ke node ke-1.",
        },
        {
          id: "DLL-AF-2",
          indikator: "I10",
          pertanyaan: "Apa akibatnya jika pada addFirst DLL kamu lupa menulis baris head.prev = input;?",
          opsi: [
            { id: "a", teks: "Traversal dari tail ke head berhenti di head lama dan tidak mencapai node baru", benar: true, alasan: "Tepat! Tautan mundur terputus karena head lama masih mengarah ke null." },
            { id: "b", teks: "Traversal dari head ke tail gagal", alasan: "Arah maju tetap jalan karena input.next sudah tersambung." },
            { id: "c", teks: "Ukuran size tidak bertambah", alasan: "size tetap bertambah jika size++ ditulis." },
          ],
          petunjuk: "Bayangkan kamu berjalan mundur memakai pointer prev dari tail.",
        },
        {
          id: "DLL-AF-3",
          indikator: "I3",
          pertanyaan: "Urutan pointer yang aman saat menyisipkan input di depan DLL tidak kosong adalah...",
          opsi: [
            { id: "a", teks: "input.next = head -> head.prev = input -> head = input", benar: true, alasan: "Benar! Sambungkan kedua arah dulu baru geser head." },
            { id: "b", teks: "head = input -> head.prev = input", alasan: "head.prev malah menunjuk dirinya sendiri." },
            { id: "c", teks: "tail.next = input -> head = input", alasan: "Itu mencampur ujung belakang dengan depan." },
          ],
          petunjuk: "Pastikan referensi head lama belum tertimpa saat mengisi head.prev.",
        },
      ],
    },
    {
      kode: "OP-DLL-ADD-LAST",
      urutan: 2,
      nama: "addLast(Node2P input)",
      signature: "public void addLast(Node2P input)",
      ringkasan: "Menyambungkan node baru di ujung tail dengan tautan tail.next dan input.prev.",
      penjelasanKonsep:
        "Saat menambah node di belakang DLL yang tidak kosong, sambungkan tail.next = input dan input.prev = tail, lalu pindahkan tail = input. Sama seperti SLL, operasi ini berjalan instan O(1).",
      poinPenting: [
        "Tail baru selalu memiliki tail.next == null.",
        "Sambungkan kedua sisi: tail.next = input dan input.prev = tail.",
        "Tambahkan size++ setelah tautan selesai.",
      ],
      contohKodeJava: `public void addLast(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      tail.next = input;
      input.prev = tail;
      tail = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B"]),
          sorotan: ["n1"],
          kodeTerkait: "// Awal: A <-> B",
          narasi: "Node baru C akan ditambahkan tepat setelah tail (B).",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B", "C"], { headIdx: 0, tailIdx: 1, baruIdx: 2 }),
          sorotan: ["n1", "n2"],
          kodeTerkait: "tail.next = input; input.prev = tail;",
          narasi: "Tautan dua arah antara B dan C disambungkan.",
        },
        {
          langkahId: "f3",
          state: buatList("doubly-list", ["A", "B", "C"]),
          sorotan: ["n2"],
          kodeTerkait: "tail = input; size++;",
          narasi: "Pointer tail bergeser ke C dan size bertambah menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-AL-1",
          indikator: "I4",
          pertanyaan: "Setelah addLast(C) pada [A <-> B], pointer C.prev dan C.next masing-masing menunjuk...",
          opsi: [
            { id: "a", teks: "C.prev = B dan C.next = null", benar: true, alasan: "Benar! C berada di ekor sehingga next-nya null dan prev-nya menunjuk B." },
            { id: "b", teks: "C.prev = null dan C.next = B", alasan: "Itu posisi di depan, bukan di belakang." },
            { id: "c", teks: "C.prev = A dan C.next = null", alasan: "Node sebelum C adalah B, bukan A." },
          ],
          petunjuk: "Lihat tetangga langsung di sebelah kiri dan kanan node C.",
        },
        {
          id: "DLL-AL-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu addLast pada Doubly Linked List yang menyimpan pointer tail?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Tepat! Tidak perlu traversal dari head." },
            { id: "b", teks: "O(n)", alasan: "O(n) hanya bila tidak ada pointer tail." },
            { id: "c", teks: "O(n^2)", alasan: "Terlalu besar untuk penyisipan di ekor." },
          ],
          petunjuk: "Hitung ada berapa langkah assignment pointer.",
        },
        {
          id: "DLL-AL-3",
          indikator: "I1",
          pertanyaan: "Jika DLL awalnya kosong lalu dipanggil addLast(X), maka...",
          opsi: [
            { id: "a", teks: "head = X, tail = X, size = 1", benar: true, alasan: "Benar! Node tunggal otomatis menjadi head dan tail." },
            { id: "b", teks: "head = null, tail = X, size = 1", alasan: "head wajib menunjuk X juga." },
            { id: "c", teks: "Terjadi error karena tail masih null", alasan: "Dicegah dengan pengecekan if (head == null)." },
          ],
          petunjuk: "Periksa cabang if (head == null) pada kode.",
        },
      ],
    },
    {
      kode: "OP-DLL-REMOVE-FIRST",
      urutan: 3,
      nama: "removeFirst()",
      signature: "public Node2P removeFirst()",
      ringkasan: "Melepas head lama dan mengosongkan head.prev pada head baru.",
      penjelasanKonsep:
        "Saat menghapus node depan pada DLL berisi lebih dari 1 node, geser head = head.next lalu atur head.prev = null agar head baru tidak lagi menunjuk ke node yang sudah dilepas.",
      poinPenting: [
        "Putuskan dua arah: head.prev = null dan temp.next = null.",
        "Tangani kasus kosong dan satu elemen (head == tail).",
      ],
      contohKodeJava: `public Node2P removeFirst() {
  if (head == null) return null;
  Node2P temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
      head.prev = null;
  }
  temp.next = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B", "C"], { tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Node2P temp = head;",
          narasi: "Node A disimpan di temp untuk dilepas.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "head = head.next; head.prev = null; size--;",
          narasi: "Head berpindah ke B dan B.prev direset menjadi null.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-RF-1",
          indikator: "I10",
          pertanyaan: "Setelah head = head.next pada removeFirst() DLL, baris wajib berikutnya adalah...",
          opsi: [
            { id: "a", teks: "head.prev = null;", benar: true, alasan: "Benar! Head baru tidak boleh menyimpan referensi ke node lama yang sudah dihapus." },
            { id: "b", teks: "tail.next = head;", alasan: "DLL biasa tidak melingkar." },
            { id: "c", teks: "head.next = null;", alasan: "Itu malah memutus sisa list." },
          ],
          petunjuk: "Apa syarat pointer prev milik head?",
        },
        {
          id: "DLL-RF-2",
          indikator: "I2",
          pertanyaan: "Apa nilai kembalian removeFirst() saat Doubly Linked List kosong?",
          opsi: [
            { id: "a", teks: "null", benar: true, alasan: "Benar! Tidak ada node yang bisa dihapus." },
            { id: "b", teks: "Node2P baru kosong", alasan: "Penghapusan pada list kosong tidak membuat node baru." },
            { id: "c", teks: "0", alasan: "Tipe return adalah Node2P, bukan int." },
          ],
          petunjuk: "Lihat baris pertama pada method removeFirst().",
        },
        {
          id: "DLL-RF-3",
          indikator: "I4",
          pertanyaan: "List [10 <-> 20 <-> 30] menjalankan removeFirst(). Nilai head.data sekarang adalah...",
          opsi: [
            { id: "a", teks: "20", benar: true, alasan: "Benar! Node 10 dilepas sehingga 20 menjadi head." },
            { id: "b", teks: "10", alasan: "10 baru saja dilepas." },
            { id: "c", teks: "30", alasan: "30 tetap di tail." },
          ],
          petunjuk: "Hapus satu elemen paling kiri.",
        },
      ],
    },
    {
      kode: "OP-DLL-REMOVE-LAST",
      urutan: 4,
      nama: "removeLast()",
      signature: "public Node2P removeLast()",
      ringkasan: "Keunggulan utama DLL: menghapus node terakhir langsung lewat tail.prev dalam O(1) tanpa loop!",
      penjelasanKonsep:
        "Di Singly Linked List, removeLast() butuh loop dari head untuk mencari node sebelum tail (O(n)). Di Doubly Linked List, kita cukup mundur satu langkah dengan tail = tail.prev lalu memutus tail.next = null. Hasilnya instan O(1)!",
      poinPenting: [
        "Mundur langsung memakai tail = tail.prev tanpa perulangan.",
        "Wajib putuskan tail.next = null dan temp.prev = null.",
        "Kompleksitas waktu O(1), jauh lebih cepat dari SLL yang O(n).",
      ],
      contohKodeJava: `public Node2P removeLast() {
  if (tail == null) return null;
  Node2P temp = tail;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      tail = tail.prev;
      tail.next = null;
  }
  temp.prev = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B", "C"], { tempIdx: 2 }),
          sorotan: ["n2"],
          kodeTerkait: "Node2P temp = tail;",
          narasi: "Simpan node ekor C ke temp.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B"]),
          sorotan: ["n1"],
          kodeTerkait: "tail = tail.prev; tail.next = null; size--;",
          narasi: "Mundurkan tail langsung ke B memakai tail.prev, lalu putuskan B.next ke null.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-RL-1",
          indikator: "I5",
          pertanyaan: "Mengapa removeLast() di Doubly Linked List bisa berjalan O(1), sedangkan di Singly Linked List butuh O(n)?",
          opsi: [
            { id: "a", teks: "Karena DLL punya pointer prev sehingga tail bisa mundur langsung ke node sebelumnya", benar: true, alasan: "Tepat! Tanpa loop dari head, satu langkah tail.prev langsung menemukan ekor baru." },
            { id: "b", teks: "Karena DLL ukurannya selalu maksimal 3 node", alasan: "DLL bersifat dinamis tanpa batas ukuran tetap." },
            { id: "c", teks: "Karena DLL tidak menyimpan head", alasan: "DLL tetap menyimpan head dan tail." },
          ],
          petunjuk: "Bandingkan atribut class Node2P dengan class Node biasa.",
        },
        {
          id: "DLL-RL-2",
          indikator: "I10",
          pertanyaan: "Setelah tail = tail.prev; pada removeLast(), baris apa yang memutus node lama dari ekor baru?",
          opsi: [
            { id: "a", teks: "tail.next = null;", benar: true, alasan: "Benar! Ekor baru tidak boleh lagi menunjuk ke node yang dihapus." },
            { id: "b", teks: "tail.prev = null;", alasan: "Itu malah memutus ekor baru dari node di kirinya." },
            { id: "c", teks: "head.next = null;", alasan: "head tidak boleh diputus saat menghapus belakang." },
          ],
          petunjuk: "Pointer mana pada tail baru yang tadinya menunjuk ke temp?",
        },
        {
          id: "DLL-RL-3",
          indikator: "I4",
          pertanyaan: "Pada [5 <-> 15 <-> 25], setelah removeLast() selesai, siapa tail baru dan berapa size-nya?",
          opsi: [
            { id: "a", teks: "tail = 15, size = 2", benar: true, alasan: "Tepat! Node 25 dilepas sehingga 15 menjadi tail." },
            { id: "b", teks: "tail = 5, size = 1", alasan: "Hanya 1 node terakhir yang dihapus." },
            { id: "c", teks: "tail = 25, size = 2", alasan: "Node 25 sudah keluar dari list." },
          ],
          petunjuk: "Mundurkan tail satu langkah ke kiri.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menyisipkan Node di Depan DLL (addFirst)",
    konteksKasus: "Riwayat Tab Browser",
    narasiKasus:
      "Riwayat halaman tersimpan di Doubly Linked List [Beranda <-> Materi <-> Kuis]. Lengkapi method addFirst(Node2P input) agar node baru Profil tersambung dua arah di posisi paling depan.",
    ringkasanKonsep:
      "addFirst pada DLL menyambungkan input.next = head dan head.prev = input sebelum memindahkan head = input, serta menangani list kosong.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("doubly-list", ["Beranda", "Materi", "Kuis"]),
        sorotan: ["n0"],
        kodeTerkait: "// Awal: Beranda <-> Materi <-> Kuis",
        narasi: "Head saat ini di Beranda dan tail di Kuis.",
      },
      {
        langkahId: "u2",
        state: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"], { headIdx: 1, tailIdx: 3, baruIdx: 0 }),
        sorotan: ["n0", "n1"],
        kodeTerkait: "input.next = head; head.prev = input;",
        narasi: "Tautan maju dan mundur antara Profil dan Beranda dipasang.",
      },
      {
        langkahId: "u3",
        state: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"]),
        sorotan: ["n0"],
        kodeTerkait: "head = input; size++;",
        narasi: "Head bergeser ke Profil dan size naik menjadi 4.",
      },
    ],
    keadaanAwal: buatList("doubly-list", ["Beranda", "Materi", "Kuis"]),
    keadaanAkhir: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"]),
    soalTahap1: {
      id: "UA-DLL-1",
      indikator: "I2",
      pertanyaan: "Apa syarat konsistensi dua arah yang wajib terpenuhi pada setiap node bersebelahan di Doubly Linked List?",
      opsi: [
        { id: "a", teks: "Jika A.next == B, maka B.prev harus == A", benar: true, alasan: "Tepat! Tautan maju dan mundur harus saling menunjuk." },
        { id: "b", teks: "tail.next harus menunjuk head", alasan: "Itu syarat Circular Linked List." },
        { id: "c", teks: "head.prev harus menunjuk tail", alasan: "Pada DLL biasa, head.prev bernilai null." },
      ],
      petunjuk: "Ingat hubungan antara next node kiri dan prev node kanan.",
    },
    soalTahap2: {
      id: "UA-DLL-2",
      indikator: "I4",
      pertanyaan: "Setelah Profil masuk di depan [Beranda <-> Materi <-> Kuis], apa nilai Beranda.prev.data?",
      opsi: [
        { id: "a", teks: "Profil", benar: true, alasan: "Benar! Beranda kini punya tetangga kiri yaitu Profil." },
        { id: "b", teks: "null", alasan: "Beranda bukan lagi head." },
        { id: "c", teks: "Materi", alasan: "Materi ada di sebelah kanan (Beranda.next)." },
      ],
      petunjuk: "Ikuti panah prev dari node Beranda.",
    },
    soalTahap3I1: {
      id: "UA-DLL-3A",
      indikator: "I1",
      pertanyaan: "Input dan hasil perubahan dari addFirst(new Node2P(\"Profil\")) pada [Beranda <-> Materi <-> Kuis] adalah...",
      opsi: [
        { id: "a", teks: "Input: Node2P(\"Profil\") -> Hasil: [Profil <-> Beranda <-> Materi <-> Kuis], size = 4", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Input: index -> Hasil: [Beranda <-> Materi <-> Kuis <-> Profil]", alasan: "addFirst tidak menerima index dan tidak menambah di belakang." },
        { id: "c", teks: "Input: void -> Hasil: menghapus Beranda", alasan: "addFirst menambah node, bukan menghapus." },
      ],
      petunjuk: "Perhatikan parameter method addFirst.",
    },
    soalTahap3I2: {
      id: "UA-DLL-3B",
      indikator: "I2",
      pertanyaan: "Saat addFirst dipanggil pada DLL kosong, bagaimana status head dan tail?",
      opsi: [
        { id: "a", teks: "head = input dan tail = input", benar: true, alasan: "Benar! Node baru menjadi awal sekaligus akhir." },
        { id: "b", teks: "head = input dan tail tetap null", alasan: "tail wajib ikut menunjuk node pertama." },
        { id: "c", teks: "Keduanya tetap null", alasan: "Node tidak akan tersimpan." },
      ],
      petunjuk: "Cek cabang kondisi list kosong.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Cek apakah list kosong (head == null)." },
      { id: "L2", teks: "Jika kosong, arahkan head dan tail ke node input." },
      { id: "L3", teks: "Jika berisi, sambungkan input.next ke head dan head.prev ke input, lalu geser head ke input." },
      { id: "L4", teks: "Tambahkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Geser tail ke tail.prev sebelum menyisipkan.", alasan: "Menambah di depan tidak perlu mengubah tail saat list sudah berisi." },
    ],
    petunjukIdentifikasi: "Pisahkan kasus kosong dan berisi, sambungkan dua arah, lalu naikkan size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA head = null MAKA", indent: 0 },
      { id: "P2", teks: "head <- input; tail <- input", indent: 1 },
      { id: "P3", teks: "SELAIN ITU", indent: 0 },
      { id: "P4", teks: "input.next <- head; head.prev <- input; head <- input", indent: 1 },
      { id: "P5", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "input.prev <- tail", alasan: "DLL non-circular selalu menjaga head.prev bernilai null." },
    ],
    petunjukPseudocode: "Sambungkan input.next dan head.prev di cabang SELAIN ITU.",
    soalEvaluasiAlgoritma: {
      id: "UA-DLL-5",
      indikator: "I5",
      pertanyaan: "Jika cabang else hanya menulis input.next = head; head = input; tanpa head.prev = input;, apa kelemahannya?",
      opsi: [
        { id: "a", teks: "Tautan mundur dari node lama ke head baru hilang sehingga sifat DLL rusak", benar: true, alasan: "Tepat! DLL wajib menjaga konsistensi dua arah." },
        { id: "b", teks: "Tidak ada masalah karena prev opsional", alasan: "prev adalah inti dari Doubly Linked List." },
        { id: "c", teks: "Kompilasi gagal di Java", alasan: "Kode tetap bisa dikompilasi, tetapi logikanya salah." },
      ],
      petunjuk: "Cek apa isi pointer prev milik node kedua.",
    },
    soalVariabelTipe: {
      id: "UA-DLL-6A",
      indikator: "I6",
      pertanyaan: "Tipe parameter yang diterima method addFirst pada DoublyLinkedList adalah...",
      opsi: [
        { id: "a", teks: "Node2P", benar: true, alasan: "Benar! Node2P memiliki atribut data, next, dan prev." },
        { id: "b", teks: "int[]", alasan: "DLL berbasis node, bukan array." },
        { id: "c", teks: "boolean", alasan: "boolean bukan tipe node." },
      ],
      petunjuk: "Lihat kerangka class DoublyLinkedList.",
    },
    namaBerkasJava: "DoublyLinkedList.java",
    kelasPendukung: [{ nama: "Node2P.java", isi: KELAS_NODE_2P }],
    modeKode: "isian",
    templateKodeJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = {{b:1}};
      head.prev = {{b:2}};
      head = input;
  }
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "head", petunjuk: "Node paling depan lama." },
      "2": { jawaban: "input", petunjuk: "Node baru yang disisipkan di depan." },
      "3": { jawaban: "size++", petunjuk: "Tambah penghitung jumlah node." },
    },
    solusiReferensiJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head.prev = input;
      head = input;
  }
  size++;
}`,
    kasusUjiJava: [
      { nama: "list_normal", tag: "normal", ringkasanInput: "[Beranda, Materi] + Profil", argumenEksekusi: { elemenAwal: ["Beranda", "Materi"], nilaiBaru: "Profil" }, hasilDiharapkan: { elemen: ["Profil", "Beranda", "Materi"], size: 3 } },
      { nama: "list_kosong", tag: "kosong", ringkasanInput: "[] + Beranda", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Beranda" }, hasilDiharapkan: { elemen: ["Beranda"], size: 1 } },
    ],
    evaluasiKodeSandbox: "dll",
    soalUjiProgramI8: {
      id: "UA-DLL-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah addFirst(\"A\") lalu addFirst(\"B\") pada DLL kosong, apa output System.out.println(tail.prev.data)?",
      opsi: [
        { id: "a", teks: "B", benar: true, alasan: "Benar! Urutan list adalah [B <-> A], jadi tail adalah A dan tail.prev adalah B." },
        { id: "b", teks: "A", alasan: "A adalah tail itu sendiri." },
        { id: "c", teks: "null", alasan: "tail.prev menunjuk B." },
      ],
      petunjuk: "Susun urutan node setelah dua kali addFirst.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-DLL-6D-I9",
      pertanyaan: "Temukan baris yang memiliki kesalahan sintaks pada potongan kode DLL berikut:",
      kodeBaris: [
        "public void addFirst(Node2P input) {",
        "    input.next = head;",
        "    head.prev = input",
        "    head = input;",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 kekurangan titik koma (;) setelah head.prev = input.",
      petunjuk: "Periksa tanda titik koma di setiap akhir baris.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-DLL-6D-I10",
      pertanyaan: "Kode berikut bisa dikompilasi, tapi ada kesalahan logika urutan baris. Baris mana yang menyebabkan tautan rusak?",
      kodeBaris: [
        "public void addFirst(Node2P input) {",
        "    if (head != null) {",
        "        head = input;",
        "        input.next = head;",
        "        head.prev = input;",
        "    }",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 memindahkan head = input terlalu cepat sehingga input.next menunjuk dirinya sendiri dan node lama hilang.",
      petunjuk: "Kapan seharusnya head = input dijalankan?",
    },
  },
};
