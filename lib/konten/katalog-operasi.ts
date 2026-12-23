/**
 * Katalog Konten Operasi Struktur Data (Gelombang 1: 6 Operasi SLL + 2 Operasi Stack Array)
 * Bahasa santai, ringkas, dan mudah dipahami pelajar umur 18 tahun.
 */

import type { DefinisiUjiJava, PolaSalahJava } from "@/lib/pelaksana-java/pelaksana-java";

export interface OpsiButirKonten {
  id: string;
  teks: string;
  benar?: boolean;
  alasan?: string;
}

export interface ButirKontenStatis {
  kode: string;
  indikator: "I1" | "I2" | "I3" | "I4" | "I5" | "I6" | "I7" | "I8" | "I9" | "I10";
  tahapan: 1 | 2 | 3 | 4 | 5 | 6;
  jenis:
    | "cek_konsep"
    | "komponen_io"
    | "evaluasi_algoritma"
    | "variabel_tipe"
    | "cari_error_sintaks"
    | "cari_error_logika";
  levelMin: number;
  levelMax: number;
  pilihanJamak?: boolean;
  soal: string;
  pseudocode?: string[];
  kodeBaris?: string[];
  barisKunci?: number;
  perbaikanKunci?: string;
  opsi?: OpsiButirKonten[];
  alasanKunci?: string;
}

export interface LangkahSusunKonten {
  id: string;
  teks: string | string[];
  teksRingkas: string;
  indent?: number;
  struktur?: boolean;
}

export interface DistraktorKonten {
  id: string;
  teks: string;
  alasan: string;
}

export interface KonfigurasiLevelSusun {
  mode: "isi_slot" | "susun_semua";
  kosong?: string[];
  jumlahDistraktor: number | "semua";
  nomorPosisi?: boolean;
  redaksi?: "lengkap" | "ringkas";
  strukturTersedia?: boolean;
  indentasiTersedia?: boolean;
}

export interface KonfigurasiLevelJava {
  mode: "isian" | "editor";
  template: string;
  isian?: Record<string, { jawaban: string; petunjuk: string }>;
}

export interface KontenOperasiLengkap {
  kode: string;
  namaTampil: string;
  signature: string;
  renderer: "singly-list" | "stack-array";
  tagKasus: string[];
  konsep: {
    isiMd: string;
    ringkasanMd: string;
    definisiMd: string;
  };
  identifikasi: {
    langkah: LangkahSusunKonten[];
    grupSetara: string[][];
    distraktor: DistraktorKonten[];
    perLevel: Record<number, KonfigurasiLevelSusun>;
    hint: Record<number, string>;
  };
  pseudocode: {
    blok: LangkahSusunKonten[];
    grupSetara: string[][];
    distraktor: DistraktorKonten[];
    perLevel: Record<number, KonfigurasiLevelSusun>;
    hint: Record<number, string>;
  };
  java: {
    namaBerkas: string;
    kelasPendukung: { nama: string; isi: string }[];
    solusiReferensi: string;
    ujiTetap: DefinisiUjiJava[];
    perLevel: Record<number, KonfigurasiLevelJava>;
    hint: Record<number, Record<number, string>>;
    polaSalah: PolaSalahJava[];
  };
  asesmen: {
    cekKonsep: ButirKontenStatis[];
    komponenIO: ButirKontenStatis[];
    evaluasiAlgoritma: ButirKontenStatis[];
    variabelTipe: ButirKontenStatis[];
    mutasiSintaks: ButirKontenStatis[];
    mutasiLogika: ButirKontenStatis[];
  };
}

const KELAS_NODE_JAVA = `public class Node {
    Object data;
    Node next;

    public Node(Object data) {
        this.data = data;
        this.next = null;
    }
}`;

