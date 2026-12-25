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
    "Representasi graf berbasis array yang setiap indeksnya menyimpan daftar tetangga (Linked List) milik satu simpul. Karena hanya mencatat sisi yang benar-benar ada, struktur ini menekan pemakaian memori menjadi O(V + E) dibandingkan dengan Adjacency Matrix yang selalu mengalokasikan O(V^2), sehingga efisien untuk graf jarang (sparse graph).",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphList {
  int n;
  int[][] adj; // atau array of SinglyLinkedList untuk daftar tetangga tiap simpul
  boolean directed;
}`,
  pengantarMateri:
    "Saat graf memiliki ribuan simpul tetapi jumlah sisinya relatif sedikit (sparse graph), Adjacency Matrix tetap memesan tabel berukuran V x V sehingga sebagian besar selnya terisi nol dan memboroskan memori. Adjacency List mengatasi masalah ini dengan menyusun array berukuran V, lalu menempatkan daftar terhubung (Linked List) pada setiap indeks u untuk menampung simpul yang benar-benar bertetangga dengan u. Dampaknya, kebutuhan ruang menyusut dari O(V^2) menjadi O(V + E), dan penelusuran tetangga saat BFS atau DFS tidak lagi memindai seluruh simpul. Meski begitu, ada pertukaran (trade-off): pemeriksaan apakah dua simpul terhubung tidak lagi instan dalam O(1) seperti pada matriks, melainkan bergantung pada panjang daftar tetangga simpul tersebut.",
  operasiInti: [
    {
      kode: "OP-ADJL-ADD-EDGE",
      urutan: 1,
      nama: "addEdge(int u, int v)",
      signature: "public void addEdge(int u, int v)",
      ringkasan:
        "Menyisipkan simpul v ke daftar tetangga adj[u] agar relasi sisi tercatat secara dinamis, lalu turut menyisipkan u ke adj[v] apabila graf bersifat tak berarah.",
      penjelasanKonsep:
        "Secara konseptual, menambah sisi antara simpul u dan v berarti mencatat bahwa v dapat dijangkau langsung dari u tanpa perlu menyediakan slot bagi pasangan simpul yang tidak terhubung. Di memori, array adj menyediakan satu daftar terpisah untuk setiap indeks simpul, sehingga pemanggilan add pada adj[u] cukup menyambungkan satu elemen baru berisi v pada daftar tersebut tanpa menggeser daftar simpul lain. Jika graf bersifat tak berarah (directed bernilai false), relasi berlaku dua arah sehingga u juga wajib dimasukkan ke adj[v] agar daftar tetangga kedua simpul tetap konsisten; sebaliknya, pada graf berarah pencatatan cukup dilakukan satu arah di adj[u]. Di Java, mekanisme ini diterjemahkan melalui adj[u].add(v) yang diikuti pemeriksaan kondisi if (!directed) untuk menjalankan adj[v].add(u). Dengan cara ini, memori hanya bertambah sebanding dengan jumlah sisi yang benar-benar dimasukkan (O(V + E)), bukan kuadrat jumlah simpul seperti pada Adjacency Matrix.",
      poinPenting: [
        "Kebutuhan ruang memori adalah O(V + E) karena setiap indeks array hanya mengalokasikan elemen bagi sisi yang benar-benar ada, jauh lebih hemat dibandingkan dengan Adjacency Matrix berukuran O(V^2) pada graf jarang.",
        "Pada graf tak berarah, satu sisi (u, v) dicatat dua kali (di adj[u] dan adj[v]) agar hubungan dua arah terjaga; pada graf berarah, sisi hanya dicatat satu kali di adj[u] sesuai arah panah u -> v.",
        "Simpul yang belum memiliki sisi tetap menempati indeks array-nya sebagai daftar kosong [], bukan dihapus dari struktur graf.",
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
          narasi:
            "Keadaan awal memperlihatkan simpul 3 belum memiliki sisi sehingga daftar adj[3] tetap berada di array dalam keadaan kosong []. Berbeda dari matriks yang menyimpan deretan nilai 0, Adjacency List tidak mengalokasikan elemen tetangga untuk simpul yang terisolasi.",
        },
        {
          langkahId: "f2",
          state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 3 }),
          sorotan: ["1", "3"],
          kodeTerkait: "adj[1].add(3); adj[3].add(1);",
          narasi:
            "Setelah sisi tak berarah (1, 3) ditambahkan, kode menjalankan adj[1].add(3) dan adj[3].add(1) karena kondisi !directed terpenuhi. Akibatnya, daftar tetangga simpul 1 bertambah menjadi [0, 3] dan simpul 3 menjadi [1] sehingga kedua ujung sisi saling mencatat secara simetris.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-AE-1",
          indikator: "I5",
          pertanyaan:
            "Kapan Adjacency List jauh lebih hemat memori dibandingkan dengan Adjacency Matrix?",
          opsi: [
            {
              id: "a",
              teks: "Saat graf jarang (banyak simpul, sedikit sisi / sparse graph)",
              benar: true,
              alasan:
                "Benar. Karena Adjacency List hanya menyimpan array simpul dan elemen sisi yang benar-benar ada, memorinya hanya O(V + E). Sebaliknya, Adjacency Matrix selalu memesan O(V^2) sel meskipun sebagian besar bernilai 0.",
            },
            {
              id: "b",
              teks: "Saat semua simpul saling terhubung penuh",
              alasan:
                "Kurang tepat. Pada graf padat (dense graph) dengan jumlah sisi E mendekati V^2, total elemen di seluruh daftar menjadi sebanding dengan matriks, bahkan Adjacency List memerlukan memori tambahan untuk pointer setiap node.",
            },
            {
              id: "c",
              teks: "Saat graf hanya memiliki 1 simpul",
              alasan:
                "Kurang tepat. Pada graf berukuran sangat kecil, selisih antara O(V + E) dan O(V^2) nyaris tidak terasa; keunggulan efisiensi ruang baru signifikan ketika V besar dan E jauh lebih kecil daripada V^2.",
            },
          ],
          petunjuk:
            "Bandingkan pertumbuhan ruang O(V + E) milik Adjacency List dengan O(V^2) milik Adjacency Matrix ketika V = 10.000 dan E = 15.000.",
        },
        {
          id: "ADJL-AE-2",
          indikator: "I4",
          pertanyaan:
            "Sebuah graf tak berarah memiliki sisi (0-1), (0-2), dan (1-3). Isi daftar tetangga adj[1] adalah...",
          opsi: [
            {
              id: "a",
              teks: "[0, 3]",
              benar: true,
              alasan:
                "Benar. Karena graf tak berarah, sisi (0-1) memasukkan 0 ke adj[1] dan sisi (1-3) memasukkan 3 ke adj[1], sehingga tetangga langsung simpul 1 adalah 0 dan 3.",
            },
            {
              id: "b",
              teks: "[0, 2, 3]",
              alasan:
                "Kurang tepat. Simpul 2 hanya terhubung ke simpul 0, tidak memiliki sisi langsung ke simpul 1, sehingga 2 tidak dicatat di dalam adj[1].",
            },
            {
              id: "c",
              teks: "[3]",
              alasan:
                "Belum lengkap. Pada graf tak berarah, sisi (0-1) bersifat dua arah sehingga simpul 0 juga tercatat sebagai tetangga di dalam adj[1].",
            },
          ],
          petunjuk:
            "Telusuri semua sisi yang salah satu ujungnya adalah simpul 1, lalu catat simpul pasangannya karena sisi berlaku dua arah.",
        },
        {
          id: "ADJL-AE-3",
          indikator: "I2",
          pertanyaan:
            "Bagaimana bentuk daftar tetangga untuk sebuah simpul yang terisolasi (tidak memiliki sisi)?",
          opsi: [
            {
              id: "a",
              teks: "Daftar kosong []",
              benar: true,
              alasan:
                "Benar. Indeks adj[u] tetap dialokasikan di dalam array untuk merepresentasikan keberadaan simpul u, tetapi daftarnya tidak berisi elemen apa pun karena belum ada sisi yang terhubung.",
            },
            {
              id: "b",
              teks: "Berisi nomor simpul itu sendiri",
              alasan:
                "Kurang tepat. Jika daftar adj[u] berisi u, artinya simpul tersebut memiliki sisi yang kembali ke dirinya sendiri (self-loop), bukan simpul terisolasi.",
            },
            {
              id: "c",
              teks: "Simpulnya dihapus dari array",
              alasan:
                "Kurang tepat. Ketiadaan sisi tidak menghilangkan simpul dari graf; slot adj[u] tetap dipertahankan pada indeksnya agar penomoran simpul lain tidak bergeser.",
            },
          ],
          petunjuk:
            "Perhatikan kondisi simpul 3 pada bingkai pertama visualisasi: simpulnya tetap terdaftar di array, tetapi belum memiliki tetangga.",
        },
      ],
    },
    {
      kode: "OP-ADJL-TETANGGA",
      urutan: 2,
      nama: "Menelusuri Tetangga adj[u]",
      signature: "public int countNeighbors(int u)",
      ringkasan:
        "Mengakses langsung daftar adj[u] agar hanya simpul yang benar-benar bertetangga dengan u yang diproses dalam waktu O(degree(u)), tanpa memindai seluruh simpul graf.",
      penjelasanKonsep:
        "Saat algoritma penelusuran seperti BFS atau DFS berada di simpul u, langkah utamanya adalah menemukan seluruh tetangga yang terhubung langsung ke u. Karena Adjacency List mengelompokkan tetangga u secara eksklusif di dalam daftar adj[u], proses iterasi cukup membaca elemen yang ada pada daftar tersebut dalam waktu O(degree(u)). Berbeda dengan Adjacency Matrix yang memaksa program memeriksa seluruh V kolom pada baris u termasuk sel bernilai 0 (waktu O(V) per simpul), Adjacency List melewati simpul-simpul yang tidak terhubung sehingga total waktu BFS dan DFS turun dari O(V^2) menjadi O(V + E). Sebagai konsekuensi rancangan daftar berantai ini, pemeriksaan keberadaan satu sisi tertentu hasEdge(u, v) tidak dapat langsung O(1) seperti akses indeks matriks, melainkan perlu menelusuri adj[u] hingga O(degree(u)). Pada implementasi Java, operasi ringkas seperti countNeighbors(int u) memanfaatkan akses langsung ke daftar adj[u] melalui pemanggilan adj[u].size().",
      poinPenting: [
        "Menelusuri seluruh tetangga simpul u hanya membutuhkan waktu O(degree(u)), sehingga BFS dan DFS berjalan dalam O(V + E), jauh lebih cepat dibandingkan dengan O(V^2) pada Adjacency Matrix untuk graf jarang.",
        "Sebagai perbandingan dengan matriks, pemeriksaan hasEdge(u, v) pada Adjacency List membutuhkan pencarian linear di adj[u] selama O(degree(u)), bukan akses indeks instan O(1).",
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
          narasi:
            "Untuk mengetahui tetangga simpul 0, program cukup membaca daftar adj[0] yang berisi [1, 2] dalam 2 langkah saja. Simpul 3 tidak perlu diperiksa sama sekali, berbeda dengan Adjacency Matrix yang harus memindai seluruh 4 kolom pada baris 0.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-TG-1",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu BFS dan DFS ketika graf direpresentasikan dengan Adjacency List?",
          opsi: [
            {
              id: "a",
              teks: "O(V + E)",
              benar: true,
              alasan:
                "Benar. Setiap simpul dikunjungi sekali (V) dan penelusuran hanya membaca daftar tetangga yang jumlah total elemennya proporsional dengan jumlah sisi (E), sehingga total waktu menjadi O(V + E).",
            },
            {
              id: "b",
              teks: "O(V^2)",
              alasan:
                "Kurang tepat. Kompleksitas O(V^2) terjadi pada Adjacency Matrix karena setiap simpul harus memindai seluruh V kolom barisnya, termasuk pasangan simpul yang tidak memiliki sisi.",
            },
            {
              id: "c",
              teks: "O(1)",
              alasan:
                "Kurang tepat. BFS dan DFS tetap harus mengunjungi simpul dan menelusuri sisi yang terjangkau di dalam graf, sehingga waktunya bergantung pada ukuran V dan E.",
            },
          ],
          petunjuk:
            "Ingat bahwa setiap daftar adj[u] hanya menyimpan sisi yang benar-benar ada, sehingga total iterasi di semua simpul sebanding dengan V ditambah E.",
        },
        {
          id: "ADJL-TG-2",
          indikator: "I4",
          pertanyaan:
            "Apa kelemahan Adjacency List dibandingkan dengan Adjacency Matrix saat memeriksa hasEdge(u, v)?",
          opsi: [
            {
              id: "a",
              teks: "Harus menelusuri daftar adj[u] dalam O(degree(u)), tidak instan O(1)",
              benar: true,
              alasan:
                "Benar. Karena tetangga u disimpan sebagai daftar berurutan tanpa indeks kolom langsung untuk v, program harus memeriksa elemen adj[u] satu per satu. Sebaliknya, Adjacency Matrix dapat langsung membaca sel matriks[u][v] dalam O(1).",
            },
            {
              id: "b",
              teks: "Tidak dapat memeriksa hasEdge sama sekali",
              alasan:
                "Kurang tepat. Operasi hasEdge(u, v) tetap dapat dilakukan pada Adjacency List dengan mencari nilai v di dalam daftar adj[u], hanya saja tidak secepat akses array 2D.",
            },
            {
              id: "c",
              teks: "Memakan memori lebih besar untuk graf jarang",
              alasan:
                "Kurang tepat. Pada graf jarang, Adjacency List justru jauh lebih hemat memori (O(V + E)) dibandingkan dengan Adjacency Matrix (O(V^2)).",
            },
          ],
          petunjuk:
            "Bandingkan mekanisme akses langsung indeks matriks[u][v] pada array 2D dengan pencarian elemen v pada sebuah daftar (Linked List) adj[u].",
        },
        {
          id: "ADJL-TG-3",
          indikator: "I1",
          pertanyaan:
            "Pada graf dengan adj[0] = [1, 2], nilai yang dikembalikan countNeighbors(0) adalah...",
          opsi: [
            {
              id: "a",
              teks: "2",
              benar: true,
              alasan:
                "Benar. Karena daftar adj[0] memuat 2 elemen tetangga yaitu 1 dan 2, pemanggilan adj[0].size() langsung mengembalikan nilai 2.",
            },
            {
              id: "b",
              teks: "3",
              alasan:
                "Kurang tepat. Daftar adj[0] hanya berisi dua simpul tetangga (1 dan 2); simpul 0 sendiri tidak dimasukkan ke dalam daftar tetangganya kecuali ada self-loop.",
            },
            {
              id: "c",
              teks: "1",
              alasan:
                "Kurang tepat. Terdapat dua simpul yang terhubung langsung ke simpul 0, yaitu simpul 1 dan simpul 2.",
            },
          ],
          petunjuk:
            "Method countNeighbors(0) mengembalikan adj[0].size(), sehingga cukup hitung berapa banyak elemen di dalam daftar adj[0].",
        },
      ],
    },
    {
      kode: "OP-ADJL-DEGREE",
      urutan: 3,
      nama: "degree(int u)",
      signature: "public int degree(int u)",
      ringkasan:
        "Menghitung derajat (atau out-degree pada graf berarah) langsung dari properti ukuran daftar adj[u] dalam waktu O(1) tanpa menelusuri seluruh graf.",
      penjelasanKonsep:
        "Derajat (degree) sebuah simpul u menyatakan banyaknya sisi yang terhubung langsung dengannya, atau khusus pada graf berarah menyatakan banyaknya sisi yang keluar dari u (out-degree). Pada struktur daftar seperti Linked List atau ArrayList di Java yang menyimpan variabel penghitung size secara terpisah, setiap pemanggilan add otomatis menambah nilai size tersebut. Akibatnya, membaca derajat simpul tidak perlu menghitung elemen satu per satu maupun memindai seluruh V kolom baris seperti pada Adjacency Matrix (O(V)), melainkan langsung selesai dalam O(1). Perlu dicatat bahwa keunggulan O(1) ini berlaku untuk out-degree; jika ingin mencari in-degree pada graf berarah, program tetap harus memeriksa kemunculan u di seluruh daftar simpul lain (O(V + E)). Di kode Java, method degree(int u) cukup mengembalikan nilai adj[u].size().",
      poinPenting: [
        "Jika struktur list memelihara field size, membaca degree(u) (atau out-degree pada graf berarah) cukup mengakses adj[u].size() dalam O(1), lebih cepat dibandingkan dengan pemindaian satu baris O(V) pada Adjacency Matrix.",
        "Pada graf berarah, adj[u].size() hanya menunjukkan out-degree; menghitung in-degree tetap memerlukan penelusuran seluruh daftar tetangga lain dalam O(V + E) kecuali disimpan array penghitung tambahan.",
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
          narasi:
            "Simpul 0 memiliki tiga sisi menuju 1, 2, dan 3 sehingga daftar adj[0] berisi [1, 2, 3]. Karena panjang daftar sudah tersimpan pada field size, pemanggilan degree(0) langsung mengembalikan 3 dalam satu langkah O(1).",
        },
      ],
      soalGrinding: [
        {
          id: "ADJL-DG-1",
          indikator: "I4",
          pertanyaan:
            "Pada graf tak berarah dengan sisi (0-1), (0-2), dan (0-3), berapa jumlah total seluruh node di semua daftar adj[0..3]?",
          opsi: [
            {
              id: "a",
              teks: "6 (yaitu 2 * E)",
              benar: true,
              alasan:
                "Benar. Setiap sisi tak berarah dicatat di kedua simpul ujungnya sehingga jumlah total elemen selalu 2 * E. Di sini adj[0] berisi 3 elemen, sedangkan adj[1], adj[2], dan adj[3] masing-masing berisi 1 elemen (3 + 1 + 1 + 1 = 6).",
            },
            {
              id: "b",
              teks: "3",
              alasan:
                "Kurang tepat. Angka 3 adalah jumlah sisi E, padahal pada graf tak berarah setiap sisi disimpan dua kali agar relasi dua arah tercatat pada adj[u] dan adj[v].",
            },
            {
              id: "c",
              teks: "16",
              alasan:
                "Kurang tepat. Angka 16 (4 x 4) adalah jumlah total sel pada Adjacency Matrix untuk 4 simpul, bukan jumlah node pada Adjacency List.",
            },
          ],
          petunjuk:
            "Ingat prinsip pencatatan dua arah pada graf tak berarah, lalu jumlahkan panjang adj[0] + adj[1] + adj[2] + adj[3].",
        },
        {
          id: "ADJL-DG-2",
          indikator: "I2",
          pertanyaan: "Pada graf BERARAH, panjang daftar adj[u] menunjukkan...",
          opsi: [
            {
              id: "a",
              teks: "Out-degree simpul u",
              benar: true,
              alasan:
                "Benar. Karena addEdge(u, v) pada graf berarah hanya memasukkan v ke adj[u], semua elemen di dalam adj[u] merepresentasikan sisi yang keluar dari simpul u.",
            },
            {
              id: "b",
              teks: "In-degree simpul u",
              alasan:
                "Kurang tepat. Sisi yang masuk ke u justru disimpan di daftar milik simpul asalnya, sehingga in-degree harus dihitung dengan memeriksa kemunculan u di seluruh daftar simpul lain.",
            },
            {
              id: "c",
              teks: "Jumlah sisi seluruh graf",
              alasan:
                "Kurang tepat. Daftar adj[u] hanya mencatat sisi yang berawal dari simpul u, sedangkan jumlah seluruh sisi graf adalah penjumlahan panjang semua daftar adj[0..n-1].",
            },
          ],
          petunjuk:
            "Perhatikan efek pemanggilan addEdge(u, v) saat directed bernilai true: simpul v hanya ditambahkan ke daftar adj[u].",
        },
        {
          id: "ADJL-DG-3",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu untuk membaca degree(u) pada Adjacency List jika setiap daftar menyimpan field size?",
          opsi: [
            {
              id: "a",
              teks: "O(1)",
              benar: true,
              alasan:
                "Benar. Karena field size selalu diperbarui setiap kali sisi ditambahkan, program cukup membaca nilai tersebut secara langsung tanpa perlu melakukan perulangan.",
            },
            {
              id: "b",
              teks: "O(V^2)",
              alasan:
                "Kurang tepat. Membaca panjang satu daftar tidak melibatkan perulangan bersarang ke seluruh pasangan simpul.",
            },
            {
              id: "c",
              teks: "O(E)",
              alasan:
                "Kurang tepat. Waktu O(E) hanya terjadi jika program harus menghitung ulang seluruh sisi di graf, sedangkan di sini ukuran adj[u] sudah tersimpan di field size.",
            },
          ],
          petunjuk:
            "Perhatikan isi method degree(u): baris return adj[u].size() hanya membaca satu nilai properti tanpa loop.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menambah Sisi pada Adjacency List",
    konteksKasus: "Jaringan Pertemanan Kampus",
    narasiKasus:
      "Sebuah jaringan pertemanan kampus memiliki banyak mahasiswa, tetapi setiap mahasiswa hanya berteman dengan sebagian kecil orang lain (sparse graph). Karena hubungan pertemanan berlaku dua arah (tak berarah) dan pemakaian memori harus efisien, graf ini direpresentasikan dengan Adjacency List. Lengkapi method addEdge(int u, int v) agar validasi batas indeks aman dan kedua simpul saling tercatat pada daftar tetangga masing-masing.",
    ringkasanKonsep:
      "Operasi addEdge(u, v) memastikan indeks u dan v valid di rentang 0 sampai n - 1, lalu menambahkan v ke daftar adj[u]. Jika graf bersifat tak berarah (!directed), simpul u juga ditambahkan ke adj[v] agar relasi dua arah tetap konsisten di memori dengan kebutuhan ruang O(V + E).",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("adj-list", 4, [[0, 1], [0, 2]]),
        sorotan: ["1", "3"],
        kodeTerkait: "// Awal: adj[1]=[0], adj[3]=[]",
        narasi:
          "Sebelum addEdge(1, 3) dijalankan, daftar adj[1] hanya berisi [0] dan adj[3] masih kosong [] karena simpul 1 dan 3 belum saling bertetangga.",
      },
      {
        langkahId: "u2",
        state: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]]),
        sorotan: ["1", "3"],
        kodeTerkait: "adj[1].add(3); adj[3].add(1);",
        narasi:
          "Setelah addEdge(1, 3) dipanggil pada graf tak berarah, 3 dimasukkan ke adj[1] dan 1 dimasukkan ke adj[3]. Kedua daftar kini selaras ([0, 3] dan [1]) sehingga penelusuran dari salah satu simpul dapat menjangkau pasangannya.",
      },
    ],
    keadaanAwal: buatGraph("adj-list", 4, [[0, 1], [0, 2]]),
    keadaanAkhir: buatGraph("adj-list", 4, [[0, 1], [0, 2], [1, 3]]),
    soalTahap1: {
      id: "UA-ADJL-1",
      indikator: "I2",
      pertanyaan:
        "Keunggulan memori Adjacency List pada graf jarang dibandingkan dengan Adjacency Matrix adalah kompleksitas ruangnya hanya...",
      opsi: [
        {
          id: "a",
          teks: "O(V + E)",
          benar: true,
          alasan:
            "Benar. Memori hanya dipakai untuk array berukuran V dan elemen daftar sejumlah sisi E (atau 2E pada graf tak berarah), sehingga sangat hemat ketika E jauh lebih kecil daripada V^2.",
        },
        {
          id: "b",
          teks: "O(V^2)",
          alasan:
            "Kurang tepat. Kompleksitas ruang O(V^2) dimiliki Adjacency Matrix yang selalu mengalokasikan tabel dua dimensi penuh untuk semua kemungkinan pasangan simpul.",
        },
        {
          id: "c",
          teks: "O(E^2)",
          alasan:
            "Kurang tepat. Jumlah elemen daftar tetangga tumbuh secara linear terhadap jumlah sisi E, bukan kuadratnya.",
        },
      ],
      petunjuk:
        "Jumlahkan ukuran array dasar sebesar V dengan total catatan sisi yang disimpan sejumlah E.",
    },
    soalTahap2: {
      id: "UA-ADJL-2",
      indikator: "I4",
      pertanyaan:
        "Setelah addEdge(1, 3) dijalankan pada graf tak berarah dengan sisi awal {(0,1), (0,2)}, isi adj[3] adalah...",
      opsi: [
        {
          id: "a",
          teks: "[1]",
          benar: true,
          alasan:
            "Benar. Sebelumnya adj[3] kosong; karena graf tak berarah, pemanggilan addEdge(1, 3) juga menyisipkan simpul 1 ke dalam daftar adj[3].",
        },
        {
          id: "b",
          teks: "[]",
          alasan:
            "Kurang tepat. Daftar adj[3] hanya kosong jika graf bersifat berarah (hanya 1 -> 3) atau sisi belum ditambahkan; pada graf tak berarah, 1 ikut dicatat di adj[3].",
        },
        {
          id: "c",
          teks: "[0, 1]",
          alasan:
            "Kurang tepat. Simpul 0 terhubung ke simpul 1, bukan langsung ke simpul 3, sehingga 0 tidak tercatat di daftar adj[3].",
        },
      ],
      petunjuk:
        "Daftar adj[3] hanya mencatat simpul yang memiliki sisi langsung menuju atau dari simpul 3.",
    },
    soalTahap3I1: {
      id: "UA-ADJL-3A",
      indikator: "I1",
      pertanyaan:
        "Perubahan daftar tetangga ketika addEdge(2, 3) dipanggil pada graf tak berarah adalah...",
      opsi: [
        {
          id: "a",
          teks: "3 ditambahkan ke adj[2] dan 2 ditambahkan ke adj[3]",
          benar: true,
          alasan:
            "Benar. Karena graf tak berarah (!directed bernilai true), hubungan berlaku simetris sehingga kedua simpul saling menambahkan satu sama lain ke daftar tetangganya.",
        },
        {
          id: "b",
          teks: "Hanya 3 ditambahkan ke adj[2]",
          alasan:
            "Kurang tepat. Pencatatan satu arah seperti ini merupakan perilaku graf berarah (directed == true), sehingga simpul 3 tidak mengetahui bahwa ia bertetangga dengan 2.",
        },
        {
          id: "c",
          teks: "Daftar adj[2] diganti seluruhnya",
          alasan:
            "Kurang tepat. Operasi add menambah elemen baru ke daftar yang sudah ada agar tetangga lama simpul 2 (seperti simpul 0) tidak hilang.",
        },
      ],
      petunjuk:
        "Pada jaringan pertemanan tak berarah, hubungan berlaku dua arah tanpa menghapus pertemanan yang sudah ada sebelumnya.",
    },
    soalTahap3I2: {
      id: "UA-ADJL-3B",
      indikator: "I2",
      pertanyaan:
        "Jika graf bersifat BERARAH (directed == true), pemanggilan addEdge(2, 3) hanya menambahkan...",
      opsi: [
        {
          id: "a",
          teks: "3 ke dalam adj[2]",
          benar: true,
          alasan:
            "Benar. Arah sisi adalah 2 -> 3 sehingga hanya daftar simpul asal (adj[2]) yang menerima simpul tujuan 3, sedangkan cabang if (!directed) dilewati.",
        },
        {
          id: "b",
          teks: "2 ke dalam adj[3]",
          alasan:
            "Kurang tepat. Menambahkan 2 ke adj[3] berarti mencatat arah sisi 3 -> 2, yang terbalik dari parameter addEdge(2, 3).",
        },
        {
          id: "c",
          teks: "Keduanya (3 ke adj[2] dan 2 ke adj[3])",
          alasan:
            "Kurang tepat. Pencatatan dua arah hanya dijalankan ketika !directed bernilai true (graf tak berarah).",
        },
      ],
      petunjuk:
        "Telusuri alur kondisi if (!directed): saat directed bernilai true, blok di dalamnya tidak dieksekusi.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Validasi bahwa indeks u dan v berada di rentang 0 sampai n - 1." },
      { id: "L2", teks: "Tambahkan v ke daftar tetangga milik simpul u (adj[u])." },
      { id: "L3", teks: "Jika graf tak berarah, tambahkan juga u ke daftar tetangga milik simpul v (adj[v])." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Buat matriks N x N baru setiap kali addEdge dipanggil.",
        alasan:
          "Adjacency List menyimpan daftar tetangga per simpul, bukan matriks N x N; membuat matriks baru justru menghilangkan keunggulan memori O(V + E) dan memboroskan waktu.",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan dari pengamanan indeks agar tidak keluar batas array, lalu pencatatan sisi utama di adj[u], kemudian pencatatan balik di adj[v] khusus untuk graf tak berarah.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA u < 0 ATAU v < 0 ATAU u >= n ATAU v >= n MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "TAMBAHKAN v ke adj[u]", indent: 0 },
      { id: "P3", teks: "JIKA BUKAN directed MAKA TAMBAHKAN u ke adj[v]", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "KOSONGKAN adj[u]",
        alasan:
          "Mengosongkan adj[u] akan menghapus seluruh tetangga lama milik simpul u, padahal addEdge seharusnya menambah sisi baru tanpa merusak koneksi sebelumnya.",
      },
    ],
    petunjukPseudocode:
      "Susun tiga langkah berurutan: jaga batas indeks array, masukkan v ke adj[u], lalu periksa kondisi !directed untuk memasukkan u ke adj[v].",
    soalEvaluasiAlgoritma: {
      id: "UA-ADJL-5",
      indikator: "I5",
      pertanyaan:
        "Mengapa program perlu memeriksa batas 0 <= u, v < n sebelum mengakses adj[u] dan adj[v]?",
      opsi: [
        {
          id: "a",
          teks: "Mencegah ArrayIndexOutOfBoundsException jika nomor simpul berada di luar rentang array",
          benar: true,
          alasan:
            "Benar. Array adj hanya memiliki n slot dengan indeks 0 sampai n - 1. Tanpa pemeriksaan batas, indeks negatif atau indeks >= n akan langsung memicu ArrayIndexOutOfBoundsException di Java saat runtime.",
        },
        {
          id: "b",
          teks: "Agar graf otomatis berubah menjadi graf berarah",
          alasan:
            "Kurang tepat. Arah graf ditentukan oleh flag boolean directed, bukan oleh pemeriksaan rentang indeks array.",
        },
        {
          id: "c",
          teks: "Tidak memiliki pengaruh apa pun terhadap program",
          alasan:
            "Kurang tepat. Tanpa validasi batas, masukan indeks yang keliru menyebabkan program berhenti tiba-tiba karena akses memori di luar kapasitas array.",
        },
      ],
      petunjuk:
        "Ingat bahwa adj adalah array berukuran n dengan indeks valid 0 hingga n - 1; pikirkan konsekuensi jika program mengakses adj[-1] atau adj[n].",
    },
    soalVariabelTipe: {
      id: "UA-ADJL-6A",
      indikator: "I6",
      pertanyaan: "Tipe data parameter u dan v pada method addEdge(int u, int v) adalah...",
      opsi: [
        {
          id: "a",
          teks: "int",
          benar: true,
          alasan:
            "Benar. Parameter u dan v digunakan langsung sebagai indeks array adj[u] dan adj[v], sehingga di Java keduanya wajib bertipe bilangan bulat int.",
        },
        {
          id: "b",
          teks: "boolean",
          alasan:
            "Kurang tepat. Tipe boolean hanya menyimpan nilai true atau false (seperti variabel directed), sehingga tidak dapat dipakai sebagai indeks array.",
        },
        {
          id: "c",
          teks: "double",
          alasan:
            "Kurang tepat. Tipe double menyimpan bilangan pecahan, sedangkan indeks array di Java hanya menerima tipe bilangan bulat seperti int.",
        },
      ],
      petunjuk:
        "Perhatikan signature method addEdge serta fakta bahwa u dan v dipakai untuk mengakses indeks array adj[u].",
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
      pertanyaan:
        "Setelah addEdge(0, 1) dan addEdge(0, 2) dipanggil pada GraphList tak berarah, berapa nilai yang dikembalikan adj[0].size()?",
      opsi: [
        {
          id: "a",
          teks: "2",
          benar: true,
          alasan:
            "Benar. Pemanggilan pertama memasukkan 1 ke adj[0] dan pemanggilan kedua memasukkan 2 ke adj[0], sehingga daftar adj[0] berisi [1, 2] dengan panjang 2.",
        },
        {
          id: "b",
          teks: "1",
          alasan:
            "Kurang tepat. Simpul 0 menerima dua sisi berbeda (ke 1 dan ke 2), bukan hanya satu, sehingga dua elemen tersimpan di adj[0].",
        },
        {
          id: "c",
          teks: "4",
          alasan:
            "Kurang tepat. Nilai 4 adalah jumlah seluruh simpul n di graf, sedangkan adj[0].size() hanya menghitung tetangga langsung milik simpul 0.",
        },
      ],
      petunjuk:
        "Lacak setiap pemanggilan adj[0].add(...) dari kedua operasi addEdge tersebut, lalu hitung jumlah elemen akhirnya.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-ADJL-6D-I9",
      pertanyaan: "Temukan baris yang mengandung kesalahan sintaks pada kode berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u].add(v)",
        "    if (!directed) adj[v].add(u);",
        "}",
      ],
      barisKunci: 2,
      alasanKunci:
        "Baris 2 tidak memiliki tanda titik koma (;) di akhir pernyataan adj[u].add(v). Di Java, setiap pernyataan ekspresi wajib ditutup dengan titik koma agar compiler dapat mengenali batas akhir perintah; tanpanya, kompilasi gagal sebelum program dijalankan.",
      petunjuk:
        "Periksa tanda baca penutup pernyataan di ujung setiap baris kode, khususnya baris 2.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-ADJL-6D-I10",
      pertanyaan: "Temukan baris yang mengandung kesalahan logika pada kode berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u].add(u);",
        "    if (!directed) adj[v].add(u);",
        "}",
      ],
      barisKunci: 2,
      alasanKunci:
        "Baris 2 memanggil adj[u].add(u), yang keliru memasukkan simpul u ke daftar tetangganya sendiri (membentuk self-loop) alih-alih menghubungkannya ke v. Akibatnya, simpul v tidak pernah tercatat sebagai tetangga u pada adj[u]; perbaikannya adalah mengganti argumen menjadi adj[u].add(v).",
      petunjuk:
        "Bandingkan argumen yang dimasukkan ke dalam adj[u].add(...) pada baris 2 dengan tujuan menyambungkan simpul u ke simpul v.",
    },
  },
};
