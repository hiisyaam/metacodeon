import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_BT: DefinisiJalurTopik = {
  kode: "TP-BT",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 1,
  nama: "Binary Tree",
  deskripsi:
    "Struktur pohon hierarkis di mana tiap simpul memiliki maksimal dua anak (left dan right), lengkap dengan traversal Preorder, Inorder, dan Postorder.",
  prasyaratDisarankan: [],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class TreeNode {
  int key;
  TreeNode left;
  TreeNode right;
  TreeNode(int key) { this.key = key; }
}`,
  pengantarMateri:
    "Binary Tree menyusun data secara bercabang dari satu root. Latih 4 operasi inti (indeks array dan 3 jenis traversal rekursif) lalu tuntaskan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-BT-REPR",
      urutan: 1,
      nama: "Indeks Array: 2i+1 & 2i+2",
      signature: "public int anakKiri(int i)",
      ringkasan: "Menghitung posisi anak kiri, anak kanan, dan parent pada representasi array 0-based.",
      penjelasanKonsep:
        "Binary Tree bisa disimpan dalam array mulai indeks 0 (root). Untuk node di indeks i: anak kirinya berada di 2*i + 1, anak kanannya di 2*i + 2, dan induknya (untuk i > 0) berada di (i - 1) / 2.",
      poinPenting: [
        "Root selalu berada di indeks 0.",
        "Anak kiri = 2 * i + 1; anak kanan = 2 * i + 2.",
        "Induk (parent) = (i - 1) / 2 (pembagian bulat).",
      ],
      contohKodeJava: `public int anakKiri(int i) { return 2 * i + 1; }
public int anakKanan(int i) { return 2 * i + 2; }
public int parent(int i) { return (i - 1) / 2; }`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { arrayTampil: [10, 5, 15, 3, 7], keterangan: "Indeks 1 (nilai 5) punya anak kiri di 2(1)+1 = 3 (nilai 3) dan anak kanan di 4 (nilai 7)." }),
          sorotan: ["t1", "t3", "t4"],
          kodeTerkait: "anakKiri(1) = 3; anakKanan(1) = 4;",
          narasi: "Simpul 5 berada di indeks 1; anak kirinya 3 di indeks 3, anak kanannya 7 di indeks 4.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-R-1",
          indikator: "I4",
          pertanyaan: "Pada array Binary Tree 0-based [10, 5, 15, 3, 7], berapa indeks anak kanan dari simpul di indeks 1?",
          opsi: [
            { id: "a", teks: "4 (bernilai 7)", benar: true, alasan: "Benar! 2 * 1 + 2 = 4." },
            { id: "b", teks: "3 (bernilai 3)", alasan: "Indeks 3 adalah anak kiri (2*1 + 1)." },
            { id: "c", teks: "2 (bernilai 15)", alasan: "Indeks 2 adalah saudara dari indeks 1." },
          ],
          petunjuk: "Pakai rumus 2 * i + 2.",
        },
        {
          id: "BT-R-2",
          indikator: "I2",
          pertanyaan: "Berapa jumlah maksimal anak yang dimiliki satu simpul pada Binary Tree?",
          opsi: [
            { id: "a", teks: "2 (left dan right)", benar: true, alasan: "Tepat! Biner berarti maksimal dua." },
            { id: "b", teks: "3", alasan: "Maksimal dua anak." },
            { id: "c", teks: "Tidak terbatas", alasan: "Itu General Tree, bukan Binary Tree." },
          ],
          petunjuk: "Ingat arti kata Binary.",
        },
        {
          id: "BT-R-3",
          indikator: "I1",
          pertanyaan: "Induk (parent) dari simpul yang berada di indeks 4 adalah indeks...",
          opsi: [
            { id: "a", teks: "1", benar: true, alasan: "Benar! (4 - 1) / 2 = 3 / 2 = 1." },
            { id: "b", teks: "2", alasan: "Cek lagi pembagian bulat (4 - 1) / 2." },
            { id: "c", teks: "0", alasan: "Indeks 0 adalah kakek (root)." },
          ],
          petunjuk: "Gunakan pembagian bulat (i - 1) / 2.",
        },
      ],
    },
    {
      kode: "OP-BT-PREORDER",
      urutan: 2,
      nama: "preorder(TreeNode node)",
      signature: "public void preorder(TreeNode node)",
      ringkasan: "Menelusuri pohon dengan urutan: Kunjungi Root -> Subtree Kiri -> Subtree Kanan.",
      penjelasanKonsep:
        "Kata 'Pre' berarti Root dikunjungi lebih dulu (sebelum anak-anaknya). Base case rekursi adalah if (node == null) return;. Setelah cetak node.key, panggil preorder(node.left) lalu preorder(node.right).",
      poinPenting: [
        "Urutan Preorder: Root -> Kiri -> Kanan.",
        "Base case wajib: if (node == null) return;.",
      ],
      contohKodeJava: `public void preorder(TreeNode node) {
  if (node == null) return;
  System.out.print(node.key + " ");
  preorder(node.left);
  preorder(node.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [10, 5, 3] }),
          sorotan: ["t0", "t1", "t3"],
          kodeTerkait: "cetak(10) -> cetak(5) -> cetak(3)",
          narasi: "Mulai dari root 10, turun ke subtree kiri (5 lalu 3).",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
          sorotan: ["t4", "t2"],
          kodeTerkait: "-> cetak(7) -> cetak(15)",
          narasi: "Selesaikan anak kanan dari 5 yaitu 7, lalu kunjungi subtree kanan root yaitu 15.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-PRE-1",
          indikator: "I4",
          pertanyaan: "Urutan Preorder dari pohon dengan root 10, kiri 5 (anak 3 & 7), kanan 15 adalah...",
          opsi: [
            { id: "a", teks: "10, 5, 3, 7, 15", benar: true, alasan: "Benar! Root dulu, habiskan kiri, lalu kanan." },
            { id: "b", teks: "3, 5, 7, 10, 15", alasan: "Itu urutan Inorder." },
            { id: "c", teks: "3, 7, 5, 15, 10", alasan: "Itu urutan Postorder." },
          ],
          petunjuk: "Ingat: Root selalu dicetak paling pertama pada Preorder.",
        },
        {
          id: "BT-PRE-2",
          indikator: "I2",
          pertanyaan: "Mengapa baris if (node == null) return; wajib ada di awal fungsi rekursif traversal?",
          opsi: [
            { id: "a", teks: "Sebagai base case agar rekursi berhenti saat mencapai ujung daun dan mencegah NullPointerException", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Untuk menghapus node daun", alasan: "Traversal tidak mengubah isi pohon." },
            { id: "c", teks: "Supaya hanya root yang dicetak", alasan: "Semua node tetap dicetak." },
          ],
          petunjuk: "Apa yang terjadi saat node.left bernilai null?",
        },
        {
          id: "BT-PRE-3",
          indikator: "I3",
          pertanyaan: "Urutan 3 aksi dalam Preorder adalah...",
          opsi: [
            { id: "a", teks: "Cetak Root -> Rekursi Kiri -> Rekursi Kanan", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Rekursi Kiri -> Cetak Root -> Rekursi Kanan", alasan: "Itu Inorder." },
            { id: "c", teks: "Rekursi Kiri -> Rekursi Kanan -> Cetak Root", alasan: "Itu Postorder." },
          ],
          petunjuk: "Pre = di awal.",
        },
      ],
    },
    {
      kode: "OP-BT-INORDER",
      urutan: 3,
      nama: "inorder(TreeNode node)",
      signature: "public void inorder(TreeNode node)",
      ringkasan: "Menelusuri pohon dengan urutan: Subtree Kiri -> Root -> Subtree Kanan.",
      penjelasanKonsep:
        "Pada Inorder, kita turun dulu ke anak kiri terdalam, baru cetak Root di tengah, lalu pindah ke anak kanan. Pada Binary Search Tree, Inorder selalu menghasilkan data terurut menaik!",
      poinPenting: [
        "Urutan Inorder: Kiri -> Root -> Kanan.",
        "Pada BST, hasil Inorder selalu terurut dari kecil ke besar.",
      ],
      contohKodeJava: `public void inorder(TreeNode node) {
  if (node == null) return;
  inorder(node.left);
  System.out.print(node.key + " ");
  inorder(node.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [3, 5, 7, 10, 15] }),
          sorotan: ["t3", "t1", "t4", "t0", "t2"],
          kodeTerkait: "inorder(left) -> cetak(root) -> inorder(right)",
          narasi: "Inorder mengunjungi 3 -> 5 -> 7 -> 10 -> 15.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-IN-1",
          indikator: "I4",
          pertanyaan: "Urutan Inorder dari pohon root=10, kiri=5 (anak 3 & 7), kanan=15 adalah...",
          opsi: [
            { id: "a", teks: "3, 5, 7, 10, 15", benar: true, alasan: "Benar!" },
            { id: "b", teks: "10, 5, 3, 7, 15", alasan: "Itu Preorder." },
            { id: "c", teks: "3, 7, 5, 15, 10", alasan: "Itu Postorder." },
          ],
          petunjuk: "Kiri -> Root -> Kanan.",
        },
        {
          id: "BT-IN-2",
          indikator: "I5",
          pertanyaan: "Sifat istimewa traversal Inorder ketika dijalankan pada Binary Search Tree adalah...",
          opsi: [
            { id: "a", teks: "Menghasilkan urutan nilai terurut menaik (ascending)", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Selalu mencetak root pertama kali", alasan: "Itu Preorder." },
            { id: "c", teks: "Menghapus semua daun", alasan: "Traversal tidak menghapus data." },
          ],
          petunjuk: "Lihat hasil 3, 5, 7, 10, 15 pada contoh di atas.",
        },
        {
          id: "BT-IN-3",
          indikator: "I3",
          pertanyaan: "Di mana posisi perintah cetak pada method inorder?",
          opsi: [
            { id: "a", teks: "Di antara inorder(node.left) dan inorder(node.right)", benar: true, alasan: "Benar! In = di tengah." },
            { id: "b", teks: "Sebelum inorder(node.left)", alasan: "Itu Preorder." },
            { id: "c", teks: "Setelah inorder(node.right)", alasan: "Itu Postorder." },
          ],
          petunjuk: "Inorder berarti root di tengah.",
        },
      ],
    },
    {
      kode: "OP-BT-POSTORDER",
      urutan: 4,
      nama: "postorder(TreeNode node)",
      signature: "public void postorder(TreeNode node)",
      ringkasan: "Menelusuri pohon dengan urutan: Subtree Kiri -> Subtree Kanan -> Root.",
      penjelasanKonsep:
        "Kata 'Post' berarti Root diproses paling akhir setelah kedua anaknya selesai. Pola ini sangat berguna saat menghapus seluruh pohon atau menghitung tinggi (height) pohon dari bawah ke atas.",
      poinPenting: [
        "Urutan Postorder: Kiri -> Kanan -> Root.",
        "Root utama selalu dicetak paling terakhir.",
      ],
      contohKodeJava: `public void postorder(TreeNode node) {
  if (node == null) return;
  postorder(node.left);
  postorder(node.right);
  System.out.print(node.key + " ");
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [3, 7, 5, 15, 10] }),
          sorotan: ["t3", "t4", "t1", "t2", "t0"],
          kodeTerkait: "postorder(left) -> postorder(right) -> cetak(root)",
          narasi: "Anak kiri (3) dan kanan (7) selesai dulu, lalu 5, lalu 15, dan terakhir root 10.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-PO-1",
          indikator: "I4",
          pertanyaan: "Urutan Postorder dari pohon root=10, kiri=5 (anak 3 & 7), kanan=15 adalah...",
          opsi: [
            { id: "a", teks: "3, 7, 5, 15, 10", benar: true, alasan: "Tepat! Root 10 keluar paling terakhir." },
            { id: "b", teks: "10, 5, 3, 7, 15", alasan: "Itu Preorder." },
            { id: "c", teks: "3, 5, 7, 10, 15", alasan: "Itu Inorder." },
          ],
          petunjuk: "Selesaikan anak kiri dan kanan sebelum induknya.",
        },
        {
          id: "BT-PO-2",
          indikator: "I5",
          pertanyaan: "Kapan Postorder paling cocok dipakai?",
          opsi: [
            { id: "a", teks: "Saat memproses anak lebih dulu sebelum induk (misalnya menghitung tinggi pohon atau evaluasi expression tree)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Saat ingin menyalin pohon dari atas ke bawah", alasan: "Itu lebih cocok Preorder." },
            { id: "c", teks: "Saat ingin mengurutkan BST", alasan: "Itu Inorder." },
          ],
          petunjuk: "Perhatikan urutan dari daun naik ke root.",
        },
        {
          id: "BT-PO-3",
          indikator: "I1",
          pertanyaan: "Pada traversal Postorder pohon apa pun yang tidak kosong, simpul mana yang selalu muncul terakhir?",
          opsi: [
            { id: "a", teks: "Root utama pohon", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Daun paling kiri", alasan: "Daun kiri muncul paling awal." },
            { id: "c", teks: "Anak kiri root", alasan: "Root selalu paling akhir." },
          ],
          petunjuk: "Post = terakhir.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Preorder Binary Tree",
    konteksKasus: "Penelusuran Struktur Folder",
    narasiKasus:
      "Sebuah Binary Tree berisi simpul [10, 5, 15, 3, 7]. Lengkapi method rekursif preorder(TreeNode node) yang mencatat urutan kunjungan Root -> Kiri -> Kanan.",
    ringkasanKonsep:
      "Preorder memeriksa base case node == null, memproses node.key terlebih dulu, lalu memanggil rekursi ke node.left dan node.right.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "t0", nilai: 10, indeks: 0 },
          { id: "t1", nilai: 5, indeks: 1 },
          { id: "t2", nilai: 15, indeks: 2 },
          { id: "t3", nilai: 3, indeks: 3 },
          { id: "t4", nilai: 7, indeks: 4 },
        ], { urutanKunjungan: [10, 5, 3] }),
        sorotan: ["t0", "t1", "t3"],
        kodeTerkait: "hasil.add(node.key); preorder(node.left);",
        narasi: "Kunjungi 10, masuk kiri ke 5, lalu turun kiri ke 3.",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "t0", nilai: 10, indeks: 0 },
          { id: "t1", nilai: 5, indeks: 1 },
          { id: "t2", nilai: 15, indeks: 2 },
          { id: "t3", nilai: 3, indeks: 3 },
          { id: "t4", nilai: 7, indeks: 4 },
        ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
        sorotan: ["t4", "t2"],
        kodeTerkait: "preorder(node.right);",
        narasi: "Kunjungi 7 lalu 15 sehingga urutan lengkapnya [10, 5, 3, 7, 15].",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "t0", nilai: 10, indeks: 0 },
      { id: "t1", nilai: 5, indeks: 1 },
      { id: "t2", nilai: 15, indeks: 2 },
      { id: "t3", nilai: 3, indeks: 3 },
      { id: "t4", nilai: 7, indeks: 4 },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "t0", nilai: 10, indeks: 0 },
      { id: "t1", nilai: 5, indeks: 1 },
      { id: "t2", nilai: 15, indeks: 2 },
      { id: "t3", nilai: 3, indeks: 3 },
      { id: "t4", nilai: 7, indeks: 4 },
    ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
    soalTahap1: {
      id: "UA-BT-1",
      indikator: "I2",
      pertanyaan: "Kondisi henti (base case) yang wajib ditulis pada traversal rekursif Binary Tree adalah...",
      opsi: [
        { id: "a", teks: "if (node == null) return;", benar: true, alasan: "Benar!" },
        { id: "b", teks: "if (node.key == 0) return;", alasan: "Node bisa saja menyimpan angka 0 yang sah." },
        { id: "c", teks: "Tidak perlu base case", alasan: "Akan terjadi NullPointerException." },
      ],
      petunjuk: "Kapan sebuah cabang tidak lagi punya simpul?",
    },
    soalTahap2: {
      id: "UA-BT-2",
      indikator: "I4",
      pertanyaan: "Setelah 3 dikunjungi pada Preorder pohon [10, 5, 15, 3, 7], simpul mana yang dikunjungi tepat sesudahnya?",
      opsi: [
        { id: "a", teks: "7", benar: true, alasan: "Benar! Kembali ke 5 lalu masuk ke anak kanannya yaitu 7." },
        { id: "b", teks: "15", alasan: "Anak kanan dari 5 (yaitu 7) harus selesai dulu sebelum kembali ke 10." },
        { id: "c", teks: "5", alasan: "5 sudah dicetak sebelumnya." },
      ],
      petunjuk: "Ikuti alur balik dari daun 3 ke induknya (5).",
    },
    soalTahap3I1: {
      id: "UA-BT-3A",
      indikator: "I1",
      pertanyaan: "Output Preorder untuk pohon [20, 10, 30, 5, 12] adalah...",
      opsi: [
        { id: "a", teks: "20, 10, 5, 12, 30", benar: true, alasan: "Benar!" },
        { id: "b", teks: "5, 10, 12, 20, 30", alasan: "Itu Inorder." },
        { id: "c", teks: "5, 12, 10, 30, 20", alasan: "Itu Postorder." },
      ],
      petunjuk: "Root -> Kiri -> Kanan.",
    },
    soalTahap3I2: {
      id: "UA-BT-3B",
      indikator: "I2",
      pertanyaan: "Jika pohon kosong (root == null), apa yang dicetak preorder(root)?",
      opsi: [
        { id: "a", teks: "Tidak mencetak apa pun (kosong)", benar: true, alasan: "Tepat! Langsung keluar di base case." },
        { id: "b", teks: "Mencetak 0", alasan: "Tidak ada node." },
        { id: "c", teks: "Error", alasan: "Aman karena base case." },
      ],
      petunjuk: "Lihat baris pertama method.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Cek apakah node bernilai null; jika ya langsung kembali (return)." },
      { id: "L2", teks: "Catat atau cetak nilai key milik node saat ini." },
      { id: "L3", teks: "Panggil preorder secara rekursif pada anak kiri (node.left)." },
      { id: "L4", teks: "Panggil preorder secara rekursif pada anak kanan (node.right)." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Ubah node.left menjadi null setelah dikunjungi.", alasan: "Traversal tidak boleh merusak struktur pohon." },
    ],
    petunjukIdentifikasi: "Base case -> Root -> Kiri -> Kanan.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA node = null MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "CETAK node.key", indent: 0 },
      { id: "P3", teks: "preorder(node.left)", indent: 0 },
      { id: "P4", teks: "preorder(node.right)", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "CETAK node.left.key sebelum cek null", alasan: "Bisa memicu NullPointerException." },
    ],
    petunjukPseudocode: "4 baris rekursi Preorder klasik.",
    soalEvaluasiAlgoritma: {
      id: "UA-BT-5",
      indikator: "I5",
      pertanyaan: "Jika baris P2 (CETAK node.key) dipindah ke paling bawah setelah P4, jenis traversal berubah menjadi...",
      opsi: [
        { id: "a", teks: "Postorder", benar: true, alasan: "Benar! Kiri -> Kanan -> Root adalah Postorder." },
        { id: "b", teks: "Inorder", alasan: "Inorder menaruh cetak di tengah." },
        { id: "c", teks: "Level Order", alasan: "Level Order memakai Queue." },
      ],
      petunjuk: "Kiri, kanan, lalu root.",
    },
    soalVariabelTipe: {
      id: "UA-BT-6A",
      indikator: "I6",
      pertanyaan: "Tipe parameter node pada method preorder(TreeNode node) adalah...",
      opsi: [
        { id: "a", teks: "TreeNode", benar: true, alasan: "Benar!" },
        { id: "b", teks: "int", alasan: "Kita butuh mengakses node.left dan node.right." },
        { id: "c", teks: "Node[]", alasan: "Bukan array." },
      ],
      petunjuk: "Lihat kerangka class TreeNode.",
    },
    namaBerkasJava: "BinaryTree.java",
    kelasPendukung: [{ nama: "TreeNode.java", isi: KELAS_TREE_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void preorder(TreeNode node) {
  if ({{b:1}}) {
      return;
  }
  System.out.println(node.key);
  preorder({{b:2}});
  preorder({{b:3}});
}`,
    isianJava: {
      "1": { jawaban: "node == null", petunjuk: "Base case saat simpul kosong." },
      "2": { jawaban: "node.left", petunjuk: "Cabang anak kiri." },
      "3": { jawaban: "node.right", petunjuk: "Cabang anak kanan." },
    },
    solusiReferensiJava: `public void preorder(TreeNode node) {
  if (node == null) {
      return;
  }
  System.out.println(node.key);
  preorder(node.left);
  preorder(node.right);
}`,
    kasusUjiJava: [
      { nama: "pohon_normal", tag: "normal", ringkasanInput: "[10, 5, 15, 3, 7]", argumenEksekusi: { elemenAwal: [10, 5, 15, 3, 7] }, hasilDiharapkan: [10, 5, 3, 7, 15] },
      { nama: "pohon_lain", tag: "normal", ringkasanInput: "[20, 10, 30, 5, 12]", argumenEksekusi: { elemenAwal: [20, 10, 30, 5, 12] }, hasilDiharapkan: [20, 10, 5, 12, 30] },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[]", argumenEksekusi: { elemenAwal: [] }, hasilDiharapkan: [] },
    ],
    evaluasiKodeSandbox: "binary-tree",
    soalUjiProgramI8: {
      id: "UA-BT-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika pohon hanya memiliki root 9 dengan anak kiri 4 dan anak kanan 12, output preorder(root) adalah...",
      opsi: [
        { id: "a", teks: "9, 4, 12", benar: true, alasan: "Benar!" },
        { id: "b", teks: "4, 9, 12", alasan: "Itu Inorder." },
        { id: "c", teks: "4, 12, 9", alasan: "Itu Postorder." },
      ],
      petunjuk: "Root -> Kiri -> Kanan.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BT-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode preorder berikut:",
      kodeBaris: [
        "public void preorder(TreeNode node) {",
        "    if (node == null) return;",
        "    System.out.println(node.key)",
        "    preorder(node.left);",
        "    preorder(node.right);",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) setelah System.out.println(node.key).",
      petunjuk: "Periksa akhir baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BT-6D-I10",
      pertanyaan: "Temukan baris yang menyebabkan kesalahan logika pada kode preorder berikut:",
      kodeBaris: [
        "public void preorder(TreeNode node) {",
        "    if (node == null) return;",
        "    System.out.println(node.key);",
        "    preorder(node.right);",
        "    preorder(node.left);",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 mengunjungi cabang kanan dulu sebelum kiri; Preorder standar selalu kiri dulu lalu kanan.",
      petunjuk: "Bandingkan urutan left dan right pada baris 4 dan 5.",
    },
  },
};
