import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_BT: DefinisiJalurTopik = {
  kode: "TP-BT",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 1,
  nama: "Binary Tree",
  deskripsi:
    "Struktur data pohon hierarkis yang membatasi setiap simpul agar memiliki paling banyak dua anak (left dan right), sehingga jalur penyimpanan dan penelusuran bercabang teratur di memori dibandingkan struktur linear. Topik ini membahas pemetaan indeks array 0-based serta tiga pola traversal rekursif utama: Preorder, Inorder, dan Postorder.",
  prasyaratDisarankan: [],
  jenisVisual: "binary-tree",
  kerangkaKelasJava: `class TreeNode {
  int key;
  TreeNode left;
  TreeNode right;
  TreeNode(int key) { this.key = key; }
}`,
  pengantarMateri:
    "Berbeda dari array atau linked list yang menyimpan elemen secara berurutan satu arah, Binary Tree mengorganisasi data secara hierarkis dari satu simpul akar (root) dengan maksimal dua cabang per simpul. Struktur bercabang ini membuat urutan kunjungan simpul tidak tunggal, sehingga diperlukan mekanisme indeks array atau rekursi pointer agar seluruh simpul dapat diakses tanpa ada yang terlewat. Pada topik ini, Anda akan mempelajari empat operasi inti, yaitu pemetaan indeks array dan tiga traversal rekursif (Preorder, Inorder, Postorder), lalu menerapkannya dalam Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-BT-REPR",
      urutan: 1,
      nama: "Indeks Array: 2i+1 & 2i+2",
      signature: "public int anakKiri(int i)",
      ringkasan:
        "Menghitung posisi anak kiri, anak kanan, dan induk (parent) secara langsung pada representasi array 0-based menggunakan rumus aritmetika indeks tanpa memerlukan pointer.",
      penjelasanKonsep:
        "Selain menggunakan referensi objek seperti left dan right, Binary Tree dapat direpresentasikan secara padat di dalam array berindeks mulai dari 0 agar hubungan induk dan anak dapat dihitung langsung tanpa overhead memori pointer. Karena setiap tingkat pohon biner memiliki kapasitas dua kali lipat dari tingkat sebelumnya, penempatan simpul level demi level dari kiri ke kanan memetakan simpul di indeks i ke anak kiri pada 2*i + 1, anak kanan pada 2*i + 2, dan induk (untuk i > 0) pada pembagian bulat (i - 1) / 2. Mekanisme indeks ini menghasilkan navigasi dalam waktu konstan O(1) dan sangat efisien untuk pohon lengkap atau hampir lengkap, tetapi menyisakan banyak slot array kosong jika pohon sangat miring (skewed) dibandingkan representasi berbasis pointer TreeNode. Dalam implementasi Java, ketiga hubungan tersebut cukup ditulis sebagai operasi aritmetika integer sederhana yang mengembalikan indeks tujuan, dengan tetap memeriksa batas panjang array saat mengakses elemennya.",
      poinPenting: [
        "Simpul akar (root) selalu ditempatkan di indeks 0 sehingga seluruh perhitungan posisi turunan bertitik tolak dari indeks tersebut.",
        "Dari simpul di indeks i, anak kiri selalu berada di 2 * i + 1 dan anak kanan di 2 * i + 2 karena kapasitas posisi berlipat dua pada setiap tingkat.",
        "Posisi induk (parent) untuk simpul dengan i > 0 diperoleh dari pembagian bulat (i - 1) / 2, karena pembulatan ke bawah pada integer Java memetakan baik anak kiri (ganjil) maupun anak kanan (genap) ke induk yang sama.",
        "Representasi array unggul untuk akses indeks O(1) tanpa pointer pada pohon lengkap, sedangkan representasi pointer TreeNode lebih hemat memori pada pohon yang tidak seimbang.",
      ],
      contohKodeJava: `public int anakKiri(int i) { return 2 * i + 1; }
public int anakKanan(int i) { return 2 * i + 2; }
public int parent(int i) { return (i - 1) / 2; }`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { arrayTampil: [10, 5, 15, 3, 7], keterangan: "Indeks 1 (nilai 5) punya anak kiri di 2(1)+1 = 3 (nilai 3) dan anak kanan di 4 (nilai 7)." }),
          sorotan: ["t1", "t3", "t4"],
          kodeTerkait: "anakKiri(1) = 3; anakKanan(1) = 4;",
          narasi:
            "Karena root 10 menempati indeks 0, anak kirinya (simpul 5) berada di indeks 1; dari indeks 1 tersebut, rumus 2*1 + 1 menempatkan anak kiri (3) di indeks 3 dan rumus 2*1 + 2 menempatkan anak kanan (7) di indeks 4.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-R-1",
          indikator: "I4",
          pertanyaan: "Pada representasi array Binary Tree 0-based [10, 5, 15, 3, 7], berapakah indeks anak kanan dari simpul di indeks 1?",
          opsi: [
            { id: "a", teks: "4 (bernilai 7)", benar: true, alasan: "Tepat. Pada array 0-based, anak kanan dari indeks i dihitung dengan 2 * i + 2, sehingga untuk i = 1 diperoleh 2 * 1 + 2 = 4 yang menyimpan nilai 7." },
            { id: "b", teks: "3 (bernilai 3)", alasan: "Kurang tepat. Indeks 3 diperoleh dari rumus 2 * 1 + 1, sehingga posisi tersebut merupakan anak kiri dari simpul 5, bukan anak kanannya." },
            { id: "c", teks: "2 (bernilai 15)", alasan: "Kurang tepat. Indeks 2 adalah anak kanan dari root di indeks 0, sehingga simpul 15 merupakan saudara (sibling) dari simpul di indeks 1." },
          ],
          petunjuk: "Substitusikan i = 1 ke rumus anak kanan pada array 0-based, yaitu 2 * i + 2.",
        },
        {
          id: "BT-R-2",
          indikator: "I2",
          pertanyaan: "Berapakah jumlah maksimal anak yang dapat dimiliki oleh satu simpul pada Binary Tree?",
          opsi: [
            { id: "a", teks: "2 (left dan right)", benar: true, alasan: "Tepat. Batasan biner (maksimal dua anak: left dan right) membuat percabangan terukur, sehingga setiap simpul cukup menyimpan dua referensi atau dipetakan dengan faktor pengali 2 pada array." },
            { id: "b", teks: "3", alasan: "Kurang tepat. Jika satu simpul dapat memiliki tiga anak, struktur tersebut termasuk Ternary Tree, bukan Binary Tree yang membatasi maksimal dua anak." },
            { id: "c", teks: "Tidak terbatas", alasan: "Kurang tepat. Pohon yang mengizinkan jumlah anak tidak terbatas per simpul disebut General Tree, sehingga tidak dapat dipetakan dengan rumus indeks biner 2*i + 1 dan 2*i + 2." },
          ],
          petunjuk: "Perhatikan makna kata Binary dan jumlah referensi anak (left dan right) yang disediakan kelas TreeNode.",
        },
        {
          id: "BT-R-3",
          indikator: "I1",
          pertanyaan: "Induk (parent) dari simpul yang berada di indeks 4 pada array Binary Tree 0-based adalah indeks...",
          opsi: [
            { id: "a", teks: "1", benar: true, alasan: "Tepat. Rumus induk adalah pembagian bulat (i - 1) / 2, sehingga (4 - 1) / 2 = 3 / 2 menghasilkan 1 karena pembagian integer di Java membuang sisa pecahan." },
            { id: "b", teks: "2", alasan: "Kurang tepat. Nilai 2 muncul jika lupa mengurangi 1 terlebih dahulu (4 / 2 = 2); pada indeks 0-based, pengurangan 1 diperlukan agar anak kiri (indeks 3) dan anak kanan (indeks 4) sama-sama kembali ke indeks 1." },
            { id: "c", teks: "0", alasan: "Kurang tepat. Indeks 0 adalah root sekaligus kakek dari simpul di indeks 4, karena indeks 4 merupakan anak kanan dari indeks 1, bukan anak langsung dari root." },
          ],
          petunjuk: "Gunakan rumus pembagian bulat (i - 1) / 2 untuk i = 4 dan ingat bahwa pembagian integer membulatkan hasil ke bawah.",
        },
      ],
    },
    {
      kode: "OP-BT-PREORDER",
      urutan: 2,
      nama: "preorder(TreeNode node)",
      signature: "public void preorder(TreeNode node)",
      ringkasan:
        "Menelusuri seluruh simpul pohon secara rekursif dengan memproses simpul saat ini terlebih dahulu, diikuti subtree kiri lalu subtree kanan (Root -> Kiri -> Kanan).",
      penjelasanKonsep:
        "Traversal Preorder memproses setiap simpul tepat saat pertama kali dikunjungi sebelum turun ke cabang-cabangnya, sehingga cocok untuk menyalin struktur pohon atau mencatat hierarki dari atas ke bawah. Secara mekanisme komputasi, setiap pemanggilan rekursif menumpuk alamat simpul pada call stack memori, mencetak node.key lebih dahulu, lalu menuntaskan seluruh subtree node.left sebelum beralih ke node.right dengan total kompleksitas waktu O(n) dan ruang stack O(h) sesuai tinggi pohon. Tanpa kondisi henti (base case) if (node == null) return;, rekursi akan mencoba mengakses atribut dari referensi null di ujung daun dan memicu NullPointerException. Dalam kode Java, pola ini diwujudkan dengan menempatkan perintah cetak atau penyimpanan node.key tepat sebelum pemanggilan preorder(node.left) dan preorder(node.right).",
      poinPenting: [
        "Urutan eksekusi Preorder adalah Root -> Subtree Kiri -> Subtree Kanan, sehingga simpul akar selalu diproses paling awal.",
        "Kondisi henti if (node == null) return; wajib berada di baris awal method untuk menghentikan rekursi saat melewati daun dan mencegah NullPointerException.",
        "Seluruh subtree kiri harus selesai ditelusuri hingga habis sebelum call stack kembali ke induk untuk memasuki subtree kanan.",
        "Berbeda dari Inorder dan Postorder, Preorder mempertahankan urutan top-down sehingga ideal untuk menyalin atau merekonstruksi struktur pohon.",
      ],
      contohKodeJava: `public void preorder(TreeNode node) {
  if (node == null) return;
  System.out.print(node.key + " ");
  preorder(node.left);
  preorder(node.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [10, 5, 3] }),
          sorotan: ["t0", "t1", "t3"],
          kodeTerkait: "cetak(10) -> cetak(5) -> cetak(3)",
          narasi:
            "Eksekusi dimulai dari root 10 yang langsung dicetak, lalu rekursi turun ke anak kiri 5 (dicetak) dan terus menelusuri anak kirinya lagi ke daun 3 (dicetak) sebelum memproses cabang kanan.",
        },
        {
          langkahId: "f2",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
          sorotan: ["t4", "t2"],
          kodeTerkait: "-> cetak(7) -> cetak(15)",
          narasi:
            "Setelah kedua cabang daun 3 bernilai null dan panggilan kembali ke induk 5 melalui call stack, rekursi memproses anak kanan 7 lalu kembali ke root 10 untuk mengunjungi subtree kanan 15.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-PRE-1",
          indikator: "I4",
          pertanyaan: "Urutan Preorder dari Binary Tree dengan root 10, anak kiri 5 (memiliki anak kiri 3 dan anak kanan 7), serta anak kanan 15 adalah...",
          opsi: [
            { id: "a", teks: "10, 5, 3, 7, 15", benar: true, alasan: "Tepat. Preorder mencetak root 10 terlebih dahulu, lalu menuntaskan seluruh subtree kiri secara top-down (5, kemudian anak kirinya 3, lalu anak kanannya 7), baru berpindah ke subtree kanan 15." },
            { id: "b", teks: "3, 5, 7, 10, 15", alasan: "Kurang tepat. Urutan tersebut dihasilkan oleh Inorder (Kiri -> Root -> Kanan) karena simpul 10 dicetak di tengah setelah subtree kiri selesai." },
            { id: "c", teks: "3, 7, 5, 15, 10", alasan: "Kurang tepat. Urutan tersebut adalah hasil Postorder (Kiri -> Kanan -> Root) karena root 10 baru dicetak paling akhir." },
          ],
          petunjuk: "Mulai dengan mencetak root, tuntaskan seluruh subtree kiri terlebih dahulu, lalu lanjutkan ke subtree kanan.",
        },
        {
          id: "BT-PRE-2",
          indikator: "I2",
          pertanyaan: "Mengapa baris if (node == null) return; wajib diletakkan di awal method rekursif traversal?",
          opsi: [
            { id: "a", teks: "Sebagai base case agar rekursi berhenti saat mencapai ujung daun dan mencegah NullPointerException", benar: true, alasan: "Tepat. Saat rekursi memanggil node.left atau node.right dari simpul daun, argumen yang dikirim bernilai null; tanpa pengecekan ini, akses node.key akan langsung memicu NullPointerException." },
            { id: "b", teks: "Untuk menghapus simpul daun dari memori", alasan: "Kurang tepat. Operasi traversal hanya membaca dan mengunjungi simpul tanpa mengubah referensi atau menghapus node di memori." },
            { id: "c", teks: "Agar hanya simpul root yang dicetak", alasan: "Kurang tepat. Baris tersebut hanya menghentikan cabang yang sudah kosong (null), sedangkan semua simpul yang valid tetap dicetak." },
          ],
          petunjuk: "Pikirkan akibatnya pada baris node.key jika method menerima argumen null dari anak simpul daun.",
        },
        {
          id: "BT-PRE-3",
          indikator: "I3",
          pertanyaan: "Urutan tiga aksi utama di dalam tubuh method Preorder (setelah base case) adalah...",
          opsi: [
            { id: "a", teks: "Cetak Root -> Rekursi Kiri -> Rekursi Kanan", benar: true, alasan: "Tepat. Awalan 'Pre' menandakan pemrosesan simpul induk dilakukan sebelum memasuki kedua cabang rekursifnya." },
            { id: "b", teks: "Rekursi Kiri -> Cetak Root -> Rekursi Kanan", alasan: "Kurang tepat. Meletakkan perintah cetak di antara rekursi kiri dan kanan akan menghasilkan traversal Inorder, bukan Preorder." },
            { id: "c", teks: "Rekursi Kiri -> Rekursi Kanan -> Cetak Root", alasan: "Kurang tepat. Meletakkan perintah cetak paling akhir setelah kedua cabang selesai akan menghasilkan traversal Postorder." },
          ],
          petunjuk: "Ingat arti awalan 'Pre' yang menunjukkan posisi pemrosesan simpul induk terhadap pemanggilan rekursif.",
        },
      ],
    },
    {
      kode: "OP-BT-INORDER",
      urutan: 3,
      nama: "inorder(TreeNode node)",
      signature: "public void inorder(TreeNode node)",
      ringkasan:
        "Menelusuri pohon dengan menuntaskan subtree kiri terlebih dahulu, memproses simpul induk di tengah, lalu melanjutkan ke subtree kanan (Kiri -> Root -> Kanan).",
      penjelasanKonsep:
        "Traversal Inorder menunda pemrosesan simpul induk sampai seluruh cabang kirinya selesai ditelusuri, lalu segera berlanjut ke cabang kanan. Di memori, call stack menahan eksekusi setiap simpul induk selama rekursi terus turun mengikuti pointer node.left hingga menemui null, sehingga simpul paling kiri selalu dicetak lebih dahulu sebelum tumpukan dilepas satu per satu. Karena pola Kiri -> Root -> Kanan tersebut, Inorder memiliki keunggulan khas dibandingkan Preorder dan Postorder: apabila dijalankan pada Binary Search Tree (BST) yang valid, keluarannya selalu terurut menaik (ascending) dalam waktu O(n). Pada implementasi Java, perbedaan satu-satunya dari Preorder hanyalah memindahkan baris cetak node.key ke posisi di antara pemanggilan inorder(node.left) dan inorder(node.right).",
      poinPenting: [
        "Urutan eksekusi Inorder adalah Subtree Kiri -> Root -> Subtree Kanan, sehingga simpul paling kiri pada pohon diproses pertama kali.",
        "Jika dijalankan pada Binary Search Tree (BST) yang memenuhi aturan kiri < root < kanan, Inorder menghasilkan urutan data menaik (ascending) tanpa algoritma pengurutan tambahan.",
        "Berbeda dari Preorder yang memproses simpul saat baru tiba, Inorder menunda pemrosesan di call stack sampai seluruh subtree kiri selesai.",
      ],
      contohKodeJava: `public void inorder(TreeNode node) {
  if (node == null) return;
  inorder(node.left);
  System.out.print(node.key + " ");
  inorder(node.right);
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [3, 5, 7, 10, 15] }),
          sorotan: ["t3", "t1", "t4", "t0", "t2"],
          kodeTerkait: "inorder(left) -> cetak(root) -> inorder(right)",
          narasi:
            "Rekursi menuruni pointer left dari 10 ke 5 hingga daun terkiri 3 (dicetak pertama), lalu kembali mencetak induk 5, mengunjungi anak kanan 7, kembali mencetak root 10, dan berakhir di subtree kanan 15.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-IN-1",
          indikator: "I4",
          pertanyaan: "Urutan Inorder dari pohon dengan root 10, anak kiri 5 (anak kiri 3 dan anak kanan 7), serta anak kanan 15 adalah...",
          opsi: [
            { id: "a", teks: "3, 5, 7, 10, 15", benar: true, alasan: "Tepat. Rekursi turun sampai simpul paling kiri (3), kembali ke induknya (5), menelusuri anak kanannya (7), naik ke root (10), lalu menyelesaikan subtree kanan (15)." },
            { id: "b", teks: "10, 5, 3, 7, 15", alasan: "Kurang tepat. Urutan tersebut mencetak root 10 lebih dahulu sehingga merupakan hasil Preorder, bukan Inorder." },
            { id: "c", teks: "3, 7, 5, 15, 10", alasan: "Kurang tepat. Urutan tersebut memproses kedua anak sebelum induknya sehingga merupakan hasil Postorder." },
          ],
          petunjuk: "Ikuti urutan Kiri -> Root -> Kanan mulai dari simpul paling kiri terlebih dahulu.",
        },
        {
          id: "BT-IN-2",
          indikator: "I5",
          pertanyaan: "Sifat khusus traversal Inorder ketika dijalankan pada Binary Search Tree (BST) yang valid adalah...",
          opsi: [
            { id: "a", teks: "Menghasilkan urutan nilai terurut menaik (ascending)", benar: true, alasan: "Tepat. Pada BST, seluruh nilai di subtree kiri lebih kecil daripada induk dan subtree kanan lebih besar, sehingga pola Kiri -> Root -> Kanan otomatis menghasilkan urutan menaik." },
            { id: "b", teks: "Selalu mencetak root paling pertama", alasan: "Kurang tepat. Mencetak root di urutan pertama adalah karakteristik Preorder, sedangkan Inorder baru mencetak root setelah subtree kiri selesai." },
            { id: "c", teks: "Menghapus semua simpul daun setelah dikunjungi", alasan: "Kurang tepat. Traversal Inorder bersifat hanya-baca dan tidak memodifikasi struktur pointer pohon." },
          ],
          petunjuk: "Amati hasil 3, 5, 7, 10, 15 pada contoh visual di atas dan kaitkan dengan aturan penempatan nilai pada BST.",
        },
        {
          id: "BT-IN-3",
          indikator: "I3",
          pertanyaan: "Di manakah posisi perintah cetak pada method inorder(TreeNode node)?",
          opsi: [
            { id: "a", teks: "Di antara inorder(node.left) dan inorder(node.right)", benar: true, alasan: "Tepat. Penempatan perintah cetak di tengah membuat simpul induk baru diproses setelah panggilan rekursif subtree kiri selesai dan sebelum subtree kanan dimulai." },
            { id: "b", teks: "Sebelum inorder(node.left)", alasan: "Kurang tepat. Jika perintah cetak diletakkan sebelum rekursi kiri, simpul induk diproses lebih dahulu sehingga perilakunya berubah menjadi Preorder." },
            { id: "c", teks: "Setelah inorder(node.right)", alasan: "Kurang tepat. Jika perintah cetak diletakkan setelah rekursi kanan, simpul induk diproses paling akhir sehingga perilakunya berubah menjadi Postorder." },
          ],
          petunjuk: "Ingat makna awalan 'In' yang menunjukkan pemrosesan root berada di antara kedua cabang.",
        },
      ],
    },
    {
      kode: "OP-BT-POSTORDER",
      urutan: 4,
      nama: "postorder(TreeNode node)",
      signature: "public void postorder(TreeNode node)",
      ringkasan:
        "Menelusuri pohon secara bottom-up dengan menyelesaikan subtree kiri dan subtree kanan terlebih dahulu sebelum memproses simpul induk (Kiri -> Kanan -> Root).",
      penjelasanKonsep:
        "Traversal Postorder menunda pemrosesan setiap simpul induk sampai seluruh keturunan di sebelah kiri maupun kanannya selesai ditangani, sehingga alur datanya bergerak dari daun ke atas (bottom-up). Di memori, call stack menahan eksekusi cetak pada simpul induk selama rekursi menuntaskan kedua cabang pointer node.left dan node.right hingga mencapai kondisi null. Berbeda dari Preorder yang memproses induk terlebih dahulu (top-down), pola bottom-up pada Postorder sangat diperlukan ketika hasil simpul induk bergantung pada hasil anak-anaknya, misalnya saat menghitung tinggi (height) pohon, mengevaluasi expression tree, atau membebaskan seluruh simpul pohon secara aman. Dalam kode Java, hal ini dicapai dengan meletakkan perintah pemrosesan node.key paling akhir setelah kedua panggilan postorder(node.left) dan postorder(node.right).",
      poinPenting: [
        "Urutan eksekusi Postorder adalah Subtree Kiri -> Subtree Kanan -> Root, sehingga pemrosesan berlangsung dari bawah ke atas (bottom-up).",
        "Pada pohon yang tidak kosong, simpul root utama selalu diproses paling akhir karena harus menunggu seluruh subtree kiri dan kanannya selesai.",
        "Dibandingkan Preorder (top-down) dan Inorder (terurut pada BST), Postorder dipilih saat perhitungan atau penghapusan induk bergantung pada penyelesaian anak-anaknya terlebih dahulu.",
      ],
      contohKodeJava: `public void postorder(TreeNode node) {
  if (node == null) return;
  postorder(node.left);
  postorder(node.right);
  System.out.print(node.key + " ");
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("binary-tree", [
            { id: "t0", nilai: 10, indeks: 0 },
            { id: "t1", nilai: 5, indeks: 1 },
            { id: "t2", nilai: 15, indeks: 2 },
            { id: "t3", nilai: 3, indeks: 3 },
            { id: "t4", nilai: 7, indeks: 4 },
          ], { urutanKunjungan: [3, 7, 5, 15, 10] }),
          sorotan: ["t3", "t4", "t1", "t2", "t0"],
          kodeTerkait: "postorder(left) -> postorder(right) -> cetak(root)",
          narasi:
            "Subtree kiri dari 5 diselesaikan lebih dahulu (daun 3 lalu daun 7) sebelum induk 5 dicetak; setelah subtree kanan 15 selesai diproses, barulah root utama 10 dicetak paling terakhir.",
        },
      ],
      soalGrinding: [
        {
          id: "BT-PO-1",
          indikator: "I4",
          pertanyaan: "Urutan Postorder dari pohon dengan root 10, anak kiri 5 (anak kiri 3 dan anak kanan 7), serta anak kanan 15 adalah...",
          opsi: [
            { id: "a", teks: "3, 7, 5, 15, 10", benar: true, alasan: "Tepat. Pada subtree kiri, kedua anak dari 5 (yaitu 3 dan 7) diproses sebelum 5; kemudian subtree kanan 15 diselesaikan agar root utama 10 dapat dicetak paling akhir." },
            { id: "b", teks: "10, 5, 3, 7, 15", alasan: "Kurang tepat. Urutan tersebut mendahulukan root 10 sebelum anak-anaknya, yang merupakan ciri Preorder." },
            { id: "c", teks: "3, 5, 7, 10, 15", alasan: "Kurang tepat. Urutan tersebut memproses induk di antara anak kiri dan anak kanan, yang merupakan ciri Inorder." },
          ],
          petunjuk: "Pastikan anak kiri dan anak kanan sebuah simpul sudah selesai diproses sebelum simpul induknya dicetak.",
        },
        {
          id: "BT-PO-2",
          indikator: "I5",
          pertanyaan: "Pada skenario manakah traversal Postorder paling tepat digunakan?",
          opsi: [
            { id: "a", teks: "Saat memproses anak terlebih dahulu sebelum induk, misalnya menghitung tinggi pohon atau mengevaluasi expression tree", benar: true, alasan: "Tepat. Operasi seperti menghitung tinggi pohon atau mengevaluasi operator pada expression tree memerlukan nilai dari kedua anak terlebih dahulu sebelum induknya dapat dihitung." },
            { id: "b", teks: "Saat ingin menyalin struktur pohon dari atas ke bawah", alasan: "Kurang tepat. Menyalin pohon dari atas ke bawah memerlukan pembuatan simpul induk sebelum anak-anaknya, sehingga Preorder lebih sesuai." },
            { id: "c", teks: "Saat ingin menghasilkan urutan data menaik dari BST", alasan: "Kurang tepat. Mengambil data terurut menaik pada BST memerlukan pola Kiri -> Root -> Kanan yang dimiliki oleh Inorder." },
          ],
          petunjuk: "Pertimbangkan kasus yang membutuhkan hasil dari simpul anak terlebih dahulu sebelum induknya dapat diproses.",
        },
        {
          id: "BT-PO-3",
          indikator: "I1",
          pertanyaan: "Pada traversal Postorder untuk pohon apa pun yang tidak kosong, simpul manakah yang selalu muncul paling terakhir?",
          opsi: [
            { id: "a", teks: "Root utama pohon", benar: true, alasan: "Tepat. Karena pemanggilan postorder(root) harus menunggu selesainya seluruh subtree kiri dan subtree kanan sebelum mengeksekusi perintah cetak miliknya, root utama selalu keluar terakhir." },
            { id: "b", teks: "Daun paling kiri", alasan: "Kurang tepat. Rekursi selalu turun ke kiri terlebih dahulu sehingga daun paling kiri justru menjadi simpul yang diproses paling awal." },
            { id: "c", teks: "Anak kiri root", alasan: "Kurang tepat. Anak kiri root selesai diproses sebelum rekursi berpindah ke subtree kanan dan akhirnya kembali ke root utama." },
          ],
          petunjuk: "Ingat arti awalan 'Post' yang menempatkan pemrosesan induk di akhir setelah seluruh cabangnya tuntas.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Penelusuran Preorder Binary Tree",
    konteksKasus: "Penelusuran Struktur Folder",
    narasiKasus:
      "Sebuah aplikasi pengelola direktori menyimpan struktur folder biner ke dalam Binary Tree berisi simpul [10, 5, 15, 3, 7] dan perlu mencatat setiap folder induk sebelum membuka subfoldernya. Untuk memenuhi urutan top-down tersebut, lengkapi method rekursif preorder(TreeNode node) agar memproses simpul dengan pola Root -> Kiri -> Kanan tanpa memicu kesalahan saat mencapai cabang kosong.",
    ringkasanKonsep:
      "Method preorder memeriksa base case node == null di awal agar rekursi berhenti aman saat melewati simpul daun, lalu memproses node.key terlebih dahulu sebelum menelusuri pointer node.left dan node.right melalui call stack. Penempatan pemrosesan sebelum kedua panggilan rekursif inilah yang membedakan Preorder (top-down) dari Inorder dan Postorder.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("binary-tree", [
          { id: "t0", nilai: 10, indeks: 0 },
          { id: "t1", nilai: 5, indeks: 1 },
          { id: "t2", nilai: 15, indeks: 2 },
          { id: "t3", nilai: 3, indeks: 3 },
          { id: "t4", nilai: 7, indeks: 4 },
        ], { urutanKunjungan: [10, 5, 3] }),
        sorotan: ["t0", "t1", "t3"],
        kodeTerkait: "hasil.add(node.key); preorder(node.left);",
        narasi:
          "Eksekusi dimulai di root 10 yang langsung dicatat ke daftar hasil, lalu rekursi menelusuri pointer left ke 5 (dicatat) dan turun lagi ke daun kiri 3 (dicatat).",
      },
      {
        langkahId: "u2",
        state: buatTree("binary-tree", [
          { id: "t0", nilai: 10, indeks: 0 },
          { id: "t1", nilai: 5, indeks: 1 },
          { id: "t2", nilai: 15, indeks: 2 },
          { id: "t3", nilai: 3, indeks: 3 },
          { id: "t4", nilai: 7, indeks: 4 },
        ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
        sorotan: ["t4", "t2"],
        kodeTerkait: "preorder(node.right);",
        narasi:
          "Setelah cabang null pada daun 3 mengembalikan alur ke simpul 5, rekursi memproses anak kanan 7 lalu kembali ke root 10 untuk mengunjungi anak kanan 15, menghasilkan urutan lengkap [10, 5, 3, 7, 15].",
      },
    ],
    keadaanAwal: buatTree("binary-tree", [
      { id: "t0", nilai: 10, indeks: 0 },
      { id: "t1", nilai: 5, indeks: 1 },
      { id: "t2", nilai: 15, indeks: 2 },
      { id: "t3", nilai: 3, indeks: 3 },
      { id: "t4", nilai: 7, indeks: 4 },
    ]),
    keadaanAkhir: buatTree("binary-tree", [
      { id: "t0", nilai: 10, indeks: 0 },
      { id: "t1", nilai: 5, indeks: 1 },
      { id: "t2", nilai: 15, indeks: 2 },
      { id: "t3", nilai: 3, indeks: 3 },
      { id: "t4", nilai: 7, indeks: 4 },
    ], { urutanKunjungan: [10, 5, 3, 7, 15] }),
    soalTahap1: {
      id: "UA-BT-1",
      indikator: "I2",
      pertanyaan: "Kondisi henti (base case) yang wajib ditulis pada awal traversal rekursif Binary Tree adalah...",
      opsi: [
        { id: "a", teks: "if (node == null) return;", benar: true, alasan: "Tepat. Ketika rekursi bergerak ke anak dari simpul daun, referensi yang diterima adalah null; pengecekan ini segera menghentikan panggilan cabang tersebut sebelum mengakses atribut node." },
        { id: "b", teks: "if (node.key == 0) return;", alasan: "Kurang tepat. Nilai 0 bisa menjadi data key yang sah di dalam pohon, selain itu mengakses node.key saat node bernilai null tetap memicu NullPointerException." },
        { id: "c", teks: "Tidak perlu base case", alasan: "Kurang tepat. Tanpa kondisi henti, pemanggilan rekursif terus berlanjut ke cabang kosong hingga mencoba membaca node.key pada referensi null dan menyebabkan NullPointerException." },
      ],
      petunjuk: "Tentukan kondisi yang menandakan bahwa suatu cabang pointer tidak lagi menunjuk ke objek simpul.",
    },
    soalTahap2: {
      id: "UA-BT-2",
      indikator: "I4",
      pertanyaan: "Setelah simpul 3 dikunjungi pada traversal Preorder pohon [10, 5, 15, 3, 7], simpul manakah yang dikunjungi tepat sesudahnya?",
      opsi: [
        { id: "a", teks: "7", benar: true, alasan: "Tepat. Karena 3 adalah daun (left dan right bernilai null), panggilan rekursif selesai dan call stack kembali ke induknya (5) untuk segera mengeksekusi cabang kanannya, yaitu 7." },
        { id: "b", teks: "15", alasan: "Kurang tepat. Simpul 15 berada di subtree kanan milik root 10, sehingga baru dikunjungi setelah seluruh subtree kiri milik 10 (termasuk anak kanan dari 5, yaitu 7) tuntas." },
        { id: "c", teks: "5", alasan: "Kurang tepat. Pada Preorder, simpul 5 sudah dicetak sebelum rekursi turun ke anak kirinya (3), sehingga saat kembali ke 5 eksekusi langsung melanjutkan ke baris preorder(node.right)." },
      ],
      petunjuk: "Telusuri alur kembalinya call stack dari daun 3 ke induknya (5), lalu perhatikan cabang mana yang belum dikunjungi.",
    },
    soalTahap3I1: {
      id: "UA-BT-3A",
      indikator: "I1",
      pertanyaan: "Keluaran traversal Preorder untuk Binary Tree [20, 10, 30, 5, 12] adalah...",
      opsi: [
        { id: "a", teks: "20, 10, 5, 12, 30", benar: true, alasan: "Tepat. Root 20 dicetak terlebih dahulu, kemudian seluruh subtree kiri dituntaskan (10, anak kiri 5, anak kanan 12), lalu diakhiri dengan subtree kanan 30." },
        { id: "b", teks: "5, 10, 12, 20, 30", alasan: "Kurang tepat. Urutan menaik tersebut dihasilkan oleh Inorder (Kiri -> Root -> Kanan), bukan Preorder." },
        { id: "c", teks: "5, 12, 10, 30, 20", alasan: "Kurang tepat. Urutan yang menempatkan root 20 paling akhir tersebut adalah hasil Postorder (Kiri -> Kanan -> Root)." },
      ],
      petunjuk: "Terapkan urutan Root -> Kiri -> Kanan secara konsisten pada setiap subtree.",
    },
    soalTahap3I2: {
      id: "UA-BT-3B",
      indikator: "I2",
      pertanyaan: "Jika pohon dalam keadaan kosong (root == null), apakah yang dicetak oleh pemanggilan preorder(root)?",
      opsi: [
        { id: "a", teks: "Tidak mencetak apa pun (kosong)", benar: true, alasan: "Tepat. Kondisi if (node == null) return; langsung terpenuhi pada pemanggilan pertama, sehingga method berhenti sebelum mencapai baris cetak." },
        { id: "b", teks: "Mencetak 0", alasan: "Kurang tepat. Tidak ada simpul yang tersimpan pada pohon kosong, sehingga tidak ada nilai key yang dibaca atau dicetak." },
        { id: "c", teks: "Terjadi kesalahan saat dijalankan", alasan: "Kurang tepat. Program berjalan aman tanpa NullPointerException justru karena base case memeriksa node == null sebelum mengakses node.key." },
      ],
      petunjuk: "Periksa apa yang terjadi pada baris pertama method ketika argumen node bernilai null.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah node bernilai null; jika ya, segera kembali (return)." },
      { id: "L2", teks: "Catat atau cetak nilai key milik node saat ini." },
      { id: "L3", teks: "Panggil preorder secara rekursif pada anak kiri (node.left)." },
      { id: "L4", teks: "Panggil preorder secara rekursif pada anak kanan (node.right)." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Ubah node.left menjadi null setelah dikunjungi.",
        alasan: "Traversal bertujuan membaca isi pohon tanpa memodifikasi struktur; mengubah node.left menjadi null akan memutus referensi subtree kiri secara permanen di memori.",
      },
    ],
    petunjukIdentifikasi: "Susun urutan dari pengecekan kondisi henti, pemrosesan root, penelusuran cabang kiri, hingga cabang kanan.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA node = null MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "CETAK node.key", indent: 0 },
      { id: "P3", teks: "preorder(node.left)", indent: 0 },
      { id: "P4", teks: "preorder(node.right)", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "CETAK node.left.key sebelum cek null",
        alasan: "Mengakses node.left.key sebelum memastikan node dan node.left tidak bernilai null akan memicu NullPointerException ketika traversal mencapai simpul daun.",
      },
    ],
    petunjukPseudocode: "Susun empat baris rekursi Preorder dari kondisi henti hingga penelusuran cabang kiri dan kanan.",
    soalEvaluasiAlgoritma: {
      id: "UA-BT-5",
      indikator: "I5",
      pertanyaan: "Jika baris P2 (CETAK node.key) dipindahkan ke posisi paling bawah setelah P4, jenis traversal berubah menjadi...",
      opsi: [
        { id: "a", teks: "Postorder", benar: true, alasan: "Tepat. Memindahkan perintah cetak ke posisi paling akhir mengubah urutan dari Root -> Kiri -> Kanan (Preorder) menjadi Kiri -> Kanan -> Root (Postorder), sehingga setiap induk baru diproses setelah kedua subtree-nya selesai." },
        { id: "b", teks: "Inorder", alasan: "Kurang tepat. Traversal Inorder menempatkan perintah cetak di tengah antara rekursi kiri (P3) dan rekursi kanan (P4), bukan setelah keduanya." },
        { id: "c", teks: "Level Order", alasan: "Kurang tepat. Berbeda dari ketiga traversal rekursif berbasis call stack tersebut, Level Order menelusuri pohon per tingkat dari atas ke bawah menggunakan struktur data antrean (Queue)." },
      ],
      petunjuk: "Bandingkan posisi perintah cetak terhadap P3 (kiri) dan P4 (kanan) setelah baris P2 dipindahkan ke akhir.",
    },
    soalVariabelTipe: {
      id: "UA-BT-6A",
      indikator: "I6",
      pertanyaan: "Tipe parameter node pada method preorder(TreeNode node) adalah...",
      opsi: [
        { id: "a", teks: "TreeNode", benar: true, alasan: "Tepat. Parameter bertipe referensi objek TreeNode diperlukan agar method dapat memeriksa kondisi null, membaca node.key, serta melanjutkan rekursi ke pointer node.left dan node.right." },
        { id: "b", teks: "int", alasan: "Kurang tepat. Tipe primitif int hanya menyimpan satu nilai angka, sehingga tidak memiliki referensi cabang left dan right untuk menelusuri pohon." },
        { id: "c", teks: "Node[]", alasan: "Kurang tepat. Implementasi ini menggunakan representasi pointer antarobjek TreeNode, bukan representasi array yang menyimpan seluruh simpul dalam satu larik." },
      ],
      petunjuk: "Perhatikan tipe kelas simpul pada kerangka kode Java yang memiliki atribut key, left, dan right.",
    },
    namaBerkasJava: "BinaryTree.java",
    kelasPendukung: [{ nama: "TreeNode.java", isi: KELAS_TREE_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void preorder(TreeNode node) {
  if ({{b:1}}) {
      return;
  }
  System.out.println(node.key);
  preorder({{b:2}});
  preorder({{b:3}});
}`,
    isianJava: {
      "1": { jawaban: "node == null", petunjuk: "Base case saat simpul kosong." },
      "2": { jawaban: "node.left", petunjuk: "Cabang anak kiri." },
      "3": { jawaban: "node.right", petunjuk: "Cabang anak kanan." },
    },
    solusiReferensiJava: `public void preorder(TreeNode node) {
  if (node == null) {
      return;
  }
  System.out.println(node.key);
  preorder(node.left);
  preorder(node.right);
}`,
    kasusUjiJava: [
      { nama: "pohon_normal", tag: "normal", ringkasanInput: "[10, 5, 15, 3, 7]", argumenEksekusi: { elemenAwal: [10, 5, 15, 3, 7] }, hasilDiharapkan: [10, 5, 3, 7, 15] },
      { nama: "pohon_lain", tag: "normal", ringkasanInput: "[20, 10, 30, 5, 12]", argumenEksekusi: { elemenAwal: [20, 10, 30, 5, 12] }, hasilDiharapkan: [20, 10, 5, 12, 30] },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[]", argumenEksekusi: { elemenAwal: [] }, hasilDiharapkan: [] },
    ],
    evaluasiKodeSandbox: "binary-tree",
    soalUjiProgramI8: {
      id: "UA-BT-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika pohon hanya memiliki root 9 dengan anak kiri 4 dan anak kanan 12, keluaran dari preorder(root) adalah...",
      opsi: [
        { id: "a", teks: "9, 4, 12", benar: true, alasan: "Tepat. Method mencetak root 9 terlebih dahulu, kemudian turun ke anak kiri 4 yang langsung selesai karena merupakan daun, lalu mencetak anak kanan 12." },
        { id: "b", teks: "4, 9, 12", alasan: "Kurang tepat. Urutan tersebut memproses anak kiri 4 sebelum root 9, yang merupakan keluaran Inorder." },
        { id: "c", teks: "4, 12, 9", alasan: "Kurang tepat. Urutan tersebut menunda pencetakan root 9 hingga paling akhir, yang merupakan keluaran Postorder." },
      ],
      petunjuk: "Jalankan urutan Root -> Kiri -> Kanan secara berurutan mulai dari root 9.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-BT-6D-I9",
      pertanyaan: "Temukan baris yang mengandung kesalahan sintaks pada kode preorder berikut:",
      kodeBaris: [
        "public void preorder(TreeNode node) {",
        "    if (node == null) return;",
        "    System.out.println(node.key)",
        "    preorder(node.left);",
        "    preorder(node.right);",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 tidak menyertakan tanda titik koma (;) di akhir pernyataan System.out.println(node.key). Dalam tata bahasa Java, setiap pernyataan ekspresi wajib diakhiri titik koma sebagai pemisah instruksi, sehingga tanpa tanda tersebut kompilator gagal mengurai akhir pernyataan dan menghentikan proses kompilasi sebelum program dapat dijalankan.",
      petunjuk: "Periksa kelengkapan tanda baca pengakhir pernyataan pada baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-BT-6D-I10",
      pertanyaan: "Temukan baris yang menyebabkan kesalahan logika pada kode preorder berikut:",
      kodeBaris: [
        "public void preorder(TreeNode node) {",
        "    if (node == null) return;",
        "    System.out.println(node.key);",
        "    preorder(node.right);",
        "    preorder(node.left);",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Baris 4 memanggil preorder(node.right) lebih dahulu daripada preorder(node.left) di baris 5. Meskipun kode tetap dapat dikompilasi dan berjalan tanpa kesalahan runtime, pertukaran urutan pemanggilan ini membalik arah penelusuran menjadi Root -> Kanan -> Kiri sehingga melanggar konvensi Preorder standar (Root -> Kiri -> Kanan) dan menghasilkan keluaran yang tidak sesuai kasus uji.",
      petunjuk: "Bandingkan urutan pemanggilan cabang left dan right pada baris 4 dan baris 5 terhadap definisi Preorder standar.",
    },
  },
};
