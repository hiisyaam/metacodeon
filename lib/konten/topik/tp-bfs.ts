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
    "Penelusuran graf secara melebar lapis demi lapis menggunakan Queue (FIFO) agar setiap simpul pada jarak lebih dekat diproses lebih dahulu, sehingga efektif menemukan lintasan terpendek berdasarkan jumlah sisi pada graf tak berbobot.",
  prasyaratDisarankan: ["Queue"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphBFS {
  int n;
  int[][] adj;
  // Memakai Queue (FIFO) dan boolean[] visited
}`,
  pengantarMateri:
    "Breadth-First Search (BFS) menelusuri graf lapis demi lapis berdasarkan jarak langkah dari simpul awal: seluruh tetangga berjarak 1 sisi diselesaikan sebelum beralih ke simpul berjarak 2 sisi, dan seterusnya. Urutan melebar ini menuntut struktur bantu Queue (FIFO) karena simpul yang pertama ditemukan harus diproses lebih dahulu; sebaliknya, jika memakai Stack (LIFO) seperti pada DFS, penelusuran justru langsung menukik ke satu cabang terdalam sebelum tetangga lain sempat diperiksa. Selain Queue, BFS memerlukan array boolean[] visited untuk mencatat simpul yang sudah ditemukan agar graf yang memiliki siklus tidak memicu pengulangan tanpa henti. Di memori Java, kombinasi Queue berbasis array (dengan indeks front dan rear) serta array visited[] memungkinkan perulangan berjalan terstruktur hingga seluruh simpul pada komponen terhubung selesai diproses.",
  operasiInti: [
    {
      kode: "OP-BFS-INIT",
      urutan: 1,
      nama: "Inisialisasi Queue & visited[]",
      signature: "public void initBfs(int start)",
      ringkasan:
        "Menyiapkan array visited[] dan Queue, lalu menandai visited[start] = true tepat ketika simpul awal dimasukkan ke Queue agar antrean terbebas dari duplikasi.",
      penjelasanKonsep:
        "Sebelum penelusuran melebar dimulai, BFS perlu menetapkan titik awal sekaligus mencegah simpul yang sama masuk ke daftar tunggu lebih dari satu kali. Di memori, mekanisme ini dijalankan dengan menyiapkan array boolean[] visited berukuran n (seluruh elemennya otomatis bernilai false di Java) serta Queue berbasis array int[] queue dengan dua penunjuk indeks, yaitu front = 0 untuk posisi keluaran dan rear = 0 untuk posisi masukan. Simpul awal kemudian langsung ditandai visited[start] = true tepat ketika dimasukkan lewat queue[rear++] = start, bukan ditunda sampai simpul itu dikeluarkan (dequeue). Jika penandaan ditunda sampai tahap dequeue, dua tetangga yang sama-sama terhubung ke satu simpul yang belum visited dapat memasukkan simpul tersebut ke Queue berkali-kali, sehingga ukuran antrean membengkak dan berisiko melampaui kapasitas array. Dengan inisialisasi ini, Queue sudah berisi tepat satu elemen awal (front < rear bernilai true) dan siap memicu perulangan utama BFS.",
      poinPenting: [
        "BFS menggunakan Queue (FIFO) karena simpul yang ditemukan lebih dahulu harus diproses lebih dahulu agar lapisan jarak tetap terurut, berbeda dengan DFS yang memakai Stack (LIFO).",
        "Penandaan visited[v] = true dilakukan segera saat enqueue, bukan saat dequeue, supaya satu simpul tidak masuk ke antrean berkali-kali dari jalur tetangga berbeda.",
        "Saat inisialisasi selesai, nilai front = 0 dan rear = 1 sehingga kondisi perulangan front < rear langsung terpenuhi untuk memproses simpul awal.",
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
          narasi:
            "Simpul awal 0 ditandai visited[0] = true tepat saat dimasukkan ke Queue lewat queue[rear++] = 0, sehingga indeks rear bergeser ke 1 dan simpul 0 tidak mungkin dimasukkan ulang dari jalur lain.",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-I-1",
          indikator: "I2",
          pertanyaan: "Struktur data bantu apa yang menjadi inti algoritma Breadth-First Search (BFS)?",
          opsi: [
            {
              id: "a",
              teks: "Queue (FIFO)",
              benar: true,
              alasan:
                "Tepat. Prinsip First-In First-Out (FIFO) memastikan simpul yang masuk lebih dahulu pada lapisan dekat selalu dikeluarkan dan diproses sebelum simpul pada lapisan lebih jauh.",
            },
            {
              id: "b",
              teks: "Stack (LIFO)",
              alasan:
                "Stack bekerja secara Last-In First-Out (LIFO) sehingga simpul terbaru langsung diproses lebih dahulu; pola menukik mendalam ini digunakan oleh DFS, bukan BFS.",
            },
            {
              id: "c",
              teks: "Max-Heap",
              alasan:
                "Max-Heap digunakan untuk Priority Queue yang mengeluarkan elemen berdasarkan prioritas nilai terbesar (atau Min-Heap pada algoritma Dijkstra untuk bobot terkecil), bukan urutan kedatangan lapisan seperti pada BFS.",
            },
          ],
          petunjuk:
            "Bandingkan perilaku struktur data bantu: agar penelusuran melebar lapis demi lapis, simpul yang ditemukan lebih dahulu harus diproses lebih dahulu.",
        },
        {
          id: "BFS-I-2",
          indikator: "I10",
          pertanyaan:
            "Mengapa visited[tetangga] = true sebaiknya ditulis saat operasi enqueue, bukan ditunda hingga saat dequeue?",
          opsi: [
            {
              id: "a",
              teks: "Agar simpul yang sama tidak masuk ke Queue berkali-kali dari tetangga lain",
              benar: true,
              alasan:
                "Tepat. Jika penandaan ditunda sampai dequeue, beberapa simpul pada lapisan yang sama yang sama-sama bertetangga dengan satu simpul target akan melihat statusnya masih false dan memasukkannya berulang kali ke Queue.",
            },
            {
              id: "b",
              teks: "Karena Queue tidak dapat menyimpan nilai angka berulang",
              alasan:
                "Array Queue secara teknis tetap dapat menyimpan angka yang sama di beberapa indeks; masalahnya bukan ketidakmampuan Queue, melainkan duplikasi pemrosesan dan risiko melampaui kapasitas array n.",
            },
            {
              id: "c",
              teks: "Supaya simpul tersebut tidak pernah dicetak ke hasil akhir",
              alasan:
                "Menandai visited saat enqueue hanya mengunci agar simpul tidak masuk antrean lagi; simpul itu tetap berada di Queue dan akan dicatat ke hasil saat gilirannya di-dequeue.",
            },
          ],
          petunjuk:
            "Bayangkan dua simpul berbeda sama-sama bertetangga dengan simpul 3 dan keduanya diproses sebelum simpul 3 sempat keluar dari Queue.",
        },
        {
          id: "BFS-I-3",
          indikator: "I5",
          pertanyaan: "Apa kegunaan utama algoritma BFS pada graf tak berbobot?",
          opsi: [
            {
              id: "a",
              teks: "Menemukan lintasan terpendek (jumlah sisi paling sedikit) dari simpul awal",
              benar: true,
              alasan:
                "Tepat. Karena BFS selalu menuntaskan seluruh simpul berjarak k sisi sebelum memeriksa jarak k + 1, pertemuan pertama dengan simpul tujuan pada graf tak berbobot pasti melalui lintasan dengan jumlah sisi paling sedikit (sedangkan untuk graf berbobot tidak seragam diperlukan algoritma seperti Dijkstra).",
            },
            {
              id: "b",
              teks: "Mengurutkan kumpulan angka acak di dalam array",
              alasan:
                "BFS adalah algoritma penelusuran graf berbasis keterhubungan sisi, bukan algoritma pengurutan seperti Merge Sort atau Quick Sort.",
            },
            {
              id: "c",
              teks: "Menghitung nilai faktorial dari sebuah bilangan",
              alasan:
                "BFS tidak dirancang untuk komputasi aritmetika faktorial, melainkan untuk mengeksplorasi keterjangkauan dan jarak antarsimpul pada graf.",
            },
          ],
          petunjuk:
            "Hubungkan sifat BFS yang selalu menyelesaikan lapisan jarak 1 terlebih dahulu, lalu jarak 2, dan seterusnya, terhadap jumlah sisi minimum.",
        },
      ],
    },
    {
      kode: "OP-BFS-QUEUE",
      urutan: 2,
      nama: "Proses Dequeue & Tetangga",
      signature: "public void prosesLapisan()",
      ringkasan:
        "Mengeluarkan simpul u dari indeks front Queue untuk dicatat ke hasil, lalu memeriksa seluruh tetangga v yang belum visited agar ditandai dan dimasukkan ke indeks rear.",
      penjelasanKonsep:
        "Inti penelusuran melebar terjadi ketika simpul terdepan di antrean dikeluarkan untuk memperluas pencarian ke lapisan berikutnya. Secara mekanisme memori, selama indeks front < rear, program mengambil u = queue[front++] lalu menyimpannya ke hasil[idx++], sehingga penunjuk front maju satu langkah dan posisi u resmi selesai diproses. Selanjutnya, perulangan for (int v = 0; v < n; v++) memindai baris u pada Adjacency Matrix secara menaik untuk memeriksa apakah ada sisi (adj[u][v] == 1) menuju simpul yang belum dikunjungi (!visited[v]). Setiap tetangga yang memenuhi syarat langsung dikunci dengan visited[v] = true dan ditempatkan di ujung belakang antrean melalui queue[rear++] = v, sehingga seluruh simpul pada lapisan saat ini pasti habis diproses sebelum simpul lapisan berikutnya mendapat giliran. Tanpa pengecekan !visited[v] atau penandaan visited[v] = true, graf tak berarah maupun graf bersiklus akan terus memasukkan simpul yang sama secara bolak-balik hingga memicu infinite loop atau ArrayIndexOutOfBoundsException.",
      poinPenting: [
        "Memindai tetangga secara menaik dari indeks 0 sampai n - 1 menjaga hasil kunjungan tetap deterministik saat ada lebih dari satu tetangga pada lapisan yang sama.",
        "Perulangan berhenti secara otomatis ketika front == rear, yang menandakan seluruh simpul di Queue sudah selesai diproses dan tidak ada lagi tetangga baru yang dapat dijangkau.",
        "Syarat gabungan adj[u][v] == 1 && !visited[v] memastikan hanya simpul yang terhubung langsung dan belum pernah masuk antrean yang ditambahkan ke rear.",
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
          narasi:
            "Simpul 0 dikeluarkan dari indeks front Queue dan dicatat ke urutan hasil. Pemindaian tetangga 0 secara menaik menemukan simpul 1 dan 2 yang masih false pada visited[], sehingga keduanya langsung ditandai true dan masuk ke Queue secara berurutan menjadi [1, 2].",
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
          narasi:
            "Simpul 1 di posisi front dikeluarkan berikutnya dan dicatat ke hasil menjadi [0, 1]. Tetangga barunya, yaitu simpul 3, ditandai visited dan dimasukkan ke indeks rear di belakang simpul 2 (Queue menjadi [2, 3]), sehingga simpul 2 dari lapisan 1 tetap diproses sebelum simpul 3 dari lapisan 2.",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-Q-1",
          indikator: "I4",
          pertanyaan:
            "Pada graf dengan sisi (0-1), (0-2), dan (1-3) yang dimulai dari 0, setelah simpul 1 selesai diproses, simpul mana yang diproses berikutnya?",
          opsi: [
            {
              id: "a",
              teks: "2 (karena 2 sudah lebih dahulu mengantre di Queue sebelum 3)",
              benar: true,
              alasan:
                "Tepat. Saat simpul 1 di-dequeue, simpul 2 sudah berada di indeks front, sedangkan simpul 3 baru dimasukkan ke indeks rear; aturan FIFO memastikan seluruh lapisan 1 selesai sebelum beralih ke lapisan 2.",
            },
            {
              id: "b",
              teks: "3",
              alasan:
                "Langsung memproses tetangga terdalam (simpul 3) sebelum menyelesaikan simpul 2 merupakan perilaku DFS berbasis Stack (LIFO), bukan BFS berbasis Queue (FIFO).",
            },
            {
              id: "c",
              teks: "0 lagi",
              alasan:
                "Simpul 0 sudah ditandai visited[0] = true sejak awal, sehingga kondisi !visited[0] bernilai false dan mencegah 0 masuk kembali ke Queue.",
            },
          ],
          petunjuk:
            "Perhatikan isi Queue [2, 3] setelah simpul 1 selesai diproses: indeks front selalu menunjuk elemen paling depan.",
        },
        {
          id: "BFS-Q-2",
          indikator: "I2",
          pertanyaan: "Apa fungsi array boolean[] visited saat graf mengandung siklus (cycle)?",
          opsi: [
            {
              id: "a",
              teks: "Mencegah BFS berputar terus-menerus pada simpul yang sudah dikunjungi",
              benar: true,
              alasan:
                "Tepat. Pada graf bersiklus seperti segitiga 0-1-2-0, tanpa penanda visited[], setiap simpul akan terus memasukkan tetangganya kembali ke Queue sehingga perulangan tidak pernah berhenti (infinite loop) atau array Queue meluap.",
            },
            {
              id: "b",
              teks: "Menghitung bobot setiap sisi graf",
              alasan:
                "Array boolean[] hanya menyimpan dua nilai logika (true atau false) untuk status kunjungan, bukan angka bobot sisi yang umumnya disimpan pada matriks integer atau double.",
            },
            {
              id: "c",
              teks: "Mengurutkan indeks simpul dari kecil ke besar",
              alasan:
                "Urutan pemeriksaan simpul ditentukan oleh perulangan for (int v = 0; v < n; v++), sedangkan visited[] berfungsi khusus sebagai pengunci status kunjungan.",
            },
          ],
          petunjuk:
            "Telusuri apa yang terjadi pada graf segitiga 0-1-2-0 jika tidak ada penanda bahwa simpul 0 sudah pernah masuk Queue.",
        },
        {
          id: "BFS-Q-3",
          indikator: "I1",
          pertanyaan:
            "Urutan kunjungan lengkap BFS mulai dari simpul 0 pada graf dengan sisi (0-1), (0-2), dan (1-3) adalah...",
          opsi: [
            {
              id: "a",
              teks: "0, 1, 2, 3",
              benar: true,
              alasan:
                "Tepat. BFS menuntaskan jarak 0 (simpul 0), lalu seluruh jarak 1 secara menaik (simpul 1 dan 2), kemudian baru memproses jarak 2 (simpul 3).",
            },
            {
              id: "b",
              teks: "0, 1, 3, 2",
              alasan:
                "Urutan tersebut langsung masuk ke simpul 3 setelah simpul 1 sebelum memproses simpul 2; itu adalah pola penelusuran mendalam milik DFS, bukan BFS.",
            },
            {
              id: "c",
              teks: "0, 3, 2, 1",
              alasan:
                "Simpul 3 berjarak 2 sisi dari simpul 0 dan hanya dapat dijangkau lewat simpul 1, sehingga 3 tidak mungkin diproses sebelum simpul 1.",
            },
          ],
          petunjuk:
            "Kelompokkan simpul berdasarkan jumlah sisi dari simpul 0: jarak 0 adalah [0], jarak 1 adalah [1, 2], dan jarak 2 adalah [3].",
        },
      ],
    },
    {
      kode: "OP-BFS-TRAVERSAL",
      urutan: 3,
      nama: "bfs(int start)",
      signature: "public int[] bfs(int start)",
      ringkasan:
        "Menggabungkan inisialisasi dan perulangan Queue dalam satu method bfs(int start) untuk menghasilkan urutan kunjungan lapis demi lapis pada seluruh komponen yang terhubung dengan start.",
      penjelasanKonsep:
        "Method bfs(int start) menyatukan tahap inisialisasi antrean dan perulangan dequeue-enqueue menjadi satu alur utuh yang mengembalikan array urutan kunjungan. Di dalam method ini, tiga array berukuran n (visited, q, dan hasil) bekerja bersama indeks front, rear, serta idx agar setiap simpul yang keluar dari q[front++] langsung terekam secara berurutan ke hasil[idx++]. Karena representasi graf memakai Adjacency Matrix berukuran V x V, setiap simpul yang di-dequeue harus memindai seluruh V kolom pada barisnya sehingga kompleksitas waktunya menjadi O(V^2); sebagai perbandingan, jika graf disimpan memakai Adjacency List, loop hanya memeriksa sisi yang benar-benar ada sehingga lebih efisien pada graf renggang dengan kompleksitas O(V + E). Selain itu, satu pemanggilan bfs(start) hanya akan mengunjungi simpul-simpul yang memiliki lintasan dari start; pada graf tak terhubung, simpul terisolasi atau komponen lain tetap bernilai false di visited[] dan tidak ikut tercatat kecuali BFS dijalankan ulang dari simpul yang belum dikunjungi.",
      poinPenting: [
        "Urutan hasil BFS selalu terstruktur berdasarkan jarak langkah: lapisan 0 (start), diikuti seluruh lapisan 1, lalu lapisan 2, dan seterusnya.",
        "Pada graf tak terhubung, satu kali pemanggilan bfs(start) hanya mencakup komponen yang terhubung dengan start; simpul yang tidak memiliki jalur dari start tidak akan masuk ke Queue.",
        "BFS dengan Adjacency Matrix membutuhkan waktu O(V^2) karena setiap simpul memeriksa seluruh V kolom, berbeda dengan Adjacency List yang membutuhkan O(V + E) sehingga lebih hemat pada graf jarang sisi.",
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
          narasi:
            "Setelah simpul 3 dikeluarkan dari Queue dan tidak ditemukan lagi tetangga yang belum visited, indeks front akhirnya menyamai rear (Queue kosong). Perulangan while berhenti dan method mengembalikan array hasil [0, 1, 2, 3].",
        },
      ],
      soalGrinding: [
        {
          id: "BFS-T-1",
          indikator: "I4",
          pertanyaan:
            "Pada graf 4 simpul dengan sisi (0-1), (1-2), dan (0-3) yang dimulai dari 0 (urutan tetangga menaik), hasil BFS adalah...",
          opsi: [
            {
              id: "a",
              teks: "0, 1, 3, 2",
              benar: true,
              alasan:
                "Tepat. Tetangga langsung dari 0 adalah 1 dan 3 (lapisan 1), sehingga keduanya masuk Queue lebih dahulu; ketika 1 diproses, simpul 2 (lapisan 2) baru masuk di belakang 3 sehingga 3 diproses sebelum 2.",
            },
            {
              id: "b",
              teks: "0, 1, 2, 3",
              alasan:
                "Simpul 2 berjarak 2 sisi dari 0 melalui 1, sedangkan simpul 3 hanya berjarak 1 sisi dari 0; mendahulukan 2 sebelum 3 melanggar prinsip melebar BFS dan justru menyerupai DFS.",
            },
            {
              id: "c",
              teks: "0, 3, 1, 2",
              alasan:
                "Simpul 1 dan 3 memang sama-sama berada pada lapisan 1, tetapi pemindaian indeks menaik (for v = 0..n-1) menemukan dan memasukkan simpul 1 lebih dahulu daripada simpul 3.",
            },
          ],
          petunjuk:
            "Kelompokkan simpul berdasarkan jarak sisi dari simpul 0, lalu urutkan tetangga pada lapisan yang sama secara menaik.",
        },
        {
          id: "BFS-T-2",
          indikator: "I2",
          pertanyaan:
            "Jika sebuah graf memiliki simpul terisolasi (misalnya simpul 3 tidak terhubung ke sisi mana pun) dan BFS dimulai dari 0, apakah simpul 3 ikut masuk ke urutan hasil?",
          opsi: [
            {
              id: "a",
              teks: "Tidak, karena tidak ada jalur dari 0 ke 3",
              benar: true,
              alasan:
                "Tepat. Pada matriks ketetanggaan, adj[u][3] selalu bernilai 0 untuk seluruh simpul u yang terhubung ke 0, sehingga simpul 3 tidak pernah memenuhi syarat enqueue dan tetap bernilai false pada visited[].",
            },
            {
              id: "b",
              teks: "Ya, simpul 3 tetap dikunjungi paling akhir",
              alasan:
                "Satu pemanggilan bfs(0) hanya menelusuri komponen yang terhubung dengan simpul 0; untuk mencakup simpul terisolasi diperlukan perulangan luar yang memanggil BFS dari simpul yang masih !visited.",
            },
            {
              id: "c",
              teks: "Program mengalami error atau crash",
              alasan:
                "Tidak ada error yang terjadi; perulangan while berhenti normal begitu seluruh simpul pada komponen terhubung selesai diproses dan front == rear.",
            },
          ],
          petunjuk:
            "Periksa apakah syarat adj[u][3] == 1 pernah terpenuhi selama BFS berjalan dari komponen simpul 0.",
        },
        {
          id: "BFS-T-3",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu BFS jika graf direpresentasikan dengan Adjacency Matrix berukuran V x V?",
          opsi: [
            {
              id: "a",
              teks: "O(V^2) karena setiap simpul memeriksa seluruh V kolom",
              benar: true,
              alasan:
                "Tepat. Setiap simpul masuk dan keluar Queue maksimal satu kali (hingga V iterasi while), dan setiap iterasi memindai seluruh V kolom pada baris matriks ketetanggaan sehingga total operasinya V x V = O(V^2), berbeda dengan Adjacency List yang hanya O(V + E).",
            },
            {
              id: "b",
              teks: "O(1)",
              alasan:
                "O(1) berarti waktu konstan tidak bergantung pada jumlah simpul, padahal BFS menggunakan perulangan bersarang yang skalanya bergantung pada V.",
            },
            {
              id: "c",
              teks: "O(log V)",
              alasan:
                "Kompleksitas logaritmik terjadi saat ruang pencarian dibelah dua di setiap langkah (seperti Binary Search), sedangkan BFS pada Adjacency Matrix harus memeriksa seluruh simpul dan setiap kolom barisnya.",
            },
          ],
          petunjuk:
            "Hitung total iterasi maksimum dari perulangan while (maksimal V simpul) dikalikan perulangan for v dari 0 sampai n - 1 di dalamnya.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Breadth-First Search (bfs)",
    konteksKasus: "Pencarian Rute Terdekat",
    narasiKasus:
      "Sebuah graf tak berbobot dengan 4 simpul memiliki sisi (0-1), (0-2), dan (1-3). Agar rute terdekat berdasarkan jumlah sisi dapat ditemukan secara konsisten, lengkapi method bfs(int start) menggunakan Queue (FIFO) dan array visited[] sehingga penelusuran dari simpul 0 menghasilkan urutan lapis demi lapis [0, 1, 2, 3].",
    ringkasanKonsep:
      "Tandai simpul awal dengan visited[start] = true tepat ketika memasukkannya ke Queue agar tidak terjadi duplikasi. Selama Queue belum kosong (front < rear), keluarkan simpul depan u = q[front++], catat ke hasil, lalu pindai setiap tetangga v secara menaik: jika adj[u][v] == 1 && !visited[v], segera tandai visited[v] = true dan masukkan v ke ujung belakang Queue (q[rear++] = v).",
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
        narasi:
          "Simpul 0 keluar dari posisi front dan dicatat ke hasil [0]. Karena simpul 1 dan 2 bertetangga langsung dengan 0 serta belum visited, keduanya langsung ditandai true dan masuk ke Queue menjadi [1, 2] sebagai lapisan 1.",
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
        narasi:
          "Setelah simpul 1 memasukkan tetangganya (simpul 3) ke belakang antrean, lalu simpul 2 dan 3 selesai di-dequeue tanpa tetangga baru, kondisi front == rear terpenuhi dan BFS selesai dengan urutan akhir [0, 1, 2, 3].",
      },
    ],
    keadaanAwal: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 0, terkunjungi: [0], strukturBantu: { label: "Queue", isi: [0] } }),
    keadaanAkhir: buatGraph("bfs", 4, [[0, 1], [0, 2], [1, 3]], { terkunjungi: [0, 1, 2, 3], urutanHasil: [0, 1, 2, 3] }),
    soalTahap1: {
      id: "UA-BFS-1",
      indikator: "I2",
      pertanyaan: "Alasan utama BFS menggunakan Queue dan bukan Stack adalah...",
      opsi: [
        {
          id: "a",
          teks: "Queue (FIFO) memproses semua simpul pada jarak lebih dekat sebelum masuk ke jarak berikutnya",
          benar: true,
          alasan:
            "Tepat. Mekanisme FIFO menempatkan tetangga baru di belakang antrean sehingga seluruh simpul pada lapisan k pasti tuntas diproses sebelum simpul lapisan k + 1 keluar dari posisi front.",
        },
        {
          id: "b",
          teks: "Queue selalu mengurutkan nomor simpul secara menurun",
          alasan:
            "Queue tidak melakukan pengurutan nilai; struktur ini hanya mempertahankan urutan kedatangan elemen, sedangkan urutan tetangga bergantung pada arah perulangan indeks.",
        },
        {
          id: "c",
          teks: "Stack tidak dapat digunakan pada struktur data graf",
          alasan:
            "Stack tetap dapat digunakan pada graf, yaitu untuk mengimplementasikan DFS secara iteratif; perbedaannya terletak pada pola penelusuran (mendalam pada Stack versus melebar pada Queue).",
        },
      ],
      petunjuk:
        "Bandingkan dampak prinsip FIFO (antrean melebar lapis demi lapis) terhadap LIFO (tumpukan mendalam ke satu cabang).",
    },
    soalTahap2: {
      id: "UA-BFS-2",
      indikator: "I4",
      pertanyaan:
        "Pada graf dengan sisi (0-1), (0-2), dan (1-3), tepat setelah simpul 1 selesai keluar dari Queue dan tetangganya diperiksa, apa isi Queue?",
      opsi: [
        {
          id: "a",
          teks: "[2, 3]",
          benar: true,
          alasan:
            "Tepat. Sebelumnya isi Queue adalah [1, 2]; setelah simpul 1 di-dequeue dari front, simpul 2 naik ke posisi terdepan dan tetangga baru simpul 1 (yaitu 3) masuk di ujung rear.",
        },
        {
          id: "b",
          teks: "[3, 2]",
          alasan:
            "Operasi enqueue selalu menambahkan elemen baru di belakang (indeks rear), bukan di depan; meletakkan 3 di depan 2 justru meniru perilaku Stack (LIFO).",
        },
        {
          id: "c",
          teks: "[1, 2, 3]",
          alasan:
            "Simpul 1 baru saja dikeluarkan lewat q[front++], sehingga simpul 1 tidak lagi menjadi bagian aktif di dalam Queue.",
        },
      ],
      petunjuk:
        "Telusuri perubahan antrean dari [1, 2]: keluarkan elemen di indeks front, lalu tambahkan tetangga baru di indeks rear.",
    },
    soalTahap3I1: {
      id: "UA-BFS-3A",
      indikator: "I1",
      pertanyaan:
        "Urutan hasil BFS mulai dari simpul 0 untuk graf dengan sisi (0-1), (1-2), dan (0-3) adalah...",
      opsi: [
        {
          id: "a",
          teks: "[0, 1, 3, 2]",
          benar: true,
          alasan:
            "Tepat. Dari 0, lapisan 1 berisi 1 dan 3 (masuk antrean secara menaik); saat 1 di-dequeue, tetangganya yaitu 2 (lapisan 2) mengantre di belakang 3, sehingga 3 diproses sebelum 2.",
        },
        {
          id: "b",
          teks: "[0, 1, 2, 3]",
          alasan:
            "Simpul 3 berjarak 1 sisi dari 0 sehingga sudah mengantre lebih dahulu dibandingkan simpul 2 yang berjarak 2 sisi; mendahulukan 2 adalah pola DFS.",
        },
        {
          id: "c",
          teks: "[0, 2, 1, 3]",
          alasan:
            "Simpul 0 tidak memiliki sisi langsung ke simpul 2, sehingga 2 tidak mungkin masuk Queue maupun diproses sebelum simpul perantaranya (simpul 1).",
        },
      ],
      petunjuk:
        "Kunjungi terlebih dahulu seluruh tetangga langsung dari simpul 0 (yaitu 1 dan 3), baru kemudian tetangga dari lapisan berikutnya.",
    },
    soalTahap3I2: {
      id: "UA-BFS-3B",
      indikator: "I2",
      pertanyaan:
        "Kondisi yang harus dipenuhi agar tetangga v dari simpul u dimasukkan ke dalam Queue adalah...",
      opsi: [
        {
          id: "a",
          teks: "adj[u][v] == 1 && !visited[v]",
          benar: true,
          alasan:
            "Tepat. Kondisi adj[u][v] == 1 memastikan benar ada sisi yang menghubungkan u ke v, sedangkan !visited[v] memastikan simpul v belum pernah masuk antrean sehingga bebas dari pengulangan.",
        },
        {
          id: "b",
          teks: "adj[u][v] == 0",
          alasan:
            "Nilai 0 pada Adjacency Matrix justru menandakan tidak ada sisi antara u dan v, sehingga memeriksa kondisi ini akan memasukkan simpul yang tidak terhubung.",
        },
        {
          id: "c",
          teks: "visited[v] == true",
          alasan:
            "Nilai true menandakan simpul v sudah pernah ditandai sebelumnya; memasukkannya kembali akan menyebabkan duplikasi dan perulangan tanpa henti.",
        },
      ],
      petunjuk:
        "Gabungkan dua syarat dengan operator &&: harus terhubung oleh sisi pada matriks ketetanggaan dan status kunjungannya masih false.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Siapkan array visited[] dan Queue, tandai simpul start sebagai visited, lalu masukkan ke Queue." },
      { id: "L2", teks: "Selama Queue belum kosong (front < rear), keluarkan simpul terdepan u dan catat ke array hasil." },
      { id: "L3", teks: "Periksa seluruh tetangga v dari u secara menaik; jika belum visited, tandai visited[v] = true dan masukkan v ke Queue." },
      { id: "L4", teks: "Kembalikan array hasil yang berisi urutan kunjungan BFS." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Keluarkan simpul paling belakang dari Queue.",
        alasan:
          "Mengeluarkan elemen dari ujung belakang (terbaru masuk) melanggar prinsip FIFO dan justru menerapkan aturan Stack (LIFO) milik DFS.",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan alur sebab-akibat BFS: inisialisasi struktur bantu -> perulangan dequeue dari depan -> enqueue tetangga baru yang belum dikunjungi -> kembalikan hasil.",
    blokPseudocode: [
      { id: "P1", teks: "visited[start] <- true; enqueue(start)", indent: 0 },
      { id: "P2", teks: "SELAMA Queue tidak kosong LAKUKAN u <- dequeue(); catat(u)", indent: 0 },
      { id: "P3", teks: "UNTUK setiap tetangga v dari u: JIKA !visited[v] MAKA visited[v] <- true; enqueue(v)", indent: 1 },
      { id: "P4", teks: "KEMBALIKAN hasil", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "visited[u] <- false setelah dequeue",
        alasan:
          "Mengembalikan status visited[u] menjadi false setelah u diproses menyebabkan simpul u terlihat seperti belum pernah dikunjungi, sehingga tetangganya dapat memasukkannya kembali ke Queue dan memicu infinite loop.",
      },
    ],
    petunjukPseudocode:
      "Susun empat tahapan BFS secara berurutan: inisialisasi start, perulangan selama Queue tidak kosong, pemindaian tetangga di dalam loop, lalu pengembalian hasil.",
    soalEvaluasiAlgoritma: {
      id: "UA-BFS-5",
      indikator: "I5",
      pertanyaan:
        "Apa dampak yang terjadi jika baris visited[v] = true; lupa ditulis di dalam perulangan pemeriksaan tetangga?",
      opsi: [
        {
          id: "a",
          teks: "Simpul yang sama terus masuk Queue berulang-ulang hingga infinite loop atau overflow",
          benar: true,
          alasan:
            "Tepat. Tanpa mengubah visited[v] menjadi true, tetangga yang baru masuk tetap berstatus false sehingga saat diproses ia akan melihat simpul lain masih terbuka; akibatnya simpul terus masuk ke q[rear++] tanpa henti hingga rear melampaui ukuran array n (ArrayIndexOutOfBoundsException) atau terjadi infinite loop pada Queue dinamis.",
        },
        {
          id: "b",
          teks: "Hasil BFS tetap sama karena Queue akan berhenti sendiri",
          alasan:
            "Pada graf tak berarah yang memiliki sisi bolak-balik (seperti 0-1-0-1) atau graf bersiklus, Queue tidak pernah menjadi kosong karena front terus dikejar oleh penambahan rear yang tidak terkendali.",
        },
        {
          id: "c",
          teks: "Hanya 1 simpul awal yang berhasil dikunjungi",
          alasan:
            "Tanpa penandaan visited[v] = true, syarat !visited[v] justru selalu bernilai true sehingga terlalu banyak simpul yang dimasukkan berulang kali, bukan berhenti pada 1 simpul.",
        },
      ],
      petunjuk:
        "Telusuri perubahan nilai visited[1] dan visited[0] pada graf tak berarah dengan sisi (0-1) apabila visited[v] = true tidak pernah dieksekusi.",
    },
    soalVariabelTipe: {
      id: "UA-BFS-6A",
      indikator: "I6",
      pertanyaan: "Tipe data array visited yang paling tepat digunakan pada implementasi BFS di Java adalah...",
      opsi: [
        {
          id: "a",
          teks: "boolean[]",
          benar: true,
          alasan:
            "Tepat. Status kunjungan setiap simpul hanya memiliki dua kemungkinan (belum atau sudah dikunjungi), sehingga boolean[] paling ringkas secara memori, langsung terinisialisasi false di Java, dan dapat langsung dipakai dalam ekspresi logika !visited[v].",
        },
        {
          id: "b",
          teks: "String[]",
          alasan:
            "Menyimpan status sebagai teks (misalnya 'sudah' atau 'belum') boros memori, lebih lambat karena memerlukan pemanggilan metode equals(), dan rentan kesalahan ketik dibandingkan boolean[].",
        },
        {
          id: "c",
          teks: "double[]",
          alasan:
            "Tipe double[] ditujukan untuk bilangan pecahan presisi ganda (64-bit per elemen), sehingga tidak sesuai dan memboroskan memori untuk sekadar menandai status biner.",
        },
      ],
      petunjuk:
        "Pilih tipe data primitif Java yang dirancang khusus untuk menyimpan dua kondisi logika, yaitu true atau false.",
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
      pertanyaan:
        "Pada graf jalur lurus 0-1-2-3, jika BFS dimulai dari simpul 1 (pemindaian tetangga menaik), dua simpul yang keluar tepat setelah 1 adalah...",
      opsi: [
        {
          id: "a",
          teks: "0 lalu 2 (keduanya berjarak 1 langkah dari 1)",
          benar: true,
          alasan:
            "Tepat. Simpul 1 bertetangga langsung dengan 0 dan 2; karena perulangan for memeriksa v dari 0 sampai n - 1, simpul 0 masuk Queue lebih dahulu sebelum 2 sehingga urutan dequeue berikutnya adalah 0 lalu 2.",
        },
        {
          id: "b",
          teks: "2 lalu 3",
          alasan:
            "Simpul 0 juga bertetangga langsung (berjarak 1 sisi) dengan simpul 1, sedangkan simpul 3 berjarak 2 sisi melalui simpul 2; melewati simpul 0 berarti mengabaikan tetangga berindeks lebih kecil.",
        },
        {
          id: "c",
          teks: "3 lalu 0",
          alasan:
            "Simpul 3 berjarak 2 sisi dari simpul 1 dan baru dapat ditemukan setelah simpul 2 di-dequeue, sehingga 3 tidak mungkin keluar lebih dahulu daripada tetangga lapisan 1.",
        },
      ],
      petunjuk:
        "Identifikasi seluruh tetangga langsung dari simpul 1, lalu urutkan berdasarkan indeks menaik dari 0 sampai n - 1.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BFS-6D-I9",
      pertanyaan: "Temukan baris yang mengandung kesalahan sintaks pada potongan kode BFS berikut:",
      kodeBaris: [
        "visited[start] = true;",
        "q[rear++] = start;",
        "while (front < rear) {",
        "    int u = q[front++]",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Baris 4 kehilangan tanda titik koma (;) di akhir pernyataan int u = q[front++]. Di Java, setiap pernyataan deklarasi dan penugasan variabel wajib ditutup dengan titik koma agar kompilator dapat memisahkan batas antarpernyataan; tanpa titik koma tersebut, kompilator menganggap baris 4 menyatu dengan baris 5 (hasil[idx++] = u;) sehingga proses kompilasi gagal dengan error sintaks.",
      petunjuk:
        "Periksa tanda akhir pernyataan pada setiap baris di dalam blok while, khususnya di ujung baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BFS-6D-I10",
      pertanyaan: "Temukan baris yang mengandung kesalahan logika pada potongan kode BFS berikut:",
      kodeBaris: [
        "for (int v = 0; v < n; v++) {",
        "    if (adj[u][v] == 1 && visited[v]) {",
        "        visited[v] = true;",
        "        q[rear++] = v;",
        "    }",
        "}",
      ],
      barisKunci: 2,
      alasanKunci:
        "Baris 2 menuliskan kondisi adj[u][v] == 1 && visited[v], yang justru hanya memasukkan tetangga yang sudah pernah dikunjungi. Akibatnya, seluruh tetangga baru yang status awalnya false tidak pernah lolos pengecekan if sehingga tidak pernah masuk ke Queue, sedangkan simpul yang sudah true justru berisiko masuk berulang kali. Seharusnya baris 2 menggunakan operator negasi menjadi adj[u][v] == 1 && !visited[v] agar hanya tetangga yang belum dikunjungi yang ditandai dan di-enqueue.",
      petunjuk:
        "Periksa syarat status visited[v] pada percabangan if di baris 2: apakah seharusnya memeriksa simpul yang sudah dikunjungi atau yang belum dikunjungi?",
    },
  },
};
