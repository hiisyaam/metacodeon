import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_DFS: DefinisiJalurTopik = {
  kode: "TP-DFS",
  kelompokKode: "GRAPH",
  kelompokNama: "Graph",
  urutanKelompok: 5,
  urutanTopik: 4,
  nama: "Depth-First Search",
  deskripsi:
    "Algoritma penelusuran graf yang mengeksplorasi satu cabang simpul sedalam mungkin sebelum mundur (backtrack) ke simpul percabangan sebelumnya. Berbeda dengan BFS yang melebar per lapisan menggunakan Queue, DFS memanfaatkan sifat LIFO pada Stack atau call stack rekursi beserta penanda visited[] agar setiap simpul terjangkau ditelusuri secara sistematis tanpa terjebak siklus.",
  prasyaratDisarankan: ["Stack menggunakan Array"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphDFS {
  int n;
  int[][] adj;
  // Memakai Stack (LIFO) atau Rekursi + boolean[] visited
}`,
  pengantarMateri:
    "Depth-First Search (DFS) dan Breadth-First Search (BFS) sama-sama menelusuri seluruh simpul yang dapat dijangkau dari simpul awal, tetapi urutan eksplorasinya berbeda mendasar karena struktur bantu yang digunakan. Jika BFS memanfaatkan Queue (FIFO) sehingga simpul tetangga terdekat diproses lebih dahulu per lapisan, DFS menggunakan Stack (LIFO) atau call stack rekursi agar simpul yang paling terakhir ditemukan langsung dieksplorasi ke cabang berikutnya. Ketika jalur mencapai simpul tanpa tetangga baru yang belum dikunjungi, algoritma mundur (backtrack) ke simpul sebelumnya yang masih tersimpan di Stack untuk memeriksa cabang alternatif. Karena graf dapat memuat siklus, DFS tetap memerlukan array boolean[] visited agar simpul yang sudah diproses tidak dikunjungi berulang kali.",
  operasiInti: [
    {
      kode: "OP-DFS-INIT",
      urutan: 1,
      nama: "Konsep DFS & Backtracking",
      signature: "public void initDfs(int start)",
      ringkasan:
        "Memahami mekanisme penelusuran mendalam dan backtracking pada DFS, perbedaannya dengan BFS, serta peran Stack (LIFO) dan penanda visited[].",
      penjelasanKonsep:
        "Pada Depth-First Search (DFS), penelusuran bergerak dari simpul awal menuju satu tetangga dan terus menuruni cabang tersebut hingga tidak ada lagi tetangga yang belum dikunjungi, lalu mundur (backtrack) ke simpul percabangan terakhir untuk memeriksa jalur lain. Berbeda dari BFS yang menggunakan Queue (FIFO) untuk menuntaskan simpul per tingkat jarak, DFS mengandalkan prinsip Last-In First-Out (LIFO) agar simpul yang paling baru disinggahi menjadi simpul pertama yang ditindaklanjuti atau ditinggalkan saat mundur. Dalam memori, jejak percabangan tersebut disimpan secara implisit pada call stack ketika menggunakan rekursi, atau secara eksplisit pada array Stack dengan indeks top, sedangkan status kunjungan setiap simpul dicatat pada array boolean[] visited berukuran n agar graf bersiklus tidak memicu perulangan tanpa henti. Jika visited[u] = true tidak segera ditetapkan sebelum memeriksa tetangga adj[u][v] == 1 pada method dfsRec(int u, boolean[] visited), pemanggilan rekursif akan kembali memanggil simpul yang sama dan berujung pada StackOverflowError.",
      poinPenting: [
        "DFS memanfaatkan Stack (LIFO) secara eksplisit atau call stack melalui rekursi karena simpul yang paling terakhir ditemui harus dieksplorasi atau ditinggalkan lebih dahulu saat backtrack.",
        "Array boolean[] visited wajib digunakan untuk mencatat simpul yang telah dikunjungi sehingga graf yang memiliki siklus tidak menyebabkan rekursi tak terbatas atau perulangan tanpa henti.",
        "Dibandingkan BFS yang menggunakan Queue (FIFO) dan ideal untuk mencari jarak sisi terpendek pada graf tak berbobot, DFS lebih sesuai untuk eksplorasi cabang menyeluruh, deteksi siklus, dan pengurutan topologis (topological sort).",
      ],
      contohKodeJava: `// DFS Rekursif (otomatis memakai call stack Java):
void dfsRec(int u, boolean[] visited) {
  visited[u] = true;
  System.out.print(u + " ");
  for (int v = 0; v < n; v++) {
      if (adj[u][v] == 1 && !visited[v]) dfsRec(v, visited);
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 1,
            terkunjungi: [0, 1],
            strukturBantu: { label: "Stack", isi: [2, 1] },
            urutanHasil: [0, 1],
          }),
          sorotan: ["0", "1"],
          kodeTerkait: "0 -> masuk ke cabang 1 dulu",
          narasi:
            "Dari simpul 0, tetangga 2 dan 1 ditemukan lalu ditempatkan di Stack dengan 1 berada di puncak. Karena sifat LIFO mengambil elemen teratas lebih dahulu, DFS langsung berpindah ke simpul 1 dan menandai visited[0] serta visited[1] bernilai true.",
        },
        {
          langkahId: "f2",
          state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 3,
            terkunjungi: [0, 1, 3],
            strukturBantu: { label: "Stack", isi: [2, 3] },
            urutanHasil: [0, 1, 3],
          }),
          sorotan: ["1", "3"],
          kodeTerkait: "1 -> langsung turun ke 3 sebelum kembali ke 2!",
          narasi:
            "Dari simpul 1, tetangga 3 yang belum dikunjungi langsung dimasukkan ke puncak Stack di atas simpul 2 sehingga 3 diproses lebih dahulu daripada 2. Setelah simpul 3 tidak memiliki tetangga baru lagi, DFS mundur (backtrack) untuk mengambil simpul 2 yang masih menunggu di Stack.",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-I-1",
          indikator: "I2",
          pertanyaan:
            "Struktur data bantu apa yang digunakan algoritma Depth-First Search (DFS) iteratif?",
          opsi: [
            {
              id: "a",
              teks: "Stack (LIFO)",
              benar: true,
              alasan:
                "Benar. Prinsip Last-In First-Out (LIFO) memastikan simpul tetangga yang paling baru ditambahkan berada di puncak sehingga cabang terdalam selalu diproses lebih dahulu sebelum mundur ke cabang sebelumnya.",
            },
            {
              id: "b",
              teks: "Queue (FIFO)",
              alasan:
                "Kurang tepat. Queue bekerja dengan prinsip FIFO (First-In First-Out) sehingga memproses simpul berdasarkan urutan kedatangan per lapisan, yang merupakan mekanisme BFS, bukan DFS.",
            },
            {
              id: "c",
              teks: "Priority Queue",
              alasan:
                "Kurang tepat. Priority Queue mengurutkan elemen berdasarkan bobot atau prioritas tertentu seperti pada algoritma Dijkstra, sedangkan DFS dasar hanya membutuhkan urutan LIFO tanpa bobot.",
            },
          ],
          petunjuk:
            "Perhatikan mekanisme backtrack yang selalu kembali ke simpul percabangan paling akhir dikunjungi.",
        },
        {
          id: "DFS-I-2",
          indikator: "I4",
          pertanyaan:
            "Pada graf dengan sisi (0-1), (0-2), dan (1-3) yang dimulai dari simpul 0 dengan prioritas tetangga berindeks menaik, urutan kunjungan DFS adalah...",
          opsi: [
            {
              id: "a",
              teks: "0, 1, 3, 2",
              benar: true,
              alasan:
                "Benar. Dari 0, DFS memilih tetangga terkecil yaitu 1, lalu langsung menyelami tetangga 1 yaitu 3 karena cabang 1 harus tuntas lebih dahulu. Setelah 3 tidak memiliki tetangga baru, algoritma melakukan backtrack ke 0 dan mengunjungi 2.",
            },
            {
              id: "b",
              teks: "0, 1, 2, 3",
              alasan:
                "Kurang tepat. Urutan [0, 1, 2, 3] menuntaskan seluruh tetangga simpul 0 (yaitu 1 dan 2) sebelum masuk ke 3, sehingga itu merupakan hasil BFS, bukan DFS.",
            },
            {
              id: "c",
              teks: "0, 2, 1, 3",
              alasan:
                "Kurang tepat. Karena urutan tetangga diproses secara menaik, simpul 1 memiliki indeks lebih kecil daripada 2 sehingga cabang 1 harus ditelusuri sebelum 2.",
            },
          ],
          petunjuk:
            "Telusuri cabang dari simpul 1 hingga tidak ada tetangga tersisa sebelum mundur ke simpul 2.",
        },
        {
          id: "DFS-I-3",
          indikator: "I5",
          pertanyaan:
            "Pada DFS iteratif dengan Stack, jika kita ingin tetangga berindeks kecil diproses lebih dahulu agar hasilnya sama seperti versi rekursif, urutan push tetangga ke Stack sebaiknya...",
          opsi: [
            {
              id: "a",
              teks: "Dari indeks besar ke kecil (menurun), agar indeks kecil berada di puncak Stack",
              benar: true,
              alasan:
                "Benar. Karena Stack bersifat LIFO, tetangga yang di-push paling akhir akan di-pop paling awal. Menelusuri indeks secara menurun membuat indeks terkecil masuk terakhir sehingga menempati posisi puncak (top).",
            },
            {
              id: "b",
              teks: "Dari indeks kecil ke besar",
              alasan:
                "Kurang tepat. Jika dimasukkan secara menaik, tetangga berindeks terbesar justru masuk terakhir ke puncak Stack dan akan di-pop lebih dahulu, berbeda dari urutan rekursif menaik.",
            },
            {
              id: "c",
              teks: "Acak",
              alasan:
                "Kurang tepat. Urutan push yang acak membuat posisi elemen di puncak Stack tidak terprediksi sehingga urutan kunjungan berubah-ubah dan tidak deterministik.",
            },
          ],
          petunjuk:
            "Ingat prinsip LIFO pada Stack: elemen yang masuk terakhir akan keluar pertama.",
        },
      ],
    },
    {
      kode: "OP-DFS-STACK",
      urutan: 2,
      nama: "DFS Iteratif dengan Stack",
      signature: "public int[] dfsStack(int start)",
      ringkasan:
        "Menerapkan penelusuran DFS secara iteratif menggunakan array Stack eksplisit, validasi visited saat pop, serta perulangan tetangga menurun.",
      penjelasanKonsep:
        "Berbeda dari DFS rekursif yang bergantung pada call stack JVM dan berisiko mengalami StackOverflowError pada graf yang sangat dalam, DFS iteratif mengelola penelusuran secara eksplisit menggunakan struktur Stack berbasis array. Pada tahap awal, simpul start dimasukkan ke array stack dengan menaikkan indeks top; selama kondisi top >= 0 terpenuhi, simpul teratas u diambil melalui stack[top--] untuk diperiksa statusnya pada visited[u]. Karena sebuah simpul dapat bertetangga dengan beberapa simpul lain yang sudah diproses, simpul u berpeluang masuk ke Stack lebih dari sekali sebelum sempat diambil, sehingga pemeriksaan if (visited[u]) continue; wajib dijalankan tepat setelah pop agar simpul tidak tercatat ganda ke array hasil. Setelah visited[u] = true ditetapkan dan u disimpan di hasil[idx++], perulangan for (int v = n - 1; v >= 0; v--) memeriksa matriks ketetanggaan adj[u][v] == 1 && !visited[v] dari indeks terbesar ke terkecil agar tetangga berindeks terkecil menempati puncak Stack dan urutan keluarnya identik dengan DFS rekursif.",
      poinPenting: [
        "Perulangan tetangga menurun (for (int v = n - 1; v >= 0; v--)) menempatkan tetangga berindeks terkecil di puncak Stack sehingga urutan pop pada DFS iteratif konsisten dengan DFS rekursif berurutan menaik.",
        "Pemeriksaan if (visited[u]) continue; setelah pop diperlukan karena penandaan visited[u] = true baru dilakukan saat simpul keluar dari Stack, sehingga satu simpul dapat tersimpan lebih dari satu kali melalui jalur berbeda.",
        "Dibandingkan versi rekursif yang ringkas tetapi dibatasi kedalaman call stack, DFS iteratif memberi kendali penuh atas kapasitas memori Stack meski membutuhkan penulisan logika indeks top secara manual.",
      ],
      contohKodeJava: `while (top >= 0) {
  int u = stack[top--];
  if (visited[u]) continue;
  visited[u] = true;
  hasil[idx++] = u;
  for (int v = n - 1; v >= 0; v--) {
      if (adj[u][v] == 1 && !visited[v]) {
          stack[++top] = v;
      }
  }
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 0,
            terkunjungi: [0],
            strukturBantu: { label: "Stack", isi: [2, 1] },
            urutanHasil: [0],
          }),
          sorotan: ["0"],
          kodeTerkait: "pop(0) -> push(2), lalu push(1) agar 1 di puncak",
          narasi:
            "Setelah simpul 0 di-pop dan ditandai visited, perulangan menurun mendorong tetangga 2 terlebih dahulu lalu 1 ke atasnya. Akibatnya, simpul 1 menempati puncak Stack (top) dan akan diambil pada iterasi berikutnya.",
        },
        {
          langkahId: "f2",
          state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 2,
            terkunjungi: [0, 1, 3, 2],
            strukturBantu: { label: "Stack", isi: [] },
            urutanHasil: [0, 1, 3, 2],
          }),
          sorotan: ["2"],
          kodeTerkait: "pop(1) -> push(3) -> pop(3) -> pop(2)",
          narasi:
            "Simpul 1 di-pop lalu mendorong tetangganya yaitu 3 ke puncak Stack di atas 2, sehingga 3 langsung diproses sebelum 2. Setelah cabang 3 selesai, Stack melepaskan 2 hingga top kembali ke -1 dan urutan [0, 1, 3, 2] selesai terbentuk.",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-ST-1",
          indikator: "I10",
          pertanyaan:
            "Mengapa DFS iteratif memeriksa if (visited[u]) continue; tepat setelah simpul u di-pop dari Stack?",
          opsi: [
            {
              id: "a",
              teks: "Karena simpul u bisa saja sudah di-push lebih dari sekali melalui jalur lain sebelum sempat diproses",
              benar: true,
              alasan:
                "Benar. Penanda visited[u] = true baru ditetapkan ketika u keluar dari Stack, bukan saat di-push. Jika dua simpul berbeda sama-sama bertetangga dengan u, salinan u bisa berada di Stack lebih dari sekali sehingga pemeriksaan ulang mencegah pencatatan ganda pada hasil.",
            },
            {
              id: "b",
              teks: "Untuk menghapus sisi graf",
              alasan:
                "Kurang tepat. Operasi penelusuran DFS hanya membaca matriks ketetanggaan adj[u][v] dan tidak memodifikasi struktur sisi graf.",
            },
            {
              id: "c",
              teks: "Agar perulangan berhenti lebih cepat sebelum semua simpul selesai",
              alasan:
                "Kurang tepat. Kata kunci continue hanya melewati iterasi untuk simpul u yang sudah dikunjungi, sedangkan perulangan while tetap berjalan untuk memproses sisa simpul di Stack.",
            },
          ],
          petunjuk:
            "Perhatikan kapan waktu penetapan visited[u] = true terjadi pada implementasi DFS iteratif ini.",
        },
        {
          id: "DFS-ST-2",
          indikator: "I4",
          pertanyaan:
            "Pada graf dengan sisi (0-1), (1-2), dan (0-3) yang dimulai dari simpul 0, urutan hasil DFS adalah...",
          opsi: [
            {
              id: "a",
              teks: "0, 1, 2, 3",
              benar: true,
              alasan:
                "Benar. Saat 0 di-pop, tetangga 3 di-push lebih dahulu lalu 1 di atasnya. Simpul 1 keluar berikutnya dan mendorong 2 ke puncak di atas 3, sehingga jalur 0 -> 1 -> 2 tuntas sebelum algoritma mundur mengambil 3.",
            },
            {
              id: "b",
              teks: "0, 1, 3, 2",
              alasan:
                "Kurang tepat. Urutan [0, 1, 3, 2] memproses seluruh tetangga langsung dari 0 (yaitu 1 dan 3) sebelum lanjut ke 2, yang merupakan karakteristik BFS dengan Queue, bukan DFS.",
            },
            {
              id: "c",
              teks: "0, 3, 1, 2",
              alasan:
                "Kurang tepat. Dengan perulangan tetangga menurun, simpul 3 dimasukkan ke Stack sebelum 1 sehingga simpul 1 berada di puncak dan harus diproses lebih dahulu daripada 3.",
            },
          ],
          petunjuk:
            "Ikuti isi puncak Stack dari simpul 0: tetangga 1 berada di atas 3, lalu tetangga 2 akan masuk di atas 3.",
        },
        {
          id: "DFS-ST-3",
          indikator: "I5",
          pertanyaan:
            "Jika perulangan tetangga pada DFS Stack ditulis menaik (dari 0 ke n - 1), apa dampaknya terhadap proses penelusuran?",
          opsi: [
            {
              id: "a",
              teks: "Tetap merupakan DFS yang valid, hanya saja cabang berindeks terbesar dikunjungi lebih dahulu",
              benar: true,
              alasan:
                "Benar. Urutan push menaik menyebabkan tetangga berindeks terbesar masuk paling akhir ke puncak Stack. Karena sifat LIFO tetap dipertahankan, algoritma tetap melakukan DFS secara sah, hanya arah prioritas cabangnya yang berbalik dari besar ke kecil.",
            },
            {
              id: "b",
              teks: "Berubah menjadi BFS",
              alasan:
                "Kurang tepat. Algoritma tetap menggunakan Stack (LIFO) sehingga tetap menyelami satu cabang hingga tuntas, bukan melebar per lapisan seperti BFS yang menggunakan Queue (FIFO).",
            },
            {
              id: "c",
              teks: "Menjadi infinite loop",
              alasan:
                "Kurang tepat. Arah perulangan tetangga tidak memengaruhi kondisi berhenti karena array visited[] tetap mencegah pemrosesan ulang simpul yang sama.",
            },
          ],
          petunjuk:
            "Analisis elemen mana yang terakhir masuk ke puncak Stack jika indeks v berjalan dari 0 menuju n - 1.",
        },
      ],
    },
    {
      kode: "OP-DFS-TRAVERSAL",
      urutan: 3,
      nama: "dfs(int start) Lengkap",
      signature: "public int[] dfs(int start)",
      ringkasan:
        "Menyusun method dfs(int start) secara utuh dengan alokasi array Stack, penanda visited[], dan pengembalian array urutan simpul hasil penelusuran.",
      penjelasanKonsep:
        "Method dfs(int start) menyatukan seluruh komponen penelusuran mendalam ke dalam satu prosedur mandiri yang mengembalikan urutan kunjungan simpul dalam bentuk array int[]. Di dalam memori, array boolean[] visited berukuran n mencatat status setiap simpul, array hasil berukuran n menampung urutan keluaran melalui indeks idx, dan array st dialokasikan sebesar n * n + 1 karena satu simpul dapat didorong ke Stack lebih dari sekali dari berbagai sisi sebelum diproses. Karena setiap simpul yang keluar dari Stack memeriksa seluruh n kolom pada baris matriks ketetanggaan adj[u][v], kompleksitas waktunya adalah O(n^2) untuk representasi Adjacency Matrix, sama seperti BFS bermetode matriks, tetapi berbeda pada urutan keluaran karena Stack memprioritaskan kedalaman cabang dibandingkan jarak lapisan. Jika kapasitas st dibuat terlalu kecil (misalnya hanya n pada graf rapat), operasi st[++top] = v berisiko memicu ArrayIndexOutOfBoundsException, sehingga penyediaan kapasitas aman atau penggunaan struktur Stack dinamis menjaga dfs(int start) tetap andal pada graf terhubung, berarah, maupun bersiklus.",
      poinPenting: [
        "Pada graf dengan sisi (0-1), (0-2), dan (1-3) dari simpul awal 0, BFS menghasilkan [0, 1, 2, 3] karena memproses seluruh tetangga lapisan pertama lebih dahulu, sedangkan DFS menghasilkan [0, 1, 3, 2] karena menuntaskan cabang 1 menuju 3 sebelum mundur ke 2.",
        "Kapasitas array Stack st sebesar n * n + 1 (atau struktur Stack dinamis) disiapkan karena pada DFS iteratif yang menandai visited saat pop, satu simpul dapat masuk ke Stack beberapa kali sesuai jumlah sisi yang mengarah kepadanya.",
        "Pada representasi Adjacency Matrix, baik DFS maupun BFS memerlukan waktu O(n^2) karena setiap simpul memeriksa n kolom ketetanggaan; pemilihan keduanya bergantung pada tujuan penelusuran (eksplorasi cabang mendalam dibanding pencarian jarak sisi terpendek).",
      ],
      contohKodeJava: `public int[] dfs(int start) {
  boolean[] visited = new boolean[n];
  int[] st = new int[n * n + 1];
  int[] hasil = new int[n];
  int top = -1, idx = 0;
  st[++top] = start;
  while (top >= 0) {
      int u = st[top--];
      if (visited[u]) continue;
      visited[u] = true;
      hasil[idx++] = u;
      for (int v = n - 1; v >= 0; v--) {
          if (adj[u][v] == 1 && !visited[v]) {
              st[++top] = v;
          }
      }
  }
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
            simpulAktif: 2,
            terkunjungi: [0, 1, 3, 2],
            strukturBantu: { label: "Stack", isi: [] },
            urutanHasil: [0, 1, 3, 2],
          }),
          sorotan: ["0", "1", "3", "2"],
          kodeTerkait: "return hasil; // [0, 1, 3, 2]",
          narasi:
            "Seluruh simpul yang terjangkau dari 0 telah keluar dari Stack dengan status visited bernilai true hingga top mencapai -1. Perulangan berhenti dan method dfs(0) mengembalikan array hasil [0, 1, 3, 2].",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-T-1",
          indikator: "I1",
          pertanyaan:
            "Perbedaan urutan hasil antara BFS dan DFS dari simpul 0 pada graf dengan sisi (0-1), (0-2), dan (1-3) adalah...",
          opsi: [
            {
              id: "a",
              teks: "BFS: [0, 1, 2, 3], sedangkan DFS: [0, 1, 3, 2]",
              benar: true,
              alasan:
                "Benar. BFS menggunakan Queue sehingga memproses semua tetangga simpul 0 (yaitu 1 dan 2) sebelum berpindah ke tetangga 1 (yaitu 3). Sebaliknya, DFS menggunakan Stack sehingga setelah mengunjungi 1, algoritma langsung turun ke 3 sebelum mundur ke 2.",
            },
            {
              id: "b",
              teks: "Keduanya sama persis [0, 1, 2, 3]",
              alasan:
                "Kurang tepat. Hasil keduanya hanya sama pada bentuk graf tertentu seperti jalur linear tanpa cabang; pada graf bercabang ini, DFS mendahulukan simpul 3 (cabang dari 1) daripada simpul 2 (tetangga lain dari 0).",
            },
            {
              id: "c",
              teks: "BFS: [0, 1, 3, 2], sedangkan DFS: [0, 1, 2, 3]",
              alasan:
                "Kurang tepat. Urutan keduanya terbalik: [0, 1, 2, 3] adalah hasil penelusuran melebar per lapisan (BFS), sedangkan [0, 1, 3, 2] adalah hasil penelusuran mendalam (DFS).",
            },
          ],
          petunjuk:
            "Bandingkan efek Queue (FIFO) yang menuntaskan satu lapisan penuh dengan Stack (LIFO) yang langsung menuruni cabang terbaru.",
        },
        {
          id: "DFS-T-2",
          indikator: "I5",
          pertanyaan:
            "Pada kondisi masalah seperti apa DFS lebih tepat dipilih dibandingkan BFS?",
          opsi: [
            {
              id: "a",
              teks: "Deteksi siklus, topological sort, atau eksplorasi jalur hingga ujung cabang secara menyeluruh",
              benar: true,
              alasan:
                "Benar. Masalah seperti deteksi siklus dan topological sort memanfaatkan pelacakan jalur aktif serta urutan selesai (backtrack) dari cabang terdalam, yang secara alami disediakan oleh mekanisme LIFO pada DFS.",
            },
            {
              id: "b",
              teks: "Mencari jarak sisi terpendek pada graf tak berbobot",
              alasan:
                "Kurang tepat. Pencarian lintasan dengan jumlah sisi tersedikit pada graf tak berbobot adalah keunggulan BFS karena BFS menjamin simpul ditemukan pada lapisan jarak minimum terlebih dahulu, sedangkan DFS dapat menemukan jalur yang lebih panjang lebih awal.",
            },
            {
              id: "c",
              teks: "Mengakses elemen array secara langsung berdasarkan indeks",
              alasan:
                "Kurang tepat. Akses elemen array berdasarkan indeks adalah operasi O(1) pada struktur array dan tidak melibatkan penelusuran graf.",
            },
          ],
          petunjuk:
            "Pertimbangkan masalah graf yang membutuhkan penelusuran satu jalur sampai selesai dan pencatatan urutan backtrack.",
        },
        {
          id: "DFS-T-3",
          indikator: "I2",
          pertanyaan:
            "Kapan perulangan while (top >= 0) pada DFS iteratif berhenti?",
          opsi: [
            {
              id: "a",
              teks: "Saat top == -1 (Stack sudah kosong)",
              benar: true,
              alasan:
                "Benar. Nilai awal top adalah -1 untuk menandakan Stack kosong. Setiap operasi pop mengurangi top sebesar 1, sehingga ketika elemen terakhir di indeks 0 diambil, top menjadi -1 dan syarat top >= 0 bernilai false.",
            },
            {
              id: "b",
              teks: "Saat top == 0",
              alasan:
                "Kurang tepat. Ketika top == 0, masih terdapat satu simpul yang tersimpan pada indeks ke-0 di dalam Stack dan belum diproses.",
            },
            {
              id: "c",
              teks: "Setelah tepat 2 langkah",
              alasan:
                "Kurang tepat. Jumlah iterasi perulangan tidak dibatasi angka tetap, melainkan terus berlangsung selama masih ada simpul yang tersimpan di Stack.",
            },
          ],
          petunjuk:
            "Ingat konvensi indeks puncak pada ArrayStack saat tidak ada lagi elemen yang tersimpan.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Depth-First Search (dfs)",
    konteksKasus: "Penelusuran Labirin (DFS)",
    narasiKasus:
      "Diberikan graf 4 simpul dengan sisi (0-1), (0-2), dan (1-3) yang direpresentasikan melalui matriks ketetanggaan adj. Karena penelusuran harus menuntaskan cabang simpul 1 menuju 3 sebelum kembali ke 2, diperlukan implementasi method dfs(int start) berbasis Stack (LIFO) dan penanda visited[]. Lengkapi bagian logika kontrol Stack, penandaan kunjungan, dan pendorongan tetangga agar pemanggilan dfs(0) menghasilkan urutan [0, 1, 3, 2].",
    ringkasanKonsep:
      "Inisialisasi Stack dengan mendorong simpul start, lalu selama top >= 0 ambil simpul puncak u melalui pop. Jika visited[u] sudah bernilai true, lewati dengan continue agar tidak tercatat ganda; jika belum, tandai visited[u] = true, simpan u ke array hasil, lalu dorong tetangga v yang belum dikunjungi dari indeks n - 1 turun ke 0 agar indeks terkecil menempati puncak Stack.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
          simpulAktif: 1,
          terkunjungi: [0, 1],
          strukturBantu: { label: "Stack", isi: [2, 3] },
          urutanHasil: [0, 1],
        }),
        sorotan: ["0", "1", "3"],
        kodeTerkait: "pop(1) -> push(3) di atas 2",
        narasi:
          "Setelah simpul 1 di-pop dan dicatat, tetangganya yaitu simpul 3 didorong ke puncak Stack tepat di atas simpul 2. Karena sifat LIFO selalu mengambil elemen puncak, simpul 3 akan keluar lebih dahulu sebelum simpul 2.",
      },
      {
        langkahId: "u2",
        state: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], {
          simpulAktif: 2,
          terkunjungi: [0, 1, 3, 2],
          strukturBantu: { label: "Stack", isi: [] },
          urutanHasil: [0, 1, 3, 2],
        }),
        sorotan: ["2"],
        kodeTerkait: "Urutan akhir: [0, 1, 3, 2]",
        narasi:
          "Setelah simpul 3 selesai diproses tanpa tetangga baru, algoritma melakukan backtrack dengan mengambil simpul 2 dari Stack. Ketika simpul 2 selesai dicatat dan tidak ada tetangga tersisa, Stack menjadi kosong dan urutan [0, 1, 3, 2] terbentuk utuh.",
      },
    ],
    keadaanAwal: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 0, strukturBantu: { label: "Stack", isi: [0] } }),
    keadaanAkhir: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], { terkunjungi: [0, 1, 3, 2], urutanHasil: [0, 1, 3, 2] }),
    soalTahap1: {
      id: "UA-DFS-1",
      indikator: "I2",
      pertanyaan: "Ciri utama penelusuran DFS dibandingkan BFS adalah...",
      opsi: [
        {
          id: "a",
          teks: "Menelusuri satu cabang sedalam mungkin hingga tidak ada tetangga baru, lalu mundur (backtrack) ke percabangan sebelumnya",
          benar: true,
          alasan:
            "Benar. Penggunaan Stack (LIFO) membuat DFS selalu memprioritaskan tetangga dari simpul terbaru hingga cabang tersebut tuntas, baru kemudian mundur ke simpul sebelumnya yang masih menunggu.",
        },
        {
          id: "b",
          teks: "Selalu memeriksa seluruh tetangga lapisan pertama terlebih dahulu",
          alasan:
            "Kurang tepat. Pemeriksaan menyeluruh per lapisan jarak merupakan mekanisme BFS yang menggunakan Queue (FIFO), bukan DFS.",
        },
        {
          id: "c",
          teks: "Tidak membutuhkan penanda visited",
          alasan:
            "Kurang tepat. Baik DFS maupun BFS sama-sama memerlukan penanda visited[] untuk mencegah kunjungan berulang ketika graf memiliki siklus.",
        },
      ],
      petunjuk:
        "Ingat makna kata Depth (kedalaman) serta pengaruh struktur Stack terhadap urutan eksplorasi cabang.",
    },
    soalTahap2: {
      id: "UA-DFS-2",
      indikator: "I4",
      pertanyaan:
        "Pada graf dengan sisi (0-1), (0-2), dan (1-3), ketika simpul 0 di-pop lalu tetangganya di-push secara menurun, isi Stack (dari bawah ke puncak) adalah...",
      opsi: [
        {
          id: "a",
          teks: "[2, 1] (1 di puncak)",
          benar: true,
          alasan:
            "Benar. Perulangan menurun memeriksa indeks 3, lalu 2, lalu 1. Karena simpul 2 ditemukan lebih dahulu daripada 1, simpul 2 masuk ke dasar Stack dan simpul 1 diletakkan di atasnya agar keluar berikutnya.",
        },
        {
          id: "b",
          teks: "[1, 2] (2 di puncak)",
          alasan:
            "Kurang tepat. Susunan ini terjadi jika perulangan berjalan menaik (0 ke n - 1), yang akan menyebabkan simpul 2 berada di puncak dan diproses sebelum 1.",
        },
        {
          id: "c",
          teks: "[0, 1, 2]",
          alasan:
            "Kurang tepat. Simpul 0 sudah dikeluarkan melalui operasi pop sebelum tetangganya diperiksa dan dimasukkan ke Stack.",
        },
      ],
      petunjuk:
        "Telusuri indeks tetangga v mulai dari n - 1 turun ke 0, lalu perhatikan urutan masuknya ke Stack.",
    },
    soalTahap3I1: {
      id: "UA-DFS-3A",
      indikator: "I1",
      pertanyaan:
        "Urutan kunjungan DFS dari simpul 0 pada graf dengan sisi (0-1), (1-2), dan (0-3) adalah...",
      opsi: [
        {
          id: "a",
          teks: "[0, 1, 2, 3]",
          benar: true,
          alasan:
            "Benar. Dari 0, tetangga 3 dan 1 masuk Stack dengan 1 di puncak. Simpul 1 langsung mendorong tetangganya yaitu 2 ke atas 3 sehingga jalur 0 -> 1 -> 2 tuntas terlebih dahulu sebelum backtrack ke 3.",
        },
        {
          id: "b",
          teks: "[0, 1, 3, 2]",
          alasan:
            "Kurang tepat. Urutan ini memproses semua tetangga langsung dari 0 (yaitu 1 dan 3) sebelum masuk ke 2, sehingga merupakan urutan BFS, bukan DFS.",
        },
        {
          id: "c",
          teks: "[0, 2, 3, 1]",
          alasan:
            "Kurang tepat. Simpul 0 tidak memiliki sisi langsung ke simpul 2, sehingga simpul 2 hanya dapat dijangkau setelah melalui simpul 1.",
        },
      ],
      petunjuk:
        "Lacak jalur mendalam 0 -> 1 -> 2 terlebih dahulu sebelum mengambil simpul 3 dari Stack.",
    },
    soalTahap3I2: {
      id: "UA-DFS-3B",
      indikator: "I2",
      pertanyaan:
        "Apa yang harus dilakukan jika simpul u yang baru di-pop dari Stack ternyata sudah berstatus visited[u] == true?",
      opsi: [
        {
          id: "a",
          teks: "Lewati iterasi saat ini (continue) agar simpul tidak dicatat dua kali",
          benar: true,
          alasan:
            "Benar. Perintah continue mengabaikan salinan simpul u yang sudah pernah diproses sambil tetap melanjutkan perulangan while untuk memeriksa simpul lain yang masih tersisa di Stack.",
        },
        {
          id: "b",
          teks: "Hentikan seluruh perulangan (break)",
          alasan:
            "Kurang tepat. Menggunakan break akan langsung mengakhiri perulangan while meskipun masih ada simpul lain yang belum dikunjungi di dalam Stack.",
        },
        {
          id: "c",
          teks: "Tetap catat u ke dalam array hasil",
          alasan:
            "Kurang tepat. Mencatat ulang simpul yang sudah visited akan menghasilkan elemen duplikat pada array hasil serta memicu pemrosesan ulang tetangganya.",
        },
      ],
      petunjuk:
        "Bandingkan efek continue yang hanya melewati satu iterasi dengan break yang langsung keluar dari perulangan while.",
    },
    langkahIdentifikasi: [
      {
        id: "L1",
        teks: "Siapkan array boolean[] visited dan Stack kosong, lalu push simpul awal start ke Stack.",
      },
      {
        id: "L2",
        teks: "Selama Stack tidak kosong (top >= 0), pop simpul puncak u dan lewati jika visited[u] sudah bernilai true.",
      },
      {
        id: "L3",
        teks: "Tandai visited[u] = true dan simpan simpul u ke dalam array hasil.",
      },
      {
        id: "L4",
        teks: "Push semua tetangga v yang belum visited dari indeks n - 1 turun ke 0, lalu kembalikan array hasil setelah Stack kosong.",
      },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Ambil elemen paling bawah dari Stack.",
        alasan:
          "Kurang tepat. Stack bekerja dengan prinsip LIFO sehingga pengambilan elemen selalu dilakukan dari puncak (top); mengambil dari bagian bawah justru meniru perilaku Queue (FIFO) pada BFS.",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan alur sebab-akibat DFS iteratif: dorong start, ulangi pop selama Stack terisi, periksa status visited, catat simpul, lalu dorong tetangga secara menurun.",
    blokPseudocode: [
      { id: "P1", teks: "push(start)", indent: 0 },
      { id: "P2", teks: "SELAMA Stack tidak kosong LAKUKAN u <- pop()", indent: 0 },
      { id: "P3", teks: "JIKA visited[u] MAKA LANJUT; visited[u] <- true; catat(u)", indent: 1 },
      { id: "P4", teks: "UNTUK v = n-1 TURUN KE 0: JIKA adj[u][v] = 1 DAN !visited[v] MAKA push(v)", indent: 1 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "u <- dequeue()",
        alasan:
          "Kurang tepat. Operasi dequeue mengambil elemen dari depan Queue (FIFO) yang digunakan pada BFS untuk penelusuran melebar, sedangkan DFS membutuhkan pop() dari puncak Stack (LIFO).",
      },
    ],
    petunjukPseudocode:
      "Susun langkah sesuai alur eksekusi: inisialisasi push, perulangan pop selama Stack tidak kosong, pengecekan visited sebelum mencatat, lalu push tetangga menurun.",
    soalEvaluasiAlgoritma: {
      id: "UA-DFS-5",
      indikator: "I5",
      pertanyaan:
        "Apa dampaknya jika perintah continue; diganti menjadi break; pada kondisi if (visited[u]) dalam perulangan DFS iteratif?",
      opsi: [
        {
          id: "a",
          teks: "Penelusuran berhenti secara prematur sehingga simpul lain yang masih menunggu di Stack tidak pernah dikunjungi",
          benar: true,
          alasan:
            "Benar. Berbeda dengan continue yang hanya melompati satu iterasi untuk membuang salinan simpul u yang sudah visited, break langsung menghentikan seluruh perulangan while. Akibatnya, semua simpul belum terkunjungi yang masih tersimpan di bawahnya pada Stack langsung terabaikan.",
        },
        {
          id: "b",
          teks: "Tetap menyelesaikan kunjungan ke seluruh simpul",
          alasan:
            "Kurang tepat. Ketika graf memiliki lebih dari satu jalur menuju simpul yang sama, salinan simpul di Stack akan memicu if (visited[u]) lalu break langsung keluar dari while sebelum Stack kosong.",
        },
        {
          id: "c",
          teks: "Berubah menjadi algoritma BFS",
          alasan:
            "Kurang tepat. Mengganti continue dengan break tidak mengubah struktur bantu Stack menjadi Queue, melainkan memutus eksekusi penelusuran sebelum selesai.",
        },
      ],
      petunjuk:
        "Bandingkan perbedaan perilaku continue dan break di dalam perulangan while saat masih ada elemen tersisa di Stack.",
    },
    soalVariabelTipe: {
      id: "UA-DFS-6A",
      indikator: "I6",
      pertanyaan:
        "Tipe kembalian method dfs(int start) yang menyimpan urutan indeks simpul hasil penelusuran adalah...",
      opsi: [
        {
          id: "a",
          teks: "int[]",
          benar: true,
          alasan:
            "Benar. Karena setiap simpul direpresentasikan sebagai bilangan bulat (int) dan method harus mengembalikan seluruh urutan kunjungan dari awal hingga akhir, tipe kembalian yang sesuai adalah array int[].",
        },
        {
          id: "b",
          teks: "boolean",
          alasan:
            "Kurang tepat. Tipe boolean hanya mampu mengembalikan satu nilai benar atau salah (misalnya untuk memeriksa keterhubungan dua simpul), bukan daftar urutan simpul yang dikunjungi.",
        },
        {
          id: "c",
          teks: "char",
          alasan:
            "Kurang tepat. Tipe char hanya menyimpan satu karakter tunggal, padahal simpul pada implementasi ini direpresentasikan sebagai kumpulan indeks bertipe int.",
        },
      ],
      petunjuk:
        "Periksa signature method public int[] dfs(int start) serta variabel array hasil yang dikembalikan di akhir method.",
    },
    namaBerkasJava: "GraphDFS.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public int[] dfs(int start) {
  boolean[] visited = new boolean[n];
  int[] st = new int[n * n + 1];
  int[] hasil = new int[n];
  int top = -1, idx = 0;
  st[++top] = start;
  while ({{b:1}}) {
      int u = st[top--];
      if (visited[u]) continue;
      visited[u] = {{b:2}};
      hasil[idx++] = u;
      for (int v = n - 1; v >= 0; v--) {
          if (adj[u][v] == 1 && !visited[v]) {
              st[++top] = {{b:3}};
          }
      }
  }
  return hasil;
}`,
    isianJava: {
      "1": { jawaban: "top >= 0", petunjuk: "Syarat Stack belum kosong." },
      "2": { jawaban: "true", petunjuk: "Tandai simpul u sudah dikunjungi." },
      "3": { jawaban: "v", petunjuk: "Simpul tetangga yang dimasukkan ke Stack." },
    },
    solusiReferensiJava: `public int[] dfs(int start) {
  boolean[] visited = new boolean[n];
  int[] st = new int[n * n + 1];
  int[] hasil = new int[n];
  int top = -1, idx = 0;
  st[++top] = start;
  while (top >= 0) {
      int u = st[top--];
      if (visited[u]) continue;
      visited[u] = true;
      hasil[idx++] = u;
      for (int v = n - 1; v >= 0; v--) {
          if (adj[u][v] == 1 && !visited[v]) {
              st[++top] = v;
          }
      }
  }
  return hasil;
}`,
    kasusUjiJava: [
      { nama: "graf_bercabang", tag: "normal", ringkasanInput: "sisi (0-1),(0-2),(1-3), start=0", argumenEksekusi: { n: 4, sisi: [[0, 1], [0, 2], [1, 3]], start: 0 }, hasilDiharapkan: [0, 1, 3, 2] },
      { nama: "graf_berjalur", tag: "normal", ringkasanInput: "sisi (0-1),(1-2),(0-3), start=0", argumenEksekusi: { n: 4, sisi: [[0, 1], [1, 2], [0, 3]], start: 0 }, hasilDiharapkan: [0, 1, 2, 3] },
    ],
    evaluasiKodeSandbox: "dfs",
    soalUjiProgramI8: {
      id: "UA-DFS-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Pada graf dengan sisi (0-1), (0-2), dan (1-3), simpul terakhir yang tercatat pada array hasil dfs(0) adalah...",
      opsi: [
        {
          id: "a",
          teks: "2",
          benar: true,
          alasan:
            "Benar. Setelah simpul 0 diproses, simpul 2 masuk ke dasar Stack sedangkan simpul 1 berada di atasnya. Cabang 1 langsung mendorong 3 ke atas 2 sehingga 1 dan 3 diproses lebih dahulu; simpul 2 baru keluar paling akhir dengan urutan total [0, 1, 3, 2].",
        },
        {
          id: "b",
          teks: "3",
          alasan:
            "Kurang tepat. Simpul 3 masuk ke puncak Stack di atas 2 saat simpul 1 diproses, sehingga 3 dikeluarkan dan dicatat sebelum algoritma melakukan backtrack ke 2.",
        },
        {
          id: "c",
          teks: "1",
          alasan:
            "Kurang tepat. Simpul 1 merupakan tetangga terkecil dari 0 yang berada di puncak Stack sehingga langsung dicatat sebagai elemen kedua setelah 0.",
        },
      ],
      petunjuk:
        "Telusuri posisi simpul 2 di dasar Stack: simpul tersebut baru bisa diambil setelah seluruh cabang dari simpul 1 selesai ditelusuri.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-DFS-6D-I9",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan sintaks pada potongan kode DFS berikut:",
      kodeBaris: [
        "while (top >= 0) {",
        "    int u = st[top--];",
        "    if (visited[u]) continue;",
        "    visited[u] = true",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Pada baris 4, pernyataan assignment visited[u] = true tidak diakhiri tanda titik koma (;). Dalam tata bahasa Java, setiap pernyataan ekspresi wajib ditutup dengan titik koma agar kompiler dapat mengenali batas akhir instruksi sebelum membaca baris berikutnya; tanpa tanda ini, proses kompilasi gagal dengan pesan kesalahan sintaks sebelum program sempat dijalankan.",
      petunjuk:
        "Periksa kelengkapan tanda pemisah akhir pernyataan (;) pada setiap baris instruksi di dalam blok while.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-DFS-6D-I10",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan logika pada potongan kode DFS berikut:",
      kodeBaris: [
        "while (top >= 0) {",
        "    int u = st[top--];",
        "    if (visited[u]) break;",
        "    visited[u] = true;",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Pada baris 3, kondisi if (visited[u]) diikuti perintah break; alih-alih continue;. Karena pada DFS iteratif satu simpul dapat di-push ke Stack lebih dari sekali dari jalur berbeda sebelum diproses, kondisi visited[u] == true dapat terjadi di tengah penelusuran. Penggunaan break; langsung memaksa eksekusi keluar dari perulangan while sehingga simpul lain yang masih menunggu di Stack tidak pernah dikunjungi; perintah yang benar adalah continue; agar hanya salinan duplikat tersebut yang dilewati.",
      petunjuk:
        "Periksa perintah pengendali alur pada baris 3 dan analisis apa yang terjadi pada sisa isi Stack saat kondisi if terpenuhi.",
    },
  },
};
