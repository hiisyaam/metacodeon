import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_CBT: DefinisiJalurTopik = {
  kode: "TP-CBT",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 2,
  nama: "Complete Binary Tree",
  deskripsi:
    "Binary Tree yang setiap levelnya penuh kecuali level terakhir yang diisi rapat dari kiri ke kanan, ideal disimpan sebagai array tanpa celah.",
  prasyaratDisarankan: ["Binary Tree"],
  jenisVisual: "tree-array",
  kerangkaKelasJava: `class CompleteBinaryTree {
  int[] tree;
  int size;
  // Sisip selalu di indeks size (kiri ke kanan per level)
}`,
  pengantarMateri:
    "Complete Binary Tree adalah pondasi utama untuk Heap Tree. Karena tidak ada lubang di tengah array, setiap simpul baru selalu masuk rapi di indeks size.",
  operasiInti: [
    {
      kode: "OP-CBT-KLASIFIKASI",
      urutan: 1,
      nama: "Syarat Complete Binary Tree",
      signature: "public boolean isComplete()",
      ringkasan: "Membedakan Complete, Full, dan Skewed Binary Tree.",
      penjelasanKonsep:
        "Suatu Binary Tree disebut Complete jika seluruh level penuh kecuali mungkin level paling bawah, dan seluruh daun di level paling bawah berkumpul rapat di sebelah kiri tanpa ada lubang kosong di kirinya.",
      poinPenting: [
        "Tidak boleh ada anak kanan tanpa anak kiri pada level terakhir.",
        "Dalam array, elemen terisi rapat dari indeks 0 sampai size - 1 tanpa celah null.",
      ],
      contohKodeJava: `// Contoh array Complete Binary Tree: [10, 20, 30, 40, 50]
// Tidak ada slot kosong di antara indeks 0 sampai size - 1.`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
          ], { arrayTampil: [10, 20, 30, 40, null], keterangan: "Level terakhir terisi dari kiri (indeks 3), jadi ini Complete Binary Tree." }),
          sorotan: ["c3"],
          kodeTerkait: "size = 4; // rapat dari indeks 0..3",
          narasi: "Simpul 40 mengisi posisi paling kiri pada level 2 (indeks 3).",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-K-1",
          indikator: "I2",
          pertanyaan: "Jika root 10 punya anak kiri 20 dan anak kanan 30, lalu 20 hanya punya anak kanan 40 (anak kirinya kosong), apakah pohon ini Complete?",
          opsi: [
            { id: "a", teks: "Bukan Complete, karena ada celah kosong di sebelah kiri simpul 40", benar: true, alasan: "Benar! Level terakhir harus diisi dari paling kiri." },
            { id: "b", teks: "Ya, tetap Complete", alasan: "Anak kiri dari 20 tidak boleh dilewati." },
            { id: "c", teks: "Full Binary Tree", alasan: "Full mengharuskan tiap node punya 0 atau 2 anak." },
          ],
          petunjuk: "Periksa apakah ada celah kosong di sebelah kiri level bawah.",
        },
        {
          id: "CBT-K-2",
          indikator: "I5",
          pertanyaan: "Mengapa Complete Binary Tree sangat hemat memori saat disimpan di dalam array?",
          opsi: [
            { id: "a", teks: "Tidak ada indeks kosong yang terbuang dan tidak butuh pointer left/right", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Karena ukurannya selalu 3 elemen", alasan: "Bisa menampung banyak elemen." },
            { id: "c", teks: "Karena tidak bisa diisi angka negatif", alasan: "Bisa menyimpan bilangan bulat apa pun." },
          ],
          petunjuk: "Bandingkan dengan pohon miring (skewed) di array yang banyak slot kosong.",
        },
        {
          id: "CBT-K-3",
          indikator: "I4",
          pertanyaan: "Pada Complete Binary Tree dengan 5 simpul (indeks 0..4), simpul ke-6 yang baru masuk akan menempati indeks...",
          opsi: [
            { id: "a", teks: "5 (anak kiri dari indeks 2)", benar: true, alasan: "Benar! 2 * 2 + 1 = 5." },
            { id: "b", teks: "6", alasan: "Indeks 5 belum terisi." },
            { id: "c", teks: "0", alasan: "0 sudah ditempati root." },
          ],
          petunjuk: "Sisip selalu di indeks size.",
        },
      ],
    },
    {
      kode: "OP-CBT-SISIP",
      urutan: 2,
      nama: "sisipLevelOrder(int nilai)",
      signature: "public void insert(int nilai)",
      ringkasan: "Menyisipkan elemen baru tepat pada indeks size dalam waktu O(1).",
      penjelasanKonsep:
        "Karena sifat Complete Binary Tree, posisi level-order berikutnya selalu tepat berada di tree[size]. Cek dulu apakah size == tree.length, lalu simpan tree[size] = nilai dan naikkan size++.",
      poinPenting: [
        "Penyisipan di CBT berbasis array berjalan O(1).",
        "Pastikan cek kapasitas penuh sebelum mengisi tree[size].",
      ],
      contohKodeJava: `public void insert(int nilai) {
  if (size == tree.length) return;
  tree[size] = nilai;
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
          ], { arrayTampil: [10, 20, 30, 40, null] }),
          sorotan: ["c1"],
          kodeTerkait: "// size = 4, nilai baru = 50",
          narasi: "Slot kosong pertama berada di indeks 4 (anak kanan dari simpul 20).",
        },
        {
          langkahId: "f2",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
            { id: "c4", nilai: 50, indeks: 4 },
          ], { arrayTampil: [10, 20, 30, 40, 50] }),
          sorotan: ["c4"],
          kodeTerkait: "tree[size] = nilai; size++;",
          narasi: "Nilai 50 masuk di indeks 4 dan size naik menjadi 5.",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-S-1",
          indikator: "I4",
          pertanyaan: "Array CBT berisi [10, 20, 30, 40] (size = 4). Setelah insert(50), 50 menjadi anak dari simpul bernilai...",
          opsi: [
            { id: "a", teks: "20 (anak kanan, indeks parent = (4-1)/2 = 1)", benar: true, alasan: "Tepat! Indeks 1 berisi nilai 20." },
            { id: "b", teks: "30", alasan: "30 ada di indeks 2 (anaknya di indeks 5 dan 6)." },
            { id: "c", teks: "10", alasan: "10 sudah punya dua anak (20 dan 30)." },
          ],
          petunjuk: "Hitung induk dari indeks 4 memakai (4 - 1) / 2.",
        },
        {
          id: "CBT-S-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu penyisipan node baru pada Complete Binary Tree berbasis array?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Benar! Langsung taruh di indeks size." },
            { id: "b", teks: "O(n)", alasan: "Tidak perlu mencari slot kosong dengan loop." },
            { id: "c", teks: "O(n log n)", alasan: "Tidak ada pengurutan." },
          ],
          petunjuk: "Lihat ada berapa baris kode pada insert().",
        },
        {
          id: "CBT-S-3",
          indikator: "I2",
          pertanyaan: "Apa yang wajib dicek sebelum menjalankan tree[size] = nilai;?",
          opsi: [
            { id: "a", teks: "size == tree.length (array penuh)", benar: true, alasan: "Benar! Mencegah ArrayIndexOutOfBounds." },
            { id: "b", teks: "nilai == 0", alasan: "Nilai 0 boleh disimpan." },
            { id: "c", teks: "size == 0", alasan: "Justru saat size == 0, kita harus mengisi root di indeks 0." },
          ],
          petunjuk: "Cek batas kapasitas array.",
        },
      ],
    },
    {
      kode: "OP-CBT-PARENT",
      urutan: 3,
      nama: "indeksParent(int i)",
      signature: "public int parentIndex(int i)",
      ringkasan: "Menghitung indeks parent dari simpul ke-i dengan rumus (i - 1) / 2.",
      penjelasanKonsep:
        "Pada array 0-based, anak kiri dari parent p ada di 2p+1 dan anak kanan di 2p+2. Kebalikannya, untuk indeks i > 0, parent-nya selalu berada di (i - 1) / 2 dalam pembagian bilangan bulat Java.",
      poinPenting: [
        "Root (i == 0) tidak memiliki parent (kembalikan -1).",
        "Baik anak kiri (3) maupun anak kanan (4) sama-sama mengembalikan parent = 1.",
      ],
      contohKodeJava: `public int parentIndex(int i) {
  if (i <= 0) return -1;
  return (i - 1) / 2;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
            { id: "c4", nilai: 50, indeks: 4 },
          ], { arrayTampil: [10, 20, 30, 40, 50], keterangan: "parentIndex(3) = 1 dan parentIndex(4) = 1 (keduanya anak dari 20)." }),
          sorotan: ["c1", "c3", "c4"],
          kodeTerkait: "(3 - 1) / 2 = 1; (4 - 1) / 2 = 1;",
          narasi: "Simpul 40 (indeks 3) dan 50 (indeks 4) sama-sama berinduk ke simpul 20 (indeks 1).",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-P-1",
          indikator: "I4",
          pertanyaan: "Berapa hasil parentIndex(6) pada Complete Binary Tree 0-based?",
          opsi: [
            { id: "a", teks: "2", benar: true, alasan: "Benar! (6 - 1) / 2 = 5 / 2 = 2." },
            { id: "b", teks: "3", alasan: "6 / 2 = 3, tapi rumus 0-based memakai (i - 1) / 2." },
            { id: "c", teks: "1", alasan: "Anak dari 1 adalah indeks 3 dan 4." },
          ],
          petunjuk: "Ingat pembagian bulat di Java membuang angka di belakang koma.",
        },
        {
          id: "CBT-P-2",
          indikator: "I2",
          pertanyaan: "Apa nilai kembalian parentIndex(0)?",
          opsi: [
            { id: "a", teks: "-1 (root tidak memiliki parent)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "0", alasan: "Root bukan parent bagi dirinya sendiri." },
            { id: "c", teks: "1", alasan: "1 adalah anak kiri root." },
          ],
          petunjuk: "Cek cabang if (i <= 0).",
        },
        {
          id: "CBT-P-3",
          indikator: "I10",
          pertanyaan: "Jika seseorang memakai rumus i / 2 (tanpa dikurangi 1) pada array 0-based, untuk indeks 2 (anak kanan root) hasil salahnya adalah...",
          opsi: [
            { id: "a", teks: "1 (padahal induk sebenarnya adalah 0)", benar: true, alasan: "Tepat! 2 / 2 = 1, sedangkan (2 - 1) / 2 = 0." },
            { id: "b", teks: "0 (tetap benar)", alasan: "2 / 2 menghasilkan 1, bukan 0." },
            { id: "c", teks: "-1", alasan: "2 / 2 = 1." },
          ],
          petunjuk: "Hitung 2 / 2 dibanding (2 - 1) / 2.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Level-Order pada Complete Binary Tree",
    konteksKasus: "Penjadwalan Node Pohon Lengkap",
    narasiKasus:
      "Complete Binary Tree disimpan di array int[] tree berukuran 8 dengan isi awal [10, 20, 30, 40] (size = 4). Lengkapi method insert(int nilai) agar menyisipkan nilai di posisi level-order berikutnya.",
    ringkasanKonsep:
      "insert() mengecek apakah array penuh, menempatkan nilai di tree[size], lalu menaikkan size++.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("tree-array", [
          { id: "c0", nilai: 10, indeks: 0 },
          { id: "c1", nilai: 20, indeks: 1 },
          { id: "c2", nilai: 30, indeks: 2 },
          { id: "c3", nilai: 40, indeks: 3 },
        ], { arrayTampil: [10, 20, 30, 40, null] }),
        sorotan: ["c3"],
        kodeTerkait: "if (size == tree.length) return;",
        narasi: "Array berisi 4 elemen. Slot berikutnya berada di indeks 4.",
      },
      {
        langkahId: "u2",
        state: buatTree("tree-array", [
          { id: "c0", nilai: 10, indeks: 0 },
          { id: "c1", nilai: 20, indeks: 1 },
          { id: "c2", nilai: 30, indeks: 2 },
          { id: "c3", nilai: 40, indeks: 3 },
          { id: "c4", nilai: 50, indeks: 4 },
        ], { arrayTampil: [10, 20, 30, 40, 50] }),
        sorotan: ["c4"],
        kodeTerkait: "tree[size] = nilai; size++;",
        narasi: "Nilai 50 masuk di indeks 4 dan size menjadi 5.",
      },
    ],
    keadaanAwal: buatTree("tree-array", [
      { id: "c0", nilai: 10, indeks: 0 },
      { id: "c1", nilai: 20, indeks: 1 },
      { id: "c2", nilai: 30, indeks: 2 },
      { id: "c3", nilai: 40, indeks: 3 },
    ], { arrayTampil: [10, 20, 30, 40, null] }),
    keadaanAkhir: buatTree("tree-array", [
      { id: "c0", nilai: 10, indeks: 0 },
      { id: "c1", nilai: 20, indeks: 1 },
      { id: "c2", nilai: 30, indeks: 2 },
      { id: "c3", nilai: 40, indeks: 3 },
      { id: "c4", nilai: 50, indeks: 4 },
    ], { arrayTampil: [10, 20, 30, 40, 50] }),
    soalTahap1: {
      id: "UA-CBT-1",
      indikator: "I2",
      pertanyaan: "Di indeks array mana elemen baru selalu ditempatkan pada Complete Binary Tree?",
      opsi: [
        { id: "a", teks: "Indeks size (slot kosong paling kiri berikutnya)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Indeks 0", alasan: "Indeks 0 sudah dipakai root." },
        { id: "c", teks: "Indeks size - 1", alasan: "Indeks size - 1 sudah terisi elemen terakhir." },
      ],
      petunjuk: "Jika ada 4 elemen (indeks 0..3), indeks kosong pertama adalah 4.",
    },
    soalTahap2: {
      id: "UA-CBT-2",
      indikator: "I4",
      pertanyaan: "Setelah 50 masuk di indeks 4, jika kita menyisipkan 60 lagi, 60 akan menjadi anak kiri dari simpul...",
      opsi: [
        { id: "a", teks: "30 (indeks 2)", benar: true, alasan: "Benar! Indeks 5 punya parent (5-1)/2 = 2 yaitu 30." },
        { id: "b", teks: "20 (indeks 1)", alasan: "20 sudah punya 2 anak (40 dan 50)." },
        { id: "c", teks: "40 (indeks 3)", alasan: "Indeks 5 lebih dulu daripada 7." },
      ],
      petunjuk: "Hitung parent dari indeks 5.",
    },
    soalTahap3I1: {
      id: "UA-CBT-3A",
      indikator: "I1",
      pertanyaan: "Dari [10, 20, 30, 40] (size=4), setelah insert(50), isi array aktif dan size adalah...",
      opsi: [
        { id: "a", teks: "[10, 20, 30, 40, 50], size = 5", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[50, 10, 20, 30, 40], size = 5", alasan: "Tidak menggeser root." },
        { id: "c", teks: "[10, 20, 30, 50], size = 4", alasan: "40 tidak ditimpa." },
      ],
      petunjuk: "Tambahkan 50 di posisi akhir.",
    },
    soalTahap3I2: {
      id: "UA-CBT-3B",
      indikator: "I2",
      pertanyaan: "Saat array CBT kosong (size = 0) lalu dipanggil insert(15), di indeks mana 15 tersimpan?",
      opsi: [
        { id: "a", teks: "Indeks 0 (sebagai root)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Indeks 1", alasan: "Array 0-based selalu mulai di indeks 0." },
        { id: "c", teks: "Ditolak", alasan: "Kosong artinya masih ada ruang penuh." },
      ],
      petunjuk: "tree[0] = 15.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah array sudah penuh (size == tree.length); jika ya hentikan." },
      { id: "L2", teks: "Simpan nilai baru ke dalam tree[size]." },
      { id: "L3", teks: "Tambahkan penghitung size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Tukar nilai baru dengan root setiap kali menyisip.", alasan: "CBT biasa tidak melakukan pertukaran (swap); itu hanya pada Heap." },
    ],
    petunjukIdentifikasi: "Cek penuh -> isi tree[size] -> naikkan size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA size = panjang(tree) MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "tree[size] <- nilai", indent: 0 },
      { id: "P3", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "tree[0] <- nilai", alasan: "Menimpa root." },
    ],
    petunjukPseudocode: "Tiga baris singkat dan langsung.",
    soalEvaluasiAlgoritma: {
      id: "UA-CBT-5",
      indikator: "I5",
      pertanyaan: "Jika size++ ditulis sebelum tree[size] = nilai;, lubang kosong muncul di indeks mana saat array awal kosong?",
      opsi: [
        { id: "a", teks: "Indeks 0 kosong dan nilai masuk di indeks 1 sehingga melanggar sifat CBT", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Tetap valid", alasan: "Indeks 0 tidak terisi root." },
        { id: "c", teks: "Nilai masuk di indeks -1", alasan: "size naik jadi 1, bukan -1." },
      ],
      petunjuk: "Telusuri dari size = 0.",
    },
    soalVariabelTipe: {
      id: "UA-CBT-6A",
      indikator: "I6",
      pertanyaan: "Tipe data array penyimpan simpul pada class CompleteBinaryTree adalah...",
      opsi: [
        { id: "a", teks: "int[]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "boolean[]", alasan: "Menyimpan angka simpul, bukan boolean." },
        { id: "c", teks: "String", alasan: "Bukan String tunggal." },
      ],
      petunjuk: "Lihat kerangka class CompleteBinaryTree.",
    },
    namaBerkasJava: "CompleteBinaryTree.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void insert(int nilai) {
  if ({{b:1}}) {
      return;
  }
  tree[{{b:2}}] = nilai;
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "size == tree.length", petunjuk: "Kondisi array penuh." },
      "2": { jawaban: "size", petunjuk: "Indeks level-order kosong pertama." },
      "3": { jawaban: "size++", petunjuk: "Naikkan jumlah simpul." },
    },
    solusiReferensiJava: `public void insert(int nilai) {
  if (size == tree.length) {
      return;
  }
  tree[size] = nilai;
  size++;
}`,
    kasusUjiJava: [
      { nama: "normal", tag: "normal", ringkasanInput: "[10, 20, 30, 40] + 50", argumenEksekusi: { elemenAwal: [10, 20, 30, 40], nilaiBaru: 50, mode: "cbt" }, hasilDiharapkan: { elemen: [10, 20, 30, 40, 50], size: 5 } },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + 15", argumenEksekusi: { elemenAwal: [], nilaiBaru: 15, mode: "cbt" }, hasilDiharapkan: { elemen: [15], size: 1 } },
    ],
    evaluasiKodeSandbox: "tree-array",
    soalUjiProgramI8: {
      id: "UA-CBT-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah insert(5), insert(8), insert(12) pada CBT kosong, nilai tree[2] dan size adalah...",
      opsi: [
        { id: "a", teks: "tree[2] = 12, size = 3", benar: true, alasan: "Benar!" },
        { id: "b", teks: "tree[2] = 8, size = 3", alasan: "8 ada di indeks 1." },
        { id: "c", teks: "tree[2] = 12, size = 2", alasan: "Ada 3 elemen." },
      ],
      petunjuk: "Indeks 0=5, 1=8, 2=12.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-CBT-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks berikut:",
      kodeBaris: [
        "public void insert(int nilai) {",
        "    if (size == tree.length) return;",
        "    tree[size] = nilai",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) setelah tree[size] = nilai.",
      petunjuk: "Cek ujung baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-CBT-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika berikut:",
      kodeBaris: [
        "public void insert(int nilai) {",
        "    if (size == tree.length) return;",
        "    size++;",
        "    tree[size] = nilai;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 menaikkan size terlalu cepat sehingga indeks 0 dilewati dan saat hampir penuh bisa crash.",
      petunjuk: "Periksa urutan size++ dan tree[size].",
    },
  },
};
