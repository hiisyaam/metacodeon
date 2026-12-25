import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_AVL: DefinisiJalurTopik = {
  kode: "TP-AVL",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 5,
  nama: "AVL Tree",
  deskripsi:
    "Balanced Binary Search Tree yang menjaga selisih tinggi subtree kiri dan kanan (Balance Factor) di rentang -1 sampai 1 lewat rotasi otomatis.",
  prasyaratDisarankan: ["Binary Search Tree"],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class AvlNode {
  int key;
  int height;
  AvlNode left;
  AvlNode right;
  // Balance Factor = height(left) - height(right)
}`,
  pengantarMateri:
    "AVL Tree memperbaiki kelemahan BST biasa yang bisa miring menjadi O(n). Dengan menghitung Balance Factor dan melakukan rotasi tunggal/ganda, tinggi pohon selalu terjaga di O(log n).",
  operasiInti: [
    {
      kode: "OP-AVL-BALANCE",
      urutan: 1,
      nama: "getBalance(AvlNode node)",
      signature: "public int getBalance(AvlNode node)",
      ringkasan: "Menghitung Balance Factor = tinggi(kiri) - tinggi(kanan) untuk mendeteksi ketidakseimbangan.",
      penjelasanKonsep:
        "Tinggi node null adalah 0, dan tinggi daun adalah 1. Balance Factor (BF) = height(node.left) - height(node.right). Node dianggap seimbang jika BF bernilai -1, 0, atau +1. Jika BF > +1 berarti berat kiri; jika BF < -1 berarti berat kanan.",
      poinPenting: [
        "Seimbang jika -1 <= BF <= 1.",
        "BF = +2 -> berat kiri (butuh rotasi kanan atau LR).",
        "BF = -2 -> berat kanan (butuh rotasi kiri atau RL).",
      ],
      contohKodeJava: `public int height(AvlNode n) {
  return (n == null) ? 0 : n.height;
}

public int getBalance(AvlNode n) {
  if (n == null) return 0;
  return height(n.left) - height(n.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "h=3, BF=+2" },
            { id: "a1", nilai: 20, indeks: 1, catatan: "h=2, BF=+1" },
            { id: "a3", nilai: 3, indeks: 3, catatan: "h=1, BF=0" },
          ], { keterangan: "Root 30 memiliki BF = 2 - 0 = +2 (tidak seimbang, berat kiri / Case LL)." }),
          sorotan: ["a0"],
          kodeTerkait: "getBalance(30) = 2 - 0 = +2",
          narasi: "Karena BF di simpul 30 adalah +2 (> 1), pohon perlu diseimbangkan dengan rotasi kanan.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-BF-1",
          indikator: "I4",
          pertanyaan: "Jika tinggi subtree kiri adalah 3 dan tinggi subtree kanan adalah 1, berapa Balance Factor node tersebut?",
          opsi: [
            { id: "a", teks: "+2 (tidak seimbang, berat kiri)", benar: true, alasan: "Benar! 3 - 1 = +2." },
            { id: "b", teks: "-2 (berat kanan)", alasan: "Rumusnya kiri dikurangi kanan, bukan kanan dikurangi kiri." },
            { id: "c", teks: "0 (seimbang)", alasan: "Tinggi kiri dan kanan berbeda 2 tingkat." },
          ],
          petunjuk: "Hitung tinggi(kiri) - tinggi(kanan).",
        },
        {
          id: "AVL-BF-2",
          indikator: "I2",
          pertanyaan: "Rentang nilai Balance Factor yang menunjukkan simpul AVL dalam keadaan seimbang adalah...",
          opsi: [
            { id: "a", teks: "-1, 0, atau +1", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Hanya 0 saja", alasan: "-1 dan +1 juga masih diperbolehkan di AVL." },
            { id: "c", teks: "-2 sampai +2", alasan: "+2 dan -2 wajib langsung dirotasi." },
          ],
          petunjuk: "Selisih tinggi maksimal yang diizinkan adalah 1.",
        },
        {
          id: "AVL-BF-3",
          indikator: "I1",
          pertanyaan: "Berapa tinggi (height) sebuah subtree kosong (null) pada konvensi AVL ini?",
          opsi: [
            { id: "a", teks: "0", benar: true, alasan: "Benar! Daun punya height = 1, sedangkan null punya height = 0." },
            { id: "b", teks: "1", alasan: "1 adalah tinggi node daun." },
            { id: "c", teks: "2", alasan: "Terlalu besar." },
          ],
          petunjuk: "Lihat method height(AvlNode n).",
        },
      ],
    },
    {
      kode: "OP-AVL-ROT-KANAN",
      urutan: 2,
      nama: "rotateRight(AvlNode y) - Case LL",
      signature: "public AvlNode rotateRight(AvlNode y)",
      ringkasan: "Rotasi kanan tunggal untuk meluruskan cabang berat kiri (Left-Left).",
      penjelasanKonsep:
        "Saat cabang berat di kiri-kiri (misal 30 -> 20 -> 10), kita angkat anak kiri (x = y.left) menjadi root baru, jadikan y sebagai anak kanan x, dan pindahkan anak kanan lama x (T2) menjadi anak kiri y, lalu perbarui height y dan x.",
      poinPenting: [
        "x = y.left; T2 = x.right;",
        "x.right = y; y.left = T2;",
        "Perbarui height y dulu (yang sekarang di bawah), baru height x (root baru).",
      ],
      contohKodeJava: `public AvlNode rotateRight(AvlNode y) {
  AvlNode x = y.left;
  AvlNode t2 = x.right;
  x.right = y;
  y.left = t2;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  return x;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "BF=+2" },
            { id: "a1", nilai: 20, indeks: 1, catatan: "BF=+1" },
            { id: "a3", nilai: 10, indeks: 3, catatan: "BF=0" },
          ]),
          sorotan: ["a0", "a1"],
          kodeTerkait: "Case LL: rotateRight(30)",
          narasi: "Simpul 30 berat di kiri-kiri (30 -> 20 -> 10).",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "a1", nilai: 20, indeks: 0, catatan: "BF=0" },
            { id: "a3", nilai: 10, indeks: 1, catatan: "BF=0" },
            { id: "a0", nilai: 30, indeks: 2, catatan: "BF=0" },
          ]),
          sorotan: ["a1"],
          kodeTerkait: "return x; // 20 jadi root, 10 kiri, 30 kanan",
          narasi: "Setelah rotasi kanan, 20 naik jadi root dengan 10 di kiri dan 30 di kanan. Semua BF = 0!",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-RR-1",
          indikator: "I4",
          pertanyaan: "Setelah rotateRight pada pohon miring kiri 30 -> 20 -> 10, siapa yang menjadi root baru?",
          opsi: [
            { id: "a", teks: "20 (dengan anak kiri 10 dan anak kanan 30)", benar: true, alasan: "Tepat! Urutan BST 10 < 20 < 30 tetap terjaga dan pohon seimbang." },
            { id: "b", teks: "10", alasan: "10 adalah nilai terkecil, tetap di kiri." },
            { id: "c", teks: "30", alasan: "30 turun menjadi anak kanan dari 20." },
          ],
          petunjuk: "Node tengah naik ke puncak.",
        },
        {
          id: "AVL-RR-2",
          indikator: "I10",
          pertanyaan: "Pada rotateRight(y), mengapa tinggi y.height harus diperbarui SEBELUM x.height?",
          opsi: [
            { id: "a", teks: "Karena y sekarang menjadi anak dari x sehingga tinggi x bergantung pada tinggi terbaru y", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Karena y adalah root baru", alasan: "x adalah root baru, y turun di bawah x." },
            { id: "c", teks: "Urutannya tidak berpengaruh", alasan: "Jika x dihitung dulu, nilainya memakai tinggi lama y yang salah." },
          ],
          petunjuk: "Hitung tinggi dari bawah ke atas.",
        },
        {
          id: "AVL-RR-3",
          indikator: "I2",
          pertanyaan: "Kasus ketidakseimbangan mana yang diperbaiki dengan satu kali rotateRight?",
          opsi: [
            { id: "a", teks: "Case Left-Left (BF = +2 dan anak kiri BF >= 0)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Case Right-Right", alasan: "RR memakai rotateLeft." },
            { id: "c", teks: "Case Left-Right", alasan: "LR memakai rotasi ganda (kiri lalu kanan)." },
          ],
          petunjuk: "Miring ke kiri diluruskan dengan memutar ke kanan.",
        },
      ],
    },
    {
      kode: "OP-AVL-ROT-KIRI",
      urutan: 3,
      nama: "rotateLeft(AvlNode x) - Case RR",
      signature: "public AvlNode rotateLeft(AvlNode x)",
      ringkasan: "Rotasi kiri tunggal untuk meluruskan cabang berat kanan (Right-Right).",
      penjelasanKonsep:
        "Kebalikan dari rotasi kanan: ketika cabang miring ke kanan-kanan (misal 10 -> 20 -> 30, BF = -2), angkat y = x.right jadi root baru, turunkan x ke y.left, dan pindahkan anak kiri lama y (T2) ke x.right.",
      poinPenting: [
        "y = x.right; T2 = y.left;",
        "y.left = x; x.right = T2;",
        "Perbarui x.height dulu lalu y.height.",
      ],
      contohKodeJava: `public AvlNode rotateLeft(AvlNode x) {
  AvlNode y = x.right;
  AvlNode t2 = y.left;
  y.left = x;
  x.right = t2;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  return y;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 10, indeks: 0, catatan: "BF=-2" },
            { id: "a2", nilai: 20, indeks: 2, catatan: "BF=-1" },
            { id: "a6", nilai: 30, indeks: 6, catatan: "BF=0" },
          ]),
          sorotan: ["a0", "a2"],
          kodeTerkait: "Case RR: rotateLeft(10)",
          narasi: "Pohon miring ke kanan (10 -> 20 -> 30) dengan BF = -2 di root 10.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "a2", nilai: 20, indeks: 0, catatan: "BF=0" },
            { id: "a0", nilai: 10, indeks: 1, catatan: "BF=0" },
            { id: "a6", nilai: 30, indeks: 2, catatan: "BF=0" },
          ]),
          sorotan: ["a2"],
          kodeTerkait: "return y; // 20 jadi root baru",
          narasi: "Rotasi kiri mengangkat 20 menjadi root dengan anak 10 dan 30.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-RL-1",
          indikator: "I4",
          pertanyaan: "Pada pohon miring kanan 10 -> 20 -> 30, rotasi apa yang menyeimbangkannya?",
          opsi: [
            { id: "a", teks: "Single Rotate Left pada node 10", benar: true, alasan: "Benar! Case Right-Right diselesaikan dengan rotateLeft." },
            { id: "b", teks: "Single Rotate Right pada node 10", alasan: "10 tidak punya anak kiri." },
            { id: "c", teks: "Double Rotation LR", alasan: "Tidak berbentuk zig-zag." },
          ],
          petunjuk: "Semua node condong ke sisi kanan.",
        },
        {
          id: "AVL-RL-2",
          indikator: "I2",
          pertanyaan: "Kapan dibutuhkan Double Rotation (Left-Right atau Right-Left)?",
          opsi: [
            { id: "a", teks: "Saat cabang tidak seimbang berbentuk zig-zag (misal berat kiri tapi anak kiri berat kanan)", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Saat pohon sudah seimbang", alasan: "Pohon seimbang tidak perlu rotasi." },
            { id: "c", teks: "Setiap kali insert node baru", alasan: "Rotasi hanya jika |BF| > 1." },
          ],
          petunjuk: "Ingat bentuk belokan LR (kiri lalu kanan) atau RL (kanan lalu kiri).",
        },
        {
          id: "AVL-RL-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu satu kali operasi rotateLeft() atau rotateRight()?",
          opsi: [
            { id: "a", teks: "O(1) karena hanya mengubah beberapa pointer dan 2 tinggi node", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(n)", alasan: "Tidak menelusuri seluruh pohon." },
            { id: "c", teks: "O(n log n)", alasan: "Konstan O(1)." },
          ],
          petunjuk: "Apakah ada perulangan di dalam rotateLeft()?",
        },
      ],
    },
    {
      kode: "OP-AVL-INSERT",
      urutan: 4,
      nama: "Alur Lengkap AVL Insert",
      signature: "public AvlNode insert(AvlNode node, int key)",
      ringkasan: "Gabungkan sisip BST + update tinggi + hitung BF + pilih rotasi yang cocok (LL, RR, LR, RL).",
      penjelasanKonsep:
        "AVL Insert terdiri dari 4 langkah pasti: (1) sisip biasa seperti BST, (2) perbarui node.height = 1 + max(left, right), (3) hitung bf = getBalance(node), (4) jika bf > 1 atau bf < -1, lakukan rotasi sesuai kasusnya.",
      poinPenting: [
        "4 kasus rotasi: LL (bf > 1 && key < node.left.key), RR (bf < -1 && key > node.right.key), LR (rotasi kiri anak kiri lalu kanan), RL (rotasi kanan anak kanan lalu kiri).",
      ],
      contohKodeJava: `// Setelah sisip BST & update height:
int bf = getBalance(node);
if (bf > 1 && key < node.left.key) return rotateRight(node);
if (bf < -1 && key > node.right.key) return rotateLeft(node);`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "BF=+2" },
            { id: "a1", nilai: 10, indeks: 1, catatan: "BF=-1" },
            { id: "a4", nilai: 20, indeks: 4, catatan: "BF=0" },
          ], { keterangan: "Zig-zag 30 -> 10 -> 20 (Case LR): rotateLeft(10) dulu lalu rotateRight(30)." }),
          sorotan: ["a1", "a4"],
          kodeTerkait: "node.left = rotateLeft(node.left); return rotateRight(node);",
          narasi: "Kasus zig-zag LR diluruskan dulu jadi LL (30 -> 20 -> 10), lalu diputar kanan sehingga 20 menjadi root.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-IN-1",
          indikator: "I4",
          pertanyaan: "Kita memasukkan urutan 30, 10, 20 ke AVL Tree kosong. Kasus rotasi apa yang terjadi?",
          opsi: [
            { id: "a", teks: "Left-Right (LR) -> hasil akhirnya root = 20, kiri = 10, kanan = 30", benar: true, alasan: "Benar! 10 masuk kiri 30, lalu 20 masuk kanan 10 (zig-zag LR)." },
            { id: "b", teks: "Right-Right (RR)", alasan: "20 masuk di subtree kiri dari 30." },
            { id: "c", teks: "Tidak perlu rotasi", alasan: "BF di 30 adalah +2." },
          ],
          petunjuk: "10 < 30 (kiri), lalu 20 > 10 (kanan).",
        },
        {
          id: "AVL-IN-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas pencarian pada AVL Tree bahkan pada kasus terburuk (input terurut)?",
          opsi: [
            { id: "a", teks: "Selalu dijamin O(log n)", benar: true, alasan: "Tepat! Rotasi mencegah pohon menjadi miring." },
            { id: "b", teks: "O(n)", alasan: "O(n) hanya pada BST biasa tanpa penyeimbangan." },
            { id: "c", teks: "O(n^2)", alasan: "Jauh lebih cepat." },
          ],
          petunjuk: "Itulah alasan utama AVL Tree diciptakan.",
        },
        {
          id: "AVL-IN-3",
          indikator: "I3",
          pertanyaan: "Langkah yang wajib dijalankan tepat sebelum menghitung getBalance(node) saat pulang dari rekursi insert adalah...",
          opsi: [
            { id: "a", teks: "Memperbarui node.height = 1 + Math.max(height(left), height(right))", benar: true, alasan: "Benar! Tanpa memperbarui tinggi, nilai BF akan usang." },
            { id: "b", teks: "Menghapus daun", alasan: "Tidak ada yang dihapus." },
            { id: "c", teks: "Mereset height menjadi 0", alasan: "Tinggi minimal 1." },
          ],
          petunjuk: "getBalance bergantung pada atribut height.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menghitung Balance Factor AVL Tree",
    konteksKasus: "Deteksi Ketidakseimbangan AVL",
    narasiKasus:
      "Implementasikan fungsi getBalance(AvlNode node) yang menghitung selisih tinggi subtree kiri dan kanan (height(left) - height(right)) untuk mendeteksi kebutuhan rotasi AVL.",
    ringkasanKonsep:
      "getBalance mengembalikan 0 bila node null, dan height(node.left) - height(node.right) bila tidak null.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "a0", nilai: 30, indeks: 0, catatan: "h=3, BF=+2" },
          { id: "a1", nilai: 20, indeks: 1, catatan: "h=2, BF=+1" },
          { id: "a3", nilai: 10, indeks: 3, catatan: "h=1, BF=0" },
        ]),
        sorotan: ["a0"],
        kodeTerkait: "height(30.left) - height(30.right) = 2 - 0 = +2",
        narasi: "Simpul 30 terdeteksi tidak seimbang karena BF = +2.",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "a1", nilai: 20, indeks: 0, catatan: "h=2, BF=0" },
          { id: "a3", nilai: 10, indeks: 1, catatan: "h=1, BF=0" },
          { id: "a0", nilai: 30, indeks: 2, catatan: "h=1, BF=0" },
        ]),
        sorotan: ["a1"],
        kodeTerkait: "height(20.left) - height(20.right) = 1 - 1 = 0",
        narasi: "Setelah diseimbangkan, BF pada root 20 menjadi 0.",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "a0", nilai: 30, indeks: 0, catatan: "h=3" },
      { id: "a1", nilai: 20, indeks: 1, catatan: "h=2" },
      { id: "a3", nilai: 10, indeks: 3, catatan: "h=1" },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "a1", nilai: 20, indeks: 0, catatan: "BF=0" },
      { id: "a3", nilai: 10, indeks: 1, catatan: "BF=0" },
      { id: "a0", nilai: 30, indeks: 2, catatan: "BF=0" },
    ]),
    soalTahap1: {
      id: "UA-AVL-1",
      indikator: "I2",
      pertanyaan: "Nilai Balance Factor +2 pada sebuah simpul AVL menandakan...",
      opsi: [
        { id: "a", teks: "Subtree kiri terlalu tinggi (lebih tinggi 2 level dari kanan)", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Subtree kanan terlalu tinggi", alasan: "Berat kanan ditandai nilai negatif (-2)." },
        { id: "c", teks: "Pohon dalam keadaan seimbang", alasan: "Batas seimbang hanya -1..+1." },
      ],
      petunjuk: "Ingat rumus kiri minus kanan.",
    },
    soalTahap2: {
      id: "UA-AVL-2",
      indikator: "I4",
      pertanyaan: "Pada pohon [30 (kiri 20 -> kiri 10)], berapa nilai BF di simpul 20?",
      opsi: [
        { id: "a", teks: "+1 (kiri tinggi 1, kanan tinggi 0)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "+2", alasan: "+2 adalah BF milik simpul 30." },
        { id: "c", teks: "0", alasan: "20 punya anak kiri 10, anak kanan null." },
      ],
      petunjuk: "Hitung height(20.left) - height(20.right).",
    },
    soalTahap3I1: {
      id: "UA-AVL-3A",
      indikator: "I1",
      pertanyaan: "Input dan output fungsi getBalance(AvlNode node) adalah...",
      opsi: [
        { id: "a", teks: "Input: AvlNode -> Output: int (selisih tinggi kiri dan kanan)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Input: int -> Output: boolean", alasan: "Fungsi mengembalikan angka selisih int." },
        { id: "c", teks: "Input: array -> Output: void", alasan: "Bukan array." },
      ],
      petunjuk: "Lihat signature public int getBalance(AvlNode node).",
    },
    soalTahap3I2: {
      id: "UA-AVL-3B",
      indikator: "I2",
      pertanyaan: "Apa yang harus dikembalikan getBalance(null)?",
      opsi: [
        { id: "a", teks: "0 (mencegah NullPointerException)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "1", alasan: "Node kosong tidak punya tinggi." },
        { id: "c", teks: "-1", alasan: "Seharusnya 0." },
      ],
      petunjuk: "Cek syarat if (node == null).",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah node bernilai null; jika ya kembalikan 0." },
      { id: "L2", teks: "Ambil tinggi subtree kiri (0 jika node.left null, selain itu node.left.height)." },
      { id: "L3", teks: "Ambil tinggi subtree kanan (0 jika node.right null, selain itu node.right.height)." },
      { id: "L4", teks: "Kembalikan hasil tinggi kiri dikurangi tinggi kanan." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Jumlahkan seluruh nilai key di kiri dan kanan.", alasan: "Balance Factor memakai tinggi (height), bukan nilai key." },
    ],
    petunjukIdentifikasi: "Cek null -> ambil tinggi kiri -> ambil tinggi kanan -> hitung selisih.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA node = null MAKA KEMBALIKAN 0", indent: 0 },
      { id: "P2", teks: "tKiri <- JIKA node.left = null MAKA 0 SELAIN ITU node.left.height", indent: 0 },
      { id: "P3", teks: "tKanan <- JIKA node.right = null MAKA 0 SELAIN ITU node.right.height", indent: 0 },
      { id: "P4", teks: "KEMBALIKAN tKiri - tKanan", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "KEMBALIKAN tKiri + tKanan", alasan: "Menjumlahkan tinggi bukan mencari selisih keseimbangan." },
    ],
    petunjukPseudocode: "Hitung tKiri dan tKanan dengan aman dari null, lalu kurangkan.",
    soalEvaluasiAlgoritma: {
      id: "UA-AVL-5",
      indikator: "I5",
      pertanyaan: "Jika kode langsung menulis return node.left.height - node.right.height; tanpa cek null pada anak, kapan program crash?",
      opsi: [
        { id: "a", teks: "Saat node tidak punya anak kiri atau kanan (misalnya node daun)", benar: true, alasan: "Tepat! Mengakses .height pada null memicu NullPointerException." },
        { id: "b", teks: "Hanya saat pohon berisi lebih dari 10 node", alasan: "Daun di pohon kecil pun punya anak null." },
        { id: "c", teks: "Tidak pernah crash", alasan: "Pasti crash di daun." },
      ],
      petunjuk: "Apa nilai node.left pada sebuah daun?",
    },
    soalVariabelTipe: {
      id: "UA-AVL-6A",
      indikator: "I6",
      pertanyaan: "Tipe variabel lokal tKiri dan tKanan pada getBalance adalah...",
      opsi: [
        { id: "a", teks: "int", benar: true, alasan: "Benar!" },
        { id: "b", teks: "AvlNode", alasan: "Yang disimpan adalah angka tinggi." },
        { id: "c", teks: "boolean", alasan: "Salah tipe." },
      ],
      petunjuk: "Tinggi pohon adalah bilangan bulat.",
    },
    namaBerkasJava: "AvlTree.java",
    kelasPendukung: [{ nama: "AvlNode.java", isi: KELAS_AVL_NODE }],
    modeKode: "isian",
    templateKodeJava: `public int getBalance(AvlNode node) {
  if ({{b:1}}) {
      return 0;
  }
  int tKiri = (node.left == null) ? 0 : node.left.height;
  int tKanan = (node.right == null) ? 0 : {{b:2}};
  return {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "node == null", petunjuk: "Cek apakah simpul kosong." },
      "2": { jawaban: "node.right.height", petunjuk: "Tinggi dari anak kanan." },
      "3": { jawaban: "tKiri - tKanan", petunjuk: "Rumus Balance Factor." },
    },
    solusiReferensiJava: `public int getBalance(AvlNode node) {
  if (node == null) {
      return 0;
  }
  int tKiri = (node.left == null) ? 0 : node.left.height;
  int tKanan = (node.right == null) ? 0 : node.right.height;
  return tKiri - tKanan;
}`,
    kasusUjiJava: [
      { nama: "berat_kiri", tag: "normal", ringkasanInput: "tKiri=2, tKanan=0", argumenEksekusi: { tKiri: 2, tKanan: 0 }, hasilDiharapkan: 2 },
      { nama: "seimbang", tag: "normal", ringkasanInput: "tKiri=1, tKanan=1", argumenEksekusi: { tKiri: 1, tKanan: 1 }, hasilDiharapkan: 0 },
      { nama: "berat_kanan", tag: "normal", ringkasanInput: "tKiri=0, tKanan=2", argumenEksekusi: { tKiri: 0, tKanan: 2 }, hasilDiharapkan: -2 },
      { nama: "node_null", tag: "kosong", ringkasanInput: "node = null", argumenEksekusi: { isNull: true }, hasilDiharapkan: 0 },
    ],
    evaluasiKodeSandbox: "avl",
    soalUjiProgramI8: {
      id: "UA-AVL-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika anak kiri punya height = 1 dan anak kanan punya height = 3, apa nilai kembalian getBalance(node)?",
      opsi: [
        { id: "a", teks: "-2", benar: true, alasan: "Benar! 1 - 3 = -2." },
        { id: "b", teks: "2", alasan: "Ingat urutan: kiri minus kanan." },
        { id: "c", teks: "4", alasan: "Bukan penjumlahan." },
      ],
      petunjuk: "Hitung 1 - 3.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-AVL-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode AVL berikut:",
      kodeBaris: [
        "public int getBalance(AvlNode node) {",
        "    if (node == null) return 0;",
        "    int tKiri = (node.left == null) ? 0 : node.left.height;",
        "    int tKanan = (node.right == null) ? 0 : node.right.height",
        "    return tKiri - tKanan;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa tanda titik koma (;) di akhir pernyataan.",
      petunjuk: "Periksa ujung baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-AVL-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode AVL berikut:",
      kodeBaris: [
        "public int getBalance(AvlNode node) {",
        "    if (node == null) return 0;",
        "    int tKiri = (node.left == null) ? 0 : node.left.height;",
        "    int tKanan = (node.right == null) ? 0 : node.right.height;",
        "    return tKiri + tKanan;",
        "}",
      ],
      barisKunci: 5,
      alasanKunci: "Baris 5 menjumlahkan tKiri + tKanan; Balance Factor adalah selisih tKiri - tKanan.",
      petunjuk: "Periksa operator matematika di baris 5.",
    },
  },
};
