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
    "Struktur data berbasis Complete Binary Tree yang menerapkan invarian Max-Heap (nilai setiap induk selalu lebih besar atau sama dengan nilai anaknya), sehingga elemen terbesar selalu berada di root dan operasi penyisipan maupun penghapusan tetap berjalan dalam O(log n) melalui mekanisme sift-up dan sift-down.",
  prasyaratDisarankan: ["Complete Binary Tree"],
  jenisVisual: "tree-array",
  kerangkaKelasJava: `class MaxHeap {
  int[] heap;
  int size;
  // Invarian Max-Heap: heap[parent(i)] >= heap[i]
}`,
  pengantarMateri:
    "Max-Heap memadukan susunan rapat Complete Binary Tree dengan aturan prioritas agar nilai terbesar selalu dapat diakses langsung di indeks 0 (heap[0]) tanpa memindai seluruh elemen. Karena semua simpul tersimpan berurutan di dalam array tanpa pointer, hubungan induk dan anak dihitung melalui rumus indeks sehingga penyisipan serta penghapusan puncak cukup memulihkan satu jalur vertikal dalam O(log n). Pelajari 3 operasi inti Max-Heap berikut secara berurutan, lalu selesaikan Uji Akhir 6 Tahapan untuk menguji penerapan logikanya dalam kode Java.",
  operasiInti: [
    {
      kode: "OP-HEAP-KONSEP",
      urutan: 1,
      nama: "Aturan Max-Heap",
      signature: "public boolean validParent(int p, int c)",
      ringkasan:
        "Menjaga invarian bentuk Complete Binary Tree dan invarian nilai bahwa setiap induk selalu lebih besar atau sama dengan kedua anaknya sehingga nilai maksimum otomatis terkunci di heap[0].",
      penjelasanKonsep:
        "Secara konseptual, Max-Heap harus memenuhi dua syarat sekaligus, yaitu berbentuk Complete Binary Tree agar semua level terisi rapat dari kiri ke kanan, serta memenuhi invarian nilai bahwa setiap induk selalu lebih besar atau sama dengan kedua anaknya. Karena susunan pohonnya rapat tanpa celah, seluruh simpul dapat dipetakan langsung ke array berurutan di memori sehingga induk di indeks i memiliki anak kiri di 2*i + 1 dan anak kanan di 2*i + 2 tanpa memerlukan referensi pointer. Berbeda dengan Binary Search Tree (BST) yang mewajibkan urutan anak kiri lebih kecil daripada induk dan anak kanan lebih besar untuk mendukung pencarian nilai acak, Max-Heap membebaskan urutan antarsaudara karena fokus utamanya ialah mengunci elemen maksimum di heap[0] agar operasi baca puncak (peek) berjalan dalam O(1). Pada implementasi Java, seluruh simpul cukup disimpan dalam array int[] heap bersama penanda jumlah elemen int size, dan apabila arah perbandingan invarian dibalik menjadi induk <= anak, struktur yang terbentuk berubah menjadi Min-Heap dengan nilai terkecil di root.",
      poinPenting: [
        "Invarian heap[parent(i)] >= heap[i] mengunci elemen terbesar di heap[0], sehingga operasi peek hanya memerlukan 1 akses indeks dalam O(1).",
        "Bentuk Complete Binary Tree memungkinkan penyimpanan pohon langsung di array tanpa celah dan tanpa pointer, dengan anak kiri di 2*i + 1, anak kanan di 2*i + 2, serta induk di (i - 1) / 2.",
        "Berbeda dengan BST, Max-Heap tidak mengharuskan anak kiri lebih kecil daripada anak kanan karena aturannya hanya berlaku secara vertikal antara induk dan anaknya.",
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
          narasi:
            "Setiap pasangan induk dan anak pada array [80, 45, 60, 20] memenuhi invarian Max-Heap: induk di indeks 0 (80) lebih besar daripada kedua anaknya di indeks 1 (45) dan indeks 2 (60), sedangkan induk di indeks 1 (45) lebih besar daripada anak kirinya di indeks 3 (20), sehingga nilai maksimum 80 pasti menempati root di heap[0].",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-K-1",
          indikator: "I2",
          pertanyaan: "Manakah array berikut yang merupakan Max-Heap valid?",
          opsi: [
            {
              id: "a",
              teks: "[50, 30, 40, 10, 20]",
              benar: true,
              alasan:
                "Benar. Induk di indeks 0 (50) lebih besar daripada kedua anaknya di indeks 1 (30) dan indeks 2 (40), lalu induk di indeks 1 (30) juga lebih besar daripada anaknya di indeks 3 (10) dan indeks 4 (20), sehingga invarian Max-Heap terpenuhi di seluruh array.",
            },
            {
              id: "b",
              teks: "[50, 60, 40, 10]",
              alasan:
                "Tidak valid sebagai Max-Heap karena induk di indeks 0 bernilai 50, sedangkan anak kirinya di indeks 1 bernilai 60. Karena 50 < 60, elemen terbesar tidak berada di root dan invarian induk >= anak dilanggar.",
            },
            {
              id: "c",
              teks: "[10, 20, 30, 40]",
              alasan:
                "Array ini memenuhi aturan Min-Heap (setiap induk <= anaknya sehingga nilai terkecil 10 berada di root), bukan Max-Heap yang mewajibkan setiap induk >= anaknya.",
            },
          ],
          petunjuk:
            "Uji setiap elemen di indeks i terhadap anak kirinya di indeks 2*i + 1 dan anak kanannya di indeks 2*i + 2 untuk memastikan nilai induk selalu >= anaknya.",
        },
        {
          id: "HEAP-K-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu untuk melihat (peek) nilai terbesar pada Max-Heap?",
          opsi: [
            {
              id: "a",
              teks: "O(1) karena langsung membaca heap[0]",
              benar: true,
              alasan:
                "Tepat. Invarian Max-Heap menjamin elemen terbesar selalu berada di indeks 0, sehingga program Java cukup mengakses heap[0] secara langsung dalam waktu konstan O(1) berapa pun jumlah elemennya.",
            },
            {
              id: "b",
              teks: "O(n)",
              alasan:
                "Kompleksitas O(n) terjadi pada array tak terurut yang mengharuskan pemindaian seluruh elemen satu per satu. Pada Max-Heap, nilai maksimum sudah terkunci di root sehingga pemindaian menyeluruh tidak diperlukan.",
            },
            {
              id: "c",
              teks: "O(log n)",
              alasan:
                "Kompleksitas O(log n) berlaku untuk operasi pengubahan struktur seperti insert() dan removeMax() karena harus menelusuri jalur setinggi pohon. Sebaliknya, operasi peek hanya membaca heap[0] tanpa memindahkan simpul.",
            },
          ],
          petunjuk:
            "Ingat posisi tetap nilai terbesar pada Max-Heap dan jumlah akses indeks array yang diperlukan untuk membacanya.",
        },
        {
          id: "HEAP-K-3",
          indikator: "I1",
          pertanyaan: "Pada Max-Heap [70, 50, 65, 10], apakah anak kiri (50) wajib lebih kecil daripada anak kanan (65)?",
          opsi: [
            {
              id: "a",
              teks: "Tidak wajib, yang terpenting keduanya <= parent (70)",
              benar: true,
              alasan:
                "Benar. Max-Heap hanya membatasi hubungan vertikal antara induk dan anaknya (70 >= 50 dan 70 >= 65), sedangkan urutan horizontal antarsaudara bersifat bebas. Aturan keterurutan sisi kiri terhadap sisi kanan merupakan ciri BST, bukan Heap.",
            },
            {
              id: "b",
              teks: "Ya, wajib selalu lebih kecil",
              alasan:
                "Pernyataan ini keliru karena menyamakan aturan Max-Heap dengan BST. Pada Max-Heap, susunan [70, 65, 50, 10] tetap valid selama kedua anak tidak melebihi nilai induknya.",
            },
            {
              id: "c",
              teks: "Ya, wajib selalu lebih besar",
              alasan:
                "Pernyataan ini keliru karena Max-Heap tidak mewajibkan anak kiri lebih besar daripada anak kanan. Posisi saudara kiri dan kanan boleh bertukar selama keduanya tetap <= induk.",
            },
          ],
          petunjuk:
            "Bandingkan aturan keterurutan horizontal pada BST dengan aturan keterurutan vertikal pada Max-Heap.",
        },
      ],
    },
    {
      kode: "OP-HEAP-INSERT",
      urutan: 2,
      nama: "insert(int nilai) + sift-up",
      signature: "public void insert(int nilai)",
      ringkasan:
        "Menempatkan elemen baru di indeks terakhir (heap[size]) untuk mempertahankan bentuk Complete Binary Tree, lalu menaikkannya melalui sift-up hingga invarian Max-Heap kembali terpenuhi.",
      penjelasanKonsep:
        "Ketika elemen baru ditambahkan ke Max-Heap, elemen tersebut harus diletakkan terlebih dahulu di slot kosong paling akhir (heap[size]) agar bentuk Complete Binary Tree tidak berlubang di tengah. Penempatan di posisi daun itu berpotensi melanggar invarian nilai apabila elemen baru lebih besar daripada induknya, sehingga diperlukan mekanisme sift-up (reheapification upward) untuk memulihkan struktur dari bawah ke atas. Pada tingkat indeks array, posisi aktif i dibandingkan dengan induknya pada p = (i - 1) / 2; selama i > 0 dan heap[i] > heap[p], kedua elemen ditukar lalu i diperbarui menjadi p agar penelusuran berlanjut naik ke leluhur berikutnya. Dalam kode Java, proses ini dijalankan dengan perulangan while (i > 0) dan segera berhenti lewat break saat heap[i] <= heap[p], sehingga dibanding mengurutkan ulang seluruh array dalam O(n^2) atau O(n log n), penyisipan hanya menyentuh satu jalur vertikal setinggi pohon dengan kompleksitas waktu terburuk O(log n).",
      poinPenting: [
        "Menyimpan nilai baru di heap[size] lalu menaikkan size++ menjaga agar array tetap terisi rapat sesuai syarat Complete Binary Tree.",
        "Perulangan sift-up berjalan selama i > 0 dan heap[i] > heap[(i - 1) / 2], lalu menukar kedua elemen dan memindahkan indeks aktif ke i = p.",
        "Karena setiap pertukaran selalu naik satu level menuju root, jumlah langkah terburuk sebanding dengan tinggi pohon, yaitu O(log n).",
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
          narasi:
            "Nilai 60 ditempatkan di indeks 4 (heap[size]) agar pohon tetap lengkap tanpa celah. Induk dari indeks 4 berada di p = (4 - 1) / 2 = 1 bernilai 30; karena 60 > 30 melanggar invarian Max-Heap, elemen di indeks 4 dan indeks 1 harus ditukar.",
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
          narasi:
            "Setelah bertukar, 60 naik ke indeks 1 sehingga indeks aktif i diperbarui menjadi 1 dengan induk baru di p = (1 - 1) / 2 = 0 bernilai 50. Karena 60 > 50, invarian masih dilanggar sehingga 60 kembali ditukar naik ke posisi root.",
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
          narasi:
            "Kini 60 menempati indeks 0 (i == 0), sehingga kondisi while (i > 0) tidak lagi terpenuhi dan sift-up berhenti. Seluruh pasangan induk dan anak pada [60, 50, 40, 10, 30] kembali memenuhi sifat Max-Heap.",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-IN-1",
          indikator: "I4",
          pertanyaan: "Pada Max-Heap [50, 30, 40, 10], setelah insert(60), urutan array akhirnya adalah...",
          opsi: [
            {
              id: "a",
              teks: "[60, 50, 40, 10, 30]",
              benar: true,
              alasan:
                "Benar. Nilai 60 masuk di indeks 4 lalu bertukar dengan induknya 30 di indeks 1, kemudian 60 di indeks 1 kembali bertukar dengan root 50 di indeks 0, sehingga 50 turun ke indeks 1 dan 30 menempati indeks 4.",
            },
            {
              id: "b",
              teks: "[50, 30, 40, 10, 60]",
              alasan:
                "Array ini baru mencerminkan penempatan awal di heap[4] sebelum sift-up dijalankan. Karena 60 > 30, invarian Max-Heap masih terlanggar.",
            },
            {
              id: "c",
              teks: "[60, 30, 40, 10, 50]",
              alasan:
                "Urutan ini keliru karena melompati induk langsung di indeks 1. Pada sift-up, 60 harus bertukar bertahap sepanjang jalur induknya (indeks 4 ke 1, lalu 1 ke 0), bukan langsung bertukar dengan root 50.",
            },
          ],
          petunjuk:
            "Lacak dua pertukaran bertahap dari indeks 4 ke induknya di indeks 1, lalu bandingkan kembali dengan induknya di indeks 0.",
        },
        {
          id: "HEAP-IN-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu terburuk insert() pada Max-Heap berisi n elemen?",
          opsi: [
            {
              id: "a",
              teks: "O(log n)",
              benar: true,
              alasan:
                "Tepat. Pada kasus terburuk saat nilai baru menjadi yang terbesar, sift-up menelusuri satu jalur vertikal dari daun ke root setinggi Complete Binary Tree, yaitu paling banyak sebanding dengan log2(n) pertukaran.",
            },
            {
              id: "b",
              teks: "O(n^2)",
              alasan:
                "Kompleksitas O(n^2) terjadi apabila seluruh array diurutkan ulang memakai algoritma seperti Bubble Sort. Max-Heap menghindari biaya tersebut karena subpohon lain sudah valid dan tidak perlu diubah.",
            },
            {
              id: "c",
              teks: "O(n)",
              alasan:
                "Operasi insert() tidak memindai semua n simpul seperti pencarian linear. Setiap iterasi sift-up memperkecil indeks sekitar setengahnya melalui p = (i - 1) / 2 sehingga jumlah langkah tumbuh logaritmik.",
            },
          ],
          petunjuk:
            "Hubungkan jumlah maksimum pertukaran sift-up dengan tinggi Complete Binary Tree yang berisi n simpul.",
        },
        {
          id: "HEAP-IN-3",
          indikator: "I2",
          pertanyaan: "Kapan proses sift-up pada Max-Heap berhenti?",
          opsi: [
            {
              id: "a",
              teks: "Saat i == 0 (mencapai root) atau heap[i] <= heap[parent]",
              benar: true,
              alasan:
                "Benar. Jika i == 0, elemen sudah berada di puncak dan tidak memiliki induk lagi; sedangkan jika heap[i] <= heap[parent], posisi elemen sudah memenuhi invarian Max-Heap sehingga cabang else mengeksekusi break.",
            },
            {
              id: "b",
              teks: "Saat heap[i] > heap[parent]",
              alasan:
                "Kondisi heap[i] > heap[parent] justru menandakan invarian Max-Heap sedang dilanggar, sehingga program harus menukar kedua elemen dan melanjutkan pemeriksaan ke atas.",
            },
            {
              id: "c",
              teks: "Setelah selalu tepat 1 kali tukar",
              alasan:
                "Jumlah pertukaran bergantung pada nilai yang disisipkan: bisa 0 kali jika nilai baru sudah <= induknya, atau beberapa kali hingga mencapai root jika nilainya lebih besar daripada seluruh leluhurnya.",
            },
          ],
          petunjuk:
            "Perhatikan kondisi batas perulangan while (i > 0) dan kapan pernyataan break pada cabang else dijalankan.",
        },
      ],
    },
    {
      kode: "OP-HEAP-REMOVE-TOP",
      urutan: 3,
      nama: "removeMax() + sift-down",
      signature: "public int removeMax()",
      ringkasan:
        "Mengambil nilai maksimum di heap[0], memindahkan elemen terakhir heap[size - 1] ke root untuk menjaga struktur lengkap, lalu menurunkannya melalui sift-down dengan menukar ke anak terbesar.",
      penjelasanKonsep:
        "Penghapusan pada Max-Heap selalu mengambil elemen di heap[0] karena nilai terbesar tersimpan di root, tetapi mengosongkan indeks 0 secara langsung akan merusak bentuk Complete Binary Tree dan meninggalkan lubang di array. Untuk menjaga susunan array tetap rapat, elemen paling akhir heap[size - 1] dipindahkan mengisi heap[0] lalu nilai size dikurangi satu (size--), meskipun nilai pengganti tersebut umumnya terlalu kecil untuk menjadi root. Pemulihan invarian dilakukan dari atas ke bawah lewat sift-down dengan membandingkan induk di indeks i terhadap anak kiri (2*i + 1) dan anak kanan (2*i + 2), lalu menukarnya dengan anak yang bernilai paling besar agar induk baru pasti lebih besar atau sama dengan kedua cabangnya sekaligus. Jika induk ditukar dengan anak yang lebih kecil, invarian terhadap saudara yang lebih besar akan langsung rusak; oleh karena itu implementasi Java selalu memilih indeks anak terbesar sebelum menukar dan meneruskan penurunan hingga induk >= kedua anak atau mencapai daun dalam waktu O(log n).",
      poinPenting: [
        "Memindahkan heap[size - 1] ke heap[0] lalu menjalankan size-- mempertahankan bentuk Complete Binary Tree tanpa menggeser seluruh isi array.",
        "Pada sift-down, induk wajib ditukar dengan anak terbesar agar nilai yang naik ke posisi induk sekaligus lebih besar atau sama dengan anak lainnya.",
        "Jalur penurunan paling jauh bergerak dari root ke simpul daun setinggi pohon, sehingga kompleksitas waktu terburuk removeMax() ialah O(log n).",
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
          narasi:
            "Setelah nilai maksimum 60 diambil, elemen terakhir 30 dipindahkan ke indeks 0 agar array tetap rapat tanpa lubang. Kedua anak dari indeks 0 adalah 50 (indeks 1) dan 40 (indeks 2); karena 50 merupakan anak terbesar dan 30 < 50, posisi 30 ditukar dengan 50.",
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
          narasi:
            "Setelah 50 naik ke indeks 0, nilai 30 berada di indeks 1 dan dibandingkan dengan anak kirinya di indeks 3 yang bernilai 10. Karena 30 >= 10, invarian Max-Heap telah pulih sehingga sift-down berhenti dengan 50 sebagai root baru.",
        },
      ],
      soalGrinding: [
        {
          id: "HEAP-RM-1",
          indikator: "I10",
          pertanyaan: "Pada sift-down Max-Heap, jika induk bernilai 30 memiliki anak kiri 40 dan anak kanan 50, dengan siapa 30 harus bertukar?",
          opsi: [
            {
              id: "a",
              teks: "50 (anak terbesar), agar 50 >= 40 tetap memenuhi Max-Heap",
              benar: true,
              alasan:
                "Tepat. Memilih anak terbesar (50) membuat induk baru lebih besar daripada 30 maupun 40 sekaligus. Sebaliknya, jika 30 ditukar dengan 40, induk baru bernilai 40 justru lebih kecil daripada anak kanannya (50) sehingga invarian tetap rusak.",
            },
            {
              id: "b",
              teks: "40 (selalu anak kiri)",
              alasan:
                "Selalu menukar dengan anak kiri melanggar invarian Max-Heap ketika anak kanan lebih besar. Jika 40 naik menjadi induk, syarat 40 >= 50 tidak terpenuhi.",
            },
            {
              id: "c",
              teks: "Tidak perlu bertukar",
              alasan:
                "Menghentikan proses saat 30 masih berada di atas 40 dan 50 membiarkan invarian Max-Heap rusak karena nilai induk lebih kecil daripada kedua anaknya.",
            },
          ],
          petunjuk:
            "Bandingkan dampak pada hubungan induk dan kedua anaknya jika 40 yang naik ke atas dibandingkan jika 50 yang naik ke atas.",
        },
        {
          id: "HEAP-RM-2",
          indikator: "I3",
          pertanyaan: "Elemen manakah yang dipindahkan ke posisi root (indeks 0) sesaat setelah nilai maksimum diambil?",
          opsi: [
            {
              id: "a",
              teks: "Elemen terakhir (heap[size - 1]) agar bentuk Complete Binary Tree tetap terjaga",
              benar: true,
              alasan:
                "Benar. Mengambil elemen paling ujung di indeks size - 1 lalu menurunkan size-- membuat array menyusut dari belakang tanpa menciptakan celah di tengah, sehingga bentuk Complete Binary Tree langsung terjaga sebelum sift-down berjalan.",
            },
            {
              id: "b",
              teks: "Angka 0",
              alasan:
                "Memasukkan angka 0 menambahkan nilai palsu yang tidak berasal dari data heap serta tidak mengurangi jumlah elemen valid.",
            },
            {
              id: "c",
              teks: "Anak kiri langsung",
              alasan:
                "Langsung menarik anak kiri ke root tanpa penataan dari ujung belakang berisiko meninggalkan lubang di posisi anak tersebut dan merusak sifat Complete Binary Tree.",
            },
          ],
          petunjuk:
            "Pikirkan cara menghapus satu elemen dari array Complete Binary Tree tanpa meninggalkan celah kosong di tengah indeks.",
        },
        {
          id: "HEAP-RM-3",
          indikator: "I4",
          pertanyaan: "Dari Max-Heap [60, 50, 40, 10, 30], setelah removeMax() dijalankan 1 kali, root barunya adalah...",
          opsi: [
            {
              id: "a",
              teks: "50",
              benar: true,
              alasan:
                "Benar. Setelah 60 dikeluarkan dan elemen terakhir 30 dipindahkan ke indeks 0, nilai 30 dibandingkan dengan kedua anaknya (50 dan 40) lalu bertukar dengan anak terbesar 50 sehingga 50 menempati root.",
            },
            {
              id: "b",
              teks: "40",
              alasan:
                "Meskipun 40 lebih besar daripada 30, 40 masih lebih kecil daripada saudaranya 50. Pada sift-down, 50 harus naik ke root agar 50 >= 40 tetap terpenuhi.",
            },
            {
              id: "c",
              teks: "30",
              alasan:
                "Nilai 30 memang ditempatkan sementara di indeks 0 untuk mengisi kekosongan root, tetapi karena 30 < 50, proses sift-down menurunkannya ke indeks 1.",
            },
          ],
          petunjuk:
            "Simulasikan pemindahan 30 ke indeks 0, lalu pilih anak terbesar antara 50 dan 40 untuk ditukar dengannya.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip dan Sift-Up pada Max-Heap",
    konteksKasus: "Papan Skor Tertinggi (Max-Heap)",
    narasiKasus:
      "Sebuah sistem papan skor menyimpan data dalam Max-Heap [50, 30, 40, 10] (size = 4) agar skor tertinggi selalu dapat dibaca dalam O(1) di heap[0]. Ketika skor baru 60 masuk, elemen tersebut harus disisipkan di akhir array agar bentuk Complete Binary Tree tetap terjaga, lalu dipulihkan ke posisi yang tepat. Lengkapi method insert(int nilai) pada Java untuk menyimpan nilai baru di heap[size] dan menjalankan sift-up sampai invarian Max-Heap kembali terpenuhi.",
    ringkasanKonsep:
      "Tempatkan nilai baru di heap[size] dan naikkan size++ agar struktur Complete Binary Tree tetap rapat, lalu ulangi perbandingan dengan induk p = (i - 1) / 2 selama i > 0: tukar dan perbarui i = p apabila heap[i] > heap[p], atau hentikan perulangan saat invarian sudah terpenuhi.",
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
        narasi:
          "Nilai baru 60 disimpan di indeks 4 (heap[size]) lalu size bertambah menjadi 5 agar susunan array tetap lengkap tanpa celah sebelum pengecekan ke atas dimulai.",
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
        narasi:
          "Melalui perulangan sift-up, 60 bertukar dengan induknya 30 di indeks 1 lalu bertukar lagi dengan 50 di indeks 0 hingga mencapai root (i == 0), menghasilkan Max-Heap valid [60, 50, 40, 10, 30].",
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
      pertanyaan: "Syarat terjadinya pertukaran (swap) pada sift-up Max-Heap adalah...",
      opsi: [
        {
          id: "a",
          teks: "i > 0 dan heap[i] > heap[(i - 1) / 2]",
          benar: true,
          alasan:
            "Benar. Syarat i > 0 memastikan elemen belum mencapai root sehingga masih memiliki induk di (i - 1) / 2, sementara heap[i] > heap[(i - 1) / 2] menandakan invarian Max-Heap sedang dilanggar sehingga pertukaran ke atas wajib dilakukan.",
        },
        {
          id: "b",
          teks: "heap[i] < heap[(i - 1) / 2]",
          alasan:
            "Tanda kurang dari (<) menaikkan nilai yang lebih kecil ke atas, yang merupakan syarat sift-up pada Min-Heap. Jika dipakai pada Max-Heap, nilai kecil justru bergeser ke root dan merusak invarian.",
        },
        {
          id: "c",
          teks: "Selalu tukar sampai indeks terakhir",
          alasan:
            "Sift-up bergerak dari posisi penyisipan di akhir array naik menuju indeks 0 (root), bukan menuju indeks terakhir, dan harus segera berhenti ketika induk sudah >= anak.",
        },
      ],
      petunjuk:
        "Pastikan elemen masih memiliki induk (belum di root) dan nilai anak melanggar aturan Max-Heap terhadap induknya.",
    },
    soalTahap2: {
      id: "UA-HEAP-2",
      indikator: "I4",
      pertanyaan: "Pada Max-Heap [80, 45, 60, 20], jika kita memanggil insert(55), berapa kali pertukaran (swap) yang terjadi?",
      opsi: [
        {
          id: "a",
          teks: "1 kali (55 bertukar dengan 45, lalu berhenti karena 55 <= 80)",
          benar: true,
          alasan:
            "Tepat. Nilai 55 masuk di indeks 4 dengan induk 45 di indeks 1; karena 55 > 45, terjadi 1 kali pertukaran sehingga 55 naik ke indeks 1. Pada iterasi berikutnya, 55 dibandingkan dengan root 80 di indeks 0 dan berhenti karena 55 <= 80.",
        },
        {
          id: "b",
          teks: "2 kali sampai root",
          alasan:
            "Pertukaran kedua tidak terjadi karena setelah 55 berada di indeks 1, induknya di indeks 0 bernilai 80. Karena 55 <= 80, invarian Max-Heap sudah terpenuhi sehingga perulangan keluar lewat break.",
        },
        {
          id: "c",
          teks: "0 kali",
          alasan:
            "Nilai 55 disisipkan di indeks 4 yang induknya berada di indeks (4 - 1) / 2 = 1 bernilai 45. Karena 55 > 45 melanggar invarian Max-Heap, minimal 1 pertukaran harus terjadi.",
        },
      ],
      petunjuk:
        "Tentukan induk dari indeks 4 menggunakan (i - 1) / 2, lalu lacak pergerakan 55 sampai syarat pertukaran tidak lagi terpenuhi.",
    },
    soalTahap3I1: {
      id: "UA-HEAP-3A",
      indikator: "I1",
      pertanyaan: "Hasil akhir array setelah insert(60) pada Max-Heap [50, 30, 40, 10] adalah...",
      opsi: [
        {
          id: "a",
          teks: "[60, 50, 40, 10, 30]",
          benar: true,
          alasan:
            "Benar. Nilai 60 masuk di indeks 4 lalu bertukar dengan 30 di indeks 1 menjadi [50, 60, 40, 10, 30], kemudian bertukar dengan 50 di indeks 0 sehingga array akhir menjadi [60, 50, 40, 10, 30].",
        },
        {
          id: "b",
          teks: "[60, 30, 40, 10, 50]",
          alasan:
            "Susunan ini terjadi apabila 60 langsung ditukar dengan root 50 tanpa melalui induknya di indeks 1. Akibatnya, 50 berada di bawah 30 (30 < 50) sehingga invarian Max-Heap rusak.",
        },
        {
          id: "c",
          teks: "[50, 30, 40, 10, 60]",
          alasan:
            "Array ini belum menjalani proses sift-up sehingga 60 masih tertinggal di indeks 4 di bawah induknya yang lebih kecil (30).",
        },
      ],
      petunjuk:
        "Ikuti dua pertukaran berurutan: indeks 4 dengan indeks 1, lalu indeks 1 dengan indeks 0.",
    },
    soalTahap3I2: {
      id: "UA-HEAP-3B",
      indikator: "I2",
      pertanyaan: "Jika insert(25) dipanggil pada Max-Heap [80, 45, 60, 20], apakah terjadi pertukaran (swap)?",
      opsi: [
        {
          id: "a",
          teks: "Tidak, karena 25 <= parent-nya (45)",
          benar: true,
          alasan:
            "Benar. Nilai 25 ditempatkan di indeks 4 yang induknya adalah heap[(4 - 1) / 2] = heap[1] = 45. Karena 25 <= 45 sudah memenuhi invarian Max-Heap, cabang else langsung menjalankan break tanpa pertukaran.",
        },
        {
          id: "b",
          teks: "Ya, 25 bertukar dengan 20",
          alasan:
            "Elemen 20 berada di indeks 3 dan merupakan saudara kiri dari indeks 4 (sama-sama anak dari indeks 1), bukan induknya. Sift-up tidak membandingkan atau menukar antarsaudara.",
        },
        {
          id: "c",
          teks: "Ya, 25 bertukar dengan 80",
          alasan:
            "Selain 80 bukan induk langsung dari indeks 4, nilai 25 juga lebih kecil daripada 80 sehingga tidak ada pelanggaran invarian yang memicu pertukaran.",
        },
      ],
      petunjuk:
        "Hitung indeks induk dari posisi baru (indeks 4), lalu bandingkan 25 dengan elemen di indeks induk tersebut.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Simpan posisi indeks baru i = size, tempatkan nilai pada heap[size], lalu naikkan jumlah elemen dengan size++." },
      { id: "L2", teks: "Selama i > 0, hitung indeks induk dengan rumus p = (i - 1) / 2." },
      { id: "L3", teks: "Jika heap[i] > heap[p], tukar kedua elemen tersebut dan perbarui indeks aktif menjadi i = p." },
      { id: "L4", teks: "Jika heap[i] <= heap[p], hentikan perulangan karena invarian Max-Heap sudah terpenuhi." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Urutkan seluruh array dengan Bubble Sort setelah menyisipkan elemen baru.",
        alasan:
          "Bubble Sort membutuhkan waktu O(n^2) karena membandingkan pasangan elemen di seluruh array yang sebagian besar sudah valid. Sebaliknya, sift-up memanfaatkan struktur Complete Binary Tree untuk memperbaiki satu jalur vertikal saja dalam O(log n).",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan mulai dari penempatan elemen baru di indeks terakhir, lalu perulangan naik untuk menghitung induk, menukar jika invarian terlanggar, dan berhenti saat posisi sudah tepat.",
    blokPseudocode: [
      { id: "P1", teks: "i <- size; heap[size] <- nilai; size <- size + 1", indent: 0 },
      { id: "P2", teks: "SELAMA i > 0 LAKUKAN", indent: 0 },
      { id: "P3", teks: "p <- (i - 1) / 2", indent: 1 },
      { id: "P4", teks: "JIKA heap[i] > heap[p] MAKA tukar(heap[i], heap[p]); i <- p SELAIN ITU BERHENTI", indent: 1 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "i <- 2 * i + 1",
        alasan:
          "Rumus 2 * i + 1 menggerakkan indeks turun menuju anak kiri, yaitu pola gerak sift-down pada removeMax(). Untuk insert(), arah pemulihan harus naik menuju induk dengan rumus p = (i - 1) / 2.",
      },
    ],
    petunjukPseudocode:
      "Awali dengan inisialisasi i dan penambahan size, lalu susun perulangan untuk menghitung p, membandingkan heap[i] dengan heap[p], serta menukar sekaligus memperbarui indeks ke p.",
    soalEvaluasiAlgoritma: {
      id: "UA-HEAP-5",
      indikator: "I5",
      pertanyaan: "Apa yang terjadi jika kita lupa menulis i = p; setelah menukar heap[i] dan heap[p]?",
      opsi: [
        {
          id: "a",
          teks: "Nilai baru berhenti naik setelah 1 kali tukar dan tidak diperiksa lagi terhadap leluhurnya",
          benar: true,
          alasan:
            "Tepat. Berbeda dengan kode yang benar ketika i = p memindahkan fokus pemeriksaan ke posisi baru elemen (indeks 1), menghilangkan i = p membuat indeks i tertahan di indeks 4 yang kini berisi 30. Pada iterasi berikutnya, program membandingkan heap[4] (30) dengan heap[1] (60), mendapati 30 <= 60, lalu berhenti lewat break sehingga 60 terjebak di indeks 1 di bawah root 50 dan invarian Max-Heap rusak.",
        },
        {
          id: "b",
          teks: "Tetap naik sampai root",
          alasan:
            "Elemen tidak dapat terus naik karena variabel i tidak pernah diperbarui ke indeks induk p. Tanpa pembaruan i = p, iterasi berikutnya masih memeriksa indeks lama yang kini menyimpan nilai induk sebelumnya.",
        },
        {
          id: "c",
          teks: "Terjadi error kompilasi",
          alasan:
            "Menghilangkan pernyataan i = p tetap valid secara sintaks Java sehingga program berhasil dikompilasi. Masalah ini merupakan kesalahan logika yang baru tampak saat hasil array melanggar invarian Max-Heap.",
        },
      ],
      petunjuk:
        "Bandingkan alur eksekusi ketika i bergeser ke p dengan kondisi ketika i tetap bertahan di indeks 4 pada iterasi berikutnya.",
    },
    soalVariabelTipe: {
      id: "UA-HEAP-6A",
      indikator: "I6",
      pertanyaan: "Tipe variabel sementara tmp saat menukar heap[i] dan heap[p] adalah...",
      opsi: [
        {
          id: "a",
          teks: "int",
          benar: true,
          alasan:
            "Benar. Karena elemen array heap dideklarasikan sebagai int[], variabel sementara tmp yang menyalin nilai heap[i] sebelum ditimpa harus bertipe int agar tidak terjadi ketidakcocokan tipe data saat kompilasi.",
        },
        {
          id: "b",
          teks: "String",
          alasan:
            "Array heap menyimpan bilangan bulat (int), bukan teks (String). Menyimpan elemen int langsung ke variabel String akan menimbulkan galat ketidakcocokan tipe data pada Java.",
        },
        {
          id: "c",
          teks: "boolean",
          alasan:
            "Tipe boolean hanya menyimpan nilai benar atau salah (true/false), sehingga tidak dapat menampung nilai bilangan bulat dari heap[i].",
        },
      ],
      petunjuk:
        "Sesuaikan tipe data variabel sementara tmp dengan tipe elemen yang disimpan di dalam array heap[].",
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
      pertanyaan: "Pada Max-Heap kosong, setelah insert(10), insert(30), dan insert(20) dipanggil berurutan, nilai heap[0] adalah...",
      opsi: [
        {
          id: "a",
          teks: "30",
          benar: true,
          alasan:
            "Benar. Saat insert(10), 10 menempati indeks 0; saat insert(30), 30 masuk di indeks 1 lalu bertukar dengan 10 ke indeks 0 ([30, 10]); saat insert(20), 20 masuk di indeks 2 dan tidak bertukar karena 20 <= 30, sehingga heap[0] tetap 30.",
        },
        {
          id: "b",
          teks: "20",
          alasan:
            "Nilai 20 masuk di indeks 2 dengan induk 30 di indeks 0. Karena 20 <= 30 sudah memenuhi invarian Max-Heap, 20 tidak naik menggantikan 30 di root.",
        },
        {
          id: "c",
          teks: "10",
          alasan:
            "Nilai 10 memang menjadi root pada penyisipan pertama, tetapi ketika 30 disisipkan, proses sift-up menukar keduanya sehingga 10 turun ke indeks 1 sebagai anak kiri.",
        },
      ],
      petunjuk:
        "Telusuri isi array setelah setiap pemanggilan insert() dan periksa apakah sift-up memicu pertukaran dengan root.",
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
      alasanKunci:
        "Baris 4 (int tmp = heap[i]) kehilangan tanda titik koma (;) di akhir pernyataan. Dalam aturan sintaks Java, setiap pernyataan deklarasi dan penugasan variabel wajib diakhiri titik koma agar kompilator dapat memisahkan batas instruksi; akibatnya, proses kompilasi langsung gagal dengan galat sintaks sebelum program dijalankan.",
      petunjuk: "Periksa kelengkapan tanda baca penutup pernyataan pada akhir baris 4.",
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
      alasanKunci:
        "Baris 3 menggunakan operator < pada if (heap[i] < heap[p]), yang merupakan syarat sift-up untuk Min-Heap, bukan Max-Heap. Akibat arah perbandingan yang terbalik, elemen baru yang lebih kecil justru ditukar naik menuju indeks 0 sedangkan elemen yang lebih besar tertahan di bawah, sehingga invarian Max-Heap gagal terbentuk. Untuk Max-Heap, kondisi pada baris 3 harus diubah menjadi heap[i] > heap[p].",
      petunjuk:
        "Bandingkan arah tanda perbandingan pada baris 3 dengan invarian Max-Heap yang menaikkan nilai lebih besar ke root.",
    },
  },
};
