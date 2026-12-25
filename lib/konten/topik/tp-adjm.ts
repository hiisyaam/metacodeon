import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_ADJM: DefinisiJalurTopik = {
  kode: "TP-ADJM",
  kelompokKode: "GRAPH",
  kelompokNama: "Graph",
  urutanKelompok: 5,
  urutanTopik: 1,
  nama: "Adjacency Matrix",
  deskripsi:
    "Representasi graf memakai matriks N x N di mana sel adj[u][v] = 1 menandakan sisi antar simpul, cocok untuk cek keterhubungan instan O(1).",
  prasyaratDisarankan: [],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphMatrix {
  int n;
  int[][] adj;
  boolean directed;
}`,
  pengantarMateri:
    "Graf merepresentasikan jaringan simpul (vertex) dan sisi (edge). Dengan Adjacency Matrix, hubungan antara simpul u dan v langsung disimpan di array dua dimensi adj[u][v].",
  operasiInti: [
    {
      kode: "OP-ADJM-ADD-EDGE",
      urutan: 1,
      nama: "addEdge(int u, int v)",
      signature: "public void addEdge(int u, int v)",
      ringkasan: "Menandai sisi antara simpul u dan v pada matriks (simetris untuk graf tak berarah).",
      penjelasanKonsep:
        "Pada graf tak berarah (undirected), menambahkan sisi antara u dan v berarti mengisi kedua arah: adj[u][v] = 1 dan adj[v][u] = 1 sehingga matriks selalu simetris. Pada graf berarah (directed), cukup isi adj[u][v] = 1.",
      poinPenting: [
        "Graf tak berarah: adj[u][v] = 1 dan adj[v][u] = 1.",
        "Graf berarah: hanya adj[u][v] = 1.",
        "Kebutuhan ruang memori matriks adalah O(V^2).",
      ],
      contohKodeJava: `public void addEdge(int u, int v) {
  adj[u][v] = 1;
  if (!directed) {
      adj[v][u] = 1;
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("matrix", 4, [[0, 1], [0, 2]], { simpulAktif: 1 }),
          sorotan: ["1", "2"],
          kodeTerkait: "// Awal: sisi (0-1) dan (0-2)",
          narasi: "Graf 4 simpul memiliki dua sisi awal. Kita akan menambah sisi antara simpul 1 dan 2.",
        },
        {
          langkahId: "f2",
          state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]], { simpulAktif: 2 }),
          sorotan: ["1", "2"],
          kodeTerkait: "adj[1][2] = 1; adj[2][1] = 1;",
          narasi: "Sel [1][2] dan [2][1] sama-sama bernilai 1 karena graf tak berarah.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-AE-1",
          indikator: "I2",
          pertanyaan: "Pada graf TAK BERARAH, jika ada sisi antara simpul 1 dan 3, sel matriks mana yang bernilai 1?",
          opsi: [
            { id: "a", teks: "adj[1][3] dan adj[3][1]", benar: true, alasan: "Benar! Matriks graf tak berarah selalu simetris." },
            { id: "b", teks: "Hanya adj[1][3]", alasan: "Itu untuk graf berarah (directed)." },
            { id: "c", teks: "adj[1][1] dan adj[3][3]", alasan: "Itu self-loop, bukan sisi antara 1 dan 3." },
          ],
          petunjuk: "Hubungan tak berarah berlaku dua arah.",
        },
        {
          id: "ADJM-AE-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas ruang (memori) Adjacency Matrix untuk graf dengan V simpul?",
          opsi: [
            { id: "a", teks: "O(V^2)", benar: true, alasan: "Tepat! Matriks berukuran V baris x V kolom." },
            { id: "b", teks: "O(V + E)", alasan: "Itu kompleksitas ruang Adjacency List." },
            { id: "c", teks: "O(1)", alasan: "Bergantung pada jumlah simpul." },
          ],
          petunjuk: "Hitung jumlah sel tabel V x V.",
        },
        {
          id: "ADJM-AE-3",
          indikator: "I1",
          pertanyaan: "Nilai default sel adj[u][v] yang menandakan TIDAK ada sisi antara u dan v adalah...",
          opsi: [
            { id: "a", teks: "0", benar: true, alasan: "Benar!" },
            { id: "b", teks: "1", alasan: "1 menandakan ada sisi." },
            { id: "c", teks: "n", alasan: "n adalah jumlah simpul." },
          ],
          petunjuk: "1 berarti terhubung, 0 berarti tidak.",
        },
      ],
    },
    {
      kode: "OP-ADJM-CEK",
      urutan: 2,
      nama: "hasEdge(int u, int v)",
      signature: "public boolean hasEdge(int u, int v)",
      ringkasan: "Keunggulan utama matriks: memeriksa keterhubungan dua simpul dalam O(1).",
      penjelasanKonsep:
        "Cukup baca langsung adj[u][v] != 0. Tidak perlu looping sama sekali, sehingga pengecekan keterhubungan sangat cepat.",
      poinPenting: [
        "Cek keterhubungan O(1), jauh lebih cepat dari Adjacency List saat graf padat.",
      ],
      contohKodeJava: `public boolean hasEdge(int u, int v) {
  return adj[u][v] != 0;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]], { simpulAktif: 0 }),
          sorotan: ["0", "2"],
          kodeTerkait: "hasEdge(0, 2) -> adj[0][2] == 1 (true)",
          narasi: "Langsung membaca baris 0 kolom 2 menghasilkan true dalam O(1).",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-CK-1",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu hasEdge(u, v) pada Adjacency Matrix?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Benar! Langsung mengakses indeks array 2D." },
            { id: "b", teks: "O(V)", alasan: "Tidak butuh loop." },
            { id: "c", teks: "O(V^2)", alasan: "Hanya membaca satu sel." },
          ],
          petunjuk: "Akses array 2 dimensi bersifat langsung.",
        },
        {
          id: "ADJM-CK-2",
          indikator: "I4",
          pertanyaan: "Pada graf tak berarah dengan sisi (0-1) dan (0-2), hasil hasEdge(1, 2) adalah...",
          opsi: [
            { id: "a", teks: "false (karena tidak ada sisi langsung antara 1 dan 2)", benar: true, alasan: "Tepat! Mereka hanya terhubung lewat 0." },
            { id: "b", teks: "true", alasan: "adj[1][2] bernilai 0." },
            { id: "c", teks: "1", alasan: "Return type-nya boolean." },
          ],
          petunjuk: "Cek apakah ada garis langsung antara 1 dan 2.",
        },
        {
          id: "ADJM-CK-3",
          indikator: "I6",
          pertanyaan: "Tipe data atribut adj pada class GraphMatrix adalah...",
          opsi: [
            { id: "a", teks: "int[][]", benar: true, alasan: "Benar! Array dua dimensi." },
            { id: "b", teks: "int[]", alasan: "Array 1 dimensi tidak membentuk matriks baris x kolom." },
            { id: "c", teks: "Node", alasan: "Matriks memakai array, bukan Node." },
          ],
          petunjuk: "Lihat kerangka class GraphMatrix.",
        },
      ],
    },
    {
      kode: "OP-ADJM-DEGREE",
      urutan: 3,
      nama: "degree(int u)",
      signature: "public int degree(int u)",
      ringkasan: "Menghitung derajat (jumlah tetangga) simpul u dengan menjumlahkan baris ke-u.",
      penjelasanKonsep:
        "Derajat (degree) simpul u adalah banyaknya sisi yang terhubung dengannya. Di Adjacency Matrix, kita cukup menjumlahkan semua kolom j dari 0 sampai n-1 pada baris adj[u][j] yang bernilai != 0.",
      poinPenting: [
        "Menghitung degree di matriks memakan waktu O(V).",
        "Pada graf tak berarah tanpa self-loop, jumlah semua degree = 2 * jumlah sisi (2E).",
      ],
      contohKodeJava: `public int degree(int u) {
  int hitung = 0;
  for (int j = 0; j < n; j++) {
      if (adj[u][j] != 0) hitung++;
  }
  return hitung;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2], [2, 3]], { simpulAktif: 2 }),
          sorotan: ["2"],
          kodeTerkait: "degree(2) = 3 (terhubung ke 0, 1, dan 3)",
          narasi: "Baris 2 punya tiga angka 1 (kolom 0, 1, 3), jadi derajat simpul 2 adalah 3.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-DG-1",
          indikator: "I4",
          pertanyaan: "Graf 4 simpul memiliki sisi (0-1), (0-2), (1-2), (2-3). Berapa degree(2)?",
          opsi: [
            { id: "a", teks: "3", benar: true, alasan: "Benar! Simpul 2 terhubung ke 0, 1, dan 3." },
            { id: "b", teks: "2", alasan: "Hitung lagi semua sisi yang menyentuh 2." },
            { id: "c", teks: "4", alasan: "Total sisi memang 4, tetapi sisi (0-1) tidak menyentuh 2." },
          ],
          petunjuk: "Hitung berapa garis yang keluar dari simpul 2.",
        },
        {
          id: "ADJM-DG-2",
          indikator: "I5",
          pertanyaan: "Pada graf tak berarah dengan 5 sisi (tanpa self-loop), berapa jumlah seluruh degree dari semua simpul?",
          opsi: [
            { id: "a", teks: "10 (2 * E)", benar: true, alasan: "Tepat! Setiap sisi menyumbang 1 derajat di kedua ujungnya." },
            { id: "b", teks: "5", alasan: "Setiap sisi punya 2 ujung." },
            { id: "c", teks: "25", alasan: "Bukan E^2." },
          ],
          petunjuk: "Gunakan sifat jabat tangan: total degree = 2 * jumlah sisi.",
        },
        {
          id: "ADJM-DG-3",
          indikator: "I2",
          pertanyaan: "Pada graf BERARAH (directed), jumlah angka 1 pada BARIS u menunjukkan...",
          opsi: [
            { id: "a", teks: "Out-degree (jumlah panah keluar dari u)", benar: true, alasan: "Benar! Baris = asal (keluar), kolom = tujuan (masuk/in-degree)." },
            { id: "b", teks: "In-degree (panah masuk ke u)", alasan: "In-degree dihitung dari kolom u." },
            { id: "c", teks: "Jumlah seluruh simpul", alasan: "Itu n." },
          ],
          petunjuk: "adj[u][j] berarti panah dari u menuju j.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menambah Sisi pada Adjacency Matrix",
    konteksKasus: "Peta Jalur Kampus (Graf Tak Berarah)",
    narasiKasus:
      "Graf tak berarah 4 simpul (0..3) memakai Adjacency Matrix. Lengkapi method addEdge(int u, int v) agar menandai keterhubungan dua arah antara simpul u dan v.",
    ringkasanKonsep:
      "addEdge mengisi adj[u][v] = 1, dan karena graf tak berarah juga mengisi adj[v][u] = 1.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("matrix", 4, [[0, 1], [0, 2]], { simpulAktif: 1 }),
        sorotan: ["1", "2"],
        kodeTerkait: "// Awal: (0-1), (0-2)",
        narasi: "Simpul 1 dan 2 belum terhubung langsung.",
      },
      {
        langkahId: "u2",
        state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]], { simpulAktif: 2 }),
        sorotan: ["1", "2"],
        kodeTerkait: "adj[u][v] = 1; adj[v][u] = 1;",
        narasi: "Sisi (1-2) ditambahkan secara simetris pada matriks.",
      },
    ],
    keadaanAwal: buatGraph("matrix", 4, [[0, 1], [0, 2]]),
    keadaanAkhir: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]]),
    soalTahap1: {
      id: "UA-ADJM-1",
      indikator: "I2",
      pertanyaan: "Kapan matriks ketetanggaan (Adjacency Matrix) bersifat simetris (adj[u][v] == adj[v][u])?",
      opsi: [
        { id: "a", teks: "Pada graf tak berarah (undirected graph)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Hanya pada graf berarah", alasan: "Graf berarah belum tentu simetris." },
        { id: "c", teks: "Tidak pernah simetris", alasan: "Undirected selalu simetris." },
      ],
      petunjuk: "Sisi dua arah mengisi [u][v] sekaligus [v][u].",
    },
    soalTahap2: {
      id: "UA-ADJM-2",
      indikator: "I4",
      pertanyaan: "Setelah addEdge(1, 2) pada graf tak berarah awal {(0,1), (0,2)}, berapa total angka 1 di seluruh matriks 4x4?",
      opsi: [
        { id: "a", teks: "6 (karena ada 3 sisi tak berarah, masing-masing 2 sel)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "3", alasan: "Setiap sisi tak berarah mengisi 2 sel." },
        { id: "c", teks: "16", alasan: "Tidak semua simpul terhubung." },
      ],
      petunjuk: "3 sisi x 2 = 6.",
    },
    soalTahap3I1: {
      id: "UA-ADJM-3A",
      indikator: "I1",
      pertanyaan: "Input dan efek dari addEdge(0, 3) pada GraphMatrix tak berarah adalah...",
      opsi: [
        { id: "a", teks: "Input: u=0, v=3 -> Efek: adj[0][3] = 1 dan adj[3][0] = 1", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Input: u=0 -> Efek: seluruh baris 0 menjadi 1", alasan: "Hanya kolom 3 yang diisi." },
        { id: "c", teks: "Input: 0, 3 -> Efek: adj[0][0] = 3", alasan: "Salah indeks dan nilai." },
      ],
      petunjuk: "Pasangkan indeks baris dan kolom dari kedua simpul.",
    },
    soalTahap3I2: {
      id: "UA-ADJM-3B",
      indikator: "I2",
      pertanyaan: "Rentang indeks simpul yang sah untuk graf dengan n = 4 simpul adalah...",
      opsi: [
        { id: "a", teks: "0 sampai 3 (0 <= u, v < n)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "1 sampai 4", alasan: "Array Java 0-based." },
        { id: "c", teks: "-1 sampai 3", alasan: "Indeks tidak boleh negatif." },
      ],
      petunjuk: "Indeks array berukuran 4 adalah 0, 1, 2, 3.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa validitas indeks simpul u dan v (0 <= u, v < n)." },
      { id: "L2", teks: "Tandai sisi dari u ke v dengan mengisi adj[u][v] = 1." },
      { id: "L3", teks: "Jika graf tak berarah (!directed), tandai juga arah baliknya adj[v][u] = 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Isi semua elemen diagonal utama dengan 1.", alasan: "Diagonal utama hanya untuk self-loop." },
    ],
    petunjukIdentifikasi: "Validasi batas -> isi [u][v] -> isi [v][u] bila tak berarah.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA u < 0 ATAU v < 0 ATAU u >= n ATAU v >= n MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "adj[u][v] <- 1", indent: 0 },
      { id: "P3", teks: "JIKA BUKAN directed MAKA adj[v][u] <- 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "adj[u][u] <- 1", alasan: "Menambahkan self-loop yang tidak diminta." },
    ],
    petunjukPseudocode: "3 langkah berurutan yang bersih.",
    soalEvaluasiAlgoritma: {
      id: "UA-ADJM-5",
      indikator: "I5",
      pertanyaan: "Jika baris P3 dihapus pada graf tak berarah, kesalahan apa yang muncul saat memanggil hasEdge(2, 1) setelah addEdge(1, 2)?",
      opsi: [
        { id: "a", teks: "hasEdge(2, 1) mengembalikan false padahal simpul 1 dan 2 terhubung", benar: true, alasan: "Tepat! Matriks menjadi tidak simetris." },
        { id: "b", teks: "hasEdge(1, 2) juga false", alasan: "adj[1][2] tetap 1." },
        { id: "c", teks: "Program crash", alasan: "Tidak crash, tapi hasil salah." },
      ],
      petunjuk: "Periksa nilai adj[2][1] bila baris P3 tidak dijalankan.",
    },
    soalVariabelTipe: {
      id: "UA-ADJM-6A",
      indikator: "I6",
      pertanyaan: "Tipe atribut directed pada class GraphMatrix adalah...",
      opsi: [
        { id: "a", teks: "boolean", benar: true, alasan: "Benar! Hanya dua kemungkinan: berarah (true) atau tak berarah (false)." },
        { id: "b", teks: "int[][]", alasan: "Itu tipe matriks adj." },
        { id: "c", teks: "String", alasan: "Lebih tepat boolean." },
      ],
      petunjuk: "Lihat kondisi if (!directed).",
    },
    namaBerkasJava: "GraphMatrix.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void addEdge(int u, int v) {
  if (u < 0 || v < 0 || u >= n || v >= n) return;
  adj[u][v] = {{b:1}};
  if ({{b:2}}) {
      {{b:3}} = 1;
  }
}`,
    isianJava: {
      "1": { jawaban: "1", petunjuk: "Nilai penanda ada sisi." },
      "2": { jawaban: "!directed", petunjuk: "Kondisi graf tak berarah." },
      "3": { jawaban: "adj[v][u]", petunjuk: "Sel kebalikan pada matriks simetris." },
    },
    solusiReferensiJava: `public void addEdge(int u, int v) {
  if (u < 0 || v < 0 || u >= n || v >= n) return;
  adj[u][v] = 1;
  if (!directed) {
      adj[v][u] = 1;
  }
}`,
    kasusUjiJava: [
      { nama: "tak_berarah", tag: "normal", ringkasanInput: "n=4, addEdge(1,2) undirected", argumenEksekusi: { n: 4, u: 1, v: 2, directed: false }, hasilDiharapkan: { uv: 1, vu: 1 } },
      { nama: "berarah", tag: "directed", ringkasanInput: "n=4, addEdge(0,3) directed", argumenEksekusi: { n: 4, u: 0, v: 3, directed: true }, hasilDiharapkan: { uv: 1, vu: 0 } },
    ],
    evaluasiKodeSandbox: "graph-matrix",
    soalUjiProgramI8: {
      id: "UA-ADJM-6D-I8",
      indikator: "I8",
      pertanyaan: "Pada GraphMatrix tak berarah (n=4), setelah addEdge(0, 3), apa output System.out.println(g.adj[3][0])?",
      opsi: [
        { id: "a", teks: "1", benar: true, alasan: "Benar! Karena tak berarah, [3][0] ikut diisi 1." },
        { id: "b", teks: "0", alasan: "0 hanya bila directed == true." },
        { id: "c", teks: "3", alasan: "Bukan nomor simpul." },
      ],
      petunjuk: "Ingat sifat simetris graf tak berarah.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-ADJM-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u][v] = 1;",
        "    if (!directed) adj[v][u] = 1",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa titik koma (;) setelah adj[v][u] = 1.",
      petunjuk: "Cek ujung baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-ADJM-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u][v] = 1;",
        "    if (directed) {",
        "        adj[v][u] = 1;",
        "    }",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 terbalik: arah balik adj[v][u] = 1 seharusnya hanya untuk graf TAK berarah (!directed).",
      petunjuk: "Periksa syarat if pada baris 3.",
    },
  },
};
