import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_ADJL: DefinisiJalurTopik = {
  kode: "TP-ADJL",
  kelompokKode: "GRAPH",
  kelompokNama: "Graph",
  urutanKelompok: 5,
  urutanTopik: 2,
  nama: "Adjacency List",
  deskripsi:
    "Representasi graf hemat memori berupa array berisi daftar tetangga (Linked List) untuk tiap simpul, sangat efisien pada graf jarang (sparse graph).",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphList {
  int n;
  int[][] adj; // atau array of SinglyLinkedList untuk daftar tetangga tiap simpul
  boolean directed;
}`,
  pengantarMateri:
    "Saat graf memiliki ribuan simpul namun sedikit sisi (sparse graph), Adjacency Matrix memboroskan memori. Adjacency List hanya menyimpan tetangga yang benar-benar terhubung.",
  operasiInti: [
    {
      kode: "OP-ADJL-ADD-EDGE",
      urutan: 1,
      nama: "addEdge(int u, int v)",
      signature: "public void addEdge(int u, int v)",
      ringkasan: "Menambahkan v ke daftar tetangga milik simpul u (dan sebaliknya jika tak berarah).",
      penjelasanKonsep:
        "Setiap simpul u memiliki daftar (list) tetangganya sendiri: adj[u]. Untuk menambah sisi tak berarah (u, v), tambahkan v ke list adj[u] dan tambahkan u ke list adj[v].",
      poinPenting: [
        "Kebutuhan ruang memori hanya O(V + E), jauh lebih hemat dari matriks O(V^2).",
        "Setiap simpul hanya menyimpan tetangga yang benar-benar ada sisinya.",
      ],
      contohKodeJava: `public void addEdge(int u, int v) {
  adj[u].add(v);
  if (!directed) {
      adj[v].add(u);
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("adj-list", 4, [[0, 1], [0, 2]], { simpulAktif: 1 }),
          sorotan: ["1", "3"],
          kodeTerkait: "// Awal: 0:[1,2], 1:[0], 2:[0], 3:[]",
          narasi: "Simpul 3 masih terisolasi (daftar tetangganya kosong).",
        },
        {
          langkahId: "f2",
          state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 3 }),
          sorotan: ["1", "3"],
          kodeTerkait: "adj[1].add(3); adj[3].add(1);",
          narasi: "Kini daftar tetangga simpul 1 menjadi [0, 3] dan simpul 3 menjadi [1].",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-AE-1",
          indikator: "I5",
          pertanyaan: "Kapan Adjacency List jauh lebih hemat memori dibanding Adjacency Matrix?",
          opsi: [
            { id: "a", teks: "Saat graf jarang (banyak simpul, sedikit sisi / sparse graph)", benar: true, alasan: "Benar! Memori hanya O(V + E)." },
            { id: "b", teks: "Saat semua simpul saling terhubung penuh", alasan: "Pada graf sangat padat, matriks bisa sebanding." },
            { id: "c", teks: "Saat graf hanya punya 1 simpul", alasan: "Perbedaan memori baru terasa di graf besar." },
          ],
          petunjuk: "Bandingkan O(V + E) dengan O(V^2) ketika V = 10.000 dan E = 15.000.",
        },
        {
          id: "ADJL-AE-2",
          indikator: "I4",
          pertanyaan: "Graf tak berarah punya sisi (0-1), (0-2), (1-3). Isi daftar tetangga adj[1] adalah...",
          opsi: [
            { id: "a", teks: "[0, 3]", benar: true, alasan: "Benar! Simpul 1 terhubung langsung ke 0 dan 3." },
            { id: "b", teks: "[0, 2, 3]", alasan: "2 tidak terhubung langsung ke 1." },
            { id: "c", teks: "[3]", alasan: "0 juga tetangga dari 1." },
          ],
          petunjuk: "Lihat semua sisi yang memuat angka 1.",
        },
        {
          id: "ADJL-AE-3",
          indikator: "I2",
          pertanyaan: "Bagaimana tampilan daftar tetangga sebuah simpul yang terisolasi (tidak punya sisi)?",
          opsi: [
            { id: "a", teks: "Daftar kosong []", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Berisi dirinya sendiri", alasan: "Itu self-loop." },
            { id: "c", teks: "Simpulnya dihapus dari array", alasan: "Slot adj[u] tetap ada namun kosong." },
          ],
          petunjuk: "Lihat simpul 3 pada frame pertama visualisasi.",
        },
      ],
    },
    {
      kode: "OP-ADJL-TETANGGA",
      urutan: 2,
      nama: "Menelusuri Tetangga adj[u]",
      signature: "public int countNeighbors(int u)",
      ringkasan: "Menelusuri hanya simpul yang benar-benar bertetangga dengan u dalam O(degree(u)).",
      penjelasanKonsep:
        "Keunggulan lain Adjacency List adalah saat menjalankan BFS/DFS: kita cukup meloop daftar adj[u] saja (waktu O(degree(u))), bukan mengecek seluruh V kolom seperti di matriks!",
      poinPenting: [
        "Menelusuri semua tetangga u hanya butuh O(degree(u)).",
        "Ini membuat BFS dan DFS berjalan O(V + E).",
      ],
      contohKodeJava: `public int countNeighbors(int u) {
  return adj[u].size();
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 0 }),
          sorotan: ["0", "1", "2"],
          kodeTerkait: "Tetangga 0 -> [1, 2] (cukup 2 langkah!)",
          narasi: "Kita langsung tahu tetangga simpul 0 adalah 1 dan 2 tanpa mengecek simpul 3.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-TG-1",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu BFS/DFS ketika graf direpresentasikan dengan Adjacency List?",
          opsi: [
            { id: "a", teks: "O(V + E)", benar: true, alasan: "Benar! Setiap simpul dan sisi dikunjungi secara proporsional." },
            { id: "b", teks: "O(V^2)", alasan: "O(V^2) terjadi bila memakai Adjacency Matrix." },
            { id: "c", teks: "O(1)", alasan: "Harus mengunjungi seluruh komponen graf." },
          ],
          petunjuk: "Setiap daftar tetangga hanya memuat sisi yang benar-benar ada.",
        },
        {
          id: "ADJL-TG-2",
          indikator: "I4",
          pertanyaan: "Apa kelemahan Adjacency List dibanding Adjacency Matrix untuk mengecek hasEdge(u, v)?",
          opsi: [
            { id: "a", teks: "Harus menelusuri daftar adj[u] dalam O(degree(u)), tidak instan O(1)", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Tidak bisa mengecek hasEdge sama sekali", alasan: "Tetap bisa dengan mencari v di dalam adj[u]." },
            { id: "c", teks: "Memakan memori lebih besar untuk graf jarang", alasan: "Justru jauh lebih hemat memori." },
          ],
          petunjuk: "Bandingkan akses array 2D dengan pencarian di Linked List.",
        },
        {
          id: "ADJL-TG-3",
          indikator: "I1",
          pertanyaan: "Pada graf dengan adj[0] = [1, 2], nilai countNeighbors(0) adalah...",
          opsi: [
            { id: "a", teks: "2", benar: true, alasan: "Benar!" },
            { id: "b", teks: "3", alasan: "Hanya ada 2 tetangga." },
            { id: "c", teks: "1", alasan: "Ada 1 dan 2." },
          ],
          petunjuk: "Hitung panjang daftar adj[0].",
        },
      ],
    },
    {
      kode: "OP-ADJL-DEGREE",
      urutan: 3,
      nama: "degree(int u)",
      signature: "public int degree(int u)",
      ringkasan: "Membaca jumlah derajat simpul langsung dari ukuran daftar adj[u].",
      penjelasanKonsep:
        "Karena setiap list menyimpan panjangnya (size), menghitung derajat (atau out-degree pada graf berarah) langsung selesai dalam O(1) dengan membaca adj[u].size().",
      poinPenting: [
        "Out-degree langsung = adj[u].size() dalam O(1).",
      ],
      contohKodeJava: `public int degree(int u) {
  return adj[u].size();
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [0, 3]], { simpulAktif: 0 }),
          sorotan: ["0"],
          kodeTerkait: "adj[0] = [1, 2, 3] -> degree(0) = 3",
          narasi: "Simpul 0 terhubung ke 1, 2, dan 3 sehingga panjang list adj[0] adalah 3.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-DG-1",
          indikator: "I4",
          pertanyaan: "Pada graf tak berarah dengan sisi (0-1), (0-2), (0-3), berapa jumlah total seluruh node di semua daftar adj[0..3]?",
          opsi: [
            { id: "a", teks: "6 (yaitu 2 * E)", benar: true, alasan: "Benar! adj[0] punya 3, adj[1], adj[2], adj[3] masing-masing punya 1: 3+1+1+1 = 6." },
            { id: "b", teks: "3", alasan: "Setiap sisi tak berarah dicatat di kedua simpul ujungnya." },
            { id: "c", teks: "16", alasan: "16 adalah ukuran matriks 4x4." },
          ],
          petunjuk: "Jumlahkan panjang adj[0] + adj[1] + adj[2] + adj[3].",
        },
        {
          id: "ADJL-DG-2",
          indikator: "I2",
          pertanyaan: "Pada graf BERARAH, panjang adj[u] menunjukkan...",
          opsi: [
            { id: "a", teks: "Out-degree simpul u", benar: true, alasan: "Benar! adj[u] menyimpan simpul tujuan dari panah yang keluar dari u." },
            { id: "b", teks: "In-degree simpul u", alasan: "In-degree harus menghitung kemunculan u di daftar simpul lain." },
            { id: "c", teks: "Jumlah sisi seluruh graf", alasan: "Hanya sisi yang keluar dari u." },
          ],
          petunjuk: "addEdge(u, v) menambahkan v ke adj[u].",
        },
        {
          id: "ADJL-DG-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas membaca degree(u) pada Adjacency List jika setiap list menyimpan field size?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(V^2)", alasan: "Tidak ada loop bersarang." },
            { id: "c", teks: "O(E)", alasan: "Langsung membaca size." },
          ],
          petunjuk: "Cukup membaca adj[u].size().",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menambah Sisi pada Adjacency List",
    konteksKasus: "Jaringan Pertemanan Kampus",
    narasiKasus:
      "Jaringan pertemanan (tak berarah) disimpan dengan Adjacency List. Lengkapi method addEdge(int u, int v) untuk menyambungkan simpul u dan v ke daftar tetangga masing-masing.",
    ringkasanKonsep:
      "addEdge memasukkan v ke daftar adj[u], dan jika graf tak berarah (!directed) juga memasukkan u ke adj[v].",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("adj-list", 4, [[0, 1], [0, 2]]),
        sorotan: ["1", "3"],
        kodeTerkait: "// Awal: adj[1]=[0], adj[3]=[]",
        narasi: "Simpul 1 dan 3 belum saling bertetangga.",
      },
      {
        langkahId: "u2",
        state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]]),
        sorotan: ["1", "3"],
        kodeTerkait: "adj[1].add(3); adj[3].add(1);",
        narasi: "3 masuk ke daftar adj[1] dan 1 masuk ke daftar adj[3].",
      },
    ],
    keadaanAwal: buatGraph("adj-list", 4, [[0, 1], [0, 2]]),
    keadaanAkhir: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]]),
    soalTahap1: {
      id: "UA-ADJL-1",
      indikator: "I2",
      pertanyaan: "Keunggulan memori Adjacency List untuk graf jarang adalah kompleksitas ruangnya hanya...",
      opsi: [
        { id: "a", teks: "O(V + E)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "O(V^2)", alasan: "Itu Adjacency Matrix." },
        { id: "c", teks: "O(E^2)", alasan: "Salah." },
      ],
      petunjuk: "Jumlah slot array V ditambah total catatan sisi E.",
    },
    soalTahap2: {
      id: "UA-ADJL-2",
      indikator: "I4",
      pertanyaan: "Setelah addEdge(1, 3) pada graf tak berarah {(0,1), (0,2)}, isi adj[3] adalah...",
      opsi: [
        { id: "a", teks: "[1]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[]", alasan: "3 sudah terhubung ke 1." },
        { id: "c", teks: "[0, 1]", alasan: "3 tidak terhubung langsung ke 0." },
      ],
      petunjuk: "Lihat tetangga langsung simpul 3.",
    },
    soalTahap3I1: {
      id: "UA-ADJL-3A",
      indikator: "I1",
      pertanyaan: "Perubahan daftar tetangga saat addEdge(2, 3) dipanggil pada graf tak berarah adalah...",
      opsi: [
        { id: "a", teks: "3 ditambahkan ke adj[2] dan 2 ditambahkan ke adj[3]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Hanya 3 ditambahkan ke adj[2]", alasan: "Itu graf berarah." },
        { id: "c", teks: "Daftar adj[2] diganti seluruhnya", alasan: "Tetangga lama tetap dipertahankan." },
      ],
      petunjuk: "Pertemanan berlaku dua arah.",
    },
    soalTahap3I2: {
      id: "UA-ADJL-3B",
      indikator: "I2",
      pertanyaan: "Jika graf adalah graf BERARAH (directed == true), pemanggilan addEdge(2, 3) hanya menambahkan...",
      opsi: [
        { id: "a", teks: "3 ke dalam adj[2]", benar: true, alasan: "Benar! Arah panah 2 -> 3." },
        { id: "b", teks: "2 ke dalam adj[3]", alasan: "Arah panahnya terbalik." },
        { id: "c", teks: "Keduanya", alasan: "Hanya satu arah." },
      ],
      petunjuk: "Cek cabang if (!directed).",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Validasi bahwa indeks u dan v berada di rentang 0 sampai n - 1." },
      { id: "L2", teks: "Tambahkan v ke daftar tetangga milik simpul u." },
      { id: "L3", teks: "Jika graf tak berarah, tambahkan juga u ke daftar tetangga milik simpul v." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Buat matriks N x N baru setiap kali addEdge.", alasan: "Adjacency List tidak memakai matriks." },
    ],
    petunjukIdentifikasi: "Validasi indeks -> tambah v ke adj[u] -> tambah u ke adj[v] bila tak berarah.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA u < 0 ATAU v < 0 ATAU u >= n ATAU v >= n MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "TAMBAHKAN v ke adj[u]", indent: 0 },
      { id: "P3", teks: "JIKA BUKAN directed MAKA TAMBAHKAN u ke adj[v]", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "KOSONGKAN adj[u]", alasan: "Menghapus tetangga lama." },
    ],
    petunjukPseudocode: "Tiga langkah singkat mirip matriks namun memakai daftar.",
    soalEvaluasiAlgoritma: {
      id: "UA-ADJL-5",
      indikator: "I5",
      pertanyaan: "Mengapa kita perlu mengecek batas 0 <= u, v < n sebelum mengakses adj[u]?",
      opsi: [
        { id: "a", teks: "Mencegah ArrayIndexOutOfBoundsException jika nomor simpul tidak valid", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Agar graf otomatis jadi berarah", alasan: "Tidak terkait arah graf." },
        { id: "c", teks: "Tidak ada gunanya", alasan: "Validasi batas sangat penting." },
      ],
      petunjuk: "adj adalah array sepanjang n.",
    },
    soalVariabelTipe: {
      id: "UA-ADJL-6A",
      indikator: "I6",
      pertanyaan: "Tipe parameter u dan v pada method addEdge(int u, int v) adalah...",
      opsi: [
        { id: "a", teks: "int", benar: true, alasan: "Benar! Indeks simpul 0..n-1 bertipe int." },
        { id: "b", teks: "boolean", alasan: "Salah tipe." },
        { id: "c", teks: "double", alasan: "Indeks array harus bilangan bulat." },
      ],
      petunjuk: "Lihat signature addEdge.",
    },
    namaBerkasJava: "GraphList.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void addEdge(int u, int v) {
  if (u < 0 || v < 0 || u >= n || v >= n) return;
  adj[u].add({{b:1}});
  if ({{b:2}}) {
      adj[v].add({{b:3}});
  }
}`,
    isianJava: {
      "1": { jawaban: "v", petunjuk: "Simpul tetangga yang masuk ke daftar u." },
      "2": { jawaban: "!directed", petunjuk: "Kondisi graf tak berarah." },
      "3": { jawaban: "u", petunjuk: "Simpul asal yang masuk ke daftar v." },
    },
    solusiReferensiJava: `public void addEdge(int u, int v) {
  if (u < 0 || v < 0 || u >= n || v >= n) return;
  adj[u].add(v);
  if (!directed) {
      adj[v].add(u);
  }
}`,
    kasusUjiJava: [
      { nama: "tak_berarah", tag: "normal", ringkasanInput: "n=4, addEdge(1,3) undirected", argumenEksekusi: { n: 4, u: 1, v: 3, directed: false }, hasilDiharapkan: { diU: true, diV: true } },
      { nama: "berarah", tag: "directed", ringkasanInput: "n=4, addEdge(2,3) directed", argumenEksekusi: { n: 4, u: 2, v: 3, directed: true }, hasilDiharapkan: { diU: true, diV: false } },
    ],
    evaluasiKodeSandbox: "graph-list",
    soalUjiProgramI8: {
      id: "UA-ADJL-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah addEdge(0, 1) dan addEdge(0, 2) pada GraphList tak berarah, berapa hasil adj[0].size()?",
      opsi: [
        { id: "a", teks: "2", benar: true, alasan: "Benar! adj[0] berisi [1, 2]." },
        { id: "b", teks: "1", alasan: "Ada 2 sisi keluar dari 0." },
        { id: "c", teks: "4", alasan: "Itu jumlah semua simpul, bukan tetangga 0." },
      ],
      petunjuk: "Hitung banyak tetangga simpul 0.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-ADJL-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u].add(v)",
        "    if (!directed) adj[v].add(u);",
        "}",
      ],
      barisKunci: 2,
      alasanKunci: "Baris 2 lupa titik koma (;) setelah adj[u].add(v).",
      petunjuk: "Periksa ujung baris 2.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-ADJL-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u].add(u);",
        "    if (!directed) adj[v].add(u);",
        "}",
      ],
      barisKunci: 2,
      alasanKunci: "Baris 2 menambahkan u ke adj[u] (self-loop), padahal seharusnya adj[u].add(v).",
      petunjuk: "Periksa argumen yang dimasukkan ke adj[u].add(...).",
    },
  },
};
