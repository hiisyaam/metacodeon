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
    "Penelusuran graf sedalam mungkin menyusuri satu cabang sebelum mundur (backtrack), menggunakan Stack atau rekursi.",
  prasyaratDisarankan: ["Stack menggunakan Array"],
  jenisVisual: "graph",
  kerangkaKelasJava: `class GraphDFS {
  int n;
  int[][] adj;
  // Memakai Stack (LIFO) atau Rekursi + boolean[] visited
}`,
  pengantarMateri:
    "Berbeda dari BFS yang melebar, DFS langsung menelusuri satu jalur sedalam mungkin sampai mentok, baru mundur (backtrack) ke persimpangan sebelumnya. Struktur bantu utamanya adalah Stack (atau call stack rekursi).",
  operasiInti: [
    {
      kode: "OP-DFS-INIT",
      urutan: 1,
      nama: "Konsep DFS & Backtracking",
      signature: "public void initDfs(int start)",
      ringkasan: "Memahami perbedaan mendalam (DFS) vs melebar (BFS) serta peran Stack.",
      penjelasanKonsep:
        "DFS seperti menjelajahi labirin: pilih satu lorong dan terus masuk sampai jalan buntu, lalu mundur ke persimpangan terakhir untuk mencoba lorong lain. Karena yang terakhir disinggahi harus mundur paling dulu, DFS memakai Stack (LIFO).",
      poinPenting: [
        "DFS memakai Stack (LIFO) atau rekursi.",
        "Tetap butuh array boolean[] visited agar tidak terjebak siklus.",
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
          narasi: "Dari 0, DFS memilih tetangga terkecil (1) dan langsung menyelam ke cabangnya.",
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
          narasi: "Simpul 3 dikunjungi LEBIH DULU daripada 2. Setelah 3 mentok, baru backtrack ke 2.",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-I-1",
          indikator: "I2",
          pertanyaan: "Struktur data bantu apa yang dipakai algoritma Depth-First Search (DFS) iteratif?",
          opsi: [
            { id: "a", teks: "Stack (LIFO)", benar: true, alasan: "Benar! LIFO membuat cabang terdalam diproses paling dulu." },
            { id: "b", teks: "Queue (FIFO)", alasan: "Queue dipakai untuk BFS." },
            { id: "c", teks: "Priority Queue", alasan: "Bukan DFS dasar." },
          ],
          petunjuk: "Ingat perilaku backtrack dari simpul terbaru.",
        },
        {
          id: "DFS-I-2",
          indikator: "I4",
          pertanyaan: "Pada graf sisi (0-1), (0-2), (1-3) mulai dari 0 (urutan tetangga menaik), urutan kunjungan DFS adalah...",
          opsi: [
            { id: "a", teks: "0, 1, 3, 2", benar: true, alasan: "Tepat! Dari 0 ke 1, langsung dalam ke 3, lalu mundur ke 2." },
            { id: "b", teks: "0, 1, 2, 3", alasan: "Itu urutan BFS." },
            { id: "c", teks: "0, 2, 1, 3", alasan: "Dengan indeks menaik, 1 dikunjungi sebelum 2." },
          ],
          petunjuk: "Selami cabang 1 sampai habis sebelum pindah ke 2.",
        },
        {
          id: "DFS-I-3",
          indikator: "I5",
          pertanyaan: "Pada DFS iteratif memakai Stack, jika kita ingin tetangga berindeks KECIL diproses duluan (sama seperti rekursif), urutan push tetangga ke Stack sebaiknya...",
          opsi: [
            { id: "a", teks: "Dari indeks besar ke kecil (menurun), agar indeks kecil berada di puncak Stack", benar: true, alasan: "Tepat! Karena Stack bersifat LIFO." },
            { id: "b", teks: "Dari indeks kecil ke besar", alasan: "Indeks besar akan berada di puncak dan keluar duluan." },
            { id: "c", teks: "Acak", alasan: "Hasilnya jadi tidak konsisten." },
          ],
          petunjuk: "Elemen yang di-push terakhir akan di-pop pertama.",
        },
      ],
    },
    {
      kode: "OP-DFS-STACK",
      urutan: 2,
      nama: "DFS Iteratif dengan Stack",
      signature: "public int[] dfsStack(int start)",
      ringkasan: "Menelusuri graf memakai Stack eksplisit dengan push tetangga dari indeks besar ke kecil.",
      penjelasanKonsep:
        "Masukkan start ke Stack. Selama Stack tidak kosong, pop puncak u. Jika u belum visited, tandai visited[u] = true, catat u ke hasil, lalu push semua tetangga v dari n - 1 turun ke 0 yang belum visited.",
      poinPenting: [
        "Loop tetangga turun (for v = n - 1; v >= 0; v--) membuat urutan pop persis sama dengan DFS rekursif!",
        "Cek if (visited[u]) continue; saat pop karena sebuah simpul bisa masuk Stack dua kali sebelum diproses.",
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
          narasi: "Simpul 2 di-push dulu, baru 1, sehingga 1 berada di puncak Stack dan keluar berikutnya.",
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
          narasi: "Seluruh simpul selesai dikunjungi dengan urutan [0, 1, 3, 2].",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-ST-1",
          indikator: "I10",
          pertanyaan: "Mengapa DFS iteratif memeriksa if (visited[u]) continue; tepat setelah u di-pop dari Stack?",
          opsi: [
            { id: "a", teks: "Karena simpul u bisa saja sudah terlanjur di-push lebih dari sekali lewat jalur lain sebelum sempat diproses", benar: true, alasan: "Tepat! Pengecekan ini mencegah simpul tercatat ganda di hasil." },
            { id: "b", teks: "Untuk menghapus sisi graf", alasan: "Graf tidak diubah." },
            { id: "c", teks: "Agar loop berhenti lebih cepat sebelum semua simpul selesai", alasan: "Hanya melewati simpul yang sudah dikunjungi." },
          ],
          petunjuk: "Tanda visited pada versi iteratif ini baru diset saat pop.",
        },
        {
          id: "DFS-ST-2",
          indikator: "I4",
          pertanyaan: "Pada graf sisi (0-1), (1-2), (0-3) mulai dari 0, urutan hasil DFS adalah...",
          opsi: [
            { id: "a", teks: "0, 1, 2, 3", benar: true, alasan: "Benar! Dari 0 masuk 1, langsung dalam ke 2, lalu backtrack ke 3." },
            { id: "b", teks: "0, 1, 3, 2", alasan: "Itu urutan BFS." },
            { id: "c", teks: "0, 3, 1, 2", alasan: "Tetangga 1 lebih kecil dari 3." },
          ],
          petunjuk: "Ikuti jalur 0 -> 1 -> 2 dulu sampai buntu.",
        },
        {
          id: "DFS-ST-3",
          indikator: "I5",
          pertanyaan: "Jika loop tetangga pada DFS Stack ditulis naik (0 ke n-1), apa dampaknya?",
          opsi: [
            { id: "a", teks: "Tetap merupakan DFS yang valid, hanya saja cabang berindeks terbesar dikunjungi lebih dulu", benar: true, alasan: "Benar! Karena indeks terbesar ada di puncak Stack." },
            { id: "b", teks: "Berubah menjadi BFS", alasan: "Tetap DFS karena memakai Stack." },
            { id: "c", teks: "Menjadi infinite loop", alasan: "Tetap berhenti berkat visited." },
          ],
          petunjuk: "Ingat urutan LIFO Stack.",
        },
      ],
    },
    {
      kode: "OP-DFS-TRAVERSAL",
      urutan: 3,
      nama: "dfs(int start) Lengkap",
      signature: "public int[] dfs(int start)",
      ringkasan: "Menjalankan DFS lengkap dengan Stack dan mengembalikan urutan simpul yang dikunjungi.",
      penjelasanKonsep:
        "Dengan menggabungkan Stack berkapasitas cukup (mis. n * n atau daftar dinamis), boolean[] visited, dan loop tetangga menurun, dfs(start) aman untuk graf terhubung, bersiklus, maupun berarah.",
      poinPenting: [
        "Bandingkan: graf (0-1),(0-2),(1-3) -> BFS menghasilkan [0,1,2,3], sedangkan DFS menghasilkan [0,1,3,2].",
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
          narasi: "DFS selesai dengan urutan [0, 1, 3, 2].",
        },
      ],
      soalGrinding: [
        {
          id: "DFS-T-1",
          indikator: "I1",
          pertanyaan: "Perbedaan hasil dari graf (0-1), (0-2), (1-3) mulai dari 0 antara BFS dan DFS adalah...",
          opsi: [
            { id: "a", teks: "BFS: [0, 1, 2, 3], sedangkan DFS: [0, 1, 3, 2]", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Keduanya sama persis [0, 1, 2, 3]", alasan: "DFS mendahulukan anak dari 1 (yaitu 3) sebelum saudara 1 (yaitu 2)." },
            { id: "c", teks: "BFS: [0, 1, 3, 2], DFS: [0, 1, 2, 3]", alasan: "Terbalik!" },
          ],
          petunjuk: "BFS melebar, DFS menyelam.",
        },
        {
          id: "DFS-T-2",
          indikator: "I5",
          pertanyaan: "Kapan DFS lebih sering dipilih dibanding BFS?",
          opsi: [
            { id: "a", teks: "Deteksi siklus, topological sort, atau eksplorasi jalur labirin secara menyeluruh", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Mencari jarak sisi terpendek pada graf tak berbobot", alasan: "Jarak terpendek adalah keunggulan BFS." },
            { id: "c", teks: "Mengakses array berdasarkan indeks", alasan: "Tidak terkait graf." },
          ],
          petunjuk: "Ingat masalah yang membutuhkan penelusuran mendalam dan backtracking.",
        },
        {
          id: "DFS-T-3",
          indikator: "I2",
          pertanyaan: "Kapan perulangan while (top >= 0) pada DFS iteratif berhenti?",
          opsi: [
            { id: "a", teks: "Saat top == -1 (Stack sudah kosong)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Saat top == 0", alasan: "top == 0 artinya masih ada 1 simpul di Stack." },
            { id: "c", teks: "Setelah tepat 2 langkah", alasan: "Berjalan sampai seluruh cabang terjangkau habis." },
          ],
          petunjuk: "Ingat kondisi kosong pada ArrayStack.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Depth-First Search (dfs)",
    konteksKasus: "Penelusuran Labirin (DFS)",
    narasiKasus:
      "Graf 4 simpul memiliki sisi (0-1), (0-2), (1-3). Lengkapi method dfs(int start) memakai Stack agar menghasilkan urutan kunjungan mendalam [0, 1, 3, 2].",
    ringkasanKonsep:
      "Push start ke Stack; selama Stack tidak kosong, pop u, lewati jika sudah visited, tandai visited dan catat u, lalu push tetangga v dari n-1 turun ke 0.",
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
        narasi: "3 masuk ke puncak Stack di atas 2, sehingga 3 akan keluar sebelum 2.",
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
        narasi: "3 selesai, lalu mundur (pop) ke 2 hingga Stack kosong.",
      },
    ],
    keadaanAwal: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], { simpulAktif: 0, strukturBantu: { label: "Stack", isi: [0] } }),
    keadaanAkhir: buatGraph("dfs", 4, [[0, 1], [0, 2], [1, 3]], { terkunjungi: [0, 1, 3, 2], urutanHasil: [0, 1, 3, 2] }),
    soalTahap1: {
      id: "UA-DFS-1",
      indikator: "I2",
      pertanyaan: "Ciri utama penelusuran DFS dibandingkan BFS adalah...",
      opsi: [
        { id: "a", teks: "Menyelam menyusuri satu cabang sampai mentok dulu baru mundur (backtrack)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Selalu memeriksa semua tetangga lapis 1 dulu", alasan: "Itu ciri BFS." },
        { id: "c", teks: "Tidak membutuhkan penanda visited", alasan: "Tetap wajib memakai visited." },
      ],
      petunjuk: "Depth = kedalaman.",
    },
    soalTahap2: {
      id: "UA-DFS-2",
      indikator: "I4",
      pertanyaan: "Pada graf (0-1), (0-2), (1-3), ketika 0 di-pop dan tetangganya di-push menurun, isi Stack (dari bawah ke puncak) adalah...",
      opsi: [
        { id: "a", teks: "[2, 1] (1 di puncak)", benar: true, alasan: "Benar! 2 masuk dulu lalu 1 masuk di atasnya." },
        { id: "b", teks: "[1, 2] (2 di puncak)", alasan: "Kalau 2 di puncak, 2 akan keluar duluan." },
        { id: "c", teks: "[0, 1, 2]", alasan: "0 sudah di-pop." },
      ],
      petunjuk: "Loop v berjalan dari n-1 turun ke 0.",
    },
    soalTahap3I1: {
      id: "UA-DFS-3A",
      indikator: "I1",
      pertanyaan: "Urutan DFS dari 0 pada graf sisi (0-1), (1-2), (0-3) adalah...",
      opsi: [
        { id: "a", teks: "[0, 1, 2, 3]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[0, 1, 3, 2]", alasan: "Itu urutan BFS." },
        { id: "c", teks: "[0, 2, 3, 1]", alasan: "0 tidak langsung terhubung ke 2." },
      ],
      petunjuk: "0 -> 1 -> 2, lalu backtrack ke 3.",
    },
    soalTahap3I2: {
      id: "UA-DFS-3B",
      indikator: "I2",
      pertanyaan: "Apa yang harus dilakukan jika simpul u yang baru di-pop ternyata sudah berstatus visited[u] == true?",
      opsi: [
        { id: "a", teks: "Lewati (continue) agar tidak dicatat dua kali", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Hentikan seluruh program (break)", alasan: "Masih mungkin ada simpul lain di dalam Stack." },
        { id: "c", teks: "Tetap catat ke hasil", alasan: "Akan muncul simpul duplikat." },
      ],
      petunjuk: "Bedakan continue dan break.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Siapkan array visited dan Stack kosong, lalu push simpul awal start." },
      { id: "L2", teks: "Selama Stack tidak kosong, pop simpul puncak u; jika sudah visited lewati." },
      { id: "L3", teks: "Tandai visited[u] = true dan catat u ke hasil." },
      { id: "L4", teks: "Push semua tetangga v dari n-1 turun ke 0 yang belum visited, lalu kembalikan hasil." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Ambil elemen paling bawah dari Stack.", alasan: "Stack selalu mengambil dari puncak (top)." },
    ],
    petunjukIdentifikasi: "Push start -> loop pop -> cek visited -> catat -> push tetangga menurun.",
    blokPseudocode: [
      { id: "P1", teks: "push(start)", indent: 0 },
      { id: "P2", teks: "SELAMA Stack tidak kosong LAKUKAN u <- pop()", indent: 0 },
      { id: "P3", teks: "JIKA visited[u] MAKA LANJUT; visited[u] <- true; catat(u)", indent: 1 },
      { id: "P4", teks: "UNTUK v = n-1 TURUN KE 0: JIKA adj[u][v] = 1 DAN !visited[v] MAKA push(v)", indent: 1 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "u <- dequeue()", alasan: "dequeue adalah operasi Queue (BFS)." },
    ],
    petunjukPseudocode: "Perhatikan urutan pop, cek visited, lalu push tetangga menurun.",
    soalEvaluasiAlgoritma: {
      id: "UA-DFS-5",
      indikator: "I5",
      pertanyaan: "Apa yang terjadi jika kita memakai break; alih-alih continue; saat menemukan if (visited[u])?",
      opsi: [
        { id: "a", teks: "Penelusuran berhenti prematur dan simpul lain yang masih antre di Stack tidak pernah dikunjungi", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "Tetap menyelesaikan semua simpul", alasan: "break keluar dari seluruh loop while." },
        { id: "c", teks: "Berubah jadi BFS", alasan: "Tidak berubah jadi BFS, melainkan gagal tuntas." },
      ],
      petunjuk: "Ingat fungsi kata kunci break di dalam while.",
    },
    soalVariabelTipe: {
      id: "UA-DFS-6A",
      indikator: "I6",
      pertanyaan: "Tipe kembalian method dfs(int start) yang menyimpan urutan nomor simpul adalah...",
      opsi: [
        { id: "a", teks: "int[]", benar: true, alasan: "Benar!" },
        { id: "b", teks: "boolean", alasan: "Kita mengembalikan urutan seluruh simpul yang dikunjungi." },
        { id: "c", teks: "char", alasan: "Simpul direpresentasikan sebagai indeks int." },
      ],
      petunjuk: "Lihat signature public int[] dfs(int start).",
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
      pertanyaan: "Pada graf sisi (0-1), (0-2), (1-3), simpul terakhir yang keluar pada hasil dfs(0) adalah...",
      opsi: [
        { id: "a", teks: "2", benar: true, alasan: "Benar! Urutannya [0, 1, 3, 2]." },
        { id: "b", teks: "3", alasan: "3 keluar lebih dulu sebelum backtrack ke 2." },
        { id: "c", teks: "1", alasan: "1 keluar kedua." },
      ],
      petunjuk: "Ingat 2 menunggu di dasar Stack sampai cabang 1-3 selesai.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-DFS-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode DFS berikut:",
      kodeBaris: [
        "while (top >= 0) {",
        "    int u = st[top--];",
        "    if (visited[u]) continue;",
        "    visited[u] = true",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa tanda titik koma (;) setelah visited[u] = true.",
      petunjuk: "Cek akhir baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-DFS-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode DFS berikut:",
      kodeBaris: [
        "while (top >= 0) {",
        "    int u = st[top--];",
        "    if (visited[u]) break;",
        "    visited[u] = true;",
        "    hasil[idx++] = u;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 memakai break yang langsung menghentikan seluruh penelusuran; seharusnya continue.",
      petunjuk: "Cek perintah di baris 3.",
    },
  },
};
