import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_BST: DefinisiJalurTopik = {
  kode: "TP-BST",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 4,
  nama: "Binary Search Tree",
  deskripsi:
    "Struktur pohon biner terurut yang menerapkan invarian subtree kiri lebih kecil daripada node dan subtree kanan lebih besar daripada node. Berbeda dari Binary Tree biasa yang mengharuskan penelusuran seluruh simpul O(n), keterurutan ini memangkas separuh ruang pencarian di setiap langkah sehingga pencarian, penyisipan, penentuan nilai minimum/maksimum, dan penghapusan berjalan rata-rata O(log n) pada pohon seimbang, meski dapat menurun menjadi O(n) jika pohon miring.",
  prasyaratDisarankan: ["Binary Tree"],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class BinarySearchTree {
  TreeNode root;
  // Invarian BST: semua key di left < node.key < semua key di right
}`,
  pengantarMateri:
    "Binary Search Tree (BST) dibangun di atas satu aturan keterurutan yang ketat: setiap kunci pada subtree kiri selalu lebih kecil daripada kunci node saat ini, sedangkan setiap kunci pada subtree kanan selalu lebih besar. Aturan ini diperlukan agar komputer tidak perlu memeriksa kedua cabang seperti pada Binary Tree biasa, melainkan cukup mengikuti satu arah pointer left atau right di setiap level. Namun, efisiensi BST sangat bergantung pada keseimbangan bentuk pohon; data yang dimasukkan secara terurut dapat membuat pohon miring sehingga performanya turun dari O(log n) menjadi O(n). Pelajari empat operasi inti BST berikut untuk memahami mekanisme manipulasi pointer-nya, lalu selesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-BST-INSERT",
      urutan: 1,
      nama: "insert(TreeNode root, int key)",
      signature: "public TreeNode insert(TreeNode root, int key)",
      ringkasan:
        "Menelusuri cabang kiri (key < root.key) atau cabang kanan (key > root.key) berdasarkan invarian BST hingga menemukan pointer null, lalu menyisipkan simpul baru sebagai daun tanpa menggeser elemen lain.",
      penjelasanKonsep:
        "Secara konseptual, penyisipan pada BST harus menempatkan kunci baru di posisi yang tetap mempertahankan urutan kiri < node < kanan agar seluruh operasi pencarian berikutnya tetap akurat. Karena sifat terurut ini, algoritma tidak memilih lokasi secara acak, melainkan membandingkan key dengan root.key di setiap level untuk menyusuri pointer root.left saat key lebih kecil atau root.right saat key lebih besar. Ketika penelusuran mencapai referensi null, posisi kosong untuk node daun telah ditemukan sehingga alokasi new TreeNode(key) dilakukan di titik tersebut; sebaliknya, jika nilai key sudah ada, struktur cabang tidak diubah untuk menghindari duplikasi. Dalam implementasi Java, method insert mengembalikan referensi TreeNode agar setiap panggilan rekursif seperti root.left = insert(root.left, key) dapat menyambungkan node baru kembali ke pointer induknya, sebab Java mengirim referensi objek secara pass-by-value. Perlu diperhatikan bahwa apabila data dimasukkan dalam urutan menaik atau menurun, setiap node baru hanya menumpuk di satu sisi sehingga tinggi pohon menjadi n dan kompleksitas penyisipan menurun dari O(log n) menjadi O(n).",
      poinPenting: [
        "Invarian BST menentukan arah penelusuran: nilai lebih kecil diarahkan ke pointer root.left dan nilai lebih besar diarahkan ke pointer root.right agar keterurutan pohon tetap terjaga.",
        "Penyisipan kunci unik selalu berakhir pada slot pointer yang bernilai null, sehingga node baru terbentuk sebagai daun (atau menjadi root jika pohon awalnya kosong).",
        "Nilai kembalian TreeNode wajib ditampung kembali melalui penugasan seperti root.left = insert(root.left, key); tanpa penugasan tersebut, objek baru di memori tidak pernah tersambung ke pohon.",
        "Dibandingkan pohon seimbang yang hanya membutuhkan O(log n) langkah, penyisipan data terurut pada BST biasa menghasilkan pohon miring (skewed) dengan kompleksitas O(n).",
      ],
      contohKodeJava: `public TreeNode insert(TreeNode root, int key) {
  if (root == null) return new TreeNode(key);
  if (key < root.key) root.left = insert(root.left, key);
  else if (key > root.key) root.right = insert(root.right, key);
  return root;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
          ]),
          sorotan: ["b0", "b1"],
          kodeTerkait: "40 < 50 (ke kiri) -> 40 > 30 (ke kanan)",
          narasi:
            "Penelusuran untuk menyisipkan 40 dimulai dari root 50: karena 40 < 50, algoritma mengikuti pointer left menuju 30; di node 30, karena 40 > 30, penelusuran berlanjut ke pointer right yang masih bernilai null.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b4", nilai: 40, indeks: 4 },
          ]),
          sorotan: ["b4"],
          kodeTerkait: "root.right = new TreeNode(40);",
          narasi:
            "Saat panggilan rekursif pada root.right dari 30 menemui null, base case membuat objek new TreeNode(40) dan mengembalikannya sehingga pointer right milik 30 kini menunjuk ke node 40 sebagai daun baru.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-IN-1",
          indikator: "I4",
          pertanyaan:
            "Pada BST dengan root 50, anak kiri 30, dan anak kanan 70, di manakah posisi node 65 setelah pemanggilan insert(65)?",
          opsi: [
            {
              id: "a",
              teks: "Anak kiri dari 70",
              benar: true,
              alasan:
                "Benar. Penelusuran dimulai dari root 50: karena 65 > 50, pointer bergerak ke kanan menuju 70, lalu karena 65 < 70 dan pointer left milik 70 bernilai null, node 65 disisipkan sebagai anak kiri dari 70.",
            },
            {
              id: "b",
              teks: "Anak kanan dari 30",
              alasan:
                "Tidak tepat. Nilai 65 lebih besar daripada root 50 sehingga perbandingan pertama langsung mengarahkan penelusuran ke subtree kanan, bukan ke subtree kiri yang berisi 30.",
            },
            {
              id: "c",
              teks: "Anak kanan dari 70",
              alasan:
                "Tidak tepat. Meskipun 65 masuk ke subtree kanan dari 50, nilainya lebih kecil daripada 70 sehingga harus diarahkan ke pointer left milik 70 agar invarian BST tetap terpenuhi.",
            },
          ],
          petunjuk:
            "Bandingkan 65 dengan root 50 terlebih dahulu untuk menentukan subtree, lalu bandingkan kembali dengan kunci pada node yang dituju.",
        },
        {
          id: "BST-IN-2",
          indikator: "I2",
          pertanyaan:
            "Base case yang menandakan posisi penyisipan telah ditemukan pada method insert rekursif BST adalah...",
          opsi: [
            {
              id: "a",
              teks: "root == null -> return new TreeNode(key);",
              benar: true,
              alasan:
                "Benar. Ketika penelusuran mencapai pointer null, slot daun kosong telah ditemukan sehingga method perlu mengalokasikan new TreeNode(key) dan mengembalikannya agar disambungkan ke pointer induk.",
            },
            {
              id: "b",
              teks: "root.key == key -> return null;",
              alasan:
                "Tidak tepat. Mengembalikan null saat kunci cocok justru memutus referensi dari induk dan menghapus seluruh subtree di posisi tersebut.",
            },
            {
              id: "c",
              teks: "root.left == root.right",
              alasan:
                "Tidak tepat. Kondisi itu hanya terpenuhi ketika kedua anak bernilai null (node daun), padahal node baru harus diletakkan pada salah satu anak kosong di bawah daun, bukan menimpa daun yang sudah ada.",
            },
          ],
          petunjuk:
            "Perhatikan kondisi pointer saat penelusuran rekursif mencapai ujung cabang kosong dan perlu menciptakan objek node baru.",
        },
        {
          id: "BST-IN-3",
          indikator: "I5",
          pertanyaan:
            "Bagaimana bentuk struktur BST apabila kita menyisipkan data yang sudah terurut menaik: 10, 20, 30, 40?",
          opsi: [
            {
              id: "a",
              teks: "Miring ke kanan (right-skewed) sehingga pencarian melambat menjadi O(n)",
              benar: true,
              alasan:
                "Benar. Karena setiap kunci baru selalu lebih besar daripada kunci sebelumnya, seluruh node hanya tersambung melalui pointer right sehingga BST kehilangan keunggulan pembagian dua cabang dan berperilaku seperti Linked List berdurasi O(n). Keterbatasan inilah yang menjadi alasan penggunaan pohon penyeimbang otomatis seperti AVL Tree.",
            },
            {
              id: "b",
              teks: "Seimbang sempurna dengan kompleksitas O(log n)",
              alasan:
                "Tidak tepat. BST standar tidak memiliki mekanisme rotasi penyeimbang otomatis, sehingga urutan input yang terurut justru menghasilkan pohon paling tidak seimbang.",
            },
            {
              id: "c",
              teks: "Miring ke kiri (left-skewed)",
              alasan:
                "Tidak tepat. Bentuk miring ke kiri hanya terjadi jika data dimasukkan secara terurut menurun (misalnya 40, 30, 20, 10), sedangkan input menaik selalu mengisi pointer right.",
            },
          ],
          petunjuk:
            "Amati hasil perbandingan setiap kunci baru (20, 30, dan 40) terhadap node sebelumnya: apakah selalu diarahkan ke pointer left atau right?",
        },
      ],
    },
    {
      kode: "OP-BST-SEARCH",
      urutan: 2,
      nama: "search(TreeNode root, int key)",
      signature: "public boolean search(TreeNode root, int key)",
      ringkasan:
        "Menelusuri kunci target secara terarah dengan memangkas separuh subtree yang tidak relevan di setiap langkah perbandingan hingga kunci ditemukan atau pointer mencapai null.",
      penjelasanKonsep:
        "Operasi pencarian pada BST memanfaatkan invarian keterurutan untuk menghindari pemeriksaan menyeluruh yang terjadi pada Binary Tree biasa atau pencarian linear pada array tak terurut. Di setiap simpul, algoritma membandingkan key dengan root.key: jika sama, pencarian segera selesai dengan nilai true; jika key < root.key, seluruh subtree kanan pasti bernilai lebih besar sehingga pencarian hanya dilanjutkan ke pointer root.left, dan sebaliknya ke root.right jika key > root.key. Mekanisme pemangkasan satu cabang di setiap level inilah yang menekan jumlah langkah menjadi O(log n) pada pohon seimbang, meski tetap berpotensi mencapai O(n) jika struktur pohon miring. Pada implementasi Java, kondisi base case if (root == null) return false; harus diperiksa pertama kali agar program tidak memicu NullPointerException saat mengakses root.key di ujung cabang kosong, sekaligus menjadi penanda pasti bahwa kunci tidak tersimpan di dalam pohon.",
      poinPenting: [
        "Pencarian BST hanya mengunjungi satu jalur dari root ke bawah karena satu perbandingan sudah cukup untuk menyingkirkan seluruh subtree di sisi berlawanan.",
        "Pengecekan root == null wajib ditempatkan sebelum mengakses root.key agar terhindar dari NullPointerException dan memastikan pengembalian false saat kunci tidak ditemukan.",
        "Dibandingkan pencarian pada Binary Tree biasa yang selalu O(n) karena harus memeriksa kedua cabang, BST berjalan rata-rata O(log n) pada pohon seimbang, namun sama-sama O(n) pada kasus terburuk pohon miring.",
      ],
      contohKodeJava: `public boolean search(TreeNode root, int key) {
  if (root == null) return false;
  if (root.key == key) return true;
  if (key < root.key) return search(root.left, key);
  return search(root.right, key);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b4", nilai: 40, indeks: 4 },
          ]),
          sorotan: ["b0", "b1", "b4"],
          kodeTerkait: "Cari 40: 50 -> 30 -> 40 (ketemu!)",
          narasi:
            "Saat mencari 40 mulai dari root 50, perbandingan 40 < 50 langsung memangkas seluruh subtree kanan (70) sehingga pointer bergerak ke 30; karena 40 > 30, pointer berlanjut ke 40 dan kecocokan ditemukan hanya dalam tiga langkah.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-SR-1",
          indikator: "I4",
          pertanyaan:
            "Untuk mencari nilai 65 pada BST [50, 30, 70, 40], urutan node manakah yang dikunjungi sebelum method mengembalikan false?",
          opsi: [
            {
              id: "a",
              teks: "50 -> 70 -> null (false)",
              benar: true,
              alasan:
                "Benar. Mulai dari 50, karena 65 > 50, penelusuran menuju anak kanan 70; selanjutnya karena 65 < 70, pointer bergerak ke anak kiri 70 yang bernilai null sehingga pencarian berhenti dengan false.",
            },
            {
              id: "b",
              teks: "50 -> 30 -> 40 -> 70",
              alasan:
                "Tidak tepat. Berbeda dari traversal Binary Tree biasa, BST langsung mengabaikan seluruh subtree kiri (30 dan 40) begitu mengetahui 65 > 50.",
            },
            {
              id: "c",
              teks: "Hanya 50",
              alasan:
                "Tidak tepat. Setelah membandingkan 65 dengan 50, pointer right milik 50 masih menunjuk ke node 70 sehingga pencarian belum mencapai null dan harus berlanjut ke kanan.",
            },
          ],
          petunjuk:
            "Ikuti satu jalur perbandingan mulai dari root 50 ke left atau right hingga menemukan pointer null.",
        },
        {
          id: "BST-SR-2",
          indikator: "I2",
          pertanyaan:
            "Pada kondisi apakah method search() mengembalikan nilai false?",
          opsi: [
            {
              id: "a",
              teks: "Saat pointer mencapai null sebelum menemukan key",
              benar: true,
              alasan:
                "Benar. Mencapai referensi null berarti seluruh jalur yang mungkin memuat key sesuai invarian BST sudah ditelusuri tanpa kecocokan, sehingga dipastikan kunci tersebut tidak ada di dalam pohon.",
            },
            {
              id: "b",
              teks: "Saat key < root.key",
              alasan:
                "Tidak tepat. Kondisi key < root.key hanya menjadi dasar keputusan untuk meneruskan pencarian ke pointer root.left, bukan tanda bahwa pencarian gagal.",
            },
            {
              id: "c",
              teks: "Saat root bukan node daun",
              alasan:
                "Tidak tepat. Kunci target dapat tersimpan di root, node dalam (internal node), maupun node daun, sehingga status bukan daun tidak menentukan gagalnya pencarian.",
            },
          ],
          petunjuk:
            "Periksa baris kondisi penghenti (base case) pertama di dalam method search().",
        },
        {
          id: "BST-SR-3",
          indikator: "I5",
          pertanyaan:
            "Berapakah kompleksitas waktu pencarian pada BST yang seimbang berisi n simpul?",
          opsi: [
            {
              id: "a",
              teks: "O(log n)",
              benar: true,
              alasan:
                "Benar. Pada pohon seimbang, tinggi pohon sebanding dengan log2(n) dan setiap perbandingan memangkas sekitar separuh simpul tersisa, sehingga jauh lebih cepat dibandingkan pencarian linear O(n) pada Binary Tree biasa.",
            },
            {
              id: "b",
              teks: "O(n^2)",
              alasan:
                "Tidak tepat. Bahkan pada kasus terburuk saat BST miring penuh, setiap simpul paling banyak dikunjungi satu kali sehingga batas atasnya O(n), bukan O(n^2).",
            },
            {
              id: "c",
              teks: "O(1) selalu",
              alasan:
                "Tidak tepat. Kompleksitas O(1) hanya terjadi pada kasus terbaik ketika target kebetulan berada tepat di root, bukan untuk sembarang kunci pada pohon berisi n simpul.",
            },
          ],
          petunjuk:
            "Hubungkan jumlah langkah pencarian dengan tinggi pohon seimbang ketika setiap langkah membuang separuh subtree.",
        },
      ],
    },
    {
      kode: "OP-BST-MIN-MAX",
      urutan: 3,
      nama: "findMin() & findMax()",
      signature: "public int findMin(TreeNode root)",
      ringkasan:
        "Menemukan nilai terkecil dengan menyusuri pointer left hingga ujung terdalam dan nilai terbesar dengan menyusuri pointer right hingga ujung terdalam tanpa memeriksa cabang lain.",
      penjelasanKonsep:
        "Pada Binary Tree biasa, pencarian nilai minimum atau maksimum memaksa algoritma mengunjungi seluruh simpul dengan waktu O(n) karena posisi kunci tidak memiliki aturan urutan. Sebaliknya, invarian BST menjamin bahwa selama sebuah node masih memiliki anak kiri, pasti ada nilai yang lebih kecil di subtree kirinya, sehingga nilai terkecil pasti berada pada simpul paling kiri yang pointer left-nya bernilai null. Mekanisme yang simetris berlaku untuk findMax(): pointer terus diarahkan ke kanan hingga cur.right == null karena semua nilai yang lebih besar terkumpul di sisi kanan. Dalam implementasi Java, penelusuran cukup dilakukan secara iteratif menggunakan variabel penunjuk sementara cur = root di dalam perulangan while (cur.left != null) agar referensi root asli tidak berubah dan memori stack tetap O(1), dengan syarat pohon dipastikan tidak kosong (root != null) sebelum method dipanggil.",
      poinPenting: [
        "Nilai minimum ditemukan dengan menyusuri pointer cur.left secara berulang hingga cur.left == null; simpul tersebut belum tentu berupa daun karena masih dapat memiliki anak kanan.",
        "Nilai maksimum menggunakan pola yang sama dengan arah pointer dibalik ke cur.right hingga cur.right == null.",
        "Pendekatan iteratif dengan variabel bantu cur menggunakan ruang memori O(1) tanpa beban call stack rekursi, dan berjalan O(log n) pada BST seimbang atau O(n) jika pohon miring ke arah pencarian.",
      ],
      contohKodeJava: `public int findMin(TreeNode root) {
  TreeNode cur = root;
  while (cur.left != null) {
      cur = cur.left;
  }
  return cur.key;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b3", nilai: 15, indeks: 3 },
            { id: "b6", nilai: 90, indeks: 6 },
          ]),
          sorotan: ["b3", "b6"],
          kodeTerkait: "findMin = 15 (kiri terdalam); findMax = 90 (kanan terdalam)",
          narasi:
            "Mulai dari root 50, mengikuti pointer left (50 -> 30 -> 15) berhenti di 15 karena left-nya null sehingga 15 adalah minimum; sebaliknya, mengikuti pointer right (50 -> 70 -> 90) berhenti di 90 sebagai maksimum.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-MM-1",
          indikator: "I1",
          pertanyaan: "Pada BST yang valid, di manakah letak nilai terkecil?",
          opsi: [
            {
              id: "a",
              teks: "Di node paling kiri (yang memiliki left == null)",
              benar: true,
              alasan:
                "Benar. Selama sebuah node masih memiliki anak kiri, pasti ada kunci yang lebih kecil di bawahnya; karena itu, nilai terkecil hanya tercapai ketika pointer left sudah bernilai null.",
            },
            {
              id: "b",
              teks: "Selalu di root",
              alasan:
                "Tidak tepat. Root hanya menjadi nilai minimum apabila pohon tidak memiliki subtree kiri sama sekali (root.left == null).",
            },
            {
              id: "c",
              teks: "Di node paling kanan",
              alasan:
                "Tidak tepat. Menyusuri pointer right justru menuju nilai yang semakin besar sehingga node paling kanan adalah nilai maksimum.",
            },
          ],
          petunjuk:
            "Ingat ke arah pointer mana nilai yang lebih kecil selalu ditempatkan dalam aturan BST.",
        },
        {
          id: "BST-MM-2",
          indikator: "I4",
          pertanyaan:
            "Jika root = 50 tidak memiliki anak kiri sama sekali (root.left == null) dan memiliki anak kanan 70, berapakah hasil findMin(root)?",
          opsi: [
            {
              id: "a",
              teks: "50",
              benar: true,
              alasan:
                "Benar. Saat cur dimulai dari root 50, syarat while (cur.left != null) langsung bernilai false sehingga perulangan tidak dijalankan dan method segera mengembalikan cur.key, yaitu 50.",
            },
            {
              id: "b",
              teks: "70",
              alasan:
                "Tidak tepat. Nilai 70 berada di anak kanan yang berarti lebih besar daripada 50, dan findMin tidak pernah menelusuri pointer right.",
            },
            {
              id: "c",
              teks: "null",
              alasan:
                "Tidak tepat. Referensi root sendiri tidak bernilai null (menunjuk ke node 50), dan method findMin mengembalikan tipe int berupa cur.key.",
            },
          ],
          petunjuk:
            "Evaluasi apakah kondisi while (cur.left != null) terpenuhi ketika cur berada di node 50.",
        },
        {
          id: "BST-MM-3",
          indikator: "I3",
          pertanyaan:
            "Untuk mengubah method findMin menjadi findMax, bagian pointer yang harus diganti adalah...",
          opsi: [
            {
              id: "a",
              teks: "cur.left diganti menjadi cur.right",
              benar: true,
              alasan:
                "Benar. Karena invarian BST menempatkan seluruh nilai yang lebih besar di subtree kanan, mengganti pengecekan kondisi dan pembaruan pointer dari cur.left menjadi cur.right akan membawa penelusuran ke ujung kanan terdalam.",
            },
            {
              id: "b",
              teks: "cur.key diganti cur.height",
              alasan:
                "Tidak tepat. Mengubah properti nilai yang dibaca tidak mengubah arah penelusuran pointer, terlebih TreeNode standar tidak menyimpan atribut height.",
            },
            {
              id: "c",
              teks: "while diganti if",
              alasan:
                "Tidak tepat. Pernyataan if hanya melangkah satu level ke bawah, sedangkan nilai maksimum dapat berada beberapa level di kedalaman subtree kanan sehingga tetap memerlukan perulangan while.",
            },
          ],
          petunjuk:
            "Bandingkan arah cabang untuk nilai terkecil dan nilai terbesar berdasarkan invarian BST.",
        },
      ],
    },
    {
      kode: "OP-BST-DELETE",
      urutan: 4,
      nama: "delete(TreeNode root, int key)",
      signature: "public TreeNode delete(TreeNode root, int key)",
      ringkasan:
        "Menghapus simpul sambil menjaga keterurutan BST melalui tiga kasus struktural: 0 anak (daun), 1 anak (penyambungan langsung), dan 2 anak (penggantian dengan Inorder Successor atau Inorder Predecessor).",
      penjelasanKonsep:
        "Berbeda dari penghapusan pada Linked List yang hanya memutus satu rantai pointer, penghapusan simpul pada BST lebih kompleks karena struktur percabangan sekaligus invarian kiri < node < kanan tidak boleh rusak. Oleh sebab itu, setelah target ditemukan melalui penelusuran kiri atau kanan, mekanisme penghapusan dibagi menjadi tiga kasus berdasarkan jumlah anak: jika simpul adalah daun (0 anak), kembalikan null agar pointer induk terlepas; jika simpul memiliki 1 anak, kembalikan anak yang tidak null tersebut agar langsung naik menggantikan posisi simpul yang dihapus tanpa memutus subtree di bawahnya. Pada kasus paling menantang, yakni simpul dengan 2 anak, simpul tidak dapat langsung dibuang karena kedua subcabangnya akan kehilangan induk, sehingga nilai kuncinya diganti dengan nilai terkecil di subtree kanan (Inorder Successor) atau nilai terbesar di subtree kiri (Inorder Predecessor) yang secara matematis pasti berada tepat di batas antara kedua subtree. Dalam implementasi Java, kita memanggil int pengganti = findMin(root.right), menyalinnya ke root.key, lalu menjalankan root.right = delete(root.right, pengganti) untuk menghapus simpul duplikat yang dijamin hanya memiliki paling banyak satu anak kanan sehingga rekursi langsung selesai pada kasus sederhana.",
      poinPenting: [
        "Kasus 0 anak (daun): cukup kembalikan null agar referensi dari induk ke simpul tersebut terhapus bersih.",
        "Kasus 1 anak: kembalikan satu-satunya anak yang tidak null (root.left atau root.right) agar seluruh subtree di bawahnya tetap tersambung ke induk.",
        "Kasus 2 anak: salin nilai Inorder Successor dari findMin(root.right) ke root.key, lalu hapus nilai pengganti tersebut dari root.right secara rekursif agar tidak ada kunci ganda.",
        "Simpul Inorder Successor selalu merupakan node paling kiri di subtree kanan (left == null), sehingga penghapusan lanjutan atas simpul tersebut pasti jatuh ke kasus 0 anak atau 1 anak dan tidak memicu kasus 2 anak berulang.",
      ],
      contohKodeJava: `// Kasus 2 anak pada delete(root, key):
int pengganti = findMin(root.right);
root.key = pengganti;
root.right = delete(root.right, pengganti);`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 50, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b5", nilai: 60, indeks: 5 },
            { id: "b6", nilai: 80, indeks: 6 },
          ]),
          sorotan: ["b0", "b5"],
          kodeTerkait: "Hapus 50 -> pengganti = findMin(root.right) = 60",
          narasi:
            "Node 50 yang akan dihapus memiliki dua anak (30 dan 70) sehingga tidak dapat langsung dibuang; algoritma mencari nilai terkecil di subtree kanan (Inorder Successor) melalui findMin(root.right) dan menemukan node 60.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "b0", nilai: 60, indeks: 0 },
            { id: "b1", nilai: 30, indeks: 1 },
            { id: "b2", nilai: 70, indeks: 2 },
            { id: "b6", nilai: 80, indeks: 6 },
          ]),
          sorotan: ["b0"],
          kodeTerkait: "root.key = 60; root.right = delete(root.right, 60);",
          narasi:
            "Nilai 60 disalin ke root menggantikan 50, lalu node 60 asli dihapus dari subtree kanan; hasilnya seluruh invarian BST (30 < 60 < 70 < 80) tetap valid tanpa merusak cabang lainnya.",
        },
      ],
      soalGrinding: [
        {
          id: "BST-DL-1",
          indikator: "I2",
          pertanyaan:
            "Ketika menghapus simpul BST yang memiliki dua anak, nilai pengganti manakah yang tetap menjaga invarian BST valid?",
          opsi: [
            {
              id: "a",
              teks: "Nilai terkecil di subtree kanan (Inorder Successor) atau terbesar di subtree kiri (Inorder Predecessor)",
              benar: true,
              alasan:
                "Benar. Kedua kandidat tersebut berada tepat di batas numerik antara seluruh kunci di subtree kiri dan seluruh kunci di subtree kanan, sehingga memindahkannya ke posisi simpul yang dihapus tetap memenuhi syarat kiri < node < kanan.",
            },
            {
              id: "b",
              teks: "Nilai terbesar di subtree kanan",
              alasan:
                "Tidak tepat. Jika nilai terbesar di subtree kanan dinaikkan, seluruh node lain di subtree kanan menjadi lebih kecil daripada pengganti tersebut sehingga melanggar aturan subtree kanan.",
            },
            {
              id: "c",
              teks: "Nilai terkecil di subtree kiri",
              alasan:
                "Tidak tepat. Jika nilai terkecil di subtree kiri dinaikkan, seluruh node lain di subtree kiri menjadi lebih besar daripada pengganti tersebut sehingga melanggar aturan subtree kiri.",
            },
          ],
          petunjuk:
            "Pilih nilai yang lebih besar daripada semua elemen di subtree kiri sekaligus lebih kecil daripada semua elemen di subtree kanan.",
        },
        {
          id: "BST-DL-2",
          indikator: "I4",
          pertanyaan:
            "Pada BST dengan root = 50, anak kiri = 30, dan anak kanan = 70 (yang memiliki anak kiri 60 dan anak kanan 80), jika 50 dihapus menggunakan Inorder Successor, maka kunci root barunya adalah...",
          opsi: [
            {
              id: "a",
              teks: "60",
              benar: true,
              alasan:
                "Benar. Subtree kanan dari 50 berakar di 70, dan penelusuran findMin pada 70 bergerak ke anak kirinya yaitu 60; karena 60 adalah nilai terkecil di subtree kanan, 60 naik menjadi root baru.",
            },
            {
              id: "b",
              teks: "80",
              alasan:
                "Tidak tepat. Nilai 80 adalah nilai terbesar di subtree kanan; jika 80 menjadi root, maka 70 dan 60 yang lebih kecil daripada 80 justru berada di sisi kanan sehingga merusak invarian BST.",
            },
            {
              id: "c",
              teks: "70",
              alasan:
                "Tidak tepat. Meskipun 70 merupakan anak kanan langsung dari 50, masih ada anak kiri 60 di bawah 70 yang lebih kecil, sehingga 70 bukan Inorder Successor dari 50.",
            },
          ],
          petunjuk:
            "Telusuri subtree kanan yang berakar di 70 hingga ujung paling kiri menggunakan prinsip findMin().",
        },
        {
          id: "BST-DL-3",
          indikator: "I3",
          pertanyaan:
            "Jika simpul yang akan dihapus hanya memiliki satu anak (misalnya anak kanan saja), nilai apakah yang dikembalikan oleh method delete()?",
          opsi: [
            {
              id: "a",
              teks: "root.right (langsung naik menggantikan posisi simpul yang dihapus)",
              benar: true,
              alasan:
                "Benar. Dengan mengembalikan root.right kepada induknya, pointer induk langsung menunjuk ke anak kanan tersebut sehingga simpul target terlepas sementara seluruh subtree kanan tetap utuh.",
            },
            {
              id: "b",
              teks: "null",
              alasan:
                "Tidak tepat. Mengembalikan null akan memutus referensi ke seluruh subtree anak kanan sehingga data yang seharusnya tetap ada ikut hilang dari pohon.",
            },
            {
              id: "c",
              teks: "root.left",
              alasan:
                "Tidak tepat. Karena simpul hanya memiliki anak kanan, root.left bernilai null; mengembalikannya akan berdampak sama buruknya dengan menghapus seluruh subtree kanan.",
            },
          ],
          petunjuk:
            "Pertimbangkan cara menyambungkan simpul induk langsung ke satu-satunya cabang anak agar subtree di bawahnya tidak ikut hilang.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Kunci pada Binary Search Tree (insert)",
    konteksKasus: "Indeks Pencarian Data NIM",
    narasiKasus:
      "Sistem indeks pencarian data NIM menyimpan kunci [50, 30, 70] dalam sebuah Binary Search Tree agar pencarian data berjalan lebih efisien daripada pencarian berurutan. Lengkapi method insert(TreeNode root, int key) sehingga ketika kunci baru 40 disisipkan, algoritma menelusuri arah pointer yang tepat hingga mencapai slot null dan menyambungkan node baru tanpa melanggar invarian BST.",
    ringkasanKonsep:
      "Operasi insert BST memeriksa kondisi base case root == null untuk membuat node daun baru, lalu mengarahkan panggilan rekursif ke root.left saat key < root.key atau ke root.right saat key > root.key, serta menampung nilai kembalian TreeNode agar sambungan pointer dari induk tetap terjaga.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "b0", nilai: 50, indeks: 0 },
          { id: "b1", nilai: 30, indeks: 1 },
          { id: "b2", nilai: 70, indeks: 2 },
        ]),
        sorotan: ["b0", "b1"],
        kodeTerkait: "40 < 50 -> root.left; 40 > 30 -> root.right",
        narasi:
          "Penelusuran penyisipan 40 dimulai dari root 50: karena 40 < 50, panggilan rekursif turun ke root.left (node 30); kemudian karena 40 > 30, penelusuran bergerak ke root.right milik 30 yang masih bernilai null.",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "b0", nilai: 50, indeks: 0 },
          { id: "b1", nilai: 30, indeks: 1 },
          { id: "b2", nilai: 70, indeks: 2 },
          { id: "b4", nilai: 40, indeks: 4 },
        ]),
        sorotan: ["b4"],
        kodeTerkait: "return new TreeNode(40);",
        narasi:
          "Base case root == null terpenuhi sehingga objek new TreeNode(40) dibuat dan dikembalikan, lalu ditugaskan ke pointer right milik node 30 sebagai daun baru yang memenuhi invarian BST.",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "b0", nilai: 50, indeks: 0 },
      { id: "b1", nilai: 30, indeks: 1 },
      { id: "b2", nilai: 70, indeks: 2 },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "b0", nilai: 50, indeks: 0 },
      { id: "b1", nilai: 30, indeks: 1 },
      { id: "b2", nilai: 70, indeks: 2 },
      { id: "b4", nilai: 40, indeks: 4 },
    ]),
    soalTahap1: {
      id: "UA-BST-1",
      indikator: "I2",
      pertanyaan:
        "Aturan utama yang membedakan Binary Search Tree (BST) dari Binary Tree biasa adalah...",
      opsi: [
        {
          id: "a",
          teks: "Semua nilai di subtree kiri < node.key dan semua nilai di subtree kanan > node.key",
          benar: true,
          alasan:
            "Benar. Invarian keterurutan global pada setiap subtree inilah yang membedakan BST dari Binary Tree biasa, sehingga pencarian dapat memangkas separuh subtree di setiap langkah, bukan menelusuri semua simpul.",
        },
        {
          id: "b",
          teks: "Setiap level harus selalu terisi penuh",
          alasan:
            "Tidak tepat. Syarat keterisian level merupakan karakteristik Complete atau Perfect Binary Tree, sedangkan BST tetap valid meskipun bentuknya tidak penuh atau miring.",
        },
        {
          id: "c",
          teks: "Nilai root selalu paling besar dibandingkan seluruh simpul lain",
          alasan:
            "Tidak tepat. Aturan induk lebih besar daripada semua anaknya adalah invarian Max-Heap, bukan BST yang justru menempatkan nilai lebih besar di subtree kanan.",
        },
      ],
      petunjuk:
        "Bandingkan hubungan nilai antara subtree kiri, node saat ini, dan subtree kanan pada BST dengan struktur pohon lainnya.",
    },
    soalTahap2: {
      id: "UA-BST-2",
      indikator: "I4",
      pertanyaan:
        "Pada BST yang berisi kunci [50, 30, 70, 40], urutan hasil traversal Inorder adalah...",
      opsi: [
        {
          id: "a",
          teks: "30, 40, 50, 70",
          benar: true,
          alasan:
            "Benar. Traversal Inorder mengunjungi urutan Kiri -> Root -> Kanan; karena invarian BST menempatkan nilai kecil di kiri dan nilai besar di kanan, hasil Inorder pada BST valid selalu terurut menaik.",
        },
        {
          id: "b",
          teks: "50, 30, 40, 70",
          alasan:
            "Tidak tepat. Urutan yang dimulai dari root 50 sebelum mengunjungi subtree kiri merupakan hasil traversal Preorder (Root -> Kiri -> Kanan), bukan Inorder.",
        },
        {
          id: "c",
          teks: "40, 30, 70, 50",
          alasan:
            "Tidak tepat. Urutan yang menempatkan root 50 di posisi paling akhir merupakan hasil traversal Postorder (Kiri -> Kanan -> Root), bukan Inorder.",
        },
      ],
      petunjuk:
        "Ikuti urutan kunjungan Inorder (Kiri -> Root -> Kanan) yang pada BST selalu menghasilkan deret kunci terurut menaik.",
    },
    soalTahap3I1: {
      id: "UA-BST-3A",
      indikator: "I1",
      pertanyaan:
        "Jika BST [40, 20, 60] menerima pemanggilan insert(75), posisi node 75 setelah penyisipan adalah...",
      opsi: [
        {
          id: "a",
          teks: "Anak kanan dari 60",
          benar: true,
          alasan:
            "Benar. Penelusuran dari root 40 mengarah ke kanan karena 75 > 40 (menuju 60), lalu karena 75 > 60 dan pointer right milik 60 bernilai null, node 75 disisipkan sebagai anak kanan dari 60.",
        },
        {
          id: "b",
          teks: "Anak kiri dari 60",
          alasan:
            "Tidak tepat. Anak kiri dari 60 hanya menerima nilai yang lebih kecil daripada 60 (rentang 41 hingga 59), sedangkan 75 lebih besar daripada 60.",
        },
        {
          id: "c",
          teks: "Root baru menggantikan 40",
          alasan:
            "Tidak tepat. Operasi insert pada BST biasa tidak mengganti root yang sudah ada karena node baru selalu disisipkan di slot daun yang kosong.",
        },
      ],
      petunjuk:
        "Bandingkan 75 dengan root 40 terlebih dahulu, lalu bandingkan kembali dengan kunci pada anak kanan yang dituju.",
    },
    soalTahap3I2: {
      id: "UA-BST-3B",
      indikator: "I2",
      pertanyaan:
        "Mengapa method insert(TreeNode root, int key) dirancang mengembalikan tipe TreeNode, bukan void?",
      opsi: [
        {
          id: "a",
          teks: "Agar panggilan rekursif root.left = insert(root.left, key) dapat menyambungkan node baru ketika cabang awalnya bernilai null",
          benar: true,
          alasan:
            "Benar. Di Java, referensi objek dikirim secara pass-by-value sehingga mengubah parameter root lokal tidak mengubah pointer anak milik induk; mengembalikan TreeNode memungkinkan induk langsung mengikat alamat node baru hasil base case.",
        },
        {
          id: "b",
          teks: "Karena bahasa Java melarang method rekursif bertipe void",
          alasan:
            "Tidak tepat. Java sepenuhnya mengizinkan rekursi bertipe void (misalnya pada traversal cetak); pemilihan tipe TreeNode murni disebabkan oleh kebutuhan menyambungkan referensi node baru ke induk.",
        },
        {
          id: "c",
          teks: "Untuk menghapus node lama secara otomatis saat penyisipan",
          alasan:
            "Tidak tepat. Operasi insert hanya menambahkan node baru pada cabang kosong dan tidak melakukan penghapusan node lama.",
        },
      ],
      petunjuk:
        "Amati bagaimana nilai kembalian dari panggilan rekursif dimanfaatkan kembali oleh pointer root.left atau root.right milik induk.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Jika root bernilai null, buat dan kembalikan TreeNode baru berisi key." },
      { id: "L2", teks: "Jika key < root.key, sisipkan secara rekursif ke root.left." },
      { id: "L3", teks: "Jika key > root.key, sisipkan secara rekursif ke root.right." },
      { id: "L4", teks: "Kembalikan referensi root." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Tukar nilai key dengan root setiap kali key lebih besar.",
        alasan:
          "Tidak tepat. Menukar nilai anak yang lebih besar ke posisi root adalah mekanisme penyesuaian Max-Heap, sedangkan pada BST nilai yang lebih besar justru diarahkan ke subtree kanan tanpa memindahkan root lama.",
      },
    ],
    petunjukIdentifikasi:
      "Susun alur sebab-akibat insert BST: tangani base case saat cabang kosong, arahkan rekursi ke kiri jika kunci lebih kecil, arahkan ke kanan jika kunci lebih besar, lalu kembalikan referensi root.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA root = null MAKA KEMBALIKAN TreeNode(key)", indent: 0 },
      { id: "P2", teks: "JIKA key < root.key MAKA root.left <- insert(root.left, key)", indent: 0 },
      { id: "P3", teks: "SELAIN ITU JIKA key > root.key MAKA root.right <- insert(root.right, key)", indent: 0 },
      { id: "P4", teks: "KEMBALIKAN root", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "root.key <- key",
        alasan:
          "Tidak tepat. Menugaskan langsung root.key <- key akan menimpa data kunci yang sudah tersimpan di node tersebut dan menghancurkan data lama, bukan menyisipkan node baru di posisi daun.",
      },
    ],
    petunjukPseudocode:
      "Rangkai empat baris logika rekursif BST secara berurutan: base case pembuatan node, cabang kiri, cabang kanan, dan pengembalian referensi root.",
    soalEvaluasiAlgoritma: {
      id: "UA-BST-5",
      indikator: "I5",
      pertanyaan:
        "Apabila pada cabang P2 kita hanya menulis insert(root.left, key); tanpa penugasan root.left = ..., apa dampak yang terjadi pada struktur pohon?",
      opsi: [
        {
          id: "a",
          teks: "Node baru tetap dibuat di memori, tetapi tidak pernah tersambung ke pohon",
          benar: true,
          alasan:
            "Benar. Berbeda dari pola penugasan root.left = insert(root.left, key) yang menangkap alamat node baru ke pointer induk, pemanggilan tanpa penugasan membuang nilai kembalian dari base case begitu saja sehingga pointer root.left tetap bernilai null dan pohon tidak berubah.",
        },
        {
          id: "b",
          teks: "Node tetap tersambung otomatis karena root adalah objek",
          alasan:
            "Tidak tepat. Di Java, parameter referensi tetap dikirim secara pass-by-value; mengubah nilai variabel lokal root di dalam pemanggilan anak tidak memengaruhi field root.left pada objek induk.",
        },
        {
          id: "c",
          teks: "Program mengalami infinite loop hingga stack overflow",
          alasan:
            "Tidak tepat. Rekursi tetap bergerak turun menuju pointer null dan berhenti normal pada base case, tetapi hasil alokasi objek barunya hilang tanpa ditampung.",
        },
      ],
      petunjuk:
        "Bandingkan nasib alamat objek new TreeNode(key) yang dikembalikan base case saat ada penugasan root.left = ... dengan saat tidak ada penugasan.",
    },
    soalVariabelTipe: {
      id: "UA-BST-6A",
      indikator: "I6",
      pertanyaan:
        "Tipe nilai kembalian (return type) yang tepat untuk method insert(TreeNode root, int key) adalah...",
      opsi: [
        {
          id: "a",
          teks: "TreeNode",
          benar: true,
          alasan:
            "Benar. Method harus mengembalikan referensi TreeNode agar pemanggil (baik root utama maupun induk rekursif) dapat memperbarui pointer cabang dengan alamat simpul baru.",
        },
        {
          id: "b",
          teks: "int",
          alasan:
            "Tidak tepat. Tipe int hanya mewakili angka kunci, bukan alamat objek simpul yang dibutuhkan untuk menyambungkan pointer left atau right.",
        },
        {
          id: "c",
          teks: "boolean",
          alasan:
            "Tidak tepat. Tipe boolean cocok untuk operasi pengecekan seperti search(), sedangkan insert rekursif membutuhkan referensi simpul yang dikembalikan ke induknya.",
        },
      ],
      petunjuk:
        "Periksa tipe kembalian pada signature method insert dan hubungkan dengan kebutuhan penugasan ke pointer root.left atau root.right.",
    },
    namaBerkasJava: "BinarySearchTree.java",
    kelasPendukung: [{ nama: "TreeNode.java", isi: KELAS_TREE_NODE }],
    modeKode: "isian",
    templateKodeJava: `public TreeNode insert(TreeNode root, int key) {
  if ({{b:1}}) {
      return new TreeNode(key);
  }
  if (key < root.key) {
      root.left = {{b:2}};
  } else if (key > root.key) {
      root.right = {{b:3}};
  }
  return root;
}`,
    isianJava: {
      "1": { jawaban: "root == null", petunjuk: "Kondisi saat cabang kosong." },
      "2": { jawaban: "insert(root.left, key)", petunjuk: "Panggilan rekursif ke cabang kiri." },
      "3": { jawaban: "insert(root.right, key)", petunjuk: "Panggilan rekursif ke cabang kanan." },
    },
    solusiReferensiJava: `public TreeNode insert(TreeNode root, int key) {
  if (root == null) {
      return new TreeNode(key);
  }
  if (key < root.key) {
      root.left = insert(root.left, key);
  } else if (key > root.key) {
      root.right = insert(root.right, key);
  }
  return root;
}`,
    kasusUjiJava: [
      { nama: "sisip_tengah", tag: "normal", ringkasanInput: "[50, 30, 70] + 40", argumenEksekusi: { elemenAwal: [50, 30, 70], nilaiBaru: 40 }, hasilDiharapkan: [30, 40, 50, 70] },
      { nama: "sisip_kanan", tag: "normal", ringkasanInput: "[40, 20, 60] + 75", argumenEksekusi: { elemenAwal: [40, 20, 60], nilaiBaru: 75 }, hasilDiharapkan: [20, 40, 60, 75] },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + 25", argumenEksekusi: { elemenAwal: [], nilaiBaru: 25 }, hasilDiharapkan: [25] },
    ],
    evaluasiKodeSandbox: "bst",
    soalUjiProgramI8: {
      id: "UA-BST-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Jika BST kosong berturut-turut menerima insert(30), insert(10), insert(50), dan insert(20), hasil traversal Inorder-nya adalah...",
      opsi: [
        {
          id: "a",
          teks: "10, 20, 30, 50",
          benar: true,
          alasan:
            "Benar. Setelah seluruh penyisipan, 30 menjadi root, 10 menjadi anak kiri dari 30 dengan anak kanan 20, dan 50 menjadi anak kanan dari 30; kunjungan Inorder (Kiri -> Root -> Kanan) menelusuri 10, 20, 30, lalu 50 secara terurut menaik.",
        },
        {
          id: "b",
          teks: "30, 10, 20, 50",
          alasan:
            "Tidak tepat. Urutan yang mencetak root 30 paling awal sebelum turun ke subtree kiri adalah hasil traversal Preorder, bukan Inorder.",
        },
        {
          id: "c",
          teks: "50, 30, 20, 10",
          alasan:
            "Tidak tepat. Urutan menurun dari besar ke kecil merupakan hasil Reverse Inorder (Kanan -> Root -> Kiri), sedangkan Inorder standar selalu mengunjungi kiri terlebih dahulu sehingga hasilnya menaik.",
        },
      ],
      petunjuk:
        "Telusuri bentuk pohon hasil penyisipan satu per satu, lalu baca dengan urutan Inorder (Kiri -> Root -> Kanan) yang menghasilkan deret menaik.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BST-6D-I9",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan sintaks pada kode BST berikut:",
      kodeBaris: [
        "public TreeNode insert(TreeNode root, int key) {",
        "    if (root == null) return new TreeNode(key);",
        "    if (key < root.key) root.left = insert(root.left, key)",
        "    else if (key > root.key) root.right = insert(root.right, key);",
        "    return root;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 tidak memiliki tanda titik koma (;) di akhir pernyataan root.left = insert(root.left, key). Karena Java mewajibkan titik koma sebagai penutup setiap pernyataan ekspresi, kompilator gagal mengenali batas akhir baris 3 dan menolak kelanjutan blok else if pada baris 4 dengan galat kompilasi.",
      petunjuk:
        "Periksa kelengkapan tanda baca penutup pernyataan Java di ujung setiap baris perintah.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BST-6D-I10",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan logika pada kode BST berikut:",
      kodeBaris: [
        "public TreeNode insert(TreeNode root, int key) {",
        "    if (root == null) return new TreeNode(key);",
        "    if (key < root.key) root.right = insert(root.right, key);",
        "    else if (key > root.key) root.left = insert(root.left, key);",
        "    return root;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 membalik arah invarian BST: ketika key < root.key, algoritma justru mengarahkan penyisipan ke root.right, bukan root.left (dan kesalahan terbalik serupa berlanjut pada baris 4). Akibatnya, kode tetap dapat dikompilasi tanpa galat sintaks, tetapi seluruh kunci yang lebih kecil tersimpan di sisi kanan sehingga pencarian BST akan meleset dan traversal Inorder menghasilkan urutan menurun yang menyalahi spesifikasi BST.",
      petunjuk:
        "Periksa kesesuaian antara kondisi perbandingan key < root.key pada baris 3 dengan arah pointer cabang yang dipilih.",
    },
  },
};