const KATALOG_OPERASI: Record<string, KontenOperasiLengkap> = {
  "OP-SLL-DASAR": {
    kode: "OP-SLL-DASAR",
    namaTampil: "Dasar SLL: isEmpty() & size()",
    signature: "public boolean isEmpty()",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong"],
    konsep: {
      isiMd: `### Kenalan sama Singly Linked List

Kalau array itu kayak deretan loker yang nempel berurutan di memori, Singly Linked List lebih mirip gerbong kereta yang bisa ditambah atau dilepas kapan saja. Tiap gerbong disebut **Node**, isinya dua hal: \`data\` dan panah \`next\` yang menunjuk node berikutnya.

Untuk mengatur seluruh rantai node ini, class \`SinglyLinkedList\` cuma butuh tiga informasi utama:
1. \`head\`: penunjuk ke node paling depan.
2. \`tail\`: penunjuk ke node paling belakang.
3. \`size\`: angka penghitung jumlah node sekarang.

Kapan sebuah list dibilang kosong? Gampang: saat \`head == null\` (atau \`size == 0\`). Karena kita tidak perlu menghitung node satu per satu, \`isEmpty()\` dan \`size()\` berjalan instan dengan waktu O(1).`,
      ringkasanMd:
        "Singly Linked List menyimpan `head`, `tail`, dan `size`. List kosong kalau `head == null`. Cek kosong cukup O(1).",
      definisiMd:
        "isEmpty() mengecek apakah head == null; size() mengembalikan jumlah node saat ini.",
    },
    identifikasi: {
      langkah: [
        {
          id: "L1",
          teks: [
            "Periksa apakah pointer head bernilai null.",
            "Cek kondisi pointer head di bagian paling depan list.",
          ],
          teksRingkas: "Cek apakah head bernilai null.",
        },
        {
          id: "L2",
          teks: [
            "Jika head sama dengan null, kembalikan true (list kosong).",
            "Kalau head belum menunjuk node mana pun, balas true.",
          ],
          teksRingkas: "Jika head null, balas true.",
        },
        {
          id: "L3",
          teks: [
            "Jika head menunjuk suatu node, kembalikan false.",
            "Selain itu, artinya ada minimal satu node, jadi balas false.",
          ],
          teksRingkas: "Selain itu, balas false.",
        },
      ],
      grupSetara: [],
      distraktor: [
        {
          id: "D1",
          teks: "Telusuri semua node dari head sampai tail lalu hitung satu per satu.",
          alasan: "Tidak perlu looping, cukup cek head == null dalam satu langkah.",
        },
        {
          id: "D2",
          teks: "Hapus node pertama supaya list jadi kosong.",
          alasan: "isEmpty() hanya mengecek status, tidak boleh mengubah isi list.",
        },
        {
          id: "D3",
          teks: "Buat node baru lalu arahkan ke tail.",
          alasan: "Itu langkah tambah data, bukan mengecek apakah list kosong.",
        },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L2"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L1", "L2"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L3"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 3, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Pikirkan satu syarat paling simpel buat tahu apakah list kosong.",
        2: "Kalau belum ada node sama sekali, pointer head menunjuk null.",
        3: "Urutannya: cek head -> jika null kembalikan true -> selain itu kembalikan false.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA head = null MAKA", teksRingkas: "JIKA head = null MAKA", indent: 0, struktur: true },
        { id: "P2", teks: "KEMBALIKAN true", teksRingkas: "KEMBALIKAN true", indent: 1 },
        { id: "P3", teks: "SELAIN ITU", teksRingkas: "SELAIN ITU", indent: 0, struktur: true },
        { id: "P4", teks: "KEMBALIKAN false", teksRingkas: "KEMBALIKAN false", indent: 1 },
        { id: "P5", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
      ],
      grupSetara: [],
      distraktor: [
        { id: "X1", teks: "head <- null", alasan: "Menulis assignment ini malah menghapus seluruh list." },
        { id: "X2", teks: "size <- size + 1", alasan: "isEmpty() tidak mengubah jumlah node." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P2"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P2", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P1", "P2", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Gunakan struktur percabangan JIKA ... SELAIN ITU.",
        2: "Di dalam cabang JIKA head = null, nilai kembaliannya true.",
        3: "Jangan sampai ada baris yang mengubah isi head atau size.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public boolean isEmpty() {
    return head == null;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [] } },
        { nama: "satu_elemen", tag: "normal", params: { elemenAwal: ["A"] } },
        { nama: "banyak_elemen", tag: "normal", params: { elemenAwal: [10, 20, 30] } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public boolean isEmpty() {\n    return {{b:1}} == null;\n}`,
          isian: {
            "1": { jawaban: "head", petunjuk: "Pointer mana yang menunjuk node paling depan?" },
          },
        },
        1: {
          mode: "isian",
          template: `public boolean isEmpty() {\n    if (head == {{b:1}}) {\n        return {{b:2}};\n    }\n    return false;\n}`,
          isian: {
            "1": { jawaban: "null", petunjuk: "Nilai pointer saat belum ada node." },
            "2": { jawaban: "true", petunjuk: "Hasil boolean saat list kosong." },
          },
        },
        2: {
          mode: "editor",
          template: `public boolean isEmpty() {\n    // @@EDIT_START\n    // Kembalikan true jika head bernilai null, selain itu false\n    \n    // @@EDIT_END\n}`,
        },
        3: {
          mode: "editor",
          template: `public boolean isEmpty() {\n    // @@EDIT_START\n    // Cek apakah list kosong tanpa mengubah data\n    \n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public boolean isEmpty() {\n    // @@EDIT_START\n    \n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public boolean isEmpty() {\n    // @@EDIT_START\n    \n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Cek pointer terdepan milik SinglyLinkedList.", 2: "Namanya adalah head.", 3: "Tulis: head" },
        1: { 1: "Pointer kosong di Java bernilai null.", 2: "Kalau kosong, method harus mengembalikan true." },
        2: { 1: "Bisa langsung ditulis satu baris: return head == null;" },
        3: { 1: "Bandingkan head dengan null memakai operator ==." },
        4: { 1: "Pastikan kamu memakai == (perbandingan), bukan = (penugasan)." },
      },
      polaSalah: [
        {
          id: "return_terbalik",
          field: "return",
          pesan: "Hasil true/false masih terbalik. Ingat: true artinya list memang sedang KOSONG (head == null).",
        },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-DS-I2-1",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Saat Singly Linked List baru dibuat dan belum diisi node apa pun, berapa nilai head, tail, dan size?",
          opsi: [
            { id: "a", teks: "head = null, tail = null, size = 0", benar: true },
            { id: "b", teks: "head = 0, tail = 0, size = null", alasan: "head dan tail bertipe Node (objek), jadi nilai kosongnya null, sedangkan size bertipe int." },
            { id: "c", teks: "head = node kosong, tail = null, size = 1", alasan: "Saat baru dibuat belum ada node sama sekali, jadi size = 0." },
          ],
        },
        {
          kode: "B-DS-I5-1",
          indikator: "I5",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kenapa method size() di Singly Linked List lebih baik mengembalikan atribut `size` daripada looping dari head ke tail?",
          opsi: [
            { id: "a", teks: "Karena langsung mengembalikan angka dalam waktu O(1) berapa pun panjang list-nya.", benar: true },
            { id: "b", teks: "Karena looping tidak bisa dipakai pada Linked List.", alasan: "Looping bisa dipakai, tapi lambat (O(n)) dibanding baca variabel `size`." },
            { id: "c", teks: "Karena variabel size otomatis terisi oleh Java tanpa kita ubah.", alasan: "Atribut size tetap harus kita naik-turunkan sendiri saat tambah atau hapus node." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-DS-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Apa tipe kembalian method isEmpty() dan apakah method ini mengubah isi list?",
          opsi: [
            { id: "a", teks: "Mengembalikan boolean (true/false) dan tidak mengubah node mana pun.", benar: true },
            { id: "b", teks: "Mengembalikan Node dan menghapus head.", alasan: "isEmpty() hanya mengecek status kosong, bukan menghapus." },
            { id: "c", teks: "Mengembalikan int berupa jumlah elemen.", alasan: "Yang mengembalikan int itu method size()." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-DS-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Lihat algoritma ini: `JIKA head.next = null MAKA KEMBALIKAN true`. Di kasus mana algoritma ini salah?",
          pseudocode: ["JIKA head.next = null MAKA", "  KEMBALIKAN true", "SELAIN ITU KEMBALIKAN false"],
          opsi: [
            { id: "a", teks: "List kosong (error NPE) dan list berisi 1 node (salah dianggap kosong).", benar: true },
            { id: "b", teks: "Hanya saat list berisi 3 node.", alasan: "Pada list 3 node, head.next tidak null sehingga hasilnya false (kebetulan benar)." },
            { id: "c", teks: "Tidak ada, algoritma sudah benar.", alasan: "Jika head null, mengakses head.next langsung bikin NullPointerException." },
          ],
          alasanKunci: "Kalau list kosong, head bernilai null sehingga `head.next` langsung memicu NullPointerException.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-DS-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Tipe data yang tepat untuk atribut `head` dan `size` pada class SinglyLinkedList adalah...",
          opsi: [
            { id: "a", teks: "head bertipe Node, size bertipe int", benar: true },
            { id: "b", teks: "head bertipe int, size bertipe Node", alasan: "Kebalik. head menunjuk objek Node, sedangkan size menghitung jumlah node." },
            { id: "c", teks: "head bertipe String, size bertipe boolean", alasan: "Node menyimpan data di dalamnya, sedangkan head bertipe Node." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-DS-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Cari nomor baris yang punya kesalahan sintaks Java pada method berikut.",
          kodeBaris: [
            "public boolean isEmpty() {",
            "    if (head == null) {",
            "        return true",
            "    }",
            "    return false;",
            "}",
          ],
          barisKunci: 3,
          perbaikanKunci: "return true;",
          alasanKunci: "Baris 3 kurang tanda titik koma `;` di akhir pernyataan `return true;`.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-DS-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode berikut bisa dikompilasi, tapi hasilnya selalu salah saat diuji. Baris mana yang logikanya keliru?",
          kodeBaris: [
            "public boolean isEmpty() {",
            "    if (head != null) {",
            "        return true;",
            "    }",
            "    return false;",
            "}",
          ],
          barisKunci: 2,
          perbaikanKunci: "if (head == null) {",
          alasanKunci: "Baris 2 memakai `!=` padahal list kosong berarti `head == null`.",
        },
      ],
    },
  },

  "OP-SLL-ADD-FIRST": {
    kode: "OP-SLL-ADD-FIRST",
    namaTampil: "Tambah Depan (addFirst)",
    signature: "public void addFirst(Node input)",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong", "satu_elemen"],
    konsep: {
      isiMd: `### Menaruh Node Baru di Paling Depan (addFirst)

Bayangkan antrean yang sudah terbentuk, lalu ada tamu prioritas yang harus masuk ke urutan pertama. Di Singly Linked List, kita tidak perlu menggeser semua data kayak di array.

Ada dua kondisi yang wajib kamu bedakan:
1. **List masih kosong** (\`isEmpty()\`): node baru langsung jadi \`head\` sekaligus \`tail\`.
2. **List sudah ada isinya**: sambungkan dulu \`input.next = head;\` supaya rantai lama tidak putus, baru geser \`head = input;\`.

Jangan lupa di akhir selalu tambah \`size++;\`!`,
      ringkasanMd:
        "Jika kosong: `head = tail = input`. Jika berisi: sambungkan `input.next = head` dulu, lalu `head = input`. Akhiri dengan `size++`.",
      definisiMd: "addFirst(Node input): menyisipkan node baru di posisi head dalam O(1).",
    },
    identifikasi: {
      langkah: [
        {
          id: "L1",
          teks: [
            "Cek apakah list masih kosong. Jika kosong, arahkan head dan tail ke node input.",
            "Jika list belum punya node, jadikan input sebagai head sekaligus tail.",
          ],
          teksRingkas: "Kosong: head dan tail = input.",
        },
        {
          id: "L2",
          teks: [
            "Jika list sudah berisi, arahkan panah input.next ke head yang lama.",
            "Hubungkan node baru ke node paling depan saat ini lewat input.next.",
          ],
          teksRingkas: "Sambungkan input.next ke head lama.",
        },
        {
          id: "L3",
          teks: [
            "Geser pointer head supaya menunjuk ke node input.",
            "Pindahkan penunjuk head ke node yang baru masuk.",
          ],
          teksRingkas: "Geser head ke input.",
        },
        {
          id: "L4",
          teks: [
            "Tambahkan nilai size sebanyak 1.",
            "Naikkan penghitung jumlah node (size + 1).",
          ],
          teksRingkas: "Tambah size.",
        },
      ],
      grupSetara: [],
      distraktor: [
        {
          id: "D1",
          teks: "Geser tail ke node input walaupun list sudah berisi.",
          alasan: "Menambah di depan tidak mengubah node paling belakang (tail) saat list sudah berisi.",
        },
        {
          id: "D2",
          teks: "Telusuri list dari head sampai tail terlebih dahulu.",
          alasan: "addFirst langsung bekerja di depan (O(1)), tidak perlu jalan sampai tail.",
        },
        {
          id: "D3",
          teks: "Kurangi size sebanyak 1.",
          alasan: "Menambah node justru membuat size bertambah 1.",
        },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L2"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L2", "L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L2", "L4"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 3, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Tangani dulu kondisi list kosong sebelum kondisi list berisi.",
        2: "Saat list berisi, sambungkan dulu panah node baru ke head lama sebelum head digeser.",
        3: "Urutan: cek kosong (head & tail = input) -> kalau berisi (input.next = head lalu head = input) -> size++.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA list kosong MAKA", teksRingkas: "JIKA list kosong MAKA", indent: 0, struktur: true },
        { id: "P2", teks: "head <- input", teksRingkas: "head <- input", indent: 1 },
        { id: "P3", teks: "tail <- input", teksRingkas: "tail <- input", indent: 1 },
        { id: "P4", teks: "SELAIN ITU", teksRingkas: "SELAIN ITU", indent: 0, struktur: true },
        { id: "P5", teks: "input.next <- head", teksRingkas: "input.next <- head", indent: 1 },
        { id: "P6", teks: "head <- input", teksRingkas: "head <- input", indent: 1 },
        { id: "P7", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P8", teks: "size <- size + 1", teksRingkas: "size <- size + 1", indent: 0 },
      ],
      grupSetara: [["P2", "P3"]],
      distraktor: [
        { id: "X1", teks: "head.next <- input", alasan: "Ini menaruh input setelah head dan memutus node kedua." },
        { id: "X2", teks: "tail <- input.next", alasan: "tail tidak perlu diubah ketika list sudah punya isi." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P5"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P3", "P5", "P8"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P3", "P5", "P6"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Di cabang kosong, baik head maupun tail menunjuk input.",
        2: "Di cabang SELAIN ITU, tulis `input.next <- head` sebelum `head <- input`.",
        3: "`size <- size + 1` ditaruh di luar blok JIKA agar jalan di kedua kondisi.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public void addFirst(Node input) {
    if (isEmpty()) {
        head = input;
        tail = input;
    } else {
        input.next = head;
        head = input;
    }
    size++;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [], nilaiBaru: "Awal" } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: ["B"], nilaiBaru: "A" } },
        { nama: "normal_angka", tag: "normal", params: { elemenAwal: [20, 30], nilaiBaru: 10 } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public void addFirst(Node input) {\n    if (isEmpty()) {\n        head = input;\n        tail = input;\n    } else {\n        input.next = {{b:1}};\n        head = input;\n    }\n    {{b:2}};\n}`,
          isian: {
            "1": { jawaban: "head", petunjuk: "Node lama mana yang harus disambung di belakang input?" },
            "2": { jawaban: "size++", petunjuk: "Jumlah node bertambah satu." },
          },
        },
        1: {
          mode: "isian",
          template: `public void addFirst(Node input) {\n    if ({{b:1}}) {\n        head = input;\n        tail = {{b:2}};\n    } else {\n        {{b:3}} = head;\n        head = input;\n    }\n    size++;\n}`,
          isian: {
            "1": { jawaban: "isEmpty()", petunjuk: "Cek apakah list masih kosong." },
            "2": { jawaban: "input", petunjuk: "Saat list kosong, tail juga menunjuk node baru." },
            "3": { jawaban: "input.next", petunjuk: "Panah milik node baru diarahkan ke head lama." },
          },
        },
        2: {
          mode: "editor",
          template: `public void addFirst(Node input) {\n    // @@EDIT_START\n    if (isEmpty()) {\n        // isi head dan tail\n    } else {\n        // sambungkan input ke head lama, lalu geser head\n    }\n    // @@EDIT_END\n    size++;\n}`,
        },
        3: {
          mode: "editor",
          template: `public void addFirst(Node input) {\n    // @@EDIT_START\n    // 1. Jika list kosong, head dan tail = input\n    // 2. Selain itu, input.next = head lalu head = input\n    // 3. Tambah size\n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public void addFirst(Node input) {\n    // @@EDIT_START\n    // Sisipkan node input di posisi paling depan list\n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public void addFirst(Node input) {\n    // @@EDIT_START\n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Arahkan `input.next` ke `head` lama.", 2: "Jangan lupa `size++`." },
        1: { 1: "Saat list kosong, `head` dan `tail` sama-sama menunjuk `input`." },
        2: { 1: "Pastikan `input.next = head;` ditulis sebelum `head = input;`." },
        3: { 1: "Ada dua cabang if/else ditambah `size++;` di bawahnya." },
        4: { 1: "Cek khusus saat list kosong supaya `tail` tidak tertinggal null." },
      },
      polaSalah: [
        {
          id: "tail_masih_null",
          uji: "kosong",
          field: "tail",
          pesan: "Saat list masih kosong dan node pertama masuk, `tail` juga harus diarahkan ke `input`, jangan dibiarkan null.",
        },
        {
          id: "size_lupa_tambah",
          field: "size",
          pesan: "Atribut `size` belum ditambah (`size++`) setelah node masuk.",
        },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-AF-I5-1",
          indikator: "I5",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Apa yang terjadi kalau di addFirst() kamu menulis `head = input;` DULUAN sebelum `input.next = head;`?",
          opsi: [
            { id: "a", teks: "Node baru malah menunjuk ke dirinya sendiri dan seluruh list lama hilang.", benar: true },
            { id: "b", teks: "Hasilnya sama saja karena urutan dua baris itu bebas.", alasan: "Begitu `head` ditimpa `input`, alamat node lama hilang dan `input.next = head` jadi loop ke dirinya sendiri." },
            { id: "c", teks: "Node baru otomatis pindah ke belakang tail.", alasan: "Tidak ada operasi ke tail pada dua baris tersebut." },
          ],
        },
        {
          kode: "B-AF-I2-1",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kapan pointer `tail` ikut berubah ketika addFirst() dijalankan?",
          opsi: [
            { id: "a", teks: "Hanya ketika list sebelumnya masih kosong.", benar: true },
            { id: "b", teks: "Setiap kali node baru ditambahkan di depan.", alasan: "Kalau list sudah punya isi, ujung belakang (tail) tetap sama." },
            { id: "c", teks: "Tidak pernah berubah sama sekali.", alasan: "Kalau list awalnya kosong, node baru itu jadi elemen pertama sekaligus terakhir (tail)." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-AF-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          pilihanJamak: true,
          soal: "Pilih semua atribut milik SinglyLinkedList yang bisa berubah saat addFirst(input) dijalankan.",
          opsi: [
            { id: "a", teks: "head (selalu berubah ke node input)", benar: true },
            { id: "b", teks: "size (selalu bertambah 1)", benar: true },
            { id: "c", teks: "tail (berubah khusus saat list sebelumnya kosong)", benar: true },
            { id: "d", teks: "indeks array kapasitas", alasan: "Singly Linked List tidak memakai array berkapasitas tetap." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-AF-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Perhatikan algoritma addFirst berikut. Di kasus mana algoritma ini bikin struktur list tidak konsisten?",
          pseudocode: ["input.next <- head", "head <- input", "size <- size + 1"],
          opsi: [
            { id: "a", teks: "List kosong, karena pointer tail tetap bernilai null.", benar: true },
            { id: "b", teks: "List berisi 3 node.", alasan: "Pada list berisi, ketiga baris ini kebetulan sudah benar." },
            { id: "c", teks: "Algoritma sudah benar untuk semua kasus.", alasan: "Tanpa pengecekan kosong, tail akan tetap null walau size jadi 1." },
          ],
          alasanKunci: "Saat list awalnya kosong, tidak ada baris yang mengisi `tail = input`, sehingga `tail` tetap `null`.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-AF-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Apa tipe parameter `input` pada `public void addFirst(Node input)`?",
          opsi: [
            { id: "a", teks: "Node, yaitu objek simpul yang sudah punya atribut data dan next.", benar: true },
            { id: "b", teks: "int, karena hanya menerima angka.", alasan: "Signature method menerima objek bertipe Node." },
            { id: "c", teks: "boolean, untuk menandai apakah kosong.", alasan: "Parameter yang dikirim adalah simpul Node baru." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-AF-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana pada potongan kode addFirst ini yang mengandung kesalahan sintaks?",
          kodeBaris: [
            "public void addFirst(Node input) {",
            "    if (isEmpty()) {",
            "        head = input;",
            "        tail = input;",
            "    } else {",
            "        input.nxt = head;",
            "        head = input;",
            "    }",
            "    size++;",
            "}",
          ],
          barisKunci: 6,
          perbaikanKunci: "input.next = head;",
          alasanKunci: "Di baris 6 tertulis `input.nxt`, padahal nama field pada class Node adalah `next`.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-AF-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode berikut bisa dikompilasi, tapi saat list berisi node, antrean lama terputus. Baris mana sumber kesalahannya?",
          kodeBaris: [
            "public void addFirst(Node input) {",
            "    if (isEmpty()) {",
            "        head = input;",
            "        tail = input;",
            "    } else {",
            "        head = input;",
            "        input.next = head;",
            "    }",
            "    size++;",
            "}",
          ],
          barisKunci: 6,
          perbaikanKunci: "input.next = head;",
          alasanKunci: "Baris 6 dan 7 terbalik. `input.next = head;` harus dijalankan dulu sebelum `head = input;`.",
        },
      ],
    },
  },

  "OP-SLL-ADD-LAST": {
    kode: "OP-SLL-ADD-LAST",
    namaTampil: "Tambah Belakang (addLast)",
    signature: "public void addLast(Node input)",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong", "satu_elemen"],
    konsep: {
      isiMd: `### Menyambung Node Baru di Paling Belakang (addLast)

Kayak orang yang baru datang ke antrean kasir, node baru masuk di barisan paling akhir. Karena Singly Linked List kita punya pointer \`tail\`, kita tidak perlu capek-capek jalan dari \`head\` sampai ujung.

Dua kasus yang perlu dicek:
1. **List kosong**: \`head = input;\` dan \`tail = input;\`.
2. **List sudah berisi**: sambungkan \`tail.next = input;\`, lalu geser \`tail = input;\`.

Di bagian paling bawah, naikkan \`size++;\`.`,
      ringkasanMd:
        "Kosong: `head = tail = input`. Berisi: `tail.next = input` lalu `tail = input`. Terakhir `size++`.",
      definisiMd: "addLast(Node input): menyambungkan node baru setelah tail dalam O(1).",
    },
    identifikasi: {
      langkah: [
        {
          id: "L1",
          teks: [
            "Cek apakah list kosong. Jika kosong, jadikan input sebagai head dan tail.",
            "Jika list belum punya node, isi head dan tail dengan node input.",
          ],
          teksRingkas: "Kosong: head dan tail = input.",
        },
        {
          id: "L2",
          teks: [
            "Jika list sudah berisi, sambungkan tail.next ke node input.",
            "Arahkan panah next milik node paling akhir ke node baru.",
          ],
          teksRingkas: "Sambungkan tail.next ke input.",
        },
        {
          id: "L3",
          teks: [
            "Pindahkan pointer tail ke node input.",
            "Geser tail supaya menunjuk node baru sebagai ujung akhir.",
          ],
          teksRingkas: "Geser tail ke input.",
        },
        {
          id: "L4",
          teks: ["Tambah size sebesar 1.", "Naikkan penghitung size."],
          teksRingkas: "Tambah size.",
        },
      ],
      grupSetara: [],
      distraktor: [
        { id: "D1", teks: "Pindahkan head ke node input walaupun list sudah berisi.", alasan: "Menambah di belakang tidak mengubah posisi head saat list sudah berisi." },
        { id: "D2", teks: "Isi tail.next dengan null setelah menyambungkan input.", alasan: "Itu memutus node input yang baru saja disambung." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L2"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L2", "L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L2", "L3"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Bandingkan dengan addFirst: bedanya kali ini yang disentuh adalah pointer tail.",
        2: "Sambungkan `tail.next` ke `input` dulu, baru pindahkan `tail` ke `input`.",
        3: "Urutan: cek kosong -> sambung `tail.next = input` -> geser `tail = input` -> `size++`.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA list kosong MAKA", teksRingkas: "JIKA list kosong MAKA", indent: 0, struktur: true },
        { id: "P2", teks: "head <- input", teksRingkas: "head <- input", indent: 1 },
        { id: "P3", teks: "tail <- input", teksRingkas: "tail <- input", indent: 1 },
        { id: "P4", teks: "SELAIN ITU", teksRingkas: "SELAIN ITU", indent: 0, struktur: true },
        { id: "P5", teks: "tail.next <- input", teksRingkas: "tail.next <- input", indent: 1 },
        { id: "P6", teks: "tail <- input", teksRingkas: "tail <- input", indent: 1 },
        { id: "P7", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P8", teks: "size <- size + 1", teksRingkas: "size <- size + 1", indent: 0 },
      ],
      grupSetara: [["P2", "P3"]],
      distraktor: [
        { id: "X1", teks: "input.next <- tail", alasan: "Panah jadi mengarah mundur, bukan menambah di belakang." },
        { id: "X2", teks: "head <- tail", alasan: "head tidak boleh dipindahkan ke tail." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P5"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P5", "P6"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P3", "P5", "P6"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Saat list berisi, kaitkan node baru di `tail.next`.",
        2: "Setelah terkait, baru geser `tail` ke `input`.",
        3: "Jangan lupa `size <- size + 1` di akhir.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public void addLast(Node input) {
    if (isEmpty()) {
        head = input;
        tail = input;
    } else {
        tail.next = input;
        tail = input;
    }
    size++;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [], nilaiBaru: "Pertama" } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: ["A"], nilaiBaru: "B" } },
        { nama: "normal_angka", tag: "normal", params: { elemenAwal: [10, 20], nilaiBaru: 30 } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public void addLast(Node input) {\n    if (isEmpty()) {\n        head = input;\n        tail = input;\n    } else {\n        tail.next = {{b:1}};\n        tail = input;\n    }\n    {{b:2}};\n}`,
          isian: {
            "1": { jawaban: "input", petunjuk: "Node baru apa yang disambungkan di belakang tail?" },
            "2": { jawaban: "size++", petunjuk: "Perbarui jumlah node." },
          },
        },
        1: {
          mode: "isian",
          template: `public void addLast(Node input) {\n    if (isEmpty()) {\n        head = {{b:1}};\n        tail = input;\n    } else {\n        {{b:2}} = input;\n        tail = {{b:3}};\n    }\n    size++;\n}`,
          isian: {
            "1": { jawaban: "input", petunjuk: "Saat kosong, head menunjuk node baru." },
            "2": { jawaban: "tail.next", petunjuk: "Sambungan panah dari node terakhir lama." },
            "3": { jawaban: "input", petunjuk: "Node terakhir baru adalah input." },
          },
        },
        2: {
          mode: "editor",
          template: `public void addLast(Node input) {\n    // @@EDIT_START\n    if (isEmpty()) {\n        // isi head dan tail\n    } else {\n        // sambungkan tail.next lalu geser tail\n    }\n    // @@EDIT_END\n    size++;\n}`,
        },
        3: {
          mode: "editor",
          template: `public void addLast(Node input) {\n    // @@EDIT_START\n    // 1. Jika kosong, head & tail = input\n    // 2. Selain itu, tail.next = input lalu tail = input\n    // 3. Tambah size\n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public void addLast(Node input) {\n    // @@EDIT_START\n    // Tambahkan node input di paling akhir list\n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public void addLast(Node input) {\n    // @@EDIT_START\n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Sambungkan `tail.next = input;`.", 2: "Tambahkan `size++`." },
        1: { 1: "Saat list berisi, ubah `tail.next` dulu baru ubah `tail`." },
        2: { 1: "Pastikan cabang `isEmpty()` mengisi `head` dan `tail`." },
        3: { 1: "Cek lagi apakah `tail` sudah ikut berpindah ke `input`." },
        4: { 1: "Ingat dua kondisi: list kosong dan list sudah berisi." },
      },
      polaSalah: [
        { id: "tail_tidak_geser", field: "tail", pesan: "Node baru sudah tersambung, tapi pointer `tail` lupa digeser ke `input`." },
        { id: "head_masih_null", uji: "kosong", field: "head", pesan: "Saat list kosong, `head` juga harus diisi `input`." },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-AL-I5-1",
          indikator: "I5",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kenapa keberadaan pointer `tail` bikin addLast() jauh lebih cepat dibanding cuma punya `head`?",
          opsi: [
            { id: "a", teks: "Karena kita langsung bisa menyambung di ujung belakang dalam O(1) tanpa menelusuri dari head.", benar: true },
            { id: "b", teks: "Karena `tail` otomatis mengurutkan data dari kecil ke besar.", alasan: "tail hanya penunjuk node terakhir, tidak mengurutkan data." },
            { id: "c", teks: "Karena `tail` menghilangkan kebutuhan atribut `size`.", alasan: "size tetap terpisah untuk menghitung panjang list." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-AL-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Setelah addLast(input) selesai dijalankan pada list berisi 2 node, panah `input.next` seharusnya menunjuk ke mana?",
          opsi: [
            { id: "a", teks: "null, karena input sekarang adalah node paling akhir.", benar: true },
            { id: "b", teks: "head, supaya list melingkar.", alasan: "Itu Circular Linked List, bukan Singly Linked List biasa." },
            { id: "c", teks: "tail lama.", alasan: "Justru `tail lama.next` yang menunjuk `input`, bukan sebaliknya." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-AL-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Jika di cabang SELAIN ITU kita hanya menulis `tail.next <- input` tanpa menulis `tail <- input`, apa akibatnya saat addLast() dipanggil lagi berikutnya?",
          pseudocode: ["JIKA list kosong MAKA head <- input; tail <- input", "SELAIN ITU tail.next <- input", "size <- size + 1"],
          opsi: [
            { id: "a", teks: "Node yang baru ditambahkan tadi akan tertimpa oleh addLast() berikutnya karena tail masih di posisi lama.", benar: true },
            { id: "b", teks: "Tidak ada masalah, tail akan pindah sendiri.", alasan: "Pointer tidak pernah berpindah sendiri di Java." },
            { id: "c", teks: "Program langsung gagal kompilasi.", alasan: "Secara sintaks sah, tapi secara logika struktur list rusak." },
          ],
          alasanKunci: "Karena tail tidak maju, pemanggilan addLast() selanjutnya akan menimpa `tail.next` yang lama.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-AL-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Ekspresi mana yang benar untuk menyambungkan node terakhir saat ini ke parameter `input`?",
          opsi: [
            { id: "a", teks: "tail.next = input;", benar: true },
            { id: "b", teks: "tail.data = input;", alasan: "tail.data adalah isi data node, bukan sambungan ke node berikutnya." },
            { id: "c", teks: "input = tail.next;", alasan: "Ini menimpa variabel input menjadi null." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-AL-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Temukan baris dengan kesalahan sintaks pada kode addLast berikut.",
          kodeBaris: [
            "public void addLast(Node input) {",
            "    if (isEmpty()) {",
            "        head = input;",
            "        tail = input;",
            "    } else {",
            "        tail.next = input",
            "        tail = input;",
            "    }",
            "    size++;",
            "}",
          ],
          barisKunci: 6,
          perbaikanKunci: "tail.next = input;",
          alasanKunci: "Baris 6 lupa tanda titik koma `;` di akhir pernyataan.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-AL-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode ini bisa dijalankan, tapi node lama tidak pernah tersambung ke node baru. Baris mana yang terbalik atau keliru?",
          kodeBaris: [
            "public void addLast(Node input) {",
            "    if (isEmpty()) {",
            "        head = input;",
            "        tail = input;",
            "    } else {",
            "        tail = input;",
            "        tail.next = input;",
            "    }",
            "    size++;",
            "}",
          ],
          barisKunci: 6,
          perbaikanKunci: "tail.next = input;",
          alasanKunci: "Baris 6 langsung menggeser `tail = input;` sebelum menyambung `tail.next`, sehingga node lama terputus dan node baru menunjuk dirinya sendiri.",
        },
      ],
    },
  },

  "OP-SLL-CETAK": {
    kode: "OP-SLL-CETAK",
    namaTampil: "Telusur & Cetak (cetakLinkedList)",
    signature: "public void cetakLinkedList()",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong", "satu_elemen"],
    konsep: {
      isiMd: `### Jalan-Jalan Menyusuri Node (Traversal)

Mau menampilkan seluruh isi playlist dari lagu pertama sampai terakhir? Caranya adalah **traversal**: kita pakai satu pointer pembantu bernama \`current\` yang mulai dari \`head\`.

Kenapa wajib pakai \`current\` dan bukan menggeser \`head\` langsung? Karena kalau \`head\` kamu geser sampai \`null\`, seluruh list bakal hilang!

Pola loop traversal yang bakal sering banget kamu pakai di Linked List:
1. Taruh \`Node current = head;\`
2. Selama \`current != null\`, cetak \`current.data\` lalu geser \`current = current.next;\`.`,
      ringkasanMd:
        "Pakai pointer bantu `Node current = head;`. Ulangi selama `current != null`: cetak `current.data`, lalu `current = current.next;`.",
      definisiMd: "cetakLinkedList(): menelusuri node dari head sampai null dalam O(n).",
    },
    identifikasi: {
      langkah: [
        { id: "L1", teks: ["Siapkan pointer pembantu current yang awalnya menunjuk head."], teksRingkas: "Set current ke head." },
        { id: "L2", teks: ["Selama current belum bernilai null, ulangi proses pembacaan."], teksRingkas: "Ulangi selama current != null." },
        { id: "L3", teks: ["Cetak isi data dari node yang sedang ditunjuk current."], teksRingkas: "Cetak current.data." },
        { id: "L4", teks: ["Geser current maju ke node berikutnya (current.next)."], teksRingkas: "Geser current ke next." },
      ],
      grupSetara: [],
      distraktor: [
        { id: "D1", teks: "Geser head langsung dengan head = head.next sampai null.", alasan: "Menggeser head akan menghapus akses ke seluruh list." },
        { id: "D2", teks: "Kurangi size di setiap putaran loop.", alasan: "Mencetak list tidak boleh mengubah jumlah node." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L4"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L1", "L4"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L2", "L4"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Selalu mulai dari pointer bantu yang disamakan dengan head.",
        2: "Loop berhenti begitu current menyentuh null.",
        3: "Urutan: current = head -> selama current != null -> cetak data -> geser current = current.next.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "current <- head", teksRingkas: "current <- head", indent: 0 },
        { id: "P2", teks: "SELAMA current != null LAKUKAN", teksRingkas: "SELAMA current != null LAKUKAN", indent: 0, struktur: true },
        { id: "P3", teks: "CETAK current.data", teksRingkas: "CETAK current.data", indent: 1 },
        { id: "P4", teks: "current <- current.next", teksRingkas: "current <- current.next", indent: 1 },
        { id: "P5", teks: "AKHIR SELAMA", teksRingkas: "AKHIR SELAMA", indent: 0, struktur: true },
      ],
      grupSetara: [],
      distraktor: [
        { id: "X1", teks: "head <- head.next", alasan: "head harus tetap diam di node pertama." },
        { id: "X2", teks: "SELAMA current.next != null LAKUKAN", alasan: "Kondisi ini melewatkan node terakhir (tail) dan error jika list kosong." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P1", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P1", "P3", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Taruh `current <- head` sebelum loop dimulai.",
        2: "Cetak dulu datanya, baru geser `current <- current.next`.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public void cetakLinkedList() {
    Node current = head;
    while (current != null) {
        System.out.println(current.data);
        current = current.next;
    }
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [] } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: ["Solo"] } },
        { nama: "normal_tiga", tag: "normal", params: { elemenAwal: [1, 2, 3] } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public void cetakLinkedList() {\n    Node current = {{b:1}};\n    while (current != null) {\n        System.out.println(current.data);\n        current = {{b:2}};\n    }\n}`,
          isian: {
            "1": { jawaban: "head", petunjuk: "Traversal selalu dimulai dari ujung depan." },
            "2": { jawaban: "current.next", petunjuk: "Geser pointer maju satu node." },
          },
        },
        1: {
          mode: "isian",
          template: `public void cetakLinkedList() {\n    Node current = head;\n    while ({{b:1}} != {{b:2}}) {\n        System.out.println({{b:3}});\n        current = current.next;\n    }\n}`,
          isian: {
            "1": { jawaban: "current", petunjuk: "Pointer yang sedang berjalan." },
            "2": { jawaban: "null", petunjuk: "Tanda rantai sudah habis." },
            "3": { jawaban: "current.data", petunjuk: "Isi data milik node sekarang." },
          },
        },
        2: {
          mode: "editor",
          template: `public void cetakLinkedList() {\n    // @@EDIT_START\n    Node current = head;\n    // Tulis loop while untuk mencetak current.data dan menggeser current\n    \n    // @@EDIT_END\n}`,
        },
        3: {
          mode: "editor",
          template: `public void cetakLinkedList() {\n    // @@EDIT_START\n    // 1. Buat pointer current mulai dari head\n    // 2. Selama current != null, cetak current.data lalu geser current\n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public void cetakLinkedList() {\n    // @@EDIT_START\n    // Cetak seluruh data node dari head ke tail tanpa mengubah head\n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public void cetakLinkedList() {\n    // @@EDIT_START\n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Mulai dari `head` dan maju dengan `current.next`." },
        1: { 1: "Ulangi selama `current != null`." },
        2: { 1: "Jangan lupa `current = current.next;` di dalam loop biar tidak infinite loop." },
        3: { 1: "Pastikan `head` tidak ikut berubah." },
        4: { 1: "Gunakan `System.out.println(current.data);`." },
      },
      polaSalah: [
        { id: "head_geser", field: "head", pesan: "Kamu menggeser `head` langsung! Pakai variabel pembantu `Node current = head;`." },
        { id: "stdout_kurang", field: "stdout", pesan: "Output yang tercetak belum cocok. Cek syarat while (`current != null`, bukan `current.next != null`)." },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-CT-I2-1",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kenapa saat traversal kita pakai variabel baru `Node current = head;` alih-alih menggeser `head` langsung?",
          opsi: [
            { id: "a", teks: "Supaya pointer head tetap menunjuk awal list setelah cetak selesai.", benar: true },
            { id: "b", teks: "Karena variabel head bersifat final dan tidak bisa diubah.", alasan: "head bisa diubah, tapi kalau digeser sampai null seluruh list akan hilang." },
            { id: "c", teks: "Supaya list otomatis jadi dua kali lebih cepat.", alasan: "Kecepatannya tetap O(n), tujuannya adalah menjaga agar struktur list tidak rusak." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-CT-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Jika list sedang kosong saat cetakLinkedList() dipanggil, kondisi apa yang seharusnya terjadi?",
          opsi: [
            { id: "a", teks: "Loop tidak dijalankan sama sekali dan tidak terjadi error.", benar: true },
            { id: "b", teks: "Program mencetak tulisan null sebanyak satu kali.", alasan: "Saat current == null, syarat while langsung false sehingga tidak mencetak apa pun." },
            { id: "c", teks: "Program melempar NullPointerException.", alasan: "Dengan syarat `while (current != null)`, list kosong aman tanpa error." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-CT-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Apa masalah dari loop `while (current.next != null)` saat dipakai untuk mencetak semua isi list?",
          pseudocode: ["current <- head", "SELAMA current.next != null LAKUKAN", "  CETAK current.data", "  current <- current.next"],
          opsi: [
            { id: "a", teks: "Node paling akhir (tail) tidak pernah tercetak, dan list kosong bikin error NPE.", benar: true },
            { id: "b", teks: "Node pertama tidak tercetak.", alasan: "Node pertama tetap tercetak, justru node terakhir yang terlewat." },
            { id: "c", teks: "Tidak ada masalah sama sekali.", alasan: "Saat di tail, `tail.next` bernilai null sehingga loop berhenti sebelum mencetak tail." },
          ],
          alasanKunci: "Kondisi `current.next != null` berhenti di node terakhir sebelum sempat mencetaknya, dan error saat list kosong.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-CT-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Deklarasi pointer pembantu yang tepat untuk memulai traversal dari awal list adalah...",
          opsi: [
            { id: "a", teks: "Node current = head;", benar: true },
            { id: "b", teks: "int current = 0;", alasan: "Linked List ditelusuri lewat referensi Node, bukan indeks angka." },
            { id: "c", teks: "Node current = tail;", alasan: "SLL hanya punya panah maju (next), jadi tidak bisa jalan mundur dari tail." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-CT-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana pada method cetakLinkedList berikut yang punya kesalahan sintaks?",
          kodeBaris: [
            "public void cetakLinkedList() {",
            "    Node current = head;",
            "    while (current != null) {",
            "        System.out.println(current.data);",
            "        current = current.nxt;",
            "    }",
            "}",
          ],
          barisKunci: 5,
          perbaikanKunci: "current = current.next;",
          alasanKunci: "Baris 5 salah ketik `current.nxt`, seharusnya `current.next`.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-CT-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Method ini menyebabkan infinite loop (tidak pernah berhenti) saat list punya isi. Baris mana penyebabnya?",
          kodeBaris: [
            "public void cetakLinkedList() {",
            "    Node current = head;",
            "    while (current != null) {",
            "        System.out.println(current.data);",
            "        current = head;",
            "    }",
            "}",
          ],
          barisKunci: 5,
          perbaikanKunci: "current = current.next;",
          alasanKunci: "Baris 5 selalu mengembalikan `current` ke `head` bukannya maju ke `current.next`.",
        },
      ],
    },
  },

  "OP-SLL-REMOVE-FIRST": {
    kode: "OP-SLL-REMOVE-FIRST",
    namaTampil: "Hapus Depan (removeFirst)",
    signature: "public Node removeFirst()",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong", "satu_elemen"],
    konsep: {
      isiMd: `### Melepas Node Paling Depan (removeFirst)

Di Singly Linked List, node paling depan selalu ditunjuk oleh \`head\`. Jadi untuk menghapusnya, kita cukup memindahkan \`head\` ke node kedua, lalu memutus sambungan node lama.

Tiga kondisi yang wajib kamu jaga:
1. **List kosong** (\`head == null\`): tidak ada yang dihapus, langsung kembalikan \`null\`.
2. **List cuma punya 1 node** (\`head == tail\`): setelah dilepas list jadi kosong total, jadi **baik \`head\` maupun \`tail\` harus jadi \`null\`**.
3. **List punya lebih dari 1 node**: geser \`head = head.next;\`, sedangkan \`tail\` tetap di tempatnya.

Simpan dulu node pertama ke \`temp\`, putus \`temp.next = null;\`, kurangi \`size--;\`, lalu kembalikan \`temp\`. Semua beres dalam O(1)!`,
      ringkasanMd:
        "Cek kosong -> simpan `temp = head` -> kalau 1 node kosongkan `head` & `tail`, selain itu `head = head.next` -> putus `temp.next = null` -> `size--` -> return `temp`.",
      definisiMd: "removeFirst(): melepas dan mengembalikan node paling depan; O(1).",
    },
    identifikasi: {
      langkah: [
        {
          id: "L1",
          teks: [
            "Periksa apakah list kosong. Jika kosong, kembalikan null.",
            "Cek apakah head bernilai null; kalau iya, langsung balas null.",
          ],
          teksRingkas: "Tangani list kosong.",
        },
        {
          id: "L2",
          teks: [
            "Simpan node head ke variabel sementara temp.",
            "Titipkan node pertama ke pointer temp sebelum head digeser.",
          ],
          teksRingkas: "Simpan head ke temp.",
        },
        {
          id: "L3",
          teks: [
            "Jika list cuma berisi satu node (head == tail), set head dan tail menjadi null.",
            "Kalau head dan tail menunjuk node yang sama, kosongkan keduanya.",
          ],
          teksRingkas: "Tangani kasus 1 node.",
        },
        {
          id: "L4",
          teks: [
            "Jika list berisi lebih dari satu node, pindahkan head ke head.next.",
            "Selain itu, geser pointer head ke node kedua.",
          ],
          teksRingkas: "Geser head ke next.",
        },
        {
          id: "L5",
          teks: ["Putuskan node lama dari list dengan mengisi temp.next = null."],
          teksRingkas: "Putus temp.next.",
        },
        {
          id: "L6",
          teks: ["Kurangi size sebesar 1.", "Turunkan jumlah node menjadi size - 1."],
          teksRingkas: "Kurangi size.",
        },
        {
          id: "L7",
          teks: ["Kembalikan temp sebagai hasil method."],
          teksRingkas: "Kembalikan temp.",
        },
      ],
      grupSetara: [["L5", "L6"]],
      distraktor: [
        { id: "D1", teks: "Telusuri list sampai node sebelum tail.", alasan: "Penelusuran dipakai untuk removeLast, bukan removeFirst." },
        { id: "D2", teks: "Buat node baru lalu sambungkan ke head.", alasan: "Itu langkah addFirst, bukan hapus depan." },
        { id: "D3", teks: "Tambah size sebesar 1.", alasan: "Menghapus node mengurangi size, bukan menambah." },
        { id: "D4", teks: "Isi head.next dengan null sebelum memindahkan head.", alasan: "Ini memutus node kedua sehingga seluruh sisa list hilang." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L4"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L2", "L4", "L6"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L3", "L4", "L7"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 3, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Mulai selalu dari kondisi yang bikin operasi tidak bisa jalan (list kosong).",
        2: "Kasus 1 node dan banyak node ditangani beda setelah node pertama disimpan ke temp.",
        3: "Alur lengkap: cek kosong -> simpan temp -> (1 node: null-kan head & tail | banyak: geser head) -> putus temp.next -> kurangi size -> return temp.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA list kosong MAKA", teksRingkas: "JIKA list kosong MAKA", indent: 0, struktur: true },
        { id: "P2", teks: "KEMBALIKAN null", teksRingkas: "KEMBALIKAN null", indent: 1 },
        { id: "P3", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P4", teks: "temp <- head", teksRingkas: "temp <- head", indent: 0 },
        { id: "P5", teks: "JIKA head = tail MAKA", teksRingkas: "JIKA head = tail MAKA", indent: 0, struktur: true },
        { id: "P6", teks: "head <- null", teksRingkas: "head <- null", indent: 1 },
        { id: "P7", teks: "tail <- null", teksRingkas: "tail <- null", indent: 1 },
        { id: "P8", teks: "SELAIN ITU", teksRingkas: "SELAIN ITU", indent: 0, struktur: true },
        { id: "P9", teks: "head <- head.next", teksRingkas: "head <- head.next", indent: 1 },
        { id: "P10", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P11", teks: "temp.next <- null", teksRingkas: "temp.next <- null", indent: 0 },
        { id: "P12", teks: "size <- size - 1", teksRingkas: "size <- size - 1", indent: 0 },
        { id: "P13", teks: "KEMBALIKAN temp", teksRingkas: "KEMBALIKAN temp", indent: 0 },
      ],
      grupSetara: [["P6", "P7"], ["P11", "P12"]],
      distraktor: [
        { id: "X1", teks: "tail <- tail.prev", alasan: "SLL tidak punya pointer prev." },
        { id: "X2", teks: "head <- temp", alasan: "head tidak berpindah, node lama tetap di depan." },
        { id: "X3", teks: "head.next <- null", alasan: "Memutus node kedua bikin sisa list hilang." },
        { id: "X4", teks: "size <- size + 1", alasan: "Penghapusan mengurangi size." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P9"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P4", "P9", "P12"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P4", "P6", "P7", "P9", "P11", "P12"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Ikuti persis urutan langkah yang baru saja kamu susun di tahap Identifikasi.",
        2: "Baris `head <- null` dan `tail <- null` ada di dalam cabang `JIKA head = tail`.",
        3: "Di cabang `SELAIN ITU`, cukup satu baris: `head <- head.next`.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public Node removeFirst() {
    if (isEmpty()) {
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
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [] } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: [42] } },
        { nama: "dua_elemen", tag: "normal", params: { elemenAwal: [5, 8] } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public Node removeFirst() {\n    if (isEmpty()) {\n        return null;\n    }\n    Node temp = head;\n    if (head == tail) {\n        head = null;\n        tail = null;\n    } else {\n        head = {{b:1}};\n    }\n    temp.next = null;\n    {{b:2}};\n    return temp;\n}`,
          isian: {
            "1": { jawaban: "head.next", petunjuk: "Node mana yang jadi pengganti head?" },
            "2": { jawaban: "size--", petunjuk: "Jumlah node berkurang satu." },
          },
        },
        1: {
          mode: "isian",
          template: `public Node removeFirst() {\n    if ({{b:1}}) {\n        return null;\n    }\n    Node temp = {{b:2}};\n    if (head == tail) {\n        head = null;\n        tail = {{b:3}};\n    } else {\n        head = {{b:4}};\n    }\n    temp.next = null;\n    size--;\n    return temp;\n}`,
          isian: {
            "1": { jawaban: "isEmpty()", petunjuk: "Panggil method pengecek list kosong." },
            "2": { jawaban: "head", petunjuk: "Node pertama yang akan dilepas." },
            "3": { jawaban: "null", petunjuk: "List jadi kosong total." },
            "4": { jawaban: "head.next", petunjuk: "Pindah ke node kedua." },
          },
        },
        2: {
          mode: "editor",
          template: `public Node removeFirst() {\n    if (isEmpty()) {\n        return null;\n    }\n    // @@EDIT_START\n    // simpan node pertama ke temp\n    Node temp = head;\n    if (head == tail) {\n        // kasus 1 node: kosongkan head dan tail\n        head = null;\n        \n    } else {\n        // geser head ke node berikutnya\n        \n    }\n    // @@EDIT_END\n    temp.next = null;\n    size--;\n    return temp;\n}`,
        },
        3: {
          mode: "editor",
          template: `public Node removeFirst() {\n    // @@EDIT_START\n    // 1. Jika list kosong, kembalikan null\n    // 2. Simpan head ke temp\n    // 3. Jika head == tail, set head dan tail = null\n    // 4. Selain itu, geser head ke head.next\n    // 5. Putus temp.next = null, kurangi size, return temp\n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public Node removeFirst() {\n    // @@EDIT_START\n    // Hapus node pertama dan kembalikan node tersebut (null jika kosong)\n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public Node removeFirst() {\n    // @@EDIT_START\n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Kotak pertama: head harus pindah ke node kedua.", 2: "Kotak kedua: kurangi size sebesar 1.", 3: "Isi dengan: head.next dan size--" },
        1: { 1: "Pakai isEmpty() buat cek kosong.", 2: "Kalau cuma 1 node, tail juga wajib jadi null." },
        2: { 1: "Lengkapi `tail = null;` di cabang if dan `head = head.next;` di cabang else." },
        3: { 1: "Ikuti komentar 1 sampai 5 secara berurutan." },
        4: { 1: "Ingat 3 kondisi: kosong, 1 node, dan banyak node." },
      },
      polaSalah: [
        { id: "npe_kosong", uji: "kosong", pesan: "Kodemu mengakses pointer saat list kosong. Tambahkan pengecekan `if (isEmpty()) return null;` di awal." },
        { id: "tail_tidak_null", uji: "satu_elemen", field: "tail", pesan: "Saat list tinggal 1 node lalu dihapus, `tail` masih menunjuk node lama. Set `tail = null;`!" },
        { id: "head_tidak_maju", uji: "dari_varian", field: "head", pesan: "Pointer `head` belum berpindah ke `head.next`." },
        { id: "size_tetap", field: "size", pesan: "Atribut `size` lupa dikurangi (`size--`)." },
        { id: "node_belum_lepas", field: "return_next", pesan: "Node yang dikembalikan masih nyambung ke list. Tambahkan `temp.next = null;`." },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-I5-K1",
          indikator: "I5",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kenapa removeFirst() di Singly Linked List tidak butuh loop untuk menelusuri list?",
          opsi: [
            { id: "a", teks: "Karena node pertama sudah langsung ditunjuk oleh head, jadi cukup O(1).", benar: true },
            { id: "b", teks: "Karena tail selalu menunjuk node pertama.", alasan: "tail menunjuk node paling akhir, bukan pertama." },
            { id: "c", teks: "Karena data di dalam list selalu terurut.", alasan: "Urutan nilai tidak menentukan letak head." },
          ],
        },
        {
          kode: "B-I2-K2",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kapan pointer tail ikut berubah saat removeFirst() dipanggil?",
          opsi: [
            { id: "a", teks: "Hanya saat list berisi tepat satu node (head == tail).", benar: true },
            { id: "b", teks: "Setiap kali removeFirst() dijalankan.", alasan: "Kalau list berisi 2 node atau lebih, tail tetap di belakang." },
            { id: "c", teks: "Tidak pernah berubah.", alasan: "Saat node terakhir sekaligus pertama dihapus, tail wajib jadi null." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          pilihanJamak: true,
          soal: "Kondisi input mana saja yang wajib ditangani removeFirst() supaya aman di semua kasus?",
          opsi: [
            { id: "a", teks: "List kosong (head == null)", benar: true },
            { id: "b", teks: "List berisi tepat satu node (head == tail)", benar: true },
            { id: "c", teks: "List berisi lebih dari satu node", benar: true },
            { id: "d", teks: "Indeks bernilai negatif", alasan: "removeFirst() tidak memakai parameter indeks." },
          ],
        },
        {
          kode: "B-I2-C2",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Apa tipe nilai kembalian removeFirst(), dan apa hasilnya jika list sedang kosong?",
          opsi: [
            { id: "a", teks: "Node; mengembalikan null jika list kosong.", benar: true },
            { id: "b", teks: "int; mengembalikan 0 jika kosong.", alasan: "Lihat signature: `public Node removeFirst()`." },
            { id: "c", teks: "boolean; mengembalikan false jika kosong.", alasan: "Method mengembalikan node yang dilepas, bukan boolean." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Perhatikan algoritma berikut. Di kasus mana algoritma ini menghasilkan keadaan list yang salah?",
          pseudocode: [
            "JIKA list kosong MAKA KEMBALIKAN null",
            "temp <- head",
            "head <- head.next",
            "temp.next <- null",
            "size <- size - 1",
            "KEMBALIKAN temp",
          ],
          opsi: [
            { id: "a", teks: "List kosong" },
            { id: "b", teks: "List berisi satu node", benar: true },
            { id: "c", teks: "List berisi banyak node" },
            { id: "d", teks: "Tidak ada, algoritma sudah benar" },
          ],
          alasanKunci: "Saat list 1 node dihapus, head jadi null tapi tail masih nyangkut menunjuk node lama.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Deklarasi variabel sementara mana yang pas untuk menyimpan node pertama sebelum head digeser?",
          opsi: [
            { id: "a", teks: "Node temp = head;", benar: true },
            { id: "b", teks: "int temp = head;", alasan: "head bertipe Node, bukan int." },
            { id: "c", teks: "Object temp = head.data;", alasan: "Method harus mengembalikan objek Node-nya, bukan cuma data." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-I9-MS1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana pada potongan kode removeFirst() ini yang punya kesalahan sintaks Java?",
          kodeBaris: [
            "public Node removeFirst() {",
            "    if (isEmpty()) return null;",
            "    Node temp = head",
            "    if (head == tail) { head = null; tail = null; }",
            "    else { head = head.next; }",
            "    temp.next = null; size--; return temp;",
            "}",
          ],
          barisKunci: 3,
          perbaikanKunci: "Node temp = head;",
          alasanKunci: "Baris 3 lupa tanda titik koma `;` setelah `head`.",
        },
        {
          kode: "B-I9-MS2",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana yang akan ditolak compiler Java pada kode ini?",
          kodeBaris: [
            "public Node removeFirst() {",
            "    if (isEmpty()) return null;",
            "    Node temp = head;",
            "    if (head == tail) { head = null; tail = null; }",
            "    else { head = head.nxt; }",
            "    temp.next = null; size--; return temp;",
            "}",
          ],
          barisKunci: 5,
          perbaikanKunci: "else { head = head.next; }",
          alasanKunci: "Baris 5 salah tulis `head.nxt` (seharusnya `head.next`).",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-I10-ML1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode ini lolos kompilasi, tapi gagal pada kasus 1 node karena tail tidak ikut kosong. Baris mana yang bermasalah?",
          kodeBaris: [
            "public Node removeFirst() {",
            "    if (isEmpty()) return null;",
            "    Node temp = head;",
            "    if (head == tail) { head = null; }",
            "    else { head = head.next; }",
            "    temp.next = null; size--; return temp;",
            "}",
          ],
          barisKunci: 4,
          perbaikanKunci: "if (head == tail) { head = null; tail = null; }",
          alasanKunci: "Baris 4 lupa mengosongkan `tail = null;` ketika list hanya berisi 1 node.",
        },
      ],
    },
  },

  "OP-SLL-REMOVE-LAST": {
    kode: "OP-SLL-REMOVE-LAST",
    namaTampil: "Hapus Belakang (removeLast)",
    signature: "public Node removeLast()",
    renderer: "singly-list",
    tagKasus: ["normal", "kosong", "satu_elemen", "dua_elemen"],
    konsep: {
      isiMd: `### Melepas Node Paling Belakang (removeLast)

Beda dengan \`removeFirst()\` yang instan O(1), menghapus node terakhir di Singly Linked List butuh usaha ekstra. Kenapa? Karena SLL cuma punya panah maju (\`next\`), tidak punya panah mundur!

Jadi untuk memutus \`tail\`, kita harus jalan dari \`head\` pakai pointer \`current\` sampai berhenti **tepat di satu node sebelum \`tail\`** (\`while (current.next != tail)\`).

Setelah ketemu:
1. Putus panah \`current.next = null;\`
2. Geser \`tail = current;\`
3. Kurangi \`size--;\` lalu kembalikan \`temp\` (tail lama).`,
      ringkasanMd:
        "Cek kosong -> simpan `temp = tail` -> jika 1 node kosongkan `head` & `tail` -> selain itu cari `current` dengan `current.next == tail`, set `current.next = null` & `tail = current` -> `size--` -> return `temp`.",
      definisiMd: "removeLast(): mencari node sebelum tail lalu melepas tail dalam O(n).",
    },
    identifikasi: {
      langkah: [
        { id: "L1", teks: ["Cek apakah list kosong. Jika kosong, kembalikan null."], teksRingkas: "Tangani list kosong." },
        { id: "L2", teks: ["Simpan node tail ke variabel sementara temp."], teksRingkas: "Simpan tail ke temp." },
        { id: "L3", teks: ["Jika list cuma 1 node (head == tail), kosongkan head dan tail jadi null."], teksRingkas: "Tangani kasus 1 node." },
        { id: "L4", teks: ["Selain itu, telusuri dari head dengan current sampai current.next == tail."], teksRingkas: "Cari node sebelum tail." },
        { id: "L5", teks: ["Putus sambungan dengan current.next = null lalu geser tail = current."], teksRingkas: "Putus & geser tail." },
        { id: "L6", teks: ["Kurangi size sebesar 1 dan kembalikan temp."], teksRingkas: "Kurangi size & return temp." },
      ],
      grupSetara: [],
      distraktor: [
        { id: "D1", teks: "Langsung tulis tail = tail.prev.", alasan: "Singly Linked List tidak punya pointer prev." },
        { id: "D2", teks: "Geser head ke head.next.", alasan: "Itu untuk hapus depan, bukan hapus belakang." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L4"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L3", "L4"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L2", "L4", "L5"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Ingat: SLL tidak bisa mundur langsung dari tail.",
        2: "Berhenti tepat saat `current.next == tail`, baru putus sambungannya.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA list kosong MAKA KEMBALIKAN null", teksRingkas: "JIKA list kosong MAKA KEMBALIKAN null", indent: 0 },
        { id: "P2", teks: "temp <- tail", teksRingkas: "temp <- tail", indent: 0 },
        { id: "P3", teks: "JIKA head = tail MAKA", teksRingkas: "JIKA head = tail MAKA", indent: 0, struktur: true },
        { id: "P4", teks: "head <- null; tail <- null", teksRingkas: "head <- null; tail <- null", indent: 1 },
        { id: "P5", teks: "SELAIN ITU", teksRingkas: "SELAIN ITU", indent: 0, struktur: true },
        { id: "P6", teks: "current <- head", teksRingkas: "current <- head", indent: 1 },
        { id: "P7", teks: "SELAMA current.next != tail LAKUKAN current <- current.next", teksRingkas: "SELAMA current.next != tail LAKUKAN current <- current.next", indent: 1 },
        { id: "P8", teks: "current.next <- null; tail <- current", teksRingkas: "current.next <- null; tail <- current", indent: 1 },
        { id: "P9", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P10", teks: "size <- size - 1; KEMBALIKAN temp", teksRingkas: "size <- size - 1; KEMBALIKAN temp", indent: 0 },
      ],
      grupSetara: [],
      distraktor: [
        { id: "X1", teks: "tail <- tail.next", alasan: "tail.next selalu bernilai null." },
        { id: "X2", teks: "head <- null", alasan: "head hanya di-null-kan saat list tinggal 1 node." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P7"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P7", "P8"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P6", "P7", "P8"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 2, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Di cabang SELAIN ITU, cari node tepat sebelum tail memakai loop SELAMA.",
        2: "Setelah loop berhenti, putus `current.next <- null` lalu pindahkan `tail <- current`.",
      },
    },
    java: {
      namaBerkas: "SinglyLinkedList.java",
      kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE_JAVA }],
      solusiReferensi: `public Node removeLast() {
    if (isEmpty()) {
        return null;
    }
    Node temp = tail;
    if (head == tail) {
        head = null;
        tail = null;
    } else {
        Node current = head;
        while (current.next != tail) {
            current = current.next;
        }
        current.next = null;
        tail = current;
    }
    size--;
    return temp;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [] } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: [77] } },
        { nama: "dua_elemen", tag: "dua_elemen", params: { elemenAwal: [10, 20] } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public Node removeLast() {\n    if (isEmpty()) {\n        return null;\n    }\n    Node temp = tail;\n    if (head == tail) {\n        head = null;\n        tail = null;\n    } else {\n        Node current = head;\n        while (current.next != {{b:1}}) {\n            current = current.next;\n        }\n        current.next = null;\n        tail = {{b:2}};\n    }\n    size--;\n    return temp;\n}`,
          isian: {
            "1": { jawaban: "tail", petunjuk: "Loop berhenti tepat sebelum pointer apa?" },
            "2": { jawaban: "current", petunjuk: "Node mana yang sekarang jadi tail baru?" },
          },
        },
        1: {
          mode: "isian",
          template: `public Node removeLast() {\n    if (isEmpty()) return null;\n    Node temp = {{b:1}};\n    if (head == tail) {\n        head = null;\n        tail = null;\n    } else {\n        Node current = head;\n        while ({{b:2}} != tail) {\n            current = current.next;\n        }\n        current.next = {{b:3}};\n        tail = current;\n    }\n    size--;\n    return temp;\n}`,
          isian: {
            "1": { jawaban: "tail", petunjuk: "Node belakang yang mau dilepas." },
            "2": { jawaban: "current.next", petunjuk: "Syarat berhenti satu langkah sebelum tail." },
            "3": { jawaban: "null", petunjuk: "Putus sambungan ke node terakhir lama." },
          },
        },
        2: {
          mode: "editor",
          template: `public Node removeLast() {\n    if (isEmpty()) return null;\n    Node temp = tail;\n    // @@EDIT_START\n    if (head == tail) {\n        head = null;\n        tail = null;\n    } else {\n        // cari node sebelum tail, putus next-nya, lalu pindah tail\n        \n    }\n    // @@EDIT_END\n    size--;\n    return temp;\n}`,
        },
        3: {
          mode: "editor",
          template: `public Node removeLast() {\n    // @@EDIT_START\n    // 1. Cek kosong\n    // 2. Simpan tail ke temp\n    // 3. Tangani 1 node vs banyak node (cari node sebelum tail)\n    // 4. size-- dan return temp\n    // @@EDIT_END\n}`,
        },
        4: {
          mode: "editor",
          template: `public Node removeLast() {\n    // @@EDIT_START\n    // Hapus dan kembalikan node paling akhir\n    // @@EDIT_END\n}`,
        },
        5: {
          mode: "editor",
          template: `public Node removeLast() {\n    // @@EDIT_START\n    // @@EDIT_END\n}`,
        },
      },
      hint: {
        0: { 1: "Loop berhenti saat `current.next == tail`.", 2: "Setelah putus, `tail` pindah ke `current`." },
        1: { 1: "Simpan `tail` ke `temp` dulu sebelum mengubah apa pun." },
        2: { 1: "Pakai `while (current.next != tail) { current = current.next; }`." },
        3: { 1: "Pastikan `current.next = null;` ditulis supaya node lama benar-benar lepas." },
        4: { 1: "Perhatikan kasus 1 node dan 2 node." },
      },
      polaSalah: [
        { id: "tail_belum_pindah", field: "tail", pesan: "Pointer `tail` belum dipindahkan ke node sebelumnya (`current`)." },
        { id: "node_lama_masih_nyambung", field: "state", pesan: "Node lama masih terbaca dari head. Pastikan `current.next = null;` sudah ditulis." },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-RL-I5-1",
          indikator: "I5",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Kenapa removeLast() pada Singly Linked List butuh waktu O(n), padahal kita sudah punya pointer tail?",
          opsi: [
            { id: "a", teks: "Karena SLL tidak punya pointer prev, sehingga kita tetap harus jalan dari head untuk menemukan node sebelum tail.", benar: true },
            { id: "b", teks: "Karena tail tidak bisa diakses langsung di Java.", alasan: "tail bisa diakses, tapi dari tail kita tidak bisa mundur ke node sebelumnya." },
            { id: "c", teks: "Karena semua node harus disalin ke array baru.", alasan: "Linked List tidak menyalin node ke array." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-RL-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Pada list berisi 2 node (`[A, B]`), setelah removeLast() selesai, siapa yang ditunjuk head dan tail?",
          opsi: [
            { id: "a", teks: "head dan tail sama-sama menunjuk node A.", benar: true },
            { id: "b", teks: "head di A, tail jadi null.", alasan: "List masih punya 1 node (A), jadi tail harus menunjuk A juga." },
            { id: "c", teks: "head dan tail sama-sama null.", alasan: "Itu hanya terjadi kalau awalnya cuma ada 1 node." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-RL-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Kalau kita langsung menulis `while (current.next != tail)` tanpa mengecek kasus `head == tail` lebih dulu, apa yang terjadi saat list cuma punya 1 node?",
          pseudocode: ["current <- head", "SELAMA current.next != tail LAKUKAN current <- current.next"],
          opsi: [
            { id: "a", teks: "current.next bernilai null (bukan tail), lalu loop lanjut ke null dan memicu NullPointerException.", benar: true },
            { id: "b", teks: "Loop langsung berhenti dengan aman.", alasan: "Karena current.next == null != tail, syarat while malah bernilai true." },
            { id: "c", teks: "size otomatis jadi 0.", alasan: "Program keburu crash sebelum mencapai size--." },
          ],
          alasanKunci: "Pada 1 node, `current.next` adalah `null` (tidak sama dengan `tail`), sehingga `current` jadi `null` dan putaran berikutnya crash.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-RL-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Dua variabel lokal bertipe `Node` yang paling sering dipakai di dalam removeLast() adalah...",
          opsi: [
            { id: "a", teks: "`Node temp = tail;` dan `Node current = head;`", benar: true },
            { id: "b", teks: "`int temp = tail;` dan `String current = head;`", alasan: "Keduanya harus bertipe `Node`." },
            { id: "c", teks: "`Node temp = null;` tanpa `current`", alasan: "Kita butuh `current` untuk mencari node sebelum `tail`." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-RL-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana pada kode removeLast() ini yang memiliki kesalahan sintaks?",
          kodeBaris: [
            "public Node removeLast() {",
            "    if (isEmpty()) return null;",
            "    Node temp = tail;",
            "    if (head == tail) { head = null; tail = null; }",
            "    else {",
            "        Node current = head;",
            "        while (current.next != tail) current = current.next;",
            "        current.next = null",
            "        tail = current;",
            "    }",
            "    size--; return temp;",
            "}",
          ],
          barisKunci: 8,
          perbaikanKunci: "current.next = null;",
          alasanKunci: "Baris 8 kurang titik koma `;` di akhir baris.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-RL-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode ini lolos kompilasi, tapi saat diuji node lama masih nempel di list. Baris mana yang keliru?",
          kodeBaris: [
            "public Node removeLast() {",
            "    if (isEmpty()) return null;",
            "    Node temp = tail;",
            "    if (head == tail) { head = null; tail = null; }",
            "    else {",
            "        Node current = head;",
            "        while (current.next != tail) current = current.next;",
            "        tail = current;",
            "    }",
            "    size--; return temp;",
            "}",
          ],
          barisKunci: 8,
          perbaikanKunci: "current.next = null; tail = current;",
          alasanKunci: "Lupa memutus `current.next = null;` sebelum atau sesudah menggeser `tail`.",
        },
      ],
    },
  },

  "OP-STKA-PUSH": {
    kode: "OP-STKA-PUSH",
    namaTampil: "Dorong Elemen (push)",
    signature: "public boolean push(Object item)",
    renderer: "stack-array",
    tagKasus: ["normal", "kosong", "penuh"],
    konsep: {
      isiMd: `### Menaruh Data di Paling Atas Stack (push)

Stack bekerja dengan aturan **LIFO** (Last In, First Out): yang masuk paling terakhir, keluar paling duluan. Bayangkan tumpukan buku di meja.

Pada Stack berbasis array, kita pakai indeks \`top\` untuk menandai posisi elemen teratas:
- Saat tumpukan kosong, \`top = -1\`.
- Saat penuh, \`top == data.length - 1\`.
- Untuk \`push(item)\`: cek dulu apakah penuh. Kalau penuh, balas \`false\`. Kalau masih muat, naikkan \`top++\`, simpan \`data[top] = item;\`, lalu balas \`true\`.`,
      ringkasanMd:
        "Cek `isFull()` -> jika penuh return `false`. Selain itu `top++`, `data[top] = item`, return `true`.",
      definisiMd: "push(Object item): menambah elemen di posisi teratas array stack; O(1).",
    },
    identifikasi: {
      langkah: [
        { id: "L1", teks: ["Cek apakah stack sudah penuh (top == data.length - 1). Jika penuh, kembalikan false."], teksRingkas: "Cek penuh -> false." },
        { id: "L2", teks: ["Naikkan indeks top sebanyak 1."], teksRingkas: "Naikkan top." },
        { id: "L3", teks: ["Simpan item baru ke dalam array data pada indeks top."], teksRingkas: "Simpan data[top] = item." },
        { id: "L4", teks: ["Kembalikan true sebagai tanda berhasil."], teksRingkas: "Kembalikan true." },
      ],
      grupSetara: [],
      distraktor: [
        { id: "D1", teks: "Simpan item di indeks 0 lalu geser semua elemen lain.", alasan: "Stack bekerja di ujung `top` (O(1)), tidak menggeser dari indeks 0." },
        { id: "D2", teks: "Turunkan indeks top sebanyak 1.", alasan: "Menurunkan top dilakukan saat pop(), bukan push()." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L2"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L2", "L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L2", "L3"], jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 2, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: {
        1: "Pastikan tidak menimpa batas array (overflow) dengan mengecek penuh dulu.",
        2: "Naikkan `top` dulu baru isi `data[top]`, karena saat kosong `top` bernilai -1.",
      },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA top = panjang(data) - 1 MAKA", teksRingkas: "JIKA top = panjang(data) - 1 MAKA", indent: 0, struktur: true },
        { id: "P2", teks: "KEMBALIKAN false", teksRingkas: "KEMBALIKAN false", indent: 1 },
        { id: "P3", teks: "AKHIR JIKA", teksRingkas: "AKHIR JIKA", indent: 0, struktur: true },
        { id: "P4", teks: "top <- top + 1", teksRingkas: "top <- top + 1", indent: 0 },
        { id: "P5", teks: "data[top] <- item", teksRingkas: "data[top] <- item", indent: 0 },
        { id: "P6", teks: "KEMBALIKAN true", teksRingkas: "KEMBALIKAN true", indent: 0 },
      ],
      grupSetara: [],
      distraktor: [
        { id: "X1", teks: "top <- top - 1", alasan: "push menambah elemen, jadi top harus naik." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P5"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P4", "P5"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P4", "P5"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: {
        1: "Jangan lupa cek penuh sebelum menaikkan top.",
      },
    },
    java: {
      namaBerkas: "ArrayStack.java",
      kelasPendukung: [],
      solusiReferensi: `public boolean push(Object item) {
    if (isFull()) {
        return false;
    }
    top++;
    data[top] = item;
    return true;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [], nilaiBaru: "Buku 1", kapasitas: 4 } },
        { nama: "penuh", tag: "penuh", params: { elemenAwal: ["A", "B", "C"], nilaiBaru: "D", kapasitas: 3 } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public boolean push(Object item) {\n    if (isFull()) {\n        return false;\n    }\n    {{b:1}};\n    data[top] = {{b:2}};\n    return true;\n}`,
          isian: {
            "1": { jawaban: "top++", petunjuk: "Naikkan posisi teratas." },
            "2": { jawaban: "item", petunjuk: "Parameter yang mau dimasukkan." },
          },
        },
        1: {
          mode: "isian",
          template: `public boolean push(Object item) {\n    if ({{b:1}}) return false;\n    top++;\n    data[{{b:2}}] = item;\n    return {{b:3}};\n}`,
          isian: {
            "1": { jawaban: "isFull()", petunjuk: "Cek apakah array sudah penuh." },
            "2": { jawaban: "top", petunjuk: "Indeks teratas stack." },
            "3": { jawaban: "true", petunjuk: "Tanda push sukses." },
          },
        },
        2: { mode: "editor", template: `public boolean push(Object item) {\n    // @@EDIT_START\n    if (isFull()) return false;\n    // naikkan top, simpan item, return true\n    // @@EDIT_END\n}` },
        3: { mode: "editor", template: `public boolean push(Object item) {\n    // @@EDIT_START\n    // 1. Cek penuh\n    // 2. top++ dan simpan item\n    // 3. return true\n    // @@EDIT_END\n}` },
        4: { mode: "editor", template: `public boolean push(Object item) {\n    // @@EDIT_START\n    // @@EDIT_END\n}` },
        5: { mode: "editor", template: `public boolean push(Object item) {\n    // @@EDIT_START\n    // @@EDIT_END\n}` },
      },
      hint: {
        0: { 1: "Naikkan `top++` lalu isi `data[top] = item;`." },
        1: { 1: "Panggil `isFull()` di awal." },
        2: { 1: "Jangan menulis `data[top] = item;` sebelum `top++`." },
      },
      polaSalah: [
        { id: "overflow", uji: "penuh", pesan: "Stack sudah penuh tapi tidak ditolak dengan `if (isFull()) return false;`." },
      ],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-STPU-I2-1",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Saat Stack berbasis array baru dibuat dan masih kosong, berapa nilai awal indeks `top`?",
          opsi: [
            { id: "a", teks: "-1, sehingga elemen pertama akan masuk ke indeks 0 saat top++.", benar: true },
            { id: "b", teks: "0, padahal indeks 0 belum berisi apa-apa.", alasan: "Kalau top = 0 saat kosong, sulit membedakan stack kosong dan stack berisi 1 elemen di indeks 0." },
            { id: "c", teks: "data.length", alasan: "Itu di luar batas indeks array." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-STPU-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Jika kapasitas stack adalah 3 dan `top` sekarang bernilai 2, apa yang harus dilakukan push()?",
          opsi: [
            { id: "a", teks: "Menolak penambahan dan mengembalikan false karena stack penuh.", benar: true },
            { id: "b", teks: "Menaruh data di indeks 3.", alasan: "Array berkapasitas 3 hanya punya indeks 0, 1, dan 2." },
            { id: "c", teks: "Menimpa indeks 0.", alasan: "Stack tidak boleh diam-diam menimpa elemen paling bawah." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-STPU-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Apa akibatnya jika `data[top] = item;` ditulis SEBELUM `top++` ketika stack masih kosong (`top = -1`)?",
          pseudocode: ["data[top] <- item", "top <- top + 1"],
          opsi: [
            { id: "a", teks: "Terjadi error indeks -1 (ArrayIndexOutOfBoundsException).", benar: true },
            { id: "b", teks: "Item masuk ke indeks 0 dengan aman.", alasan: "Saat top = -1, akses data[-1] langsung gagal." },
          ],
          alasanKunci: "Indeks -1 tidak valid pada array Java.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-STPU-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Atribut `top` pada ArrayStack bertipe data apa?",
          opsi: [
            { id: "a", teks: "int, karena menyimpan nomor indeks array.", benar: true },
            { id: "b", teks: "Node", alasan: "ArrayStack memakai array dan indeks angka, bukan Node." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-STPU-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Cari baris yang kurang titik koma pada kode push() berikut.",
          kodeBaris: [
            "public boolean push(Object item) {",
            "    if (isFull()) return false;",
            "    top++;",
            "    data[top] = item",
            "    return true;",
            "}",
          ],
          barisKunci: 4,
          perbaikanKunci: "data[top] = item;",
          alasanKunci: "Baris 4 kurang tanda `;`.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-STPU-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Baris mana yang bikin elemen teratas sebelumnya malah ketimpa?",
          kodeBaris: [
            "public boolean push(Object item) {",
            "    if (isFull()) return false;",
            "    data[top] = item;",
            "    top++;",
            "    return true;",
            "}",
          ],
          barisKunci: 3,
          perbaikanKunci: "top++; data[top] = item;",
          alasanKunci: "`top++` harus dilakukan lebih dulu sebelum mengisi `data[top]`.",
        },
      ],
    },
  },

  "OP-STKA-POP": {
    kode: "OP-STKA-POP",
    namaTampil: "Ambil Elemen Teratas (pop)",
    signature: "public Object pop()",
    renderer: "stack-array",
    tagKasus: ["normal", "kosong", "satu_elemen"],
    konsep: {
      isiMd: `### Mengambil Elemen Paling Atas Stack (pop)

Kalau \`push()\` menaruh di atas, \`pop()\` mengambil dan melepas elemen yang paling atas (persis kayak fitur Undo).

Langkah aman \`pop()\`:
1. Cek dulu apakah stack kosong (\`isEmpty()\` / \`top == -1\`). Kalau kosong, langsung kembalikan \`null\`.
2. Simpan dulu \`Object hasil = data[top];\`.
3. Kosongkan slot \`data[top] = null;\`, turunkan \`top--;\`, lalu kembalikan \`hasil\`.`,
      ringkasanMd:
        "Jika `isEmpty()` return `null`. Simpan `data[top]`, kosongkan slotnya jadi `null`, turunkan `top--`, lalu return hasilnya.",
      definisiMd: "pop(): mengambil dan menghapus elemen pada indeks top dalam O(1).",
    },
    identifikasi: {
      langkah: [
        { id: "L1", teks: ["Cek apakah stack kosong (top == -1). Jika kosong, kembalikan null."], teksRingkas: "Cek kosong -> null." },
        { id: "L2", teks: ["Simpan data[top] ke variabel sementara hasil."], teksRingkas: "Simpan data[top]." },
        { id: "L3", teks: ["Kosongkan slot data[top] menjadi null dan turunkan top sebesar 1."], teksRingkas: "Kosongkan slot & top--." },
        { id: "L4", teks: ["Kembalikan variabel hasil."], teksRingkas: "Return hasil." },
      ],
      grupSetara: [],
      distraktor: [
        { id: "D1", teks: "Naikkan top sebesar 1 sebelum mengambil data.", alasan: "pop() mengurangi jumlah elemen, jadi top harus turun." },
      ],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        1: { mode: "isi_slot", kosong: ["L2", "L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        2: { mode: "isi_slot", kosong: ["L1", "L2", "L3"], jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        3: { mode: "susun_semua", jumlahDistraktor: 1, nomorPosisi: true, redaksi: "lengkap" },
        4: { mode: "susun_semua", jumlahDistraktor: 1, nomorPosisi: true, redaksi: "ringkas" },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", nomorPosisi: false, redaksi: "ringkas" },
      },
      hint: { 1: "Simpan dulu nilai di `data[top]` sebelum `top` diturunkan." },
    },
    pseudocode: {
      blok: [
        { id: "P1", teks: "JIKA top = -1 MAKA KEMBALIKAN null", teksRingkas: "JIKA top = -1 MAKA KEMBALIKAN null", indent: 0 },
        { id: "P2", teks: "hasil <- data[top]", teksRingkas: "hasil <- data[top]", indent: 0 },
        { id: "P3", teks: "data[top] <- null", teksRingkas: "data[top] <- null", indent: 0 },
        { id: "P4", teks: "top <- top - 1", teksRingkas: "top <- top - 1", indent: 0 },
        { id: "P5", teks: "KEMBALIKAN hasil", teksRingkas: "KEMBALIKAN hasil", indent: 0 },
      ],
      grupSetara: [],
      distraktor: [{ id: "X1", teks: "top <- top + 1", alasan: "pop menurunkan top." }],
      perLevel: {
        0: { mode: "isi_slot", kosong: ["P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        1: { mode: "isi_slot", kosong: ["P3", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        2: { mode: "isi_slot", kosong: ["P2", "P3", "P4"], jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        3: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: true, indentasiTersedia: true },
        4: { mode: "susun_semua", jumlahDistraktor: 1, strukturTersedia: false, indentasiTersedia: true },
        5: { mode: "susun_semua", jumlahDistraktor: "semua", strukturTersedia: false, indentasiTersedia: false },
      },
      hint: { 1: "Ambil dulu `data[top]`, baru kosongkan dan turunkan `top`." },
    },
    java: {
      namaBerkas: "ArrayStack.java",
      kelasPendukung: [],
      solusiReferensi: `public Object pop() {
    if (isEmpty()) {
        return null;
    }
    Object hasil = data[top];
    data[top] = null;
    top--;
    return hasil;
}`,
      ujiTetap: [
        { nama: "kosong", tag: "kosong", params: { elemenAwal: [], kapasitas: 4 } },
        { nama: "satu_elemen", tag: "satu_elemen", params: { elemenAwal: ["X"], kapasitas: 4 } },
      ],
      perLevel: {
        0: {
          mode: "isian",
          template: `public Object pop() {\n    if (isEmpty()) return null;\n    Object hasil = data[{{b:1}}];\n    data[top] = null;\n    {{b:2}};\n    return hasil;\n}`,
          isian: {
            "1": { jawaban: "top", petunjuk: "Indeks elemen paling atas." },
            "2": { jawaban: "top--", petunjuk: "Turunkan indeks top." },
          },
        },
        1: {
          mode: "isian",
          template: `public Object pop() {\n    if ({{b:1}}) return null;\n    Object hasil = {{b:2}};\n    data[top] = null;\n    top--;\n    return {{b:3}};\n}`,
          isian: {
            "1": { jawaban: "isEmpty()", petunjuk: "Cek kosong." },
            "2": { jawaban: "data[top]", petunjuk: "Ambil elemen paling atas." },
            "3": { jawaban: "hasil", petunjuk: "Kembalikan nilai yang diambil." },
          },
        },
        2: { mode: "editor", template: `public Object pop() {\n    // @@EDIT_START\n    if (isEmpty()) return null;\n    // simpan data[top], null-kan slot, top--, return hasil\n    // @@EDIT_END\n}` },
        3: { mode: "editor", template: `public Object pop() {\n    // @@EDIT_START\n    // @@EDIT_END\n}` },
        4: { mode: "editor", template: `public Object pop() {\n    // @@EDIT_START\n    // @@EDIT_END\n}` },
        5: { mode: "editor", template: `public Object pop() {\n    // @@EDIT_START\n    // @@EDIT_END\n}` },
      },
      hint: { 0: { 1: "Ambil dari `data[top]` lalu `top--`." } },
      polaSalah: [{ id: "top_tidak_turun", field: "top", pesan: "Indeks `top` lupa diturunkan dengan `top--`." }],
    },
    asesmen: {
      cekKonsep: [
        {
          kode: "B-STPO-I2-1",
          indikator: "I2",
          tahapan: 1,
          jenis: "cek_konsep",
          levelMin: 0,
          levelMax: 5,
          soal: "Jika Stack berisi satu elemen di indeks 0 lalu dipanggil pop(), berapa nilai `top` sesudahnya?",
          opsi: [
            { id: "a", teks: "-1 (menandakan stack kembali kosong).", benar: true },
            { id: "b", teks: "0", alasan: "0 berarti masih ada 1 elemen di indeks 0." },
          ],
        },
      ],
      komponenIO: [
        {
          kode: "B-STPO-I2-C1",
          indikator: "I2",
          tahapan: 3,
          jenis: "komponen_io",
          levelMin: 0,
          levelMax: 5,
          soal: "Apa yang dikembalikan pop() saat stack sedang kosong?",
          opsi: [
            { id: "a", teks: "null, tanpa mengubah nilai top.", benar: true },
            { id: "b", teks: "-1", alasan: "Method bertipe Object, bukan int." },
          ],
        },
      ],
      evaluasiAlgoritma: [
        {
          kode: "B-STPO-I5-E1",
          indikator: "I5",
          tahapan: 5,
          jenis: "evaluasi_algoritma",
          levelMin: 2,
          levelMax: 5,
          soal: "Apa kesalahan jika `top--` dijalankan dulu sebelum membaca `hasil = data[top]`?",
          pseudocode: ["top <- top - 1", "hasil <- data[top]", "KEMBALIKAN hasil"],
          opsi: [
            { id: "a", teks: "Yang terambil malah elemen di bawahnya (dan error saat cuma 1 elemen karena top jadi -1).", benar: true },
            { id: "b", teks: "Tidak ada masalah.", alasan: "Urutan pengurangan top sangat menentukan elemen mana yang dibaca." },
          ],
          alasanKunci: "Elemen yang seharusnya diambil sudah terlewat karena `top` keburu turun.",
        },
      ],
      variabelTipe: [
        {
          kode: "B-STPO-I6-V1",
          indikator: "I6",
          tahapan: 6,
          jenis: "variabel_tipe",
          levelMin: 0,
          levelMax: 5,
          soal: "Deklarasi variabel lokal yang pas untuk menampung elemen yang di-pop sebelum slot dikosongkan adalah...",
          opsi: [
            { id: "a", teks: "Object hasil = data[top];", benar: true },
            { id: "b", teks: "int hasil = top;", alasan: "Yang dikembalikan adalah isi data di array, bukan indeksnya." },
          ],
        },
      ],
      mutasiSintaks: [
        {
          kode: "B-STPO-I9-1",
          indikator: "I9",
          tahapan: 6,
          jenis: "cari_error_sintaks",
          levelMin: 0,
          levelMax: 5,
          soal: "Temukan baris yang punya kesalahan sintaks pada pop() berikut.",
          kodeBaris: [
            "public Object pop() {",
            "    if (isEmpty()) return null;",
            "    Object hasil = data[top];",
            "    data[top] = null;",
            "    top--",
            "    return hasil;",
            "}",
          ],
          barisKunci: 5,
          perbaikanKunci: "top--;",
          alasanKunci: "Baris 5 lupa titik koma `;`.",
        },
      ],
      mutasiLogika: [
        {
          kode: "B-STPO-I10-1",
          indikator: "I10",
          tahapan: 6,
          jenis: "cari_error_logika",
          levelMin: 0,
          levelMax: 5,
          soal: "Kode berikut selalu mengembalikan null walau stack ada isinya. Baris mana yang terbalik?",
          kodeBaris: [
            "public Object pop() {",
            "    if (isEmpty()) return null;",
            "    data[top] = null;",
            "    Object hasil = data[top];",
            "    top--;",
            "    return hasil;",
            "}",
          ],
          barisKunci: 3,
          perbaikanKunci: "Object hasil = data[top]; data[top] = null;",
          alasanKunci: "Slot `data[top]` di-null-kan dulu sebelum nilainya disimpan ke `hasil`.",
        },
      ],
    },
  },
};

export function ambilKontenOperasi(kodeOperasi: string): KontenOperasiLengkap | null {
  return KATALOG_OPERASI[kodeOperasi] ?? null;
}

export function ambilDaftarOperasiSiapMain(): string[] {
  return Object.keys(KATALOG_OPERASI);
}
