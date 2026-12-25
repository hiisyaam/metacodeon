import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_BFS: DefinisiJalurTopik = {
  kode: "TP-BFS",
  kelompokKode: "GRAPH",
  kelompokNama: "Graph",
  urutanKelompok: 5,
  urutanTopik: 3,
  nama: "Breadth-First Search",
  deskripsi:
    "Penelusuran graf lapis demi lapis (melebar) memakai Queue, ideal untuk mencari rute terpendek pada graf tanpa bobot.",
  prasyaratDisarankan: ["Queue"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphBFS {
  int n;
  int[][] adj;
  // Memakai Queue (FIFO) dan boolean[] visited
}`,
  pengantarMateri:
    "BFS menelusuri graf seperti riak air: kunjungi dulu semua tetangga berjarak 1 langkah, baru 2 langkah, dst. Struktur bantu wajibnya adalah Queue (FIFO) dan array visited.",
  operasiInti: [
    {
      kode: "OP-BFS-INIT",
      urutan: 1,
      nama: "Inisialisasi Queue & visited[]",
      signature: "public void initBfs(int start)",
      ringkasan: "Menandai simpul awal visited[start] = true tepat saat dimasukkan ke Queue.",
      penjelasanKonsep:
        "Langkah awal BFS adalah membuat array boolean[] visited = new boolean[n], menandai visited[start] = true, lalu memasukkan start ke dalam Queue. Menandai visited saat enqueue mencegah simpul yang sama masuk antrean berkali-kali.",
      poinPenting: [
        "BFS WAJIB memakai Queue (FIFO).",
        "Tandai visited[v] = true SEGERA saat enqueue agar tidak duplikat.",
      ],
      contohKodeJava: `boolean[] visited = new boolean[n];
int[] queue = new int[n];
int front = 0, rear = 0;
visited[start] = true;
queue[rear++] = start;`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 0,
            terkunjungi: [0],
            strukturBantu: { label: "Queue", isi: [0] },
            urutanHasil: [],
          }),
          sorotan: ["0"],
          kodeTerkait: "visited[0] = true; enqueue(0);",
          narasi: "Simpul awal 0 ditandai visited dan dimasukkan ke Queue.",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-I-1",
          indikator: "I2",
          pertanyaan: "Struktur data bantu apa yang menjadi inti algoritma Breadth-First Search (BFS)?",
          opsi: [
            { id: "a", teks: "Queue (FIFO)", benar: true, alasan: "Tepat! Queue menjamin simpul jarak lebih dekat diproses lebih dulu." },
            { id: "b", teks: "Stack (LIFO)", alasan: "Stack dipakai oleh DFS." },
            { id: "c", teks: "Max-Heap", alasan: "Heap dipakai untuk Priority Queue / Dijkstra." },
          ],
          petunjuk: "Simpul yang ditemukan lebih dulu harus diproses lebih dulu.",
        },
        {
          id: "BFS-I-2",
          indikator: "I10",
          pertanyaan: "Mengapa visited[tetangga] = true sebaiknya ditulis saat ENQUEUE, bukan menunggu saat DEQUEUE?",
          opsi: [
            { id: "a", teks: "Agar simpul yang sama tidak masuk ke Queue berkali-kali dari tetangga lain", benar: true, alasan: "Benar! Mencegah duplikasi di antrean." },
            { id: "b", teks: "Karena Queue tidak bisa menyimpan angka", alasan: "Queue tentu bisa menyimpan angka." },
            { id: "c", teks: "Supaya simpul tidak pernah dicetak", alasan: "Simpul tetap diproses saat keluar dari Queue." },
          ],
          petunjuk: "Bayangkan dua simpul sama-sama bertetangga dengan simpul 3.",
        },
        {
          id: "BFS-I-3",
          indikator: "I5",
          pertanyaan: "Apa kegunaan terkenal dari algoritma BFS pada graf tak berbobot?",
          opsi: [
            { id: "a", teks: "Menemukan lintasan terpendek (jumlah sisi paling sedikit) dari simpul awal", benar: true, alasan: "Benar! Karena BFS memeriksa lapis jarak 1, lalu 2, dst." },
            { id: "b", teks: "Mengurutkan angka dalam array", alasan: "Bukan algoritma sorting." },
            { id: "c", teks: "Menghitung faktorial", alasan: "Bukan fungsi matematika." },
          ],
          petunjuk: "BFS menjelajah lapis demi lapis berdasarkan jarak.",
        },
      ],
    },
    {
      kode: "OP-BFS-QUEUE",
      urutan: 2,
      nama: "Proses Dequeue & Tetangga",
      signature: "public void prosesLapisan()",
      ringkasan: "Keluarkan simpul u dari depan Queue, catat ke hasil, lalu masukkan tetangga u yang belum visited.",
      penjelasanKonsep:
        "Selama Queue belum kosong, ambil simpul u = dequeue(), catat u ke urutan hasil, lalu cek semua tetangga v dari u dalam urutan indeks menaik (0..n-1). Jika belum visited, tandai visited[v] = true dan enqueue(v).",
      poinPenting: [
        "Konvensi: kunjungi tetangga dari indeks kecil ke besar (0..n-1) agar urutan unik.",
        "Loop berhenti saat front == rear (Queue kosong).",
      ],
      contohKodeJava: `while (front < rear) {
  int u = queue[front++];
  hasil[idx++] = u;
  for (int v = 0; v < n; v++) {
      if (adj[u][v] == 1 && !visited[v]) {
          visited[v] = true;
          queue[rear++] = v;
      }
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 0,
            terkunjungi: [0, 1, 2],
            strukturBantu: { label: "Queue", isi: [1, 2] },
            urutanHasil: [0],
          }),
          sorotan: ["0", "1", "2"],
          kodeTerkait: "u = 0 -> enqueue tetangga 1 dan 2",
          narasi: "Simpul 0 keluar dari Queue; tetangganya (1 dan 2) ditandai visited dan masuk Queue.",
        },
        {
          langkahId: "f2",
          state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 1,
            terkunjungi: [0, 1, 2, 3],
            strukturBantu: { label: "Queue", isi: [2, 3] },
            urutanHasil: [0, 1],
          }),
          sorotan: ["1", "3"],
          kodeTerkait: "u = 1 -> enqueue tetangga 3",
          narasi: "Simpul 1 keluar; tetangga barunya (3) masuk belakang Queue setelah 2.",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-Q-1",
          indikator: "I4",
          pertanyaan: "Pada graf sisi (0-1), (0-2), (1-3) mulai dari 0, setelah 1 diproses, simpul mana yang diproses berikutnya?",
          opsi: [
            { id: "a", teks: "2 (karena 2 sudah lebih dulu mengantre di Queue sebelum 3)", benar: true, alasan: "Tepat! Itulah ciri melebar (lapis 1 selesai sebelum lapis 2)." },
            { id: "b", teks: "3", alasan: "Jika langsung ke 3, itu perilaku DFS, bukan BFS." },
            { id: "c", teks: "0 lagi", alasan: "0 sudah visited." },
          ],
          petunjuk: "Lihat isi Queue [2, 3]: siapa yang di depan?",
        },
        {
          id: "BFS-Q-2",
          indikator: "I2",
          pertanyaan: "Apa fungsi array boolean[] visited saat graf mengandung siklus (cycle)?",
          opsi: [
            { id: "a", teks: "Mencegah BFS berputar terus-menerus pada simpul yang sudah dikunjungi", benar: true, alasan: "Benar! Tanpa visited, graf bersiklus menyebabkan infinite loop." },
            { id: "b", teks: "Menghitung berat sisi", alasan: "visited hanya menyimpan true/false." },
            { id: "c", teks: "Mengurutkan simpul", alasan: "Tidak mengurutkan." },
          ],
          petunjuk: "Bayangkan graf segitiga 0-1-2-0 tanpa visited.",
        },
        {
          id: "BFS-Q-3",
          indikator: "I1",
          pertanyaan: "Urutan kunjungan lengkap BFS dari 0 pada graf (0-1), (0-2), (1-3) adalah...",
          opsi: [
            { id: "a", teks: "0, 1, 2, 3", benar: true, alasan: "Benar!" },
            { id: "b", teks: "0, 1, 3, 2", alasan: "Itu urutan DFS." },
            { id: "c", teks: "0, 3, 2, 1", alasan: "3 berjarak 2 langkah dari 0." },
          ],
          petunjuk: "Jarak 0: [0], Jarak 1: [1, 2], Jarak 2: [3].",
        },
      ],
    },
    {
      kode: "OP-BFS-TRAVERSAL",
      urutan: 3,
      nama: "bfs(int start)",
      signature: "public int[] bfs(int start)",
      ringkasan: "Menjalankan penelusuran BFS penuh dan mengembalikan urutan simpul yang dikunjungi.",
      penjelasanKonsep:
        "Gabungkan inisialisasi dan perulangan Queue sampai habis. Semua simpul yang terjangkau dari start akan tercatat terurut lapis demi lapis.",
      poinPenting: [
        "Urutan hasil BFS: lapis 0 (start) -> lapis 1 -> lapis 2 -> dst.",
        "Pada graf tak terhubung, hanya komponen yang terhubung dengan start yang dikunjungi.",
      ],
      contohKodeJava: `public int[] bfs(int start) {
  boolean[] visited = new boolean[n];
  int[] q = new int[n];
  int[] hasil = new int[n];
  int front = 0, rear = 0, idx = 0;
  visited[start] = true;
  q[rear++] = start;
  while (front < rear) {
      int u = q[front++];
      hasil[idx++] = u;
      for (int v = 0; v < n; v++) {
          if (adj[u][v] == 1 && !visited[v]) {
              visited[v] = true;
              q[rear++] = v;
          }
      }
  }
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 3,
            terkunjungi: [0, 1, 2, 3],
            strukturBantu: { label: "Queue", isi: [] },
            urutanHasil: [0, 1, 2, 3],
          }),
          sorotan: ["0", "1", "2", "3"],
          kodeTerkait: "return hasil; // [0, 1, 2, 3]",
          narasi: "Queue kosong dan seluruh 4 simpul sudah dikunjungi: [0, 1, 2, 3].",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-T-1",
          indikator: "I4",
          pertanyaan: "Pada graf 4 simpul dengan sisi (0-1), (1-2), (0-3) mulai dari 0 (urutan tetangga menaik), hasil BFS adalah...",
          opsi: [
            { id: "a", teks: "0, 1, 3, 2", benar: true, alasan: "Benar! Tetangga 0 adalah 1 dan 3 (lapis 1), lalu tetangga 1 adalah 2 (lapis 2)." },
            { id: "b", teks: "0, 1, 2, 3", alasan: "2 berjarak 2 langkah dari 0, sedangkan 3 hanya 1 langkah." },
            { id: "c", teks: "0, 3, 1, 2", alasan: "Tetangga 0 dikunjungi menaik: 1 dulu baru 3." },
          ],
          petunjuk: "Kelompokkan berdasarkan jarak dari simpul 0.",
        },
        {
          id: "BFS-T-2",
          indikator: "I2",
          pertanyaan: "Jika graf punya simpul terisolasi (misal simpul 3 tidak punya sisi) dan BFS mulai dari 0, apakah 3 ikut masuk hasil?",
          opsi: [
            { id: "a", teks: "Tidak, karena tidak ada jalur dari 0 ke 3", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Ya, tetap dikunjungi terakhir", alasan: "BFS dari satu titik hanya mengunjungi komponen terhubungnya." },
            { id: "c", teks: "Program crash", alasan: "Loop berhenti normal saat Queue kosong." },
          ],
          petunjuk: "Apakah ada sisi yang mengarah ke 3?",
        },
        {
          id: "BFS-T-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu BFS dengan representasi Adjacency Matrix berukuran V x V?",
          opsi: [
            { id: "a", teks: "O(V^2) karena tiap simpul mengecek seluruh V kolom", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(1)", alasan: "Ada loop bersarang." },
            { id: "c", teks: "O(log V)", alasan: "Semua simpul diperiksa." },
          ],
          petunjuk: "Loop while jalan V kali, di dalamnya loop for v dari 0..n-1.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Breadth-First Search (bfs)",
    konteksKasus: "Pencarian Rute Terdekat",
    narasiKasus:
      "Graf 4 simpul memiliki sisi (0-1), (0-2), (1-3). Lengkapi method bfs(int start) memakai Queue agar menghasilkan urutan [0, 1, 2, 3].",
    ringkasanKonsep:
      "Tandai start sebagai visited dan masukkan ke Queue; selama Queue tidak kosong, dequeue u dan enqueue seluruh tetangga v yang belum visited.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
          simpulAktif: 0,
          terkunjungi: [0, 1, 2],
          strukturBantu: { label: "Queue", isi: [1, 2] },
          urutanHasil: [0],
        }),
        sorotan: ["0", "1", "2"],
        kodeTerkait: "u = 0 -> enqueue(1), enqueue(2)",
        narasi: "Simpul 0 memasukkan lapis 1 (simpul 1 dan 2) ke Queue.",
      },
      {
        langkahId: "u2",
        state: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], {
          simpulAktif: 3,
          terkunjungi: [0, 1, 2, 3],
          strukturBantu: { label: "Queue", isi: [] },
          urutanHasil: [0, 1, 2, 3],
        }),
        sorotan: ["3"],
        kodeTerkait: "Urutan akhir: [0, 1, 2, 3]",
        narasi: "Setelah 1, 2, dan 3 diproses, Queue kosong dan BFS selesai.",
      },
    ],
    keadaanAwal: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 0, terkunjungi: [0], strukturBantu: { label: "Queue", isi: [0] } }),
    keadaanAkhir: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], { terkunjungi: [0, 1, 2, 3], urutanHasil: [0, 1, 2, 3] }),
    soalTahap1: {
      id: "UA-BFS-1",
      indikator: "I2",
      pertanyaan: "Alasan BFS memakai Queue dan bukan Stack adalah...",
      opsi: [
        { id: "a", teks: "Queue (FIFO) memproses semua simpul pada jarak lebih dekat sebelum masuk ke jarak berikutnya", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Queue selalu mengurutkan simpul menurun", alasan: "Bukan soal menurun." },
        { id: "c", teks: "Stack tidak bisa dipakai pada graf", alasan: "Stack dipakai oleh DFS." },
      ],
      petunjuk: "Ingat perbedaan FIFO (melebar) vs LIFO (mendalam).",
    },
    soalTahap2: {
      id: "UA-BFS-2",
      indikator: "I4",
      pertanyaan: "Pada graf (0-1), (0-2), (1-3), tepat setelah simpul 1 keluar dari Queue, apa isi Queue?",
      opsi: [
        { id: "a", teks: "[2, 3]", benar: true, alasan: "Benar! 2 masih di depan dan 3 baru masuk di belakang." },
        { id: "b", teks: "[3, 2]", alasan: "3 masuk di belakang (enqueue), bukan di depan." },
        { id: "c", teks: "[1, 2, 3]", alasan: "1 baru saja di-dequeue." },
      ],
      petunjuk: "Simpul baru selalu masuk di ujung rear Queue.",
    },
    soalTahap3I1: {
      id: "UA-BFS-3A",
      indikator: "I1",
      pertanyaan: "Urutan BFS dari 0 untuk graf sisi (0-1), (1-2), (0-3) adalah...",
      opsi: [
        { id: "a", teks: "[0, 1, 3, 2]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[0, 1, 2, 3]", alasan: "3 lebih dekat ke 0 daripada 2." },
        { id: "c", teks: "[0, 2, 1, 3]", alasan: "0 tidak terhubung langsung ke 2." },
      ],
      petunjuk: "Kunjungi semua tetangga langsung dari 0 dulu (1 dan 3).",
    },
    soalTahap3I2: {
      id: "UA-BFS-3B",
      indikator: "I2",
      pertanyaan: "Kondisi kapan suatu tetangga v dimasukkan ke dalam Queue adalah...",
      opsi: [
        { id: "a", teks: "adj[u][v] == 1 && !visited[v]", benar: true, alasan: "Tepat! Ada sisi dan belum pernah dikunjungi." },
        { id: "b", teks: "adj[u][v] == 0", alasan: "0 berarti tidak ada sisi." },
        { id: "c", teks: "visited[v] == true", alasan: "Yang sudah visited tidak boleh dimasukkan lagi." },
      ],
      petunjuk: "Gabungkan syarat ada sisi dan belum dikunjungi.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Siapkan array visited dan Queue, tandai start visited lalu masukkan ke Queue." },
      { id: "L2", teks: "Selama Queue belum kosong, keluarkan simpul depan u dan catat ke hasil." },
      { id: "L3", teks: "Periksa semua tetangga v dari u; jika belum visited, tandai visited[v] = true dan masukkan ke Queue." },
      { id: "L4", teks: "Kembalikan daftar urutan kunjungan hasil." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Keluarkan simpul paling belakang dari Queue.", alasan: "Mengeluarkan dari belakang adalah Stack (LIFO), bukan Queue." },
    ],
    petunjukIdentifikasi: "Inisialisasi -> loop dequeue -> enqueue tetangga baru -> kembalikan hasil.",
    blokPseudocode: [
      { id: "P1", teks: "visited[start] <- true; enqueue(start)", indent: 0 },
      { id: "P2", teks: "SELAMA Queue tidak kosong LAKUKAN u <- dequeue(); catat(u)", indent: 0 },
      { id: "P3", teks: "UNTUK setiap tetangga v dari u: JIKA !visited[v] MAKA visited[v] <- true; enqueue(v)", indent: 1 },
      { id: "P4", teks: "KEMBALIKAN hasil", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "visited[u] <- false setelah dequeue", alasan: "Menghapus tanda visited memicu infinite loop." },
    ],
    petunjukPseudocode: "Ikuti 4 tahap BFS klasik.",
    soalEvaluasiAlgoritma: {
      id: "UA-BFS-5",
      indikator: "I5",
      pertanyaan: "Apa yang terjadi jika baris visited[v] = true; lupa ditulis di dalam loop tetangga?",
      opsi: [
        { id: "a", teks: "Simpul yang sama terus masuk Queue berulang-ulang hingga infinite loop atau overflow", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Hasil BFS tetap sama", alasan: "Graf tak berarah selalu punya sisi bolak-balik (0-1-0-1...)." },
        { id: "c", teks: "Hanya 1 simpul yang dikunjungi", alasan: "Justru terlalu banyak pengulangan." },
      ],
      petunjuk: "Simpul 0 dan 1 akan saling memanggil terus-menerus.",
    },
    soalVariabelTipe: {
      id: "UA-BFS-6A",
      indikator: "I6",
      pertanyaan: "Tipe data array visited pada BFS adalah...",
      opsi: [
        { id: "a", teks: "boolean[]", benar: true, alasan: "Benar! Hanya menyimpan status sudah/belum dikunjungi." },
        { id: "b", teks: "String[]", alasan: "Tidak efisien." },
        { id: "c", teks: "double[]", alasan: "Salah tipe." },
      ],
      petunjuk: "Status dikunjungi hanya true atau false.",
    },
    namaBerkasJava: "GraphBFS.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public int[] bfs(int start) {
  boolean[] visited = new boolean[n];
  int[] q = new int[n];
  int[] hasil = new int[n];
  int front = 0, rear = 0, idx = 0;
  visited[start] = true;
  q[rear++] = {{b:1}};
  while (front < rear) {
      int u = q[front++];
      hasil[idx++] = u;
      for (int v = 0; v < n; v++) {
          if (adj[u][v] == 1 && {{b:2}}) {
              visited[v] = true;
              q[rear++] = {{b:3}};
          }
      }
  }
  return hasil;
}`,
    isianJava: {
      "1": { jawaban: "start", petunjuk: "Simpul awal yang masuk antrean." },
      "2": { jawaban: "!visited[v]", petunjuk: "Pastikan simpul v belum dikunjungi." },
      "3": { jawaban: "v", petunjuk: "Masukkan tetangga v ke antrean." },
    },
    solusiReferensiJava: `public int[] bfs(int start) {
  boolean[] visited = new boolean[n];
  int[] q = new int[n];
  int[] hasil = new int[n];
  int front = 0, rear = 0, idx = 0;
  visited[start] = true;
  q[rear++] = start;
  while (front < rear) {
      int u = q[front++];
      hasil[idx++] = u;
      for (int v = 0; v < n; v++) {
          if (adj[u][v] == 1 && !visited[v]) {
              visited[v] = true;
              q[rear++] = v;
          }
      }
  }
  return hasil;
}`,
    kasusUjiJava: [
      { nama: "graf_bercabang", tag: "normal", ringkasanInput: "sisi (0-1),(0-2),(1-3), start=0", argumenEksekusi: { n: 4, sisi: [[0, 1], [0, 2], [1, 3]], start: 0 }, hasilDiharapkan: [0, 1, 2, 3] },
      { nama: "graf_jarak", tag: "normal", ringkasanInput: "sisi (0-1),(1-2),(0-3), start=0", argumenEksekusi: { n: 4, sisi: [[0, 1], [1, 2], [0, 3]], start: 0 }, hasilDiharapkan: [0, 1, 3, 2] },
    ],
    evaluasiKodeSandbox: "bfs",
    soalUjiProgramI8: {
      id: "UA-BFS-6D-I8",
      indikator: "I8",
      pertanyaan: "Pada graf jalur lurus 0-1-2-3, jika BFS dimulai dari 1, dua simpul yang keluar tepat setelah 1 adalah...",
      opsi: [
        { id: "a", teks: "0 lalu 2 (keduanya berjarak 1 langkah dari 1)", benar: true, alasan: "Benar! Indeks 0 lebih kecil dari 2." },
        { id: "b", teks: "2 lalu 3", alasan: "0 juga tetangga langsung dari 1." },
        { id: "c", teks: "3 lalu 0", alasan: "3 berjarak 2 langkah dari 1." },
      ],
      petunjuk: "Cari tetangga langsung simpul 1 secara menaik.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BFS-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks berikut:",
      kodeBaris: [
        "visited[start] = true;",
        "q[rear++] = start;",
        "while (front < rear) {",
        "    int u = q[front++]",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa tanda titik koma (;) setelah int u = q[front++].",
      petunjuk: "Cek ujung baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BFS-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode BFS berikut:",
      kodeBaris: [
        "for (int v = 0; v < n; v++) {",
        "    if (adj[u][v] == 1 && visited[v]) {",
        "        visited[v] = true;",
        "        q[rear++] = v;",
        "    }",
        "}",
      ],
      barisKunci: 2,
      alasanKunci: "Baris 2 mengecek visited[v] (yang sudah dikunjungi), seharusnya !visited[v] (yang belum dikunjungi).",
      petunjuk: "Periksa tanda negasi (!) pada baris 2.",
    },
  },
};
