import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_BST: DefinisiJalurTopik = {
  kode: "TP-BST",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 4,
  nama: "Binary Search Tree",
  deskripsi:
    "Pohon biner terurut (kiri < root < kanan) untuk pencarian, penyisipan, min/max, dan penghapusan cepat rata-rata O(log n).",
  prasyaratDisarankan: ["Binary Tree"],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class BinarySearchTree {
  TreeNode root;
  // Invarian BST: semua key di left < node.key < semua key di right
}`,
  pengantarMateri:
    "Binary Search Tree (BST) menjaga aturan ketat: subtree kiri selalu lebih kecil dari node, dan subtree kanan selalu lebih besar. Latih 4 operasi inti BST lalu tuntaskan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-BST-INSERT",
      urutan: 1,
      nama: "insert(TreeNode root, int key)",
      signature: "public TreeNode insert(TreeNode root, int key)",
      ringkasan: "Menyisipkan kunci baru ke cabang kiri (<) atau kanan (>) sampai menemukan slot daun kosong.",
      penjelasanKonsep:
        "Mulai dari root: jika root == null, kembalikan new TreeNode(key). Jika key < root.key, lanjutkan ke root.left = insert(root.left, key). Jika key > root.key, lanjutkan ke root.right = insert(root.right, key).",
      poinPenting: [
        "Nilai lebih kecil masuk kiri; nilai lebih besar masuk kanan.",
        "Setiap penyisipan baru selalu berakhir sebagai node daun.",
      ],
      contohKodeJava: `public TreeNode insert(TreeNode root, int key) {
  if (root == null) return new TreeNode(key);
  if (key < root.key) root.left = insert(root.left, key);
  else if (key > root.key) root.right = insert(root.right, key);
  return root;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
          ]),
          sorotan: ["b0", "b1"],
          kodeTerkait: "40 < 50 (ke kiri) -> 40 > 30 (ke kanan)",
          narasi: "Mencari tempat untuk 40: lebih kecil dari 50 (turun ke 30), lebih besar dari 30 (turun kanan).",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b4", nilai: 40, indeks: 4 },
          ]),
          sorotan: ["b4"],
          kodeTerkait: "root.right = new TreeNode(40);",
          narasi: "Node 40 tersisip sebagai anak kanan dari 30.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-IN-1",
          indikator: "I4",
          pertanyaan: "Pada BST dengan root 50, kiri 30, kanan 70, di mana posisi node 65 setelah insert(65)?",
          opsi: [
            { id: "a", teks: "Anak kiri dari 70", benar: true, alasan: "Benar! 65 > 50 (ke 70), lalu 65 < 70 (anak kiri)." },
            { id: "b", teks: "Anak kanan dari 30", alasan: "65 lebih besar dari 50 sehingga tidak masuk subtree kiri." },
            { id: "c", teks: "Anak kanan dari 70", alasan: "65 lebih kecil dari 70." },
          ],
          petunjuk: "Bandingkan 65 dengan 50 dulu, lalu dengan 70.",
        },
        {
          id: "BST-IN-2",
          indikator: "I2",
          pertanyaan: "Base case ketika posisi sisip ditemukan pada insert rekursif BST adalah...",
          opsi: [
            { id: "a", teks: "root == null -> return new TreeNode(key);", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "root.key == key -> return null;", alasan: "Mengembalikan null malah menghapus cabang." },
            { id: "c", teks: "root.left == root.right", alasan: "Bukan syarat sisip." },
          ],
          petunjuk: "Kapan node baru dibuat?",
        },
        {
          id: "BST-IN-3",
          indikator: "I5",
          pertanyaan: "Apa bentuk BST jika kita memasukkan data yang sudah terurut menaik: 10, 20, 30, 40?",
          opsi: [
            { id: "a", teks: "Miring ke kanan (right-skewed) sehingga pencarian melambat jadi O(n)", benar: true, alasan: "Benar! Inilah alasan kita butuh AVL Tree." },
            { id: "b", teks: "Seimbang sempurna O(log n)", alasan: "Input terurut membuat BST biasa tidak seimbang." },
            { id: "c", teks: "Miring ke kiri", alasan: "Setiap nilai lebih besar sehingga semua masuk anak kanan." },
          ],
          petunjuk: "Ke cabang mana 20, 30, dan 40 selalu diarahkan?",
        },
      ],
    },
    {
      kode: "OP-BST-SEARCH",
      urutan: 2,
      nama: "search(TreeNode root, int key)",
      signature: "public boolean search(TreeNode root, int key)",
      ringkasan: "Mencari kunci dengan membuang setengah subtree di setiap perbandingan.",
      penjelasanKonsep:
        "Bandingkan target dengan root.key. Jika sama, kembalikan true. Jika target < root.key, cari hanya di root.left; jika lebih besar, cari hanya di root.right. Jika sampai null, kembalikan false.",
      poinPenting: [
        "Rata-rata berjalan O(log n) pada pohon seimbang.",
        "Tidak pernah perlu mengecek kedua cabang sekaligus.",
      ],
      contohKodeJava: `public boolean search(TreeNode root, int key) {
  if (root == null) return false;
  if (root.key == key) return true;
  if (key < root.key) return search(root.left, key);
  return search(root.right, key);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b4", nilai: 40, indeks: 4 },
          ]),
          sorotan: ["b0", "b1", "b4"],
          kodeTerkait: "Cari 40: 50 -> 30 -> 40 (ketemu!)",
          narasi: "Pencarian 40 langsung memangkas cabang 70 dan menemukan 40 dalam 3 langkah.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-SR-1",
          indikator: "I4",
          pertanyaan: "Untuk mencari nilai 65 pada BST [50, 30, 70, 40], node mana saja yang dikunjungi sebelum mengembalikan false?",
          opsi: [
            { id: "a", teks: "50 -> 70 -> null (false)", benar: true, alasan: "Benar! 65 > 50 ke 70, lalu 65 < 70 ke anak kiri 70 yang null." },
            { id: "b", teks: "50 -> 30 -> 40 -> 70", alasan: "BST tidak menelusuri cabang kiri karena 65 > 50." },
            { id: "c", teks: "Hanya 50", alasan: "Masih harus memeriksa cabang kanan 70." },
          ],
          petunjuk: "Ikuti arah perbandingan mulai dari root 50.",
        },
        {
          id: "BST-SR-2",
          indikator: "I2",
          pertanyaan: "Kapan method search() mengembalikan false?",
          opsi: [
            { id: "a", teks: "Saat pointer mencapai null sebelum menemukan key", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Saat key < root.key", alasan: "Itu tanda turun ke kiri, bukan gagal." },
            { id: "c", teks: "Saat root bukan daun", alasan: "Kunci bisa berada di root atau node dalam." },
          ],
          petunjuk: "Lihat baris pertama pada method search().",
        },
        {
          id: "BST-SR-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas pencarian pada BST yang seimbang berisi n simpul?",
          opsi: [
            { id: "a", teks: "O(log n)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(n^2)", alasan: "Terlalu besar." },
            { id: "c", teks: "O(1) selalu", alasan: "O(1) hanya jika target kebetulan ada di root." },
          ],
          petunjuk: "Setiap langkah membuang separuh pohon.",
        },
      ],
    },
    {
      kode: "OP-BST-MIN-MAX",
      urutan: 3,
      nama: "findMin() & findMax()",
      signature: "public int findMin(TreeNode root)",
      ringkasan: "Menemukan nilai terkecil di ujung kiri terdalam dan terbesar di ujung kanan terdalam.",
      penjelasanKonsep:
        "Karena semua nilai lebih kecil selalu berada di anak kiri, nilai minimum di BST cukup dicari dengan terus berjalan ke cur = cur.left sampai cur.left == null. Sebaliknya, nilai maksimum berada di ujung paling kanan.",
      poinPenting: [
        "Minimum = terus ke kiri sampai left == null.",
        "Maksimum = terus ke kanan sampai right == null.",
      ],
      contohKodeJava: `public int findMin(TreeNode root) {
  TreeNode cur = root;
  while (cur.left != null) {
      cur = cur.left;
  }
  return cur.key;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b3", nilai: 15, indeks: 3 },
            { id: "b6", nilai: 90, indeks: 6 },
          ]),
          sorotan: ["b3", "b6"],
          kodeTerkait: "findMin = 15 (kiri terdalam); findMax = 90 (kanan terdalam)",
          narasi: "Menyusuri sisi kiri menemukan 15; menyusuri sisi kanan menemukan 90.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-MM-1",
          indikator: "I1",
          pertanyaan: "Pada BST valid, di mana letak nilai terkecil?",
          opsi: [
            { id: "a", teks: "Di node paling kiri (yang memiliki left == null)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Selalu di root", alasan: "Root hanya minimum jika tidak punya anak kiri." },
            { id: "c", teks: "Di node paling kanan", alasan: "Paling kanan adalah nilai maksimum." },
          ],
          petunjuk: "Nilai lebih kecil selalu belok ke arah mana?",
        },
        {
          id: "BST-MM-2",
          indikator: "I4",
          pertanyaan: "Jika root = 50 tidak memiliki anak kiri sama sekali (root.left == null) dan punya anak kanan 70, berapa hasil findMin(root)?",
          opsi: [
            { id: "a", teks: "50", benar: true, alasan: "Benar! Loop while (cur.left != null) langsung berhenti di root 50." },
            { id: "b", teks: "70", alasan: "70 lebih besar dari 50." },
            { id: "c", teks: "null", alasan: "root tidak null." },
          ],
          petunjuk: "Apakah syarat while terpenuhi saat cur.left == null?",
        },
        {
          id: "BST-MM-3",
          indikator: "I3",
          pertanyaan: "Untuk mengubah findMin menjadi findMax, arah pointer yang diganti adalah...",
          opsi: [
            { id: "a", teks: "cur.left diganti menjadi cur.right", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "cur.key diganti cur.height", alasan: "Bukan arah penelusuran." },
            { id: "c", teks: "while diganti if", alasan: "Tetap butuh loop sampai ujung kanan." },
          ],
          petunjuk: "Nilai terbesar berada di sisi kanan.",
        },
      ],
    },
    {
      kode: "OP-BST-DELETE",
      urutan: 4,
      nama: "delete(TreeNode root, int key)",
      signature: "public TreeNode delete(TreeNode root, int key)",
      ringkasan: "Menangani 3 kasus penghapusan BST: daun (0 anak), 1 anak, dan 2 anak (pakai inorder successor).",
      penjelasanKonsep:
        "Penghapusan BST punya 3 kasus: (1) node daun -> langsung return null; (2) node 1 anak -> kembalikan satu-satunya anak itu; (3) node 2 anak -> ganti key-nya dengan nilai terkecil di subtree kanan (inorder successor), lalu hapus successor tersebut di subtree kanan.",
      poinPenting: [
        "0 anak: kembalikan null.",
        "1 anak: kembalikan anak yang tidak null.",
        "2 anak: ambil nilai terkecil di subtree kanan (findMin(root.right)), salin ke root.key, lalu hapus dari root.right.",
      ],
      contohKodeJava: `// Kasus 2 anak pada delete(root, key):
int pengganti = findMin(root.right);
root.key = pengganti;
root.right = delete(root.right, pengganti);`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b5", nilai: 60, indeks: 5 },
            { id: "b6", nilai: 80, indeks: 6 },
          ]),
          sorotan: ["b0", "b5"],
          kodeTerkait: "Hapus 50 -> pengganti = findMin(root.right) = 60",
          narasi: "Untuk menghapus 50 (2 anak), cari nilai terkecil di subtree kanan yaitu 60.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 60, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b6", nilai: 80, indeks: 6 },
          ]),
          sorotan: ["b0"],
          kodeTerkait: "root.key = 60; root.right = delete(root.right, 60);",
          narasi: "60 naik menggantikan 50 dan sifat BST (30 < 60 < 70 < 80) tetap terjaga!",
        },
      ],
      soalGrinding: [
        {
          id: "BST-DL-1",
          indikator: "I2",
          pertanyaan: "Ketika menghapus simpul BST yang memiliki 2 anak, pengganti mana yang menjaga sifat BST tetap valid?",
          opsi: [
            { id: "a", teks: "Nilai terkecil di subtree kanan (inorder successor) atau terbesar di subtree kiri", benar: true, alasan: "Benar! Keduanya berada tepat di batas antara subtree kiri dan kanan." },
            { id: "b", teks: "Nilai terbesar di subtree kanan", alasan: "Akan lebih besar dari seluruh subtree kanan sehingga melanggar BST." },
            { id: "c", teks: "Nilai terkecil di subtree kiri", alasan: "Akan lebih kecil dari seluruh subtree kiri." },
          ],
          petunjuk: "Nilai pengganti harus lebih besar dari semua kiri dan lebih kecil dari semua kanan.",
        },
        {
          id: "BST-DL-2",
          indikator: "I4",
          pertanyaan: "Pada BST root=50, kiri=30, kanan=70 (dengan anak kiri 60 dan kanan 80), jika 50 dihapus memakai inorder successor, root barunya adalah...",
          opsi: [
            { id: "a", teks: "60", benar: true, alasan: "Tepat! 60 adalah nilai terkecil di subtree kanan." },
            { id: "b", teks: "80", alasan: "80 lebih besar dari 70." },
            { id: "c", teks: "70", alasan: "Masih ada 60 yang lebih kecil di sebelah kiri 70." },
          ],
          petunjuk: "Jalankan findMin() pada subtree 70.",
        },
        {
          id: "BST-DL-3",
          indikator: "I3",
          pertanyaan: "Jika simpul yang dihapus hanya punya 1 anak (misalnya anak kanan saja), apa yang dikembalikan delete()?",
          opsi: [
            { id: "a", teks: "root.right (langsung naik menggantikan posisi simpul yang dihapus)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "null", alasan: "Subtree anak kanan akan ikut terhapus." },
            { id: "c", teks: "root.left", alasan: "root.left bernilai null." },
          ],
          petunjuk: "Sambungkan induk langsung ke satu-satunya anak.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Kunci pada Binary Search Tree (insert)",
    konteksKasus: "Indeks Pencarian Data NIM",
    narasiKasus:
      "Binary Search Tree menyimpan kunci [50, 30, 70]. Lengkapi method insert(TreeNode root, int key) agar kunci baru 40 masuk di cabang yang menjaga sifat BST.",
    ringkasanKonsep:
      "insert BST mengecek root == null untuk membuat node baru, mengarah ke kiri jika key < root.key, dan ke kanan jika key > root.key.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "b0", nilai: 50, indeks: 0 },
          { id: "b1", nilai: 30, indeks: 1 },
          { id: "b2", nilai: 70, indeks: 2 },
        ]),
        sorotan: ["b0", "b1"],
        kodeTerkait: "40 < 50 -> root.left; 40 > 30 -> root.right",
        narasi: "Bandingkan 40 dengan 50 (kiri), lalu dengan 30 (kanan).",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "b0", nilai: 50, indeks: 0 },
          { id: "b1", nilai: 30, indeks: 1 },
          { id: "b2", nilai: 70, indeks: 2 },
          { id: "b4", nilai: 40, indeks: 4 },
        ]),
        sorotan: ["b4"],
        kodeTerkait: "return new TreeNode(40);",
        narasi: "40 terpasang sebagai anak kanan dari 30.",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "b0", nilai: 50, indeks: 0 },
      { id: "b1", nilai: 30, indeks: 1 },
      { id: "b2", nilai: 70, indeks: 2 },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "b0", nilai: 50, indeks: 0 },
      { id: "b1", nilai: 30, indeks: 1 },
      { id: "b2", nilai: 70, indeks: 2 },
      { id: "b4", nilai: 40, indeks: 4 },
    ]),
    soalTahap1: {
      id: "UA-BST-1",
      indikator: "I2",
      pertanyaan: "Aturan utama yang membedakan BST dari Binary Tree biasa adalah...",
      opsi: [
        { id: "a", teks: "Semua nilai di subtree kiri < node.key dan semua nilai di subtree kanan > node.key", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Setiap level harus selalu penuh", alasan: "Itu sifat Complete/Perfect Binary Tree." },
        { id: "c", teks: "Nilai root selalu paling besar", alasan: "Itu sifat Max-Heap." },
      ],
      petunjuk: "Ingat urutan kiri, tengah (root), kanan.",
    },
    soalTahap2: {
      id: "UA-BST-2",
      indikator: "I4",
      pertanyaan: "Pada BST [50, 30, 70, 40], urutan hasil traversal Inorder adalah...",
      opsi: [
        { id: "a", teks: "30, 40, 50, 70", benar: true, alasan: "Benar! Selalu terurut menaik." },
        { id: "b", teks: "50, 30, 40, 70", alasan: "Itu Preorder." },
        { id: "c", teks: "40, 30, 70, 50", alasan: "Itu Postorder." },
      ],
      petunjuk: "Inorder pada BST menghasilkan angka terurut kecil ke besar.",
    },
    soalTahap3I1: {
      id: "UA-BST-3A",
      indikator: "I1",
      pertanyaan: "Jika BST [40, 20, 60] menerima insert(75), posisi node 75 adalah...",
      opsi: [
        { id: "a", teks: "Anak kanan dari 60", benar: true, alasan: "Benar! 75 > 40 dan 75 > 60." },
        { id: "b", teks: "Anak kiri dari 60", alasan: "75 lebih besar dari 60." },
        { id: "c", teks: "Root baru", alasan: "Insert BST tidak mengganti root lama jika tidak kosong." },
      ],
      petunjuk: "Bandingkan 75 dengan 40 lalu 60.",
    },
    soalTahap3I2: {
      id: "UA-BST-3B",
      indikator: "I2",
      pertanyaan: "Mengapa method insert(TreeNode root, int key) mengembalikan TreeNode (bukan void)?",
      opsi: [
        { id: "a", teks: "Supaya panggilan rekursif root.left = insert(root.left, key) bisa menyambungkan node baru saat cabang awalnya null", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Karena Java melarang rekursi bertipe void", alasan: "Java mengizinkan rekursi void." },
        { id: "c", teks: "Untuk menghapus node lama", alasan: "Tidak ada node yang dihapus." },
      ],
      petunjuk: "Lihat cara hasil return dipakai oleh induknya.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Jika root bernilai null, buat dan kembalikan TreeNode baru berisi key." },
      { id: "L2", teks: "Jika key < root.key, sisipkan secara rekursif ke root.left." },
      { id: "L3", teks: "Jika key > root.key, sisipkan secara rekursif ke root.right." },
      { id: "L4", teks: "Kembalikan referensi root." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Tukar nilai key dengan root setiap kali key lebih besar.", alasan: "Itu pola Max-Heap, bukan BST." },
    ],
    petunjukIdentifikasi: "Base case buat node -> belok kiri jika kecil -> belok kanan jika besar -> kembalikan root.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA root = null MAKA KEMBALIKAN TreeNode(key)", indent: 0 },
      { id: "P2", teks: "JIKA key < root.key MAKA root.left <- insert(root.left, key)", indent: 0 },
      { id: "P3", teks: "SELAIN ITU JIKA key > root.key MAKA root.right <- insert(root.right, key)", indent: 0 },
      { id: "P4", teks: "KEMBALIKAN root", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "root.key <- key", alasan: "Menimpa nilai node yang sudah ada." },
    ],
    petunjukPseudocode: "Empat baris rekursi standar BST.",
    soalEvaluasiAlgoritma: {
      id: "UA-BST-5",
      indikator: "I5",
      pertanyaan: "Jika cabang P2 hanya menulis insert(root.left, key); tanpa assignment root.left = ..., apa yang terjadi?",
      opsi: [
        { id: "a", teks: "Node baru dibuat tetapi tidak pernah tersambung ke pohon", benar: true, alasan: "Benar! Referensi hasil return terbuang begitu saja." },
        { id: "b", teks: "Node tetap tersambung otomatis", alasan: "Parameter referensi di Java dikirim by-value." },
        { id: "c", teks: "Menjadi infinite loop", alasan: "Rekursi berhenti tetapi pohon tidak berubah." },
      ],
      petunjuk: "Perhatikan ke mana objek new TreeNode(key) dikembalikan.",
    },
    soalVariabelTipe: {
      id: "UA-BST-6A",
      indikator: "I6",
      pertanyaan: "Tipe kembalian method insert(TreeNode root, int key) adalah...",
      opsi: [
        { id: "a", teks: "TreeNode", benar: true, alasan: "Benar!" },
        { id: "b", teks: "int", alasan: "Kita mengembalikan referensi simpul." },
        { id: "c", teks: "boolean", alasan: "Bukan pengecekan." },
      ],
      petunjuk: "Lihat signature method insert.",
    },
    namaBerkasJava: "BinarySearchTree.java",
    kelasPendukung: [{ nama: "TreeNode.java", isi: KELAS_TREE_NODE }],
    modeKode: "isian",
    templateKodeJava: `public TreeNode insert(TreeNode root, int key) {
  if ({{b:1}}) {
      return new TreeNode(key);
  }
  if (key < root.key) {
      root.left = {{b:2}};
  } else if (key > root.key) {
      root.right = {{b:3}};
  }
  return root;
}`,
    isianJava: {
      "1": { jawaban: "root == null", petunjuk: "Kondisi saat cabang kosong." },
      "2": { jawaban: "insert(root.left, key)", petunjuk: "Panggilan rekursif ke cabang kiri." },
      "3": { jawaban: "insert(root.right, key)", petunjuk: "Panggilan rekursif ke cabang kanan." },
    },
    solusiReferensiJava: `public TreeNode insert(TreeNode root, int key) {
  if (root == null) {
      return new TreeNode(key);
  }
  if (key < root.key) {
      root.left = insert(root.left, key);
  } else if (key > root.key) {
      root.right = insert(root.right, key);
  }
  return root;
}`,
    kasusUjiJava: [
      { nama: "sisip_tengah", tag: "normal", ringkasanInput: "[50, 30, 70] + 40", argumenEksekusi: { elemenAwal: [50, 30, 70], nilaiBaru: 40 }, hasilDiharapkan: [30, 40, 50, 70] },
      { nama: "sisip_kanan", tag: "normal", ringkasanInput: "[40, 20, 60] + 75", argumenEksekusi: { elemenAwal: [40, 20, 60], nilaiBaru: 75 }, hasilDiharapkan: [20, 40, 60, 75] },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + 25", argumenEksekusi: { elemenAwal: [], nilaiBaru: 25 }, hasilDiharapkan: [25] },
    ],
    evaluasiKodeSandbox: "bst",
    soalUjiProgramI8: {
      id: "UA-BST-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika BST kosong menerima insert(30), insert(10), insert(50), insert(20), hasil Inorder-nya adalah...",
      opsi: [
        { id: "a", teks: "10, 20, 30, 50", benar: true, alasan: "Benar! Inorder BST selalu terurut menaik." },
        { id: "b", teks: "30, 10, 20, 50", alasan: "Itu Preorder." },
        { id: "c", teks: "50, 30, 20, 10", alasan: "Inorder menaik, bukan menurun." },
      ],
      petunjuk: "Urutkan seluruh kunci dari terkecil ke terbesar.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BST-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode BST berikut:",
      kodeBaris: [
        "public TreeNode insert(TreeNode root, int key) {",
        "    if (root == null) return new TreeNode(key);",
        "    if (key < root.key) root.left = insert(root.left, key)",
        "    else if (key > root.key) root.right = insert(root.right, key);",
        "    return root;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) di akhir baris.",
      petunjuk: "Cek tanda baca di ujung baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BST-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode BST berikut:",
      kodeBaris: [
        "public TreeNode insert(TreeNode root, int key) {",
        "    if (root == null) return new TreeNode(key);",
        "    if (key < root.key) root.right = insert(root.right, key);",
        "    else if (key > root.key) root.left = insert(root.left, key);",
        "    return root;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 terbalik: kunci yang lebih kecil seharusnya masuk ke root.left, bukan root.right.",
      petunjuk: "Periksa arah cabang saat key < root.key.",
    },
  },
};
