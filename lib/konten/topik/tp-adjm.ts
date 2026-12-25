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
    "Representasi graf menggunakan matriks berukuran N x N, dengan nilai sel adj[u][v] = 1 yang menandakan keberadaan sisi antar simpul. Karena pasangan indeks baris dan kolom langsung memetakan alamat sel di memori, pemeriksaan keterhubungan dua simpul berlangsung instan dalam O(1), meskipun kebutuhan ruangnya O(V^2) sehingga lebih efisien untuk graf padat dibandingkan Adjacency List.",
  prasyaratDisarankan: [],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphMatrix {
  int n;
  int[][] adj;
  boolean directed;
}`,
  pengantarMateri:
    "Graf memodelkan hubungan antar entitas melalui simpul (vertex) dan sisi (edge). Pada Adjacency Matrix, setiap pasangan simpul u dan v dipetakan langsung ke elemen array dua dimensi adj[u][v] sehingga keberadaan sisi dapat diketahui tanpa menelusuri daftar tetangga. Konsekuensinya, pemeriksaan sisi selalu berjalan dalam O(1), tetapi struktur ini tetap mengalokasikan V x V sel di memori meskipun graf hanya memiliki sedikit sisi. Berbeda dari Adjacency List yang hanya menyimpan sisi aktif (ruang O(V + E)) namun memerlukan penelusuran saat memeriksa sisi, Adjacency Matrix lebih tepat digunakan ketika graf padat atau saat operasi pemeriksaan keterhubungan sangat sering dilakukan.",
  operasiInti: [
    {
      kode: "OP-ADJM-ADD-EDGE",
      urutan: 1,
      nama: "addEdge(int u, int v)",
      signature: "public void addEdge(int u, int v)",
      ringkasan:
        "Menandai keberadaan sisi antara simpul u dan v pada sel matriks dengan mengisi satu arah untuk graf berarah atau dua arah secara simetris untuk graf tak berarah.",
      penjelasanKonsep:
        "Secara konseptual, menambahkan sisi berarti mencatat bahwa simpul u dan simpul v saling terhubung, baik satu arah (directed) maupun dua arah (undirected). Pada level memori, hubungan tersebut direkam dengan mengubah nilai sel array dua dimensi pada indeks [u][v] dari 0 menjadi 1 sehingga status keterhubungan tersimpan langsung di koordinat baris u dan kolom v. Perbedaan mendasar muncul antara graf berarah dan tak berarah: pada graf berarah, perubahan hanya dilakukan pada adj[u][v] karena arah sisi tidak otomatis berlaku sebaliknya, sedangkan pada graf tak berarah sel adj[v][u] juga harus diisi 1 agar matriks tetap simetris dan pemeriksaan dari arah sebaliknya tidak keliru. Di dalam kode Java, mekanisme ini diimplementasikan dengan menetapkan adj[u][v] = 1 terlebih dahulu, lalu memeriksa kondisi if (!directed) untuk mengisi adj[v][u] = 1 secara kondisional dalam waktu O(1).",
      poinPenting: [
        "Pada graf tak berarah, sisi berlaku dua arah sehingga adj[u][v] = 1 dan adj[v][u] = 1 harus diisi bersama agar matriks selalu simetris.",
        "Pada graf berarah, hanya adj[u][v] = 1 yang diubah karena hubungan dari u ke v tidak otomatis berarti ada sisi dari v ke u.",
        "Penambahan sisi berjalan dalam waktu O(1) karena langsung mengakses indeks array 2D, tetapi seluruh matriks tetap membutuhkan ruang memori O(V^2) terlepas dari jumlah sisinya, berbeda dari Adjacency List yang membutuhkan O(V + E).",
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
          narasi:
            "Graf tak berarah dengan 4 simpul ini memiliki dua sisi awal, yaitu (0-1) dan (0-2), sehingga sel yang bersesuaian sudah bernilai 1 sementara adj[1][2] dan adj[2][1] masih 0. Kita akan menambahkan sisi baru antara simpul 1 dan simpul 2.",
        },
        {
          langkahId: "f2",
          state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]], { simpulAktif: 2 }),
          sorotan: ["1", "2"],
          kodeTerkait: "adj[1][2] = 1; adj[2][1] = 1;",
          narasi:
            "Operasi addEdge(1, 2) menetapkan adj[1][2] = 1, lalu karena graf bersifat tak berarah (!directed), sel cerminnya adj[2][1] juga diisi 1. Akibatnya, keterhubungan antara simpul 1 dan 2 terbaca konsisten dari kedua arah.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-AE-1",
          indikator: "I2",
          pertanyaan:
            "Pada graf TAK BERARAH, jika ditambahkan sisi antara simpul 1 dan 3, sel matriks mana yang bernilai 1?",
          opsi: [
            {
              id: "a",
              teks: "adj[1][3] dan adj[3][1]",
              benar: true,
              alasan:
                "Benar. Pada graf tak berarah, setiap sisi menghubungkan kedua simpul secara timbal balik, sehingga sel [1][3] dan [3][1] sama-sama harus diisi 1 agar matriks tetap simetris.",
            },
            {
              id: "b",
              teks: "Hanya adj[1][3]",
              alasan:
                "Belum tepat. Mengisi hanya adj[1][3] merupakan perilaku graf berarah (directed); jika dilakukan pada graf tak berarah, pemeriksaan dari simpul 3 ke 1 akan keliru mengembalikan false.",
            },
            {
              id: "c",
              teks: "adj[1][1] dan adj[3][3]",
              alasan:
                "Belum tepat. Indeks baris dan kolom yang sama menandakan self-loop (sisi dari simpul ke dirinya sendiri), bukan sisi yang menghubungkan simpul 1 dengan 3.",
            },
          ],
          petunjuk:
            "Ingat hubungan sebab-akibat pada graf tak berarah: karena sisi berlaku dua arah, kedua sel yang saling berkebalikan indeks harus terisi.",
        },
        {
          id: "ADJM-AE-2",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas ruang (memori) Adjacency Matrix untuk graf dengan V simpul?",
          opsi: [
            {
              id: "a",
              teks: "O(V^2)",
              benar: true,
              alasan:
                "Tepat. Karena matriks mengalokasikan tabel berukuran V baris x V kolom untuk mencatat seluruh kemungkinan pasangan simpul, kebutuhan memorinya selalu O(V^2) meskipun jumlah sisinya sedikit.",
            },
            {
              id: "b",
              teks: "O(V + E)",
              alasan:
                "Belum tepat. O(V + E) adalah kompleksitas ruang Adjacency List yang hanya menyimpan simpul dan sisi aktif, sedangkan Adjacency Matrix tetap menyimpan sel bernilai 0 untuk pasangan yang tidak terhubung.",
            },
            {
              id: "c",
              teks: "O(1)",
              alasan:
                "Belum tepat. Ukuran array dua dimensi adj tumbuh secara kuadratik mengikuti jumlah simpul V, bukan konstan.",
            },
          ],
          petunjuk:
            "Hitung total sel yang dialokasikan oleh array dua dimensi berukuran V x V di memori.",
        },
        {
          id: "ADJM-AE-3",
          indikator: "I1",
          pertanyaan:
            "Nilai default sel adj[u][v] yang menandakan TIDAK ada sisi antara simpul u dan v adalah...",
          opsi: [
            {
              id: "a",
              teks: "0",
              benar: true,
              alasan:
                "Benar. Di Java, elemen array bertipe int[][] otomatis diinisialisasi menjadi 0, sehingga nilai 0 menjadi penanda baku bahwa belum ada sisi antara u dan v.",
            },
            {
              id: "b",
              teks: "1",
              alasan:
                "Belum tepat. Pada graf tak berbobot, nilai 1 justru digunakan untuk menandai keberadaan sisi antara u dan v.",
            },
            {
              id: "c",
              teks: "n",
              alasan:
                "Belum tepat. Variabel n menyatakan jumlah total simpul pada graf, bukan status ada tidaknya sisi pada sebuah sel.",
            },
          ],
          petunjuk:
            "Bandingkan nilai biner penanda status pada matriks tak berbobot: 1 berarti terhubung, sedangkan nilai awal array int di Java berarti belum terhubung.",
        },
      ],
    },
    {
      kode: "OP-ADJM-CEK",
      urutan: 2,
      nama: "hasEdge(int u, int v)",
      signature: "public boolean hasEdge(int u, int v)",
      ringkasan:
        "Memeriksa keterhubungan langsung antara simpul u dan v dalam O(1) dengan membaca satu sel pada indeks adj[u][v].",
      penjelasanKonsep:
        "Secara konseptual, operasi hasEdge menjawab apakah terdapat sisi langsung yang menghubungkan simpul u ke simpul v tanpa melalui simpul perantara. Karena Adjacency Matrix menyimpan status setiap pasangan simpul pada koordinat tetap di dalam array dua dimensi, program dapat menghitung alamat memori adj[u][v] secara langsung tanpa melakukan perulangan. Hal ini menjadi keunggulan utama dibandingkan Adjacency List yang harus menelusuri daftar tetangga simpul u dengan waktu hingga O(deg(u)), sehingga Adjacency Matrix jauh lebih cepat saat pemeriksaan sisi sering dilakukan pada graf padat. Dalam implementasi Java, mekanisme ini cukup ditulis sebagai satu ekspresi pengembalian return adj[u][v] != 0 yang mengembalikan true bila sel berisi penanda sisi dan false bila bernilai 0.",
      poinPenting: [
        "Pemeriksaan keterhubungan berjalan dalam O(1) karena indeks baris u dan kolom v langsung mengarah ke satu sel memori tanpa perulangan.",
        "Dibandingkan Adjacency List yang memerlukan penelusuran tetangga hingga O(deg(u)), Adjacency Matrix lebih unggul untuk pencarian sisi langsung pada graf padat.",
        "Perbandingan adj[u][v] != 0 membuat method tetap bekerja baik untuk graf tak berbobot (nilai 1) maupun graf berbobot non-nol.",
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
          narasi:
            "Saat hasEdge(0, 2) dipanggil, program langsung mengakses baris 0 kolom 2 tanpa memeriksa simpul lain. Karena adj[0][2] bernilai 1 (tidak sama dengan 0), method segera mengembalikan true dalam waktu O(1).",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-CK-1",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu hasEdge(u, v) pada Adjacency Matrix?",
          opsi: [
            {
              id: "a",
              teks: "O(1)",
              benar: true,
              alasan:
                "Benar. Karena array dua dimensi mendukung akses acak berbasis indeks, membaca adj[u][v] selalu memerlukan satu langkah konstan berapa pun jumlah simpulnya.",
            },
            {
              id: "b",
              teks: "O(V)",
              alasan:
                "Belum tepat. Kompleksitas O(V) terjadi saat menelusuri seluruh kolom pada satu baris seperti pada operasi degree(u), bukan saat membaca satu sel tunggal.",
            },
            {
              id: "c",
              teks: "O(V^2)",
              alasan:
                "Belum tepat. O(V^2) adalah kebutuhan memori atau penelusuran seluruh matriks, sedangkan hasEdge hanya memeriksa satu sel spesifik.",
            },
          ],
          petunjuk:
            "Akses elemen array dua dimensi menggunakan indeks [u][v] berlangsung langsung tanpa perulangan.",
        },
        {
          id: "ADJM-CK-2",
          indikator: "I4",
          pertanyaan:
            "Pada graf tak berarah dengan sisi (0-1) dan (0-2), hasil hasEdge(1, 2) adalah...",
          opsi: [
            {
              id: "a",
              teks: "false (karena tidak ada sisi langsung antara 1 dan 2)",
              benar: true,
              alasan:
                "Tepat. Operasi hasEdge hanya memeriksa sel adj[1][2] untuk sisi langsung; meskipun simpul 1 dan 2 dapat saling menjangkau melalui simpul 0, nilai adj[1][2] tetap 0 sehingga hasilnya false.",
            },
            {
              id: "b",
              teks: "true",
              alasan:
                "Belum tepat. Keberadaan jalur tidak langsung 1-0-2 tidak mengubah sel adj[1][2], sehingga nilainya tetap 0.",
            },
            {
              id: "c",
              teks: "1",
              alasan:
                "Belum tepat. Selain tidak ada sisi langsung antara 1 dan 2, tipe kembalian method hasEdge adalah boolean (true atau false), bukan bilangan bulat.",
            },
          ],
          petunjuk:
            "Bedakan antara sisi langsung dan jalur melalui simpul perantara, lalu periksa nilai sel adj[1][2] serta tipe kembalian boolean.",
        },
        {
          id: "ADJM-CK-3",
          indikator: "I6",
          pertanyaan:
            "Tipe data atribut adj pada class GraphMatrix adalah...",
          opsi: [
            {
              id: "a",
              teks: "int[][]",
              benar: true,
              alasan:
                "Benar. Matriks ketetanggaan membutuhkan indeks baris untuk simpul asal dan indeks kolom untuk simpul tujuan, sehingga direpresentasikan sebagai array dua dimensi int[][].",
            },
            {
              id: "b",
              teks: "int[]",
              alasan:
                "Belum tepat. Array satu dimensi hanya memiliki satu indeks sehingga tidak dapat memetakan pasangan simpul (u, v) secara langsung dalam bentuk baris dan kolom.",
            },
            {
              id: "c",
              teks: "Node",
              alasan:
                "Belum tepat. Referensi Node berbasis pointer digunakan pada struktur bertaut seperti Linked List atau Adjacency List, bukan pada Adjacency Matrix berbasis array.",
            },
          ],
          petunjuk:
            "Periksa struktur atribut pada kerangka class GraphMatrix yang memetakan pasangan indeks baris dan kolom.",
        },
      ],
    },
    {
      kode: "OP-ADJM-DEGREE",
      urutan: 3,
      nama: "degree(int u)",
      signature: "public int degree(int u)",
      ringkasan:
        "Menghitung derajat (jumlah sisi yang terhubung ke simpul u) dengan memindai seluruh kolom pada baris ke-u dalam waktu O(V).",
      penjelasanKonsep:
        "Secara konseptual, derajat (degree) simpul u menunjukkan banyaknya sisi yang menempel pada simpul tersebut; pada graf berarah, jumlah sisi keluar disebut out-degree dan jumlah sisi masuk disebut in-degree. Pada Adjacency Matrix, seluruh tetangga potensial simpul u tersebar di sepanjang baris u dari kolom 0 hingga n - 1, sehingga program harus memeriksa setiap sel adj[u][j] satu per satu meskipun sebagian besar sel bernilai 0. Hal ini menyebabkan kompleksitas waktu degree(u) selalu O(V), berbeda dari Adjacency List yang dapat mengetahui jumlah tetangga sesuai banyaknya sisi aktif, bahkan O(1) bila ukuran daftar tersimpan. Di dalam kode Java, perhitungan dilakukan dengan perulangan for dari j = 0 sampai j < n yang menaikkan pencacah hitung setiap kali adj[u][j] != 0, lalu mengembalikan nilai hitung.",
      poinPenting: [
        "Menghitung degree pada Adjacency Matrix selalu memakan waktu O(V) karena seluruh kolom 0 hingga n - 1 pada baris u harus dipindai meskipun tetangganya sedikit.",
        "Dibandingkan Adjacency List yang panjang daftarnya langsung mencerminkan jumlah tetangga, Adjacency Matrix kurang efisien saat sering mencari semua tetangga pada graf jarang.",
        "Pada graf tak berarah tanpa self-loop, jumlah seluruh degree dari semua simpul sama dengan 2 * E karena setiap sisi menambah 1 derajat pada kedua simpul ujungnya.",
        "Pada graf berarah, pemindaian baris u menghitung out-degree (sisi keluar dari u), sedangkan pemindaian kolom u menghitung in-degree (sisi masuk ke u).",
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
          narasi:
            "Program memindai baris 2 dari kolom 0 hingga kolom 3 dan menemukan tiga sel bernilai 1 pada kolom 0, 1, dan 3. Karena setiap angka 1 mewakili satu sisi yang terhubung ke simpul 2, nilai degree(2) adalah 3.",
        },
      ],
      soalGrinding: [
        {
          id: "ADJM-DG-1",
          indikator: "I4",
          pertanyaan:
            "Graf tak berarah dengan 4 simpul memiliki sisi (0-1), (0-2), (1-2), dan (2-3). Berapa nilai degree(2)?",
          opsi: [
            {
              id: "a",
              teks: "3",
              benar: true,
              alasan:
                "Benar. Pada baris 2, terdapat angka 1 di kolom 0, 1, dan 3 karena simpul 2 terhubung langsung dengan ketiga simpul tersebut, sehingga pencacah hitung menghasilkan 3.",
            },
            {
              id: "b",
              teks: "2",
              alasan:
                "Belum tepat. Jika hasilnya 2, ada satu sisi yang terlewat; periksa kembali ketiga sisi yang menyentuh simpul 2, yaitu (0-2), (1-2), dan (2-3).",
            },
            {
              id: "c",
              teks: "4",
              alasan:
                "Belum tepat. Angka 4 adalah total seluruh sisi pada graf, padahal sisi (0-1) tidak terhubung ke simpul 2 sehingga tidak dihitung pada baris 2.",
            },
          ],
          petunjuk:
            "Hitung seluruh sisi yang salah satu ujungnya adalah simpul 2, yang bersesuaian dengan banyaknya angka 1 pada baris 2.",
        },
        {
          id: "ADJM-DG-2",
          indikator: "I5",
          pertanyaan:
            "Pada graf tak berarah dengan 5 sisi (tanpa self-loop), berapa jumlah seluruh degree dari semua simpul?",
          opsi: [
            {
              id: "a",
              teks: "10 (2 * E)",
              benar: true,
              alasan:
                "Tepat. Setiap sisi pada graf tak berarah menghubungkan dua simpul ujung dan tercatat pada dua sel simetris adj[u][v] dan adj[v][u], sehingga setiap sisi menyumbang 2 terhadap total derajat (2 * 5 = 10).",
            },
            {
              id: "b",
              teks: "5",
              alasan:
                "Belum tepat. Nilai 5 hanya menghitung jumlah sisi E, padahal setiap satu sisi menempel pada dua simpul berbeda sehingga kontribusinya dua kali lipat.",
            },
            {
              id: "c",
              teks: "25",
              alasan:
                "Belum tepat. Total derajat berbanding lurus dengan dua kali jumlah sisi (2 * E), bukan kuadrat dari jumlah sisi (E^2).",
            },
          ],
          petunjuk:
            "Gunakan sifat jabat tangan (Handshaking Lemma): karena setiap sisi memiliki 2 ujung, total degree seluruh simpul selalu sama dengan 2 * E.",
        },
        {
          id: "ADJM-DG-3",
          indikator: "I2",
          pertanyaan:
            "Pada graf BERARAH (directed), jumlah angka 1 pada BARIS u menunjukkan...",
          opsi: [
            {
              id: "a",
              teks: "Out-degree (jumlah sisi keluar dari u)",
              benar: true,
              alasan:
                "Benar. Karena konvensi adj[u][j] = 1 menandakan sisi berarah dari simpul asal u menuju simpul tujuan j, menjumlahkan sepanjang baris u menghasilkan banyaknya sisi keluar (out-degree).",
            },
            {
              id: "b",
              teks: "In-degree (jumlah sisi masuk ke u)",
              alasan:
                "Belum tepat. Sisi masuk ke u memiliki u sebagai tujuan (indeks kolom), sehingga in-degree dihitung dengan menjumlahkan angka 1 pada kolom u, bukan baris u.",
            },
            {
              id: "c",
              teks: "Jumlah seluruh simpul",
              alasan:
                "Belum tepat. Jumlah seluruh simpul dinyatakan oleh variabel n (ukuran baris atau kolom matriks), bukan oleh banyaknya nilai 1 pada satu baris.",
            },
          ],
          petunjuk:
            "Bedakan peran indeks baris dan kolom pada graf berarah: adj[u][j] berarti arah dari baris u menuju kolom j.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menambah Sisi pada Adjacency Matrix",
    konteksKasus: "Peta Jalur Kampus (Graf Tak Berarah)",
    narasiKasus:
      "Sebuah peta jalur kampus dengan 4 gedung (simpul 0 hingga 3) dimodelkan sebagai graf tak berarah menggunakan Adjacency Matrix. Karena jalur antar gedung dapat dilalui bolak-balik, penambahan jalur antara simpul u dan v harus tercatat pada kedua arah matriks. Lengkapi method addEdge(int u, int v) agar memvalidasi batas indeks terlebih dahulu, lalu menandai keterhubungan dua arah secara konsisten.",
    ringkasanKonsep:
      "Method addEdge memeriksa validitas indeks agar tidak terjadi ArrayIndexOutOfBoundsException, kemudian menetapkan adj[u][v] = 1. Jika graf bersifat tak berarah (!directed), sel simetris adj[v][u] juga ditetapkan menjadi 1 sehingga keterhubungan terbaca konsisten dari kedua arah.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("matrix", 4, [[0, 1], [0, 2]], { simpulAktif: 1 }),
        sorotan: ["1", "2"],
        kodeTerkait: "// Awal: (0-1), (0-2)",
        narasi:
          "Pada kondisi awal, hanya jalur (0-1) dan (0-2) yang tercatat bernilai 1, sedangkan sel adj[1][2] dan adj[2][1] masih 0 karena simpul 1 dan 2 belum terhubung langsung.",
      },
      {
        langkahId: "u2",
        state: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]], { simpulAktif: 2 }),
        sorotan: ["1", "2"],
        kodeTerkait: "adj[u][v] = 1; adj[v][u] = 1;",
        narasi:
          "Setelah addEdge(1, 2) dijalankan pada graf tak berarah, sel adj[1][2] dan adj[2][1] sama-sama diubah menjadi 1 sehingga matriks tetap simetris.",
      },
    ],
    keadaanAwal: buatGraph("matrix", 4, [[0, 1], [0, 2]]),
    keadaanAkhir: buatGraph("matrix", 4, [[0, 1], [0, 2], [1, 2]]),
    soalTahap1: {
      id: "UA-ADJM-1",
      indikator: "I2",
      pertanyaan:
        "Kapan matriks ketetanggaan (Adjacency Matrix) selalu bersifat simetris (adj[u][v] == adj[v][u])?",
      opsi: [
        {
          id: "a",
          teks: "Pada graf tak berarah (undirected graph)",
          benar: true,
          alasan:
            "Benar. Pada graf tak berarah, setiap sisi antara u dan v berlaku dua arah sehingga sel adj[u][v] dan adj[v][u] selalu diperbarui dengan nilai yang sama.",
        },
        {
          id: "b",
          teks: "Hanya pada graf berarah",
          alasan:
            "Belum tepat. Pada graf berarah, sisi dari u ke v tidak otomatis memiliki sisi balik dari v ke u, sehingga matriks umumnya tidak simetris.",
        },
        {
          id: "c",
          teks: "Tidak pernah simetris",
          alasan:
            "Belum tepat. Graf tak berarah justru selalu menghasilkan matriks simetris karena pencatatan dua arah pada setiap penambahan sisi.",
        },
      ],
      petunjuk:
        "Bandingkan mekanisme pencatatan sisi pada graf tak berarah dan graf berarah: jenis graf mana yang selalu mengisi [u][v] sekaligus [v][u]?",
    },
    soalTahap2: {
      id: "UA-ADJM-2",
      indikator: "I4",
      pertanyaan:
        "Setelah addEdge(1, 2) pada graf tak berarah dengan sisi awal {(0,1), (0,2)}, berapa total angka 1 di seluruh matriks 4x4?",
      opsi: [
        {
          id: "a",
          teks: "6 (karena ada 3 sisi tak berarah, masing-masing mengisi 2 sel)",
          benar: true,
          alasan:
            "Benar. Setelah penambahan, terdapat 3 sisi tak berarah yaitu (0-1), (0-2), dan (1-2); karena setiap sisi mengisi sepasang sel simetris [u][v] dan [v][u], total angka 1 adalah 3 * 2 = 6.",
        },
        {
          id: "b",
          teks: "3",
          alasan:
            "Belum tepat. Angka 3 adalah jumlah sisi, sedangkan pada graf tak berarah setiap sisi dicatat pada dua sel berbeda di matriks.",
        },
        {
          id: "c",
          teks: "16",
          alasan:
            "Belum tepat. Nilai 16 adalah jumlah seluruh sel pada matriks 4x4, padahal tidak semua pasangan simpul terhubung dan tidak ada self-loop.",
        },
      ],
      petunjuk:
        "Hitung total sisi setelah addEdge(1, 2), lalu kalikan 2 karena setiap sisi tak berarah mengisi dua sel simetris.",
    },
    soalTahap3I1: {
      id: "UA-ADJM-3A",
      indikator: "I1",
      pertanyaan:
        "Input dan efek dari addEdge(0, 3) pada GraphMatrix tak berarah adalah...",
      opsi: [
        {
          id: "a",
          teks: "Input: u=0, v=3 -> Efek: adj[0][3] = 1 dan adj[3][0] = 1",
          benar: true,
          alasan:
            "Benar. Parameter u = 0 dan v = 3 menentukan dua pasangan indeks yang saling berkebalikan, sehingga sel adj[0][3] dan adj[3][0] sama-sama diubah menjadi 1.",
        },
        {
          id: "b",
          teks: "Input: u=0 -> Efek: seluruh baris 0 menjadi 1",
          alasan:
            "Belum tepat. Operasi addEdge hanya menandai satu sisi spesifik antara simpul 0 dan 3, bukan menghubungkan simpul 0 ke seluruh simpul lain.",
        },
        {
          id: "c",
          teks: "Input: 0, 3 -> Efek: adj[0][0] = 3",
          alasan:
            "Belum tepat. Indeks [0][0] adalah self-loop simpul 0, sedangkan nilai 3 bukan penanda standar keberadaan sisi pada graf tak berbobot.",
        },
      ],
      petunjuk:
        "Cocokkan parameter u dan v sebagai indeks baris dan kolom, lalu perhatikan efek simetrisnya pada graf tak berarah.",
    },
    soalTahap3I2: {
      id: "UA-ADJM-3B",
      indikator: "I2",
      pertanyaan:
        "Rentang indeks simpul yang sah untuk graf dengan n = 4 simpul adalah...",
      opsi: [
        {
          id: "a",
          teks: "0 sampai 3 (0 <= u, v < n)",
          benar: true,
          alasan:
            "Benar. Karena array di Java menggunakan pengindeksan berbasis nol (0-based), array berukuran n = 4 hanya memiliki indeks 0, 1, 2, dan 3; indeks di luar rentang ini memicu ArrayIndexOutOfBoundsException.",
        },
        {
          id: "b",
          teks: "1 sampai 4",
          alasan:
            "Belum tepat. Array Java tidak dimulai dari 1; mengakses indeks 4 pada array berukuran 4 akan melewati batas akhir dan menimbulkan kesalahan runtime.",
        },
        {
          id: "c",
          teks: "-1 sampai 3",
          alasan:
            "Belum tepat. Indeks negatif seperti -1 tidak valid pada array Java dan akan langsung gagal saat mengakses adj[u][v].",
        },
      ],
      petunjuk:
        "Ingat aturan pengindeksan array 0-based di Java: array berukuran 4 dimulai dari 0 dan berakhir di n - 1.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa validitas indeks simpul u dan v (0 <= u, v < n)." },
      { id: "L2", teks: "Tandai sisi dari u ke v dengan mengisi adj[u][v] = 1." },
      { id: "L3", teks: "Jika graf tak berarah (!directed), tandai juga arah baliknya adj[v][u] = 1." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Isi semua elemen diagonal utama dengan 1.",
        alasan:
          "Mengisi diagonal utama adj[i][i] = 1 akan menambahkan self-loop pada semua simpul, padahal kita hanya ingin menambah sisi antara u dan v.",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan langkah berdasarkan alur sebab-akibat: validasi batas indeks dahulu agar aman, lalu isi adj[u][v], kemudian isi adj[v][u] khusus bila graf tak berarah.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA u < 0 ATAU v < 0 ATAU u >= n ATAU v >= n MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "adj[u][v] <- 1", indent: 0 },
      { id: "P3", teks: "JIKA BUKAN directed MAKA adj[v][u] <- 1", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "adj[u][u] <- 1",
        alasan:
          "Baris ini mengisi sel diagonal [u][u] yang membuat simpul u terhubung ke dirinya sendiri (self-loop), bukan ke simpul v.",
      },
    ],
    petunjukPseudocode:
      "Susun 3 langkah secara berurutan: penjagaan batas indeks di awal, pengisian arah utama [u][v], lalu pengisian arah balik [v][u] bersyarat.",
    soalEvaluasiAlgoritma: {
      id: "UA-ADJM-5",
      indikator: "I5",
      pertanyaan:
        "Jika baris P3 dihapus pada graf tak berarah, kesalahan apa yang muncul saat memanggil hasEdge(2, 1) setelah addEdge(1, 2)?",
      opsi: [
        {
          id: "a",
          teks: "hasEdge(2, 1) mengembalikan false padahal simpul 1 dan 2 terhubung",
          benar: true,
          alasan:
            "Tepat. Tanpa baris P3, addEdge(1, 2) hanya mengisi adj[1][2] = 1 dan membiarkan adj[2][1] tetap 0. Akibatnya, matriks kehilangan sifat simetris dan berperilaku seperti graf berarah sehingga hasEdge(2, 1) keliru mengembalikan false.",
        },
        {
          id: "b",
          teks: "hasEdge(1, 2) juga false",
          alasan:
            "Belum tepat. Baris P2 tetap dijalankan sehingga adj[1][2] tetap bernilai 1 dan hasEdge(1, 2) tetap mengembalikan true; yang bermasalah hanya arah sebaliknya.",
        },
        {
          id: "c",
          teks: "Program crash",
          alasan:
            "Belum tepat. Menghapus P3 tidak melanggar batas memori atau sintaks sehingga program tidak crash, tetapi menghasilkan kesalahan logika karena data matriks menjadi tidak konsisten.",
        },
      ],
      petunjuk:
        "Bandingkan perilaku setelah P3 dihapus dengan graf berarah: nilai adj[1][2] berubah menjadi 1, tetapi bagaimana nilai adj[2][1]?",
    },
    soalVariabelTipe: {
      id: "UA-ADJM-6A",
      indikator: "I6",
      pertanyaan: "Tipe atribut directed pada class GraphMatrix adalah...",
      opsi: [
        {
          id: "a",
          teks: "boolean",
          benar: true,
          alasan:
            "Benar. Status arah graf hanya memiliki dua kemungkinan (berarah atau tak berarah), sehingga tipe boolean paling tepat dan dapat dipakai langsung pada ekspresi kondisi if (!directed).",
        },
        {
          id: "b",
          teks: "int[][]",
          alasan:
            "Belum tepat. Tipe int[][] digunakan untuk menyimpan tabel matriks ketetanggaan adj, bukan penanda kondisi biner berarah atau tidak.",
        },
        {
          id: "c",
          teks: "String",
          alasan:
            "Belum tepat. Menyimpan status sebagai teks String lebih boros dan rawan salah ketik saat perbandingan, sedangkan operator negasi !directed di Java membutuhkan tipe boolean.",
        },
      ],
      petunjuk:
        "Perhatikan penggunaan operator negasi pada kondisi if (!directed) di kerangka dan kode Java.",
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
      pertanyaan:
        "Pada GraphMatrix tak berarah (n=4), setelah addEdge(0, 3), apa output System.out.println(g.adj[3][0])?",
      opsi: [
        {
          id: "a",
          teks: "1",
          benar: true,
          alasan:
            "Benar. Karena directed bernilai false, addEdge(0, 3) tidak hanya mengisi adj[0][3] = 1, tetapi juga mengeksekusi blok if (!directed) yang mengisi sel simetris adj[3][0] = 1.",
        },
        {
          id: "b",
          teks: "0",
          alasan:
            "Belum tepat. Sel adj[3][0] hanya akan tetap bernilai 0 jika graf bersifat berarah (directed == true) sehingga arah balik tidak diisi.",
        },
        {
          id: "c",
          teks: "3",
          alasan:
            "Belum tepat. Sel matriks menyimpan status keberadaan sisi (1 atau 0), bukan nomor indeks simpul asal atau tujuan.",
        },
      ],
      petunjuk:
        "Telusuri dampak kondisi !directed saat addEdge(0, 3) dijalankan pada graf tak berarah.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-ADJM-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada potongan kode berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u][v] = 1;",
        "    if (!directed) adj[v][u] = 1",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 tidak diakhiri tanda titik koma (;) setelah pernyataan adj[v][u] = 1. Dalam aturan sintaks Java, setiap pernyataan penugasan (assignment) wajib ditutup dengan titik koma agar kompilator dapat memisahkan batas antar instruksi, sehingga kekurangan ini langsung menyebabkan kegagalan kompilasi.",
      petunjuk: "Periksa kelengkapan tanda baca penutup pernyataan di ujung baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-ADJM-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada potongan kode berikut:",
      kodeBaris: [
        "public void addEdge(int u, int v) {",
        "    adj[u][v] = 1;",
        "    if (directed) {",
        "        adj[v][u] = 1;",
        "    }",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Kondisi percabangan pada baris 3 terbalik: tertulis if (directed) padahal pengisian arah balik adj[v][u] = 1 seharusnya hanya dijalankan ketika graf tak berarah (!directed). Akibatnya, graf berarah justru menjadi simetris seolah dua arah, sedangkan graf tak berarah tidak mengisi sel kebalikannya sehingga pemeriksaan sisi dari arah balik keliru mengembalikan false.",
      petunjuk:
        "Bandingkan syarat if pada baris 3 dengan perbedaan perilaku antara graf berarah dan graf tak berarah.",
    },
  },
};
