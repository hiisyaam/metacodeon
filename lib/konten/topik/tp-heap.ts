import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_HEAP: DefinisiJalurTopik = {
  kode: "TP-HEAP",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 3,
  nama: "Heap Tree",
  deskripsi:
    "Complete Binary Tree dengan aturan Max-Heap (induk selalu lebih besar atau sama dengan anak), mendukung sift-up dan sift-down dalam O(log n).",
  prasyaratDisarankan: ["Complete Binary Tree"],
  jenisVisual: "tree-array",
  kerangkaKelasJava: `class MaxHeap {
  int[] heap;
  int size;
  // Invarian Max-Heap: heap[parent(i)] >= heap[i]
}`,
  pengantarMateri:
    "Max-Heap menjaga nilai terbesar selalu berada di root (indeks 0). Latih 3 operasi inti Max-Heap lalu kerjakan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-HEAP-KONSEP",
      urutan: 1,
      nama: "Aturan Max-Heap",
      signature: "public boolean validParent(int p, int c)",
      ringkasan: "Memastikan nilai setiap induk >= anak kiri dan anak kanan.",
      penjelasanKonsep:
        "Max-Heap punya dua syarat sekaligus: (1) bentuknya Complete Binary Tree, dan (2) nilai setiap parent selalu lebih besar atau sama dengan nilai anak-anaknya. Oleh karena itu, nilai terbesar selalu ada di heap[0].",
      poinPenting: [
        "Root (heap[0]) selalu menampung nilai maksimum.",
        "Anak kiri dan kanan tidak perlu terurut satu sama lain (berbeda dari BST).",
      ],
      contohKodeJava: `// Contoh Max-Heap valid: [80, 45, 60, 20, 30]
// 80 >= 45 dan 80 >= 60; 45 >= 20 dan 45 >= 30.`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 80, indeks: 0 },
            { id: "h1", nilai: 45, indeks: 1 },
            { id: "h2", nilai: 60, indeks: 2 },
            { id: "h3", nilai: 20, indeks: 3 },
          ], { arrayTampil: [80, 45, 60, 20], keterangan: "Setiap parent >= anaknya, nilai maksimum 80 berada di root." }),
          sorotan: ["h0"],
          kodeTerkait: "heap[0] == 80 (maksimum)",
          narasi: "Semua pasangan induk-anak memenuhi sifat Max-Heap.",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-K-1",
          indikator: "I2",
          pertanyaan: "Manakah array berikut yang merupakan Max-Heap valid?",
          opsi: [
            { id: "a", teks: "[50, 30, 40, 10, 20]", benar: true, alasan: "Benar! 50 >= 30,40 dan 30 >= 10,20." },
            { id: "b", teks: "[50, 60, 40, 10]", alasan: "Induk 50 lebih kecil dari anaknya 60." },
            { id: "c", teks: "[10, 20, 30, 40]", alasan: "Itu Min-Heap, bukan Max-Heap." },
          ],
          petunjuk: "Periksa setiap parent terhadap anaknya (2i+1 dan 2i+2).",
        },
        {
          id: "HEAP-K-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu untuk melihat (peek) nilai terbesar di Max-Heap?",
          opsi: [
            { id: "a", teks: "O(1) karena langsung membaca heap[0]", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "O(n)", alasan: "Tidak perlu mencari ke seluruh array." },
            { id: "c", teks: "O(log n)", alasan: "Membaca root hanya 1 langkah." },
          ],
          petunjuk: "Di mana nilai terbesar selalu berada?",
        },
        {
          id: "HEAP-K-3",
          indikator: "I1",
          pertanyaan: "Pada Max-Heap [70, 50, 65, 10], apakah anak kiri (50) wajib lebih kecil dari anak kanan (65)?",
          opsi: [
            { id: "a", teks: "Tidak wajib, yang penting keduanya <= parent (70)", benar: true, alasan: "Benar! Urutan kiri vs kanan hanya aturan BST, bukan Heap." },
            { id: "b", teks: "Ya, wajib selalu lebih kecil", alasan: "Bukan syarat Heap." },
            { id: "c", teks: "Ya, wajib selalu lebih besar", alasan: "Bukan syarat Heap." },
          ],
          petunjuk: "Bedakan aturan Heap dengan BST.",
        },
      ],
    },
    {
      kode: "OP-HEAP-INSERT",
      urutan: 2,
      nama: "insert(int nilai) + sift-up",
      signature: "public void insert(int nilai)",
      ringkasan: "Taruh di indeks size lalu tukar naik (reheapification upward) selama lebih besar dari parent.",
      penjelasanKonsep:
        "Masukkan nilai baru di akhir array (heap[size]) agar tetap Complete Binary Tree. Lalu bandingkan dengan parent di indeks (i - 1) / 2. Selama i > 0 dan heap[i] > heap[parent], tukar keduanya dan lanjut naik sampai root atau sampai parent >= heap[i].",
      poinPenting: [
        "Langkah 1: taruh di heap[size] lalu naikkan size++.",
        "Langkah 2: sift-up selama i > 0 && heap[i] > heap[(i - 1) / 2].",
        "Kompleksitas waktu O(log n) sesuai tinggi pohon.",
      ],
      contohKodeJava: `public void insert(int nilai) {
  int i = size;
  heap[size] = nilai;
  size++;
  while (i > 0) {
      int p = (i - 1) / 2;
      if (heap[i] > heap[p]) {
          int tmp = heap[i];
          heap[i] = heap[p];
          heap[p] = tmp;
          i = p;
      } else {
          break;
      }
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 50, indeks: 0 },
            { id: "h1", nilai: 30, indeks: 1 },
            { id: "h2", nilai: 40, indeks: 2 },
            { id: "h3", nilai: 10, indeks: 3 },
            { id: "h4", nilai: 60, indeks: 4 },
          ], { arrayTampil: [50, 30, 40, 10, 60] }),
          sorotan: ["h4", "h1"],
          kodeTerkait: "heap[4] = 60; // bandingkan dengan parent 30",
          narasi: "60 masuk di indeks 4. Karena 60 > 30 (parent indeks 1), tukar posisi!",
        },
        {
          langkahId: "f2",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 50, indeks: 0 },
            { id: "h1", nilai: 60, indeks: 1 },
            { id: "h2", nilai: 40, indeks: 2 },
            { id: "h3", nilai: 10, indeks: 3 },
            { id: "h4", nilai: 30, indeks: 4 },
          ], { arrayTampil: [50, 60, 40, 10, 30] }),
          sorotan: ["h1", "h0"],
          kodeTerkait: "// 60 > 50 (root), tukar lagi!",
          narasi: "Sekarang 60 di indeks 1 > root 50, jadi tukar lagi naik ke root.",
        },
        {
          langkahId: "f3",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 60, indeks: 0 },
            { id: "h1", nilai: 50, indeks: 1 },
            { id: "h2", nilai: 40, indeks: 2 },
            { id: "h3", nilai: 10, indeks: 3 },
            { id: "h4", nilai: 30, indeks: 4 },
          ], { arrayTampil: [60, 50, 40, 10, 30] }),
          sorotan: ["h0"],
          kodeTerkait: "// Selesai! 60 kini menjadi root",
          narasi: "Max-Heap kembali valid: [60, 50, 40, 10, 30].",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-IN-1",
          indikator: "I4",
          pertanyaan: "Pada Max-Heap [50, 30, 40, 10], setelah insert(60), urutan array akhirnya adalah...",
          opsi: [
            { id: "a", teks: "[60, 50, 40, 10, 30]", benar: true, alasan: "Benar! 60 bertukar dengan 30 lalu bertukar dengan 50." },
            { id: "b", teks: "[50, 30, 40, 10, 60]", alasan: "Belum dilakukan sift-up." },
            { id: "c", teks: "[60, 30, 40, 10, 50]", alasan: "60 naik melewati 30 dulu sebelum ke 50." },
          ],
          petunjuk: "Lacak dua kali swap dari indeks 4 -> 1 -> 0.",
        },
        {
          id: "HEAP-IN-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu terburuk insert() pada Max-Heap berisi n elemen?",
          opsi: [
            { id: "a", teks: "O(log n)", benar: true, alasan: "Tepat! Paling banyak naik setinggi pohon yaitu log2(n)." },
            { id: "b", teks: "O(n^2)", alasan: "Terlalu besar." },
            { id: "c", teks: "O(n)", alasan: "Kita hanya menelusuri jalur dari daun ke root, bukan semua node." },
          ],
          petunjuk: "Ingat tinggi Complete Binary Tree dengan n simpul.",
        },
        {
          id: "HEAP-IN-3",
          indikator: "I2",
          pertanyaan: "Kapan proses sift-up berhenti?",
          opsi: [
            { id: "a", teks: "Saat i == 0 (mencapai root) atau heap[i] <= heap[parent]", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Saat heap[i] > heap[parent]", alasan: "Justru saat itu masih harus ditukar." },
            { id: "c", teks: "Setelah selalu tepat 1 kali tukar", alasan: "Bisa lebih dari 1 kali tukar sampai root." },
          ],
          petunjuk: "Lihat syarat while dan else break pada kode.",
        },
      ],
    },
    {
      kode: "OP-HEAP-REMOVE-TOP",
      urutan: 3,
      nama: "removeMax() + sift-down",
      signature: "public int removeMax()",
      ringkasan: "Ambil root, pindahkan elemen terakhir ke root, lalu turunkan dengan menukar ke anak terbesar.",
      penjelasanKonsep:
        "Saat mengambil nilai terbesar (heap[0]), pindahkan elemen terakhir heap[size - 1] ke heap[0] lalu kurangi size--. Setelah itu lakukan sift-down: tukar dengan anak yang nilainya paling besar sampai sifat Max-Heap pulih.",
      poinPenting: [
        "Selalu tukar dengan ANAK TERBESAR (bukan sembarang anak kiri/kanan).",
        "Kompleksitas waktu O(log n).",
      ],
      contohKodeJava: `// Ringkasan removeMax():
// 1. int max = heap[0];
// 2. heap[0] = heap[size - 1]; size--;
// 3. Sift-down: tukar dengan anak terbesar hingga parent >= kedua anak.`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 30, indeks: 0 },
            { id: "h1", nilai: 50, indeks: 1 },
            { id: "h2", nilai: 40, indeks: 2 },
            { id: "h3", nilai: 10, indeks: 3 },
          ], { arrayTampil: [30, 50, 40, 10] }),
          sorotan: ["h0", "h1"],
          kodeTerkait: "// 60 diambil, elemen akhir 30 naik ke root",
          narasi: "Anak dari 30 adalah 50 dan 40. Anak terbesarnya adalah 50, jadi tukar 30 dengan 50.",
        },
        {
          langkahId: "f2",
          state: buatTree("tree-array", [
            { id: "h0", nilai: 50, indeks: 0 },
            { id: "h1", nilai: 30, indeks: 1 },
            { id: "h2", nilai: 40, indeks: 2 },
            { id: "h3", nilai: 10, indeks: 3 },
          ], { arrayTampil: [50, 30, 40, 10] }),
          sorotan: ["h0", "h1"],
          kodeTerkait: "// 30 >= 10, sift-down selesai!",
          narasi: "Sifat Max-Heap kembali terpenuhi dengan root baru 50.",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-RM-1",
          indikator: "I10",
          pertanyaan: "Pada sift-down Max-Heap, jika induk bernilai 30 punya anak kiri 40 dan anak kanan 50, dengan siapa 30 harus bertukar?",
          opsi: [
            { id: "a", teks: "50 (anak terbesar), agar 50 >= 40 tetap memenuhi Max-Heap", benar: true, alasan: "Tepat! Kalau ditukar dengan 40, maka 40 < 50 melanggar Max-Heap." },
            { id: "b", teks: "40 (anak kiri selalu)", alasan: "40 lebih kecil dari 50." },
            { id: "c", teks: "Tidak perlu bertukar", alasan: "30 lebih kecil dari anak-anaknya." },
          ],
          petunjuk: "Siapa yang layak naik menjadi induk baru bagi keduanya?",
        },
        {
          id: "HEAP-RM-2",
          indikator: "I3",
          pertanyaan: "Elemen mana yang dipindahkan ke posisi root (indeks 0) sesaat setelah nilai maksimum diambil?",
          opsi: [
            { id: "a", teks: "Elemen terakhir (heap[size - 1]) agar bentuk Complete Binary Tree tetap terjaga", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Angka 0", alasan: "Jangan memasukkan nilai baru sembarangan." },
            { id: "c", teks: "Anak kiri langsung", alasan: "Bisa menimbulkan lubang di tengah array." },
          ],
          petunjuk: "Ingat syarat bentuk Complete Binary Tree.",
        },
        {
          id: "HEAP-RM-3",
          indikator: "I4",
          pertanyaan: "Dari Max-Heap [60, 50, 40, 10, 30], setelah removeMax() 1 kali, root barunya adalah...",
          opsi: [
            { id: "a", teks: "50", benar: true, alasan: "Benar! Nilai terbesar kedua naik ke puncak." },
            { id: "b", teks: "40", alasan: "50 lebih besar dari 40." },
            { id: "c", teks: "30", alasan: "30 turun ke posisi anak." },
          ],
          petunjuk: "Cari nilai terbesar dari sisa elemen.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip dan Sift-Up pada Max-Heap",
    konteksKasus: "Papan Skor Tertinggi (Max-Heap)",
    narasiKasus:
      "Max-Heap berisi [50, 30, 40, 10] (size = 4). Lengkapi method insert(int nilai) untuk memasukkan nilai baru 60 lalu melakukan sift-up sampai sifat Max-Heap terpenuhi.",
    ringkasanKonsep:
      "Tambahkan di heap[size], naikkan size++, lalu tukar ke atas dengan parent (i - 1) / 2 selama heap[i] > heap[parent].",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("tree-array", [
          { id: "h0", nilai: 50, indeks: 0 },
          { id: "h1", nilai: 30, indeks: 1 },
          { id: "h2", nilai: 40, indeks: 2 },
          { id: "h3", nilai: 10, indeks: 3 },
          { id: "h4", nilai: 60, indeks: 4 },
        ], { arrayTampil: [50, 30, 40, 10, 60] }),
        sorotan: ["h4"],
        kodeTerkait: "heap[size] = nilai; size++;",
        narasi: "60 masuk di indeks 4.",
      },
      {
        langkahId: "u2",
        state: buatTree("tree-array", [
          { id: "h0", nilai: 60, indeks: 0 },
          { id: "h1", nilai: 50, indeks: 1 },
          { id: "h2", nilai: 40, indeks: 2 },
          { id: "h3", nilai: 10, indeks: 3 },
          { id: "h4", nilai: 30, indeks: 4 },
        ], { arrayTampil: [60, 50, 40, 10, 30] }),
        sorotan: ["h0"],
        kodeTerkait: "while (i > 0 && heap[i] > heap[p]) swap",
        narasi: "60 naik melewati 30 dan 50 hingga menempati root.",
      },
    ],
    keadaanAwal: buatTree("tree-array", [
      { id: "h0", nilai: 50, indeks: 0 },
      { id: "h1", nilai: 30, indeks: 1 },
      { id: "h2", nilai: 40, indeks: 2 },
      { id: "h3", nilai: 10, indeks: 3 },
    ], { arrayTampil: [50, 30, 40, 10] }),
    keadaanAkhir: buatTree("tree-array", [
      { id: "h0", nilai: 60, indeks: 0 },
      { id: "h1", nilai: 50, indeks: 1 },
      { id: "h2", nilai: 40, indeks: 2 },
      { id: "h3", nilai: 10, indeks: 3 },
      { id: "h4", nilai: 30, indeks: 4 },
    ], { arrayTampil: [60, 50, 40, 10, 30] }),
    soalTahap1: {
      id: "UA-HEAP-1",
      indikator: "I2",
      pertanyaan: "Syarat pertukaran (swap) pada sift-up Max-Heap adalah...",
      opsi: [
        { id: "a", teks: "i > 0 dan heap[i] > heap[(i - 1) / 2]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "heap[i] < heap[(i - 1) / 2]", alasan: "Itu syarat Min-Heap." },
        { id: "c", teks: "Selalu tukar sampai indeks terakhir", alasan: "Sift-up bergerak naik menuju indeks 0." },
      ],
      petunjuk: "Nilai anak lebih besar dari parent.",
    },
    soalTahap2: {
      id: "UA-HEAP-2",
      indikator: "I4",
      pertanyaan: "Pada Max-Heap [80, 45, 60, 20], jika kita insert(55), berapa kali pertukaran (swap) terjadi?",
      opsi: [
        { id: "a", teks: "1 kali (55 tukar dengan 45, lalu berhenti karena 55 <= 80)", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "2 kali sampai root", alasan: "55 lebih kecil dari 80 sehingga tidak tukar dengan root." },
        { id: "c", teks: "0 kali", alasan: "55 > 45 jadi harus bertukar sekali." },
      ],
      petunjuk: "55 masuk di indeks 4 dengan parent 45 (indeks 1).",
    },
    soalTahap3I1: {
      id: "UA-HEAP-3A",
      indikator: "I1",
      pertanyaan: "Hasil akhir array setelah insert(60) ke Max-Heap [50, 30, 40, 10] adalah...",
      opsi: [
        { id: "a", teks: "[60, 50, 40, 10, 30]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[60, 30, 40, 10, 50]", alasan: "50 turun ke indeks 1, bukan indeks 4." },
        { id: "c", teks: "[50, 30, 40, 10, 60]", alasan: "Belum di-sift-up." },
      ],
      petunjuk: "Tukar indeks 4 dengan 1, lalu indeks 1 dengan 0.",
    },
    soalTahap3I2: {
      id: "UA-HEAP-3B",
      indikator: "I2",
      pertanyaan: "Jika insert(25) dipanggil pada Max-Heap [80, 45, 60, 20], apakah terjadi swap?",
      opsi: [
        { id: "a", teks: "Tidak, karena 25 <= parent-nya (45)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Ya, 25 tukar dengan 20", alasan: "20 adalah saudara, bukan parent dari indeks 4." },
        { id: "c", teks: "Ya, 25 tukar dengan 80", alasan: "25 < 80." },
      ],
      petunjuk: "Bandingkan 25 dengan heap[1] = 45.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Simpan posisi indeks baru i = size, taruh nilai di heap[size], lalu tambah size++." },
      { id: "L2", teks: "Selama i > 0, hitung indeks parent p = (i - 1) / 2." },
      { id: "L3", teks: "Jika heap[i] > heap[p], tukar keduanya dan geser i = p." },
      { id: "L4", teks: "Jika heap[i] <= heap[p], hentikan perulangan." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Urutkan seluruh array dengan Bubble Sort setelah menyisip.", alasan: "Bubble Sort O(n^2), jauh lebih lambat dari sift-up O(log n)." },
    ],
    petunjukIdentifikasi: "Taruh di akhir -> loop naik bandingkan dengan parent -> tukar jika lebih besar.",
    blokPseudocode: [
      { id: "P1", teks: "i <- size; heap[size] <- nilai; size <- size + 1", indent: 0 },
      { id: "P2", teks: "SELAMA i > 0 LAKUKAN", indent: 0 },
      { id: "P3", teks: "p <- (i - 1) / 2", indent: 1 },
      { id: "P4", teks: "JIKA heap[i] > heap[p] MAKA tukar(heap[i], heap[p]); i <- p SELAIN ITU BERHENTI", indent: 1 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "i <- 2 * i + 1", alasan: "Itu bergerak turun (sift-down), bukan naik." },
    ],
    petunjukPseudocode: "Hitung p, bandingkan, tukar dan naikkan indeks ke p.",
    soalEvaluasiAlgoritma: {
      id: "UA-HEAP-5",
      indikator: "I5",
      pertanyaan: "Apa yang terjadi jika kita lupa menulis i = p; setelah menukar heap[i] dan heap[p]?",
      opsi: [
        { id: "a", teks: "Nilai baru berhenti setelah 1 kali tukar dan tidak diperiksa lagi terhadap kakeknya", benar: true, alasan: "Tepat! Pada kasus 60 masuk ke [50,30,40,10], 60 tertahan di indeks 1 di bawah 50." },
        { id: "b", teks: "Tetap naik sampai root", alasan: "Indeks i tetap diam di posisi lama." },
        { id: "c", teks: "Terjadi error kompilasi", alasan: "Kesalahan logika, bukan sintaks." },
      ],
      petunjuk: "Bayangkan indeks i tidak pernah berubah dari 4.",
    },
    soalVariabelTipe: {
      id: "UA-HEAP-6A",
      indikator: "I6",
      pertanyaan: "Tipe variabel sementara tmp saat menukar heap[i] dan heap[p] adalah...",
      opsi: [
        { id: "a", teks: "int", benar: true, alasan: "Benar! Elemen array heap bertipe int." },
        { id: "b", teks: "String", alasan: "Array menyimpan bilangan bulat." },
        { id: "c", teks: "boolean", alasan: "Bukan nilai boolean." },
      ],
      petunjuk: "Samakan tipe tmp dengan tipe elemen heap[].",
    },
    namaBerkasJava: "MaxHeap.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void insert(int nilai) {
  int i = size;
  heap[size] = nilai;
  size++;
  while (i > 0) {
      int p = {{b:1}};
      if ({{b:2}}) {
          int tmp = heap[i];
          heap[i] = heap[p];
          heap[p] = tmp;
          i = {{b:3}};
      } else {
          break;
      }
  }
}`,
    isianJava: {
      "1": { jawaban: "(i - 1) / 2", petunjuk: "Rumus indeks parent." },
      "2": { jawaban: "heap[i] > heap[p]", petunjuk: "Syarat anak lebih besar dari parent." },
      "3": { jawaban: "p", petunjuk: "Pindahkan posisi aktif ke indeks parent." },
    },
    solusiReferensiJava: `public void insert(int nilai) {
  int i = size;
  heap[size] = nilai;
  size++;
  while (i > 0) {
      int p = (i - 1) / 2;
      if (heap[i] > heap[p]) {
          int tmp = heap[i];
          heap[i] = heap[p];
          heap[p] = tmp;
          i = p;
      } else {
          break;
      }
  }
}`,
    kasusUjiJava: [
      { nama: "swap_sampai_root", tag: "normal", ringkasanInput: "[50, 30, 40, 10] + 60", argumenEksekusi: { elemenAwal: [50, 30, 40, 10], nilaiBaru: 60, mode: "heap" }, hasilDiharapkan: { elemen: [60, 50, 40, 10, 30], size: 5 } },
      { nama: "swap_sebagian", tag: "normal", ringkasanInput: "[80, 45, 60, 20] + 55", argumenEksekusi: { elemenAwal: [80, 45, 60, 20], nilaiBaru: 55, mode: "heap" }, hasilDiharapkan: { elemen: [80, 55, 60, 20, 45], size: 5 } },
      { nama: "tanpa_swap", tag: "tanpa_swap", ringkasanInput: "[80, 45, 60, 20] + 15", argumenEksekusi: { elemenAwal: [80, 45, 60, 20], nilaiBaru: 15, mode: "heap" }, hasilDiharapkan: { elemen: [80, 45, 60, 20, 15], size: 5 } },
    ],
    evaluasiKodeSandbox: "tree-array",
    soalUjiProgramI8: {
      id: "UA-HEAP-6D-I8",
      indikator: "I8",
      pertanyaan: "Pada Max-Heap kosong, setelah insert(10), insert(30), insert(20), nilai heap[0] adalah...",
      opsi: [
        { id: "a", teks: "30", benar: true, alasan: "Benar! 30 adalah nilai terbesar." },
        { id: "b", teks: "20", alasan: "20 lebih kecil dari 30." },
        { id: "c", teks: "10", alasan: "10 turun menjadi anak kiri." },
      ],
      petunjuk: "Nilai terbesar selalu naik ke indeks 0.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-HEAP-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode sift-up berikut:",
      kodeBaris: [
        "while (i > 0) {",
        "    int p = (i - 1) / 2;",
        "    if (heap[i] > heap[p]) {",
        "        int tmp = heap[i]",
        "        heap[i] = heap[p]; heap[p] = tmp; i = p;",
        "    } else break;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa tanda titik koma (;) setelah int tmp = heap[i].",
      petunjuk: "Cek ujung baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-HEAP-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode Max-Heap berikut:",
      kodeBaris: [
        "while (i > 0) {",
        "    int p = (i - 1) / 2;",
        "    if (heap[i] < heap[p]) {",
        "        int tmp = heap[i]; heap[i] = heap[p]; heap[p] = tmp; i = p;",
        "    } else break;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 memakai tanda < (itu untuk Min-Heap); untuk Max-Heap seharusnya heap[i] > heap[p].",
      petunjuk: "Periksa tanda perbandingan pada baris 3.",
    },
  },
};
