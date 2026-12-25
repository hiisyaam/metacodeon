import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_AVL: DefinisiJalurTopik = {
  kode: "TP-AVL",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 5,
  nama: "AVL Tree",
  deskripsi:
    "Varian Binary Search Tree (BST) yang menyeimbangkan dirinya secara otomatis dengan menjaga selisih tinggi subtree kiri dan kanan (Balance Factor) pada rentang -1 hingga +1 melalui rotasi pointer. Berbeda dari BST biasa yang dapat memanjang menjadi rantai miring saat menerima data terurut, mekanisme rotasi pada AVL Tree menjaga tinggi pohon tetap O(log n).",
  prasyaratDisarankan: ["Binary Search Tree"],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class AvlNode {
  int key;
  int height;
  AvlNode left;
  AvlNode right;
  // Balance Factor = height(left) - height(right)
}`,
  pengantarMateri:
    "AVL Tree dan Binary Search Tree (BST) biasa sama-sama menyimpan data secara terurut agar pencarian berjalan efisien, tetapi keduanya berbeda dalam cara menangani distribusi simpul. Pada BST biasa, penyisipan data yang sudah terurut menyebabkan simpul terus menumpuk di satu sisi sehingga tinggi pohon membengkak menjadi O(n) dan pencarian melambat setara pencarian linear. AVL Tree mengatasi keterbatasan tersebut dengan menyimpan atribut height di setiap AvlNode, menghitung Balance Factor pada setiap jalur kembali dari rekursi, lalu memutar referensi pointer melalui rotasi tunggal atau ganda setiap kali selisih tinggi melampaui 1. Mekanisme ini menambah sedikit biaya pembaruan height dan penyesuaian pointer saat penyisipan atau penghapusan, tetapi memastikan kompleksitas pencarian, penyisipan, dan penghapusan tetap O(log n) bahkan pada kasus terburuk. Oleh sebab itu, AVL Tree sangat sesuai untuk aplikasi yang intensif melakukan pencarian dan membutuhkan waktu respons stabil meskipun pola data masuk berpotensi terurut.",
  operasiInti: [
    {
      kode: "OP-AVL-BALANCE",
      urutan: 1,
      nama: "getBalance(AvlNode node)",
      signature: "public int getBalance(AvlNode node)",
      ringkasan:
        "Menghitung Balance Factor (tinggi subtree kiri dikurangi tinggi subtree kanan) untuk mendeteksi ketidakseimbangan pada AvlNode sebelum menentukan rotasi.",
      penjelasanKonsep:
        "Secara konseptual, keseimbangan sebuah simpul AVL diukur melalui Balance Factor (BF), yaitu selisih tinggi subtree kiri terhadap subtree kanan yang harus berada pada rentang -1, 0, atau +1 agar pohon tetap dangkal. Di memori, setiap objek AvlNode menyimpan atribut height untuk mencatat tinggi subtree secara langsung, dengan konvensi tinggi simpul daun adalah 1 dan referensi null bernilai 0 agar program tidak perlu menelusuri seluruh cabang berulang kali. Ketika nilai BF mencapai +2 (berat kiri) atau -2 (berat kanan), salah satu sisi terbukti terlalu dalam sehingga memicu kebutuhan rotasi sebelum kemiringan merambat ke simpul di atasnya. Pada implementasi Java, method height(AvlNode n) menangani kasus null secara aman dengan mengembalikan 0, lalu getBalance(AvlNode n) menghitung height(n.left) - height(n.right) dalam waktu konstan O(1).",
      poinPenting: [
        "Simpul dinyatakan seimbang jika -1 <= BF <= +1 karena selisih tinggi maksimum yang ditoleransi antara subtree kiri dan kanan adalah 1 tingkat.",
        "BF > +1 (misalnya +2) menandakan subtree kiri terlalu tinggi (berat kiri) sehingga memerlukan rotasi kanan tunggal (Case LL) atau rotasi ganda kiri-kanan (Case LR).",
        "BF < -1 (misalnya -2) menandakan subtree kanan terlalu tinggi (berat kanan) sehingga memerlukan rotasi kiri tunggal (Case RR) atau rotasi ganda kanan-kiri (Case RL).",
        "Konvensi height(null) = 0 dan height(daun) = 1 mencegah NullPointerException sekaligus membuat perhitungan BF berjalan dalam O(1).",
      ],
      contohKodeJava: `public int height(AvlNode n) {
  return (n == null) ? 0 : n.height;
}

public int getBalance(AvlNode n) {
  if (n == null) return 0;
  return height(n.left) - height(n.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "h=3, BF=+2" },
            { id: "a1", nilai: 20, indeks: 1, catatan: "h=2, BF=+1" },
            { id: "a3", nilai: 3, indeks: 3, catatan: "h=1, BF=0" },
          ], { keterangan: "Root 30 memiliki BF = 2 - 0 = +2 (tidak seimbang, berat kiri / Case LL)." }),
          sorotan: ["a0"],
          kodeTerkait: "getBalance(30) = 2 - 0 = +2",
          narasi:
            "Subtree kiri simpul 30 memiliki tinggi 2 sedangkan subtree kanannya kosong (null, tinggi 0), sehingga getBalance(30) menghasilkan 2 - 0 = +2. Karena BF melampaui batas +1, simpul 30 terdeteksi berat kiri dan harus segera diluruskan dengan rotasi kanan agar pohon tidak terus memanjang ke kiri.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-BF-1",
          indikator: "I4",
          pertanyaan:
            "Jika tinggi subtree kiri adalah 3 dan tinggi subtree kanan adalah 1, berapa nilai Balance Factor simpul tersebut?",
          opsi: [
            {
              id: "a",
              teks: "+2 (tidak seimbang, berat kiri)",
              benar: true,
              alasan:
                "Benar. Dengan rumus height(left) - height(right), diperoleh 3 - 1 = +2. Karena nilainya lebih besar dari +1, simpul ini tidak seimbang dan condong ke sisi kiri.",
            },
            {
              id: "b",
              teks: "-2 (berat kanan)",
              alasan:
                "Kurang tepat. Rumus Balance Factor mengurangi tinggi kiri dengan tinggi kanan (3 - 1), bukan sebaliknya; tanda negatif baru muncul jika subtree kanan yang lebih tinggi.",
            },
            {
              id: "c",
              teks: "0 (seimbang)",
              alasan:
                "Kurang tepat. Nilai 0 hanya muncul ketika tinggi subtree kiri dan kanan sama persis, sedangkan pada kasus ini terdapat selisih 2 tingkat.",
            },
          ],
          petunjuk:
            "Kurangkan tinggi subtree kiri dengan tinggi subtree kanan, lalu periksa apakah hasilnya masih berada pada rentang -1 hingga +1.",
        },
        {
          id: "AVL-BF-2",
          indikator: "I2",
          pertanyaan:
            "Rentang nilai Balance Factor yang menunjukkan sebuah simpul AVL berada dalam keadaan seimbang adalah...",
          opsi: [
            {
              id: "a",
              teks: "-1, 0, atau +1",
              benar: true,
              alasan:
                "Benar. AVL Tree mengizinkan selisih tinggi maksimum 1 tingkat antara subtree kiri dan kanan karena toleransi ini sudah cukup menjaga tinggi pohon tetap O(log n) tanpa rotasi berlebihan.",
            },
            {
              id: "b",
              teks: "Hanya 0 saja",
              alasan:
                "Kurang tepat. Jika hanya 0 yang diizinkan, pohon hanya dapat terbentuk pada jumlah simpul sempurna, sehingga nilai -1 dan +1 tetap diperbolehkan pada AVL Tree.",
            },
            {
              id: "c",
              teks: "-2 sampai +2",
              alasan:
                "Kurang tepat. Begitu BF menyentuh +2 atau -2, salah satu sisi sudah tertinggal dua tingkat sehingga simpul wajib segera dirotasi.",
            },
          ],
          petunjuk:
            "Ingat bahwa selisih tinggi maksimum yang masih diizinkan antara subtree kiri dan kanan pada AVL Tree adalah 1 tingkat.",
        },
        {
          id: "AVL-BF-3",
          indikator: "I1",
          pertanyaan:
            "Berapa nilai tinggi (height) sebuah subtree kosong (null) berdasarkan konvensi AVL pada materi ini?",
          opsi: [
            {
              id: "a",
              teks: "0",
              benar: true,
              alasan:
                "Benar. Karena simpul daun ditetapkan memiliki height = 1, referensi null yang berada satu tingkat di bawah daun bernilai 0 agar rumus 1 + max(left, right) berjalan konsisten tanpa error.",
            },
            {
              id: "b",
              teks: "1",
              alasan:
                "Kurang tepat. Nilai 1 digunakan untuk simpul daun yang nyata di memori; jika null juga bernilai 1, simpul daun akan salah dihitung menjadi tinggi 2.",
            },
            {
              id: "c",
              teks: "2",
              alasan:
                "Kurang tepat. Subtree kosong tidak memiliki simpul sama sekali sehingga tingginya tidak mungkin melebihi tinggi simpul daun.",
            },
          ],
          petunjuk:
            "Perhatikan nilai kembalian operator ternary pada method height(AvlNode n) ketika n == null.",
        },
      ],
    },
    {
      kode: "OP-AVL-ROT-KANAN",
      urutan: 2,
      nama: "rotateRight(AvlNode y) - Case LL",
      signature: "public AvlNode rotateRight(AvlNode y)",
      ringkasan:
        "Melakukan rotasi kanan tunggal dalam O(1) dengan memindahkan beberapa referensi pointer untuk meluruskan cabang berat kiri-kiri (Case LL).",
      penjelasanKonsep:
        "Ketika penyisipan di sisi kiri dari anak kiri membentuk lintasan lurus miring ke kiri (Case LL, seperti 30 -> 20 -> 10), root lokal y memiliki BF = +2 sehingga memerlukan rotasi kanan tunggal agar tinggi pohon berkurang satu tingkat. Mekanisme ini bekerja di memori dengan mengalihkan pointer tanpa menyalin data: anak kiri x = y.left diangkat menjadi root baru, y diturunkan menjadi anak kanan x, dan subtree tengah T2 (x.right sebelumnya) dipindahkan ke y.left karena seluruh nilainya lebih besar dari x tetapi lebih kecil dari y. Perubahan posisi tersebut tetap mempertahankan aturan urutan BST, berbeda dari kasus zig-zag (Case LR) yang tidak dapat langsung lurus hanya dengan satu rotasi kanan. Pada kode Java, setelah pointer x.right dan y.left dialihkan, y.height wajib diperbarui terlebih dahulu sebelum x.height karena y kini berada di bawah x sehingga perhitungan tinggi x bergantung pada tinggi terbaru y.",
      poinPenting: [
        "Simpan referensi x = y.left dan t2 = x.right terlebih dahulu agar alamat subtree tengah T2 tidak hilang saat pointer diubah.",
        "Alihkan pointer rotasi x.right = y dan y.left = t2 sehingga urutan kunci BST (kiri < x < T2 < y < kanan) tetap terjaga.",
        "Perbarui y.height terlebih dahulu sebelum x.height karena y kini menjadi anak dari x; membalik urutan ini membuat x membaca nilai height lama milik y.",
        "Berbeda dari Case LR yang berbentuk zig-zag dan membutuhkan dua rotasi, Case LL cukup diselesaikan dengan satu kali rotateRight(y) dalam waktu O(1).",
      ],
      contohKodeJava: `public AvlNode rotateRight(AvlNode y) {
  AvlNode x = y.left;
  AvlNode t2 = x.right;
  x.right = y;
  y.left = t2;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  return x;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "BF=+2" },
            { id: "a1", nilai: 20, indeks: 1, catatan: "BF=+1" },
            { id: "a3", nilai: 10, indeks: 3, catatan: "BF=0" },
          ]),
          sorotan: ["a0", "a1"],
          kodeTerkait: "Case LL: rotateRight(30)",
          narasi:
            "Lintasan 30 -> 20 -> 10 miring lurus ke sisi kiri-kiri (Case LL) sehingga BF di simpul 30 mencapai +2. Karena sisi kiri lebih dalam dua tingkat dibanding sisi kanan yang kosong, rotateRight(30) dipanggil untuk menurunkan 30 dan mengangkat 20.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "a1", nilai: 20, indeks: 0, catatan: "BF=0" },
            { id: "a3", nilai: 10, indeks: 1, catatan: "BF=0" },
            { id: "a0", nilai: 30, indeks: 2, catatan: "BF=0" },
          ]),
          sorotan: ["a1"],
          kodeTerkait: "return x; // 20 jadi root, 10 kiri, 30 kanan",
          narasi:
            "Setelah pointer x.right diarahkan ke 30 dan y.left menerima subtree tengah (null), simpul 20 naik menjadi root baru dengan anak kiri 10 dan anak kanan 30. Pembaruan height dari bawah ke atas membuat BF seluruh simpul kembali menjadi 0 tanpa merusak urutan BST.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-RR-1",
          indikator: "I4",
          pertanyaan:
            "Setelah rotateRight dijalankan pada pohon miring kiri 30 -> 20 -> 10, simpul mana yang menjadi root baru?",
          opsi: [
            {
              id: "a",
              teks: "20 (dengan anak kiri 10 dan anak kanan 30)",
              benar: true,
              alasan:
                "Benar. Dalam rotateRight(30), anak kiri x = 20 diangkat ke posisi puncak sementara 30 turun ke anak kanan x, sehingga urutan BST 10 < 20 < 30 tetap valid dan pohon menjadi seimbang.",
            },
            {
              id: "b",
              teks: "10",
              alasan:
                "Kurang tepat. Nilai 10 adalah kunci terkecil sehingga harus tetap berada di sisi paling kiri agar sifat BST tidak dilanggar.",
            },
            {
              id: "c",
              teks: "30",
              alasan:
                "Kurang tepat. Simpul 30 justru merupakan root lama (y) yang diturunkan menjadi anak kanan dari 20 agar tinggi cabang kiri berkurang.",
            },
          ],
          petunjuk:
            "Pada pola Case LL (y -> x -> anak kiri), simpul tengah (x = y.left) selalu naik menggantikan posisi y.",
        },
        {
          id: "AVL-RR-2",
          indikator: "I10",
          pertanyaan:
            "Pada method rotateRight(y), mengapa tinggi y.height harus diperbarui SEBELUM x.height?",
          opsi: [
            {
              id: "a",
              teks: "Karena y sekarang menjadi anak dari x sehingga tinggi x bergantung pada tinggi terbaru y",
              benar: true,
              alasan:
                "Benar. Setelah rotasi, y berada satu tingkat di bawah x; memperbarui tinggi dari bawah ke atas memastikan x.height dihitung memakai tinggi terbaru y, bukan nilai usang sebelum rotasi.",
            },
            {
              id: "b",
              teks: "Karena y adalah root baru",
              alasan:
                "Kurang tepat. Setelah rotateRight(y), x yang naik menjadi root baru, sedangkan y turun menjadi anak kanan dari x.",
            },
            {
              id: "c",
              teks: "Urutannya tidak berpengaruh",
              alasan:
                "Kurang tepat. Jika x.height dihitung lebih dahulu, rumusnya masih membaca y.height lama sebelum rotasi sehingga hasil tinggi x menjadi keliru.",
            },
          ],
          petunjuk:
            "Tinggi sebuah simpul dihitung dari tinggi kedua anaknya; tentukan simpul mana yang berada di posisi lebih rendah setelah pointer diputar.",
        },
        {
          id: "AVL-RR-3",
          indikator: "I2",
          pertanyaan:
            "Kasus ketidakseimbangan mana yang dapat diperbaiki dengan satu kali rotateRight?",
          opsi: [
            {
              id: "a",
              teks: "Case Left-Left (BF = +2 dan anak kiri memiliki BF >= 0)",
              benar: true,
              alasan:
                "Benar. Ketika ketidakseimbangan condong lurus ke kiri-kiri (Case LL), satu kali rotasi kanan sudah cukup mengangkat anak kiri menjadi root baru dan menyeimbangkan pohon.",
            },
            {
              id: "b",
              teks: "Case Right-Right",
              alasan:
                "Kurang tepat. Case Right-Right miring ke sisi kanan-kanan sehingga harus diluruskan ke arah berlawanan menggunakan rotateLeft.",
            },
            {
              id: "c",
              teks: "Case Left-Right",
              alasan:
                "Kurang tepat. Case Left-Right berbentuk zig-zag sehingga satu kali rotateRight tidak meluruskannya; diperlukan rotasi ganda (rotateLeft pada anak kiri, lalu rotateRight pada root).",
            },
          ],
          petunjuk:
            "Bandingkan arah kemiringan cabang: cabang yang lurus ke kiri-kiri cukup diputar satu kali ke arah kanan.",
        },
      ],
    },
    {
      kode: "OP-AVL-ROT-KIRI",
      urutan: 3,
      nama: "rotateLeft(AvlNode x) - Case RR",
      signature: "public AvlNode rotateLeft(AvlNode x)",
      ringkasan:
        "Melakukan rotasi kiri tunggal dalam O(1) sebagai cerminan simetris dari rotateRight untuk meluruskan cabang berat kanan-kanan (Case RR).",
      penjelasanKonsep:
        "Operasi rotateLeft bekerja sebagai kebalikan simetris dari rotateRight untuk menangani Case RR, yaitu ketika penyisipan di sisi kanan dari anak kanan (misalnya 10 -> 20 -> 30) membuat BF di simpul x bernilai -2. Di tingkat memori, anak kanan y = x.right diangkat menjadi root baru, x diturunkan ke y.left, dan anak kiri lama milik y (subtree tengah T2) dialihkan ke x.right karena seluruh nilainya berada di antara x dan y. Berbeda dari rotasi ganda yang diperlukan saat cabang membentuk zig-zag (LR atau RL), cabang lurus ke kanan cukup diselesaikan dengan satu rotasi kiri karena perpindahan pointer langsung menyeimbangkan tinggi kedua sisi. Pada kode Java, urutan pembaruan tinggi kembali dilakukan dari bawah ke atas: x.height diperbarui lebih dahulu karena x turun menjadi anak kiri y, baru kemudian y.height dihitung sebelum y dikembalikan sebagai root baru.",
      poinPenting: [
        "Simpan y = x.right dan t2 = y.left terlebih dahulu sebelum mengubah pointer agar subtree tengah T2 tidak terputus dari memori.",
        "Lakukan penukaran pointer y.left = x dan x.right = t2 untuk mengangkat y menjadi root baru tanpa merusak aturan urutan BST.",
        "Perbarui x.height terlebih dahulu lalu y.height karena x kini berada satu tingkat di bawah y.",
        "Baik rotateLeft maupun rotateRight hanya memodifikasi sejumlah tetap pointer dan dua nilai height tanpa perulangan, sehingga kompleksitas waktunya konstan O(1).",
      ],
      contohKodeJava: `public AvlNode rotateLeft(AvlNode x) {
  AvlNode y = x.right;
  AvlNode t2 = y.left;
  y.left = x;
  x.right = t2;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  return y;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 10, indeks: 0, catatan: "BF=-2" },
            { id: "a2", nilai: 20, indeks: 2, catatan: "BF=-1" },
            { id: "a6", nilai: 30, indeks: 6, catatan: "BF=0" },
          ]),
          sorotan: ["a0", "a2"],
          kodeTerkait: "Case RR: rotateLeft(10)",
          narasi:
            "Lintasan 10 -> 20 -> 30 memanjang lurus ke sisi kanan (Case RR) sehingga root 10 memiliki BF = 0 - 2 = -2. Karena cabang kanan lebih dalam dua tingkat, rotateLeft(10) diperlukan untuk mengangkat simpul tengah 20.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "a2", nilai: 20, indeks: 0, catatan: "BF=0" },
            { id: "a0", nilai: 10, indeks: 1, catatan: "BF=0" },
            { id: "a6", nilai: 30, indeks: 2, catatan: "BF=0" },
          ]),
          sorotan: ["a2"],
          kodeTerkait: "return y; // 20 jadi root baru",
          narasi:
            "Pointer y.left kini menunjuk ke 10 dan x.right menerima T2 (null), sehingga 20 naik menjadi root baru dengan anak kiri 10 dan anak kanan 30. Tinggi 10 diperbarui lebih dahulu diikuti tinggi 20, menghasilkan BF = 0 di semua simpul.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-RL-1",
          indikator: "I4",
          pertanyaan:
            "Pada pohon miring kanan 10 -> 20 -> 30, rotasi apa yang tepat untuk menyeimbangkannya?",
          opsi: [
            {
              id: "a",
              teks: "Single Rotate Left pada node 10",
              benar: true,
              alasan:
                "Benar. Seluruh simpul miring lurus ke sisi kanan (Case Right-Right dengan BF = -2 di simpul 10), sehingga satu kali rotateLeft(10) langsung mengangkat 20 menjadi root yang seimbang.",
            },
            {
              id: "b",
              teks: "Single Rotate Right pada node 10",
              alasan:
                "Kurang tepat. Simpul 10 tidak memiliki anak kiri (10.left bernilai null), sehingga rotasi kanan tidak dapat dilakukan dan tidak mengurangi beban di sisi kanan.",
            },
            {
              id: "c",
              teks: "Double Rotation LR",
              alasan:
                "Kurang tepat. Rotasi ganda LR hanya digunakan untuk cabang miring kiri yang berbelok ke kanan (zig-zag), sedangkan 10 -> 20 -> 30 lurus ke kanan.",
            },
          ],
          petunjuk:
            "Amati arah pertumbuhan simpul dari 10 ke 20 lalu ke 30: apakah lurus ke kanan atau membentuk belokan zig-zag?",
        },
        {
          id: "AVL-RL-2",
          indikator: "I2",
          pertanyaan:
            "Dalam kondisi seperti apa Double Rotation (Left-Right atau Right-Left) dibutuhkan pada AVL Tree?",
          opsi: [
            {
              id: "a",
              teks: "Saat cabang tidak seimbang berbentuk zig-zag (misalnya berat kiri tetapi anak kiri justru berat kanan)",
              benar: true,
              alasan:
                "Benar. Pada pola zig-zag (LR atau RL), satu kali rotasi saja hanya memindahkan kemiringan ke sisi sebaliknya, sehingga anak harus dirotasi lebih dahulu agar cabang lurus baru kemudian root dirotasi.",
            },
            {
              id: "b",
              teks: "Saat pohon sudah seimbang",
              alasan:
                "Kurang tepat. Selama semua simpul berada pada rentang BF -1 hingga +1, tidak ada rotasi tunggal maupun ganda yang dijalankan.",
            },
            {
              id: "c",
              teks: "Setiap kali menyisipkan node baru",
              alasan:
                "Kurang tepat. Penyisipan yang tidak membuat |BF| melampaui 1 hanya memerlukan pembaruan height tanpa rotasi apa pun.",
            },
          ],
          petunjuk:
            "Bandingkan kasus cabang lurus (LL/RR) dengan kasus cabang berbelok (kiri lalu kanan, atau kanan lalu kiri).",
        },
        {
          id: "AVL-RL-3",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu untuk satu kali operasi rotateLeft() atau rotateRight()?",
          opsi: [
            {
              id: "a",
              teks: "O(1) karena hanya mengubah beberapa pointer dan 2 tinggi node",
              benar: true,
              alasan:
                "Benar. Tidak ada perulangan maupun rekursi di dalam fungsi rotasi; program hanya mengalihkan referensi anak dan menghitung ulang height dua simpul sehingga waktunya konstan.",
            },
            {
              id: "b",
              teks: "O(n)",
              alasan:
                "Kurang tepat. Kompleksitas O(n) terjadi jika algoritma harus mengunjungi seluruh n simpul, sedangkan rotasi hanya menyentuh simpul lokal yang sedang diperiksa.",
            },
            {
              id: "c",
              teks: "O(n log n)",
              alasan:
                "Kurang tepat. Rotasi tunggal adalah operasi pointer sederhana berbiaya tetap O(1), jauh lebih ringan dibanding operasi pengurutan O(n log n).",
            },
          ],
          petunjuk:
            "Periksa isi method rotateLeft(): berapa banyak operasi yang dijalankan dan apakah jumlahnya bergantung pada total simpul n?",
        },
      ],
    },
    {
      kode: "OP-AVL-INSERT",
      urutan: 4,
      nama: "Alur Lengkap AVL Insert",
      signature: "public AvlNode insert(AvlNode node, int key)",
      ringkasan:
        "Menggabungkan penyisipan BST standar, pembaruan height saat kembali dari rekursi, pemeriksaan Balance Factor, dan pemilihan rotasi yang tepat (LL, RR, LR, atau RL) agar tinggi pohon tetap O(log n).",
      penjelasanKonsep:
        "Penyisipan pada AVL Tree mengikuti empat langkah berurutan agar data tetap terurut sekaligus seimbang: sisip simpul baru secara rekursif seperti BST biasa, perbarui node.height saat alur rekursi kembali ke atas, hitung bf = getBalance(node), lalu pilih rotasi jika |bf| > 1. Pembaruan height wajib dijalankan pada fase pulang rekursi karena penambahan daun baru dapat mengubah kedalaman setiap simpul leluhur di sepanjang lintasan menuju root. Jika setelah pembaruan ditemukan bf > 1 atau bf < -1, perbandingan nilai key terhadap anak kiri atau kanan menentukan apakah ketidakseimbangan berbentuk lurus (LL atau RR yang cukup dengan satu rotasi) atau zig-zag (LR atau RL yang memerlukan rotasi ganda untuk meluruskan anak terlebih dahulu). Pada kode Java, setiap pemanggilan rotasi mengembalikan referensi root subtree baru yang langsung ditugaskan kembali ke pointer induknya, sehingga berbeda dari BST biasa yang berisiko merosot ke O(n) pada input terurut, operasi insert dan pencarian AVL Tree selalu terjaga di O(log n).",
      poinPenting: [
        "Empat kasus rotasi setelah insert: LL (bf > 1 && key < node.left.key -> rotateRight), RR (bf < -1 && key > node.right.key -> rotateLeft), LR (bf > 1 && key > node.left.key -> rotateLeft pada anak kiri lalu rotateRight), dan RL (bf < -1 && key < node.right.key -> rotateRight pada anak kanan lalu rotateLeft).",
        "Pembaruan node.height harus dijalankan sebelum getBalance(node) agar nilai BF mencerminkan struktur pohon terbaru setelah daun ditambahkan.",
        "Dibandingkan BST biasa yang dapat turun ke O(n) saat menerima data terurut, biaya tambahan pemeriksaan BF dan rotasi O(1) pada AVL Tree menjamin pencarian dan penyisipan tetap O(log n) pada kasus terburuk.",
      ],
      contohKodeJava: `// Setelah sisip BST & update height:
int bf = getBalance(node);
if (bf > 1 && key < node.left.key) return rotateRight(node);
if (bf < -1 && key > node.right.key) return rotateLeft(node);`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "a0", nilai: 30, indeks: 0, catatan: "BF=+2" },
            { id: "a1", nilai: 10, indeks: 1, catatan: "BF=-1" },
            { id: "a4", nilai: 20, indeks: 4, catatan: "BF=0" },
          ], { keterangan: "Zig-zag 30 -> 10 -> 20 (Case LR): rotateLeft(10) dulu lalu rotateRight(30)." }),
          sorotan: ["a1", "a4"],
          kodeTerkait: "node.left = rotateLeft(node.left); return rotateRight(node);",
          narasi:
            "Urutan penyisipan 30, 10, 20 membentuk pola zig-zag Left-Right (30 -> 10 -> 20) dengan BF = +2 di simpul 30 dan BF = -1 di simpul 10. Karena satu rotasi kanan saja tidak meluruskan cabang ini, node.left (10) diputar ke kiri terlebih dahulu agar berubah menjadi Case LL (30 -> 20 -> 10), lalu rotateRight(30) mengangkat 20 menjadi root yang seimbang.",
        },
      ],
      soalGrinding: [
        {
          id: "AVL-IN-1",
          indikator: "I4",
          pertanyaan:
            "Kita memasukkan urutan 30, 10, 20 ke dalam AVL Tree kosong. Kasus rotasi apa yang terjadi?",
          opsi: [
            {
              id: "a",
              teks: "Left-Right (LR) -> hasil akhirnya root = 20, kiri = 10, kanan = 30",
              benar: true,
              alasan:
                "Benar. Nilai 10 masuk ke kiri 30 lalu 20 masuk ke kanan 10 sehingga terbentuk zig-zag LR (bf > 1 dan 20 > 10); rotasi kiri pada 10 diikuti rotasi kanan pada 30 menghasilkan root 20 dengan anak 10 dan 30.",
            },
            {
              id: "b",
              teks: "Right-Right (RR)",
              alasan:
                "Kurang tepat. Baik 10 maupun 20 lebih kecil dari 30 sehingga keduanya berada di subtree kiri dari 30, bukan memanjang di sisi kanan.",
            },
            {
              id: "c",
              teks: "Tidak perlu rotasi",
              alasan:
                "Kurang tepat. Setelah 20 masuk, tinggi kiri simpul 30 menjadi 2 sedangkan tinggi kanannya 0, sehingga BF = +2 dan rotasi wajib dijalankan.",
            },
          ],
          petunjuk:
            "Telusuri arah tiap penyisipan dari root 30: 10 < 30 menuju kiri, lalu 20 > 10 berbelok ke kanan.",
        },
        {
          id: "AVL-IN-2",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu pencarian pada AVL Tree bahkan pada kasus terburuk (misalnya data dimasukkan secara terurut)?",
          opsi: [
            {
              id: "a",
              teks: "Selalu dijamin O(log n)",
              benar: true,
              alasan:
                "Benar. Berbeda dari BST biasa yang memanjang menjadi rantai linear saat menerima input terurut, rotasi otomatis AVL Tree selalu menjaga tinggi pohon sebanding dengan log n.",
            },
            {
              id: "b",
              teks: "O(n)",
              alasan:
                "Kurang tepat. Kompleksitas O(n) pada kasus terburuk terjadi pada BST biasa yang tidak menyeimbangkan dirinya, bukan pada AVL Tree.",
            },
            {
              id: "c",
              teks: "O(n^2)",
              alasan:
                "Kurang tepat. Pencarian pada pohon biner menelusuri satu jalur dari root ke daun; pada AVL Tree panjang jalur tersebut dibatasi O(log n), jauh lebih cepat dari O(n^2).",
            },
          ],
          petunjuk:
            "Bandingkan tinggi maksimum AVL Tree dengan BST biasa ketika menerima urutan data menaik 10, 20, 30, 40.",
        },
        {
          id: "AVL-IN-3",
          indikator: "I3",
          pertanyaan:
            "Langkah yang wajib dijalankan tepat sebelum memanggil getBalance(node) saat kembali dari rekursi insert adalah...",
          opsi: [
            {
              id: "a",
              teks: "Memperbarui node.height = 1 + Math.max(height(left), height(right))",
              benar: true,
              alasan:
                "Benar. Karena penambahan simpul baru dapat menambah kedalaman salah satu subtree, height harus diperbarui lebih dahulu agar getBalance(node) tidak membaca nilai usang dan gagal mendeteksi ketidakseimbangan.",
            },
            {
              id: "b",
              teks: "Menghapus daun",
              alasan:
                "Kurang tepat. Operasi insert bertujuan menambahkan simpul baru dan menyeimbangkannya melalui rotasi, bukan menghapus daun.",
            },
            {
              id: "c",
              teks: "Mereset height menjadi 0",
              alasan:
                "Kurang tepat. Nilai 0 hanya berlaku untuk referensi null; simpul yang valid minimal memiliki height = 1.",
            },
          ],
          petunjuk:
            "Ingat atribut apa yang dibaca oleh getBalance(node) saat menghitung selisih tinggi kedua subtree.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menghitung Balance Factor AVL Tree",
    konteksKasus: "Deteksi Ketidakseimbangan AVL",
    narasiKasus:
      "Sebuah modul indeks berbasis AVL Tree membutuhkan fungsi getBalance(AvlNode node) untuk memantau kondisi keseimbangan setiap simpul setelah penyisipan. Karena simpul daun maupun simpul dengan satu anak memiliki referensi null di salah satu sisinya, fungsi harus memeriksa kondisi null secara aman sebelum menghitung selisih tinggi subtree kiri dikurangi tinggi subtree kanan (height(left) - height(right)) agar deteksi rotasi berjalan akurat tanpa memicu NullPointerException.",
    ringkasanKonsep:
      "Fungsi getBalance(AvlNode node) mengembalikan 0 apabila node bernilai null untuk mencegah error akses memori. Jika node tidak null, tinggi subtree kiri dan kanan masing-masing dibaca sebagai 0 bila anaknya null atau diambil dari atribut height milik anak tersebut, lalu dikembalikan selisih tinggi kiri dikurangi tinggi kanan sebagai dasar penentuan rotasi AVL.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "a0", nilai: 30, indeks: 0, catatan: "h=3, BF=+2" },
          { id: "a1", nilai: 20, indeks: 1, catatan: "h=2, BF=+1" },
          { id: "a3", nilai: 10, indeks: 3, catatan: "h=1, BF=0" },
        ]),
        sorotan: ["a0"],
        kodeTerkait: "height(30.left) - height(30.right) = 2 - 0 = +2",
        narasi:
          "Pada simpul 30, subtree kiri (berakar di 20) memiliki tinggi 2 sementara anak kanannya null (tinggi 0), sehingga getBalance(30) menghasilkan 2 - 0 = +2. Nilai BF yang melampaui +1 ini menandakan simpul 30 tidak seimbang dan memicu rotasi kanan.",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "a1", nilai: 20, indeks: 0, catatan: "h=2, BF=0" },
          { id: "a3", nilai: 10, indeks: 1, catatan: "h=1, BF=0" },
          { id: "a0", nilai: 30, indeks: 2, catatan: "h=1, BF=0" },
        ]),
        sorotan: ["a1"],
        kodeTerkait: "height(20.left) - height(20.right) = 1 - 1 = 0",
        narasi:
          "Setelah rotasi kanan mengangkat 20 menjadi root dengan 10 di kiri (tinggi 1) dan 30 di kanan (tinggi 1), perhitungan getBalance(20) menghasilkan 1 - 1 = 0. Seluruh simpul kini kembali berada pada rentang seimbang.",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "a0", nilai: 30, indeks: 0, catatan: "h=3" },
      { id: "a1", nilai: 20, indeks: 1, catatan: "h=2" },
      { id: "a3", nilai: 10, indeks: 3, catatan: "h=1" },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "a1", nilai: 20, indeks: 0, catatan: "BF=0" },
      { id: "a3", nilai: 10, indeks: 1, catatan: "BF=0" },
      { id: "a0", nilai: 30, indeks: 2, catatan: "BF=0" },
    ]),
    soalTahap1: {
      id: "UA-AVL-1",
      indikator: "I2",
      pertanyaan: "Nilai Balance Factor +2 pada sebuah simpul AVL menandakan bahwa...",
      opsi: [
        {
          id: "a",
          teks: "Subtree kiri terlalu tinggi (lebih tinggi 2 tingkat dari kanan)",
          benar: true,
          alasan:
            "Benar. Karena BF dihitung dari tinggi kiri dikurangi tinggi kanan, hasil +2 berarti sisi kiri lebih dalam dua tingkat dibanding sisi kanan sehingga melampaui batas seimbang +1.",
        },
        {
          id: "b",
          teks: "Subtree kanan terlalu tinggi",
          alasan:
            "Kurang tepat. Subtree kanan yang lebih tinggi justru menghasilkan nilai BF negatif (misalnya -2), bukan positif.",
        },
        {
          id: "c",
          teks: "Pohon dalam keadaan seimbang",
          alasan:
            "Kurang tepat. Batas seimbang AVL Tree hanya mencakup -1, 0, dan +1; nilai +2 sudah mengharuskan rotasi.",
        },
      ],
      petunjuk:
        "Perhatikan tanda positif pada hasil rumus tinggi(kiri) - tinggi(kanan): sisi mana yang lebih besar?",
    },
    soalTahap2: {
      id: "UA-AVL-2",
      indikator: "I4",
      pertanyaan:
        "Pada pohon [30 (kiri 20 -> kiri 10)], berapa nilai Balance Factor di simpul 20?",
      opsi: [
        {
          id: "a",
          teks: "+1 (kiri tinggi 1, kanan tinggi 0)",
          benar: true,
          alasan:
            "Benar. Anak kiri simpul 20 adalah daun 10 (height = 1) sedangkan anak kanannya null (height = 0), sehingga BF(20) = 1 - 0 = +1 dan simpul 20 sendiri masih dalam batas seimbang.",
        },
        {
          id: "b",
          teks: "+2",
          alasan:
            "Kurang tepat. Nilai +2 adalah Balance Factor milik simpul 30 (2 - 0), bukan milik simpul 20.",
        },
        {
          id: "c",
          teks: "0",
          alasan:
            "Kurang tepat. Simpul 20 memiliki anak kiri 10 dengan tinggi 1 dan anak kanan kosong (0), sehingga selisih tingginya bukan 0.",
        },
      ],
      petunjuk:
        "Tentukan tinggi anak kiri (10) dan anak kanan (null) milik simpul 20, lalu hitung height(20.left) - height(20.right).",
    },
    soalTahap3I1: {
      id: "UA-AVL-3A",
      indikator: "I1",
      pertanyaan: "Input dan output fungsi getBalance(AvlNode node) adalah...",
      opsi: [
        {
          id: "a",
          teks: "Input: AvlNode -> Output: int (selisih tinggi kiri dan kanan)",
          benar: true,
          alasan:
            "Benar. Fungsi menerima referensi satu simpul AvlNode yang ingin diperiksa lalu mengembalikan bilangan bulat int berupa selisih tinggi kedua subtree.",
        },
        {
          id: "b",
          teks: "Input: int -> Output: boolean",
          alasan:
            "Kurang tepat. Parameter yang diperlukan adalah objek AvlNode agar fungsi dapat mengakses left dan right, sedangkan keluarannya berupa nilai selisih int, bukan boolean.",
        },
        {
          id: "c",
          teks: "Input: array -> Output: void",
          alasan:
            "Kurang tepat. AVL Tree direpresentasikan menggunakan simpul berpointer (AvlNode), dan fungsi harus mengembalikan nilai int agar pemanggil dapat memilih jenis rotasi.",
        },
      ],
      petunjuk:
        "Periksa tipe parameter dan tipe kembalian pada signature public int getBalance(AvlNode node).",
    },
    soalTahap3I2: {
      id: "UA-AVL-3B",
      indikator: "I2",
      pertanyaan: "Nilai apa yang harus dikembalikan ketika fungsi dipanggil dengan getBalance(null)?",
      opsi: [
        {
          id: "a",
          teks: "0 (mencegah NullPointerException)",
          benar: true,
          alasan:
            "Benar. Karena node null tidak memiliki objek di memori maupun anak kiri/kanan, mengembalikan 0 sejak awal melindungi program dari NullPointerException sekaligus sesuai dengan konvensi subtree kosong.",
        },
        {
          id: "b",
          teks: "1",
          alasan:
            "Kurang tepat. Nilai 1 menandakan sisi kiri lebih tinggi 1 tingkat, padahal node null tidak memiliki subtree sama sekali.",
        },
        {
          id: "c",
          teks: "-1",
          alasan:
            "Kurang tepat. Nilai -1 menandakan sisi kanan lebih tinggi 1 tingkat, sedangkan simpul kosong dianggap netral dengan nilai 0.",
        },
      ],
      petunjuk:
        "Periksa kondisi penjaga if (node == null) di awal fungsi: apa yang terjadi jika baris ini dilewati?",
    },
    langkahIdentifikasi: [
      {
        id: "L1",
        teks: "Periksa apakah node bernilai null; jika ya, langsung kembalikan 0 untuk mencegah akses pointer kosong.",
      },
      {
        id: "L2",
        teks: "Ambil tinggi subtree kiri (0 jika node.left bernilai null, selain itu baca node.left.height).",
      },
      {
        id: "L3",
        teks: "Ambil tinggi subtree kanan (0 jika node.right bernilai null, selain itu baca node.right.height).",
      },
      {
        id: "L4",
        teks: "Kembalikan selisih tinggi subtree kiri dikurangi tinggi subtree kanan.",
      },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Jumlahkan seluruh nilai key di kiri dan kanan.",
        alasan:
          "Balance Factor mengukur perbedaan kedalaman pohon melalui atribut height, bukan akumulasi nilai key yang tersimpan di simpul.",
      },
    ],
    petunjukIdentifikasi:
      "Urutkan dari perlindungan null pada node, pembacaan tinggi kiri dan kanan secara aman, hingga pengembalian selisih tingginya.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA node = null MAKA KEMBALIKAN 0", indent: 0 },
      { id: "P2", teks: "tKiri <- JIKA node.left = null MAKA 0 SELAIN ITU node.left.height", indent: 0 },
      { id: "P3", teks: "tKanan <- JIKA node.right = null MAKA 0 SELAIN ITU node.right.height", indent: 0 },
      { id: "P4", teks: "KEMBALIKAN tKiri - tKanan", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "KEMBALIKAN tKiri + tKanan",
        alasan:
          "Penjumlahan tKiri + tKanan hanya menghitung total tinggi kedua sisi, bukan selisih arah kemiringan yang dibutuhkan untuk menentukan jenis rotasi.",
      },
    ],
    petunjukPseudocode:
      "Pastikan pemeriksaan null dijalankan sebelum membaca atribut height milik anak kiri dan kanan, lalu kurangkan tKiri dengan tKanan.",
    soalEvaluasiAlgoritma: {
      id: "UA-AVL-5",
      indikator: "I5",
      pertanyaan:
        "Jika kode langsung menulis return node.left.height - node.right.height; tanpa memeriksa null pada anak kiri dan kanan, kapan program akan mengalami crash?",
      opsi: [
        {
          id: "a",
          teks: "Saat node tidak memiliki anak kiri atau kanan (misalnya simpul daun)",
          benar: true,
          alasan:
            "Benar. Berbeda dari implementasi yang memeriksa null lebih dahulu (mengembalikan 0 secara aman), mengakses .height langsung pada referensi null membuat JVM melempar NullPointerException setiap kali fungsi memeriksa daun atau simpul dengan satu anak.",
        },
        {
          id: "b",
          teks: "Hanya saat pohon berisi lebih dari 10 node",
          alasan:
            "Kurang tepat. Penyebab crash bukan jumlah simpul pohon, melainkan referensi anak yang bernilai null; bahkan pohon berisi 1 simpul saja sudah memiliki anak kiri dan kanan bernilai null.",
        },
        {
          id: "c",
          teks: "Tidak pernah crash",
          alasan:
            "Kurang tepat. Di Java, membaca atribut objek dari referensi null pasti memicu NullPointerException saat runtime, dan setiap pohon pasti memiliki simpul daun.",
        },
      ],
      petunjuk:
        "Bandingkan kondisi pointer node.left dan node.right pada simpul lengkap dengan simpul daun: apa nilainya ketika sebuah anak tidak ada?",
    },
    soalVariabelTipe: {
      id: "UA-AVL-6A",
      indikator: "I6",
      pertanyaan: "Tipe data variabel lokal tKiri dan tKanan pada method getBalance adalah...",
      opsi: [
        {
          id: "a",
          teks: "int",
          benar: true,
          alasan:
            "Benar. Variabel tKiri dan tKanan menyimpan bilangan bulat dari atribut height yang akan dikurangkan untuk menghasilkan nilai kembalian bertipe int.",
        },
        {
          id: "b",
          teks: "AvlNode",
          alasan:
            "Kurang tepat. Tipe AvlNode digunakan untuk menyimpan referensi objek simpul, sedangkan tKiri dan tKanan hanya menyimpan nilai bilangan bulat tingginya.",
        },
        {
          id: "c",
          teks: "boolean",
          alasan:
            "Kurang tepat. Tipe boolean hanya menyimpan true atau false sehingga tidak dapat digunakan untuk operasi pengurangan aritmetika tKiri - tKanan.",
        },
      ],
      petunjuk:
        "Sesuaikan tipe variabel dengan nilai atribut height dan tipe kembalian fungsi getBalance.",
    },
    namaBerkasJava: "AvlTree.java",
    kelasPendukung: [{ nama: "AvlNode.java", isi: KELAS_AVL_NODE }],
    modeKode: "isian",
    templateKodeJava: `public int getBalance(AvlNode node) {
  if ({{b:1}}) {
      return 0;
  }
  int tKiri = (node.left == null) ? 0 : node.left.height;
  int tKanan = (node.right == null) ? 0 : {{b:2}};
  return {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "node == null", petunjuk: "Cek apakah simpul kosong." },
      "2": { jawaban: "node.right.height", petunjuk: "Tinggi dari anak kanan." },
      "3": { jawaban: "tKiri - tKanan", petunjuk: "Rumus Balance Factor." },
    },
    solusiReferensiJava: `public int getBalance(AvlNode node) {
  if (node == null) {
      return 0;
  }
  int tKiri = (node.left == null) ? 0 : node.left.height;
  int tKanan = (node.right == null) ? 0 : node.right.height;
  return tKiri - tKanan;
}`,
    kasusUjiJava: [
      { nama: "berat_kiri", tag: "normal", ringkasanInput: "tKiri=2, tKanan=0", argumenEksekusi: { tKiri: 2, tKanan: 0 }, hasilDiharapkan: 2 },
      { nama: "seimbang", tag: "normal", ringkasanInput: "tKiri=1, tKanan=1", argumenEksekusi: { tKiri: 1, tKanan: 1 }, hasilDiharapkan: 0 },
      { nama: "berat_kanan", tag: "normal", ringkasanInput: "tKiri=0, tKanan=2", argumenEksekusi: { tKiri: 0, tKanan: 2 }, hasilDiharapkan: -2 },
      { nama: "node_null", tag: "kosong", ringkasanInput: "node = null", argumenEksekusi: { isNull: true }, hasilDiharapkan: 0 },
    ],
    evaluasiKodeSandbox: "avl",
    soalUjiProgramI8: {
      id: "UA-AVL-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Jika anak kiri memiliki height = 1 dan anak kanan memiliki height = 3, berapa nilai kembalian getBalance(node)?",
      opsi: [
        {
          id: "a",
          teks: "-2",
          benar: true,
          alasan:
            "Benar. Dengan rumus tKiri - tKanan, hasil 1 - 3 = -2; tanda negatif menunjukkan subtree kanan lebih tinggi 2 tingkat (berat kanan) sehingga membutuhkan rotasi.",
        },
        {
          id: "b",
          teks: "2",
          alasan:
            "Kurang tepat. Nilai 2 muncul jika urutan pengurangan terbalik menjadi tKanan - tKiri, yang justru membuat deteksi arah rotasi keliru.",
        },
        {
          id: "c",
          teks: "4",
          alasan:
            "Kurang tepat. Nilai 4 adalah hasil penjumlahan 1 + 3, bukan selisih tinggi yang diperlukan untuk menghitung Balance Factor.",
        },
      ],
      petunjuk: "Substitusikan tKiri = 1 dan tKanan = 3 ke dalam ekspresi tKiri - tKanan.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-AVL-6D-I9",
      pertanyaan: "Temukan baris yang mengandung kesalahan sintaks pada kode AVL berikut:",
      kodeBaris: [
        "public int getBalance(AvlNode node) {",
        "    if (node == null) return 0;",
        "    int tKiri = (node.left == null) ? 0 : node.left.height;",
        "    int tKanan = (node.right == null) ? 0 : node.right.height",
        "    return tKiri - tKanan;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Baris 4 tidak ditutup dengan tanda titik koma (;) setelah ekspresi ternary. Di Java, setiap pernyataan penugasan variabel wajib diakhiri titik koma agar kompilator mengenali batas akhir perintah; tanpa tanda ini, kompilator gagal membaca pernyataan pada baris berikutnya sehingga proses kompilasi terhenti.",
      petunjuk:
        "Periksa kelengkapan tanda baca penutup pernyataan pada setiap baris penugasan variabel, khususnya di ujung baris 4.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-AVL-6D-I10",
      pertanyaan: "Temukan baris yang mengandung kesalahan logika pada kode AVL berikut:",
      kodeBaris: [
        "public int getBalance(AvlNode node) {",
        "    if (node == null) return 0;",
        "    int tKiri = (node.left == null) ? 0 : node.left.height;",
        "    int tKanan = (node.right == null) ? 0 : node.right.height;",
        "    return tKiri + tKanan;",
        "}",
      ],
      barisKunci: 5,
      alasanKunci:
        "Baris 5 menggunakan operator penjumlahan (tKiri + tKanan) alih-alih pengurangan (tKiri - tKanan). Akibatnya, program dapat dikompilasi tanpa error tetapi selalu mengembalikan total tinggi kedua sisi yang bernilai positif; simpul yang sebenarnya seimbang (misalnya tinggi kiri 2 dan kanan 2) akan menghasilkan +4 sehingga memicu rotasi keliru dan merusak mekanisme penyeimbangan AVL.",
      petunjuk:
        "Kode ini lolos kompilasi, tetapi periksa apakah operator aritmetika pada baris 5 benar-benar menghitung selisih tinggi kedua subtree.",
    },
  },
};
