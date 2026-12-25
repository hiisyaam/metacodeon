import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_AVL_NODE,
  KELAS_TREE_NODE,
  buatGraph,
  buatTree,
} from "./bantu-visual";

export const TOPIK_TP_CBT: DefinisiJalurTopik = {
  kode: "TP-CBT",
  kelompokKode: "TREE",
  kelompokNama: "Tree",
  urutanKelompok: 4,
  urutanTopik: 2,
  nama: "Complete Binary Tree",
  deskripsi:
    "Binary Tree yang setiap levelnya terisi penuh kecuali level terakhir yang diisi rapat dari kiri ke kanan. Karena tidak menyisakan celah kosong di tengah struktur, pohon ini dapat dipetakan langsung ke dalam array secara rapat tanpa memerlukan pointer anak kiri dan anak kanan seperti pada Binary Tree berbasis node.",
  prasyaratDisarankan: ["Binary Tree"],
  jenisVisual: "tree-array",
  kerangkaKelasJava: `class CompleteBinaryTree {
  int[] tree;
  int size;
  // Sisip selalu di indeks size (kiri ke kanan per level)
}`,
  pengantarMateri:
    "Complete Binary Tree menjadi fondasi utama struktur data Heap Tree karena tata letak simpulnya yang padat dan teratur. Berbeda dengan Binary Tree umum yang rawan menyisakan banyak slot kosong ketika disimpan dalam array, aturan pengisian rapat dari kiri ke kanan memastikan tidak ada celah di antara indeks 0 hingga size - 1. Akibatnya, hubungan parent dan anak cukup dihitung dengan rumus aritmetika indeks tanpa menyimpan pointer left dan right, sehingga setiap simpul baru selalu menempati tree[size] pada implementasi Java.",
  operasiInti: [
    {
      kode: "OP-CBT-KLASIFIKASI",
      urutan: 1,
      nama: "Syarat Complete Binary Tree",
      signature: "public boolean isComplete()",
      ringkasan:
        "Menentukan keabsahan Complete Binary Tree berdasarkan pola pengisian level, lalu membandingkan dampaknya terhadap efisiensi array dibanding Full dan Skewed Binary Tree.",
      penjelasanKonsep:
        "Suatu Binary Tree diklasifikasikan sebagai Complete Binary Tree apabila seluruh level terisi penuh, kecuali level paling bawah yang simpulnya harus terkumpul rapat dari sisi kiri tanpa celah. Berbeda dengan Full Binary Tree yang mensyaratkan setiap simpul memiliki tepat 0 atau 2 anak serta Skewed Binary Tree yang hanya condong ke satu sisi, syarat utama Complete Binary Tree berfokus pada keterisian level secara berurutan dari kiri ke kanan. Keteraturan ini menyebabkan pemetaan pohon ke array 0-based menempati indeks 0 sampai size - 1 secara berkesinambungan tanpa sel kosong di tengahnya, sehingga memori tetap hemat dan relasi induk-anak dapat dihitung langsung dari indeks. Sebaliknya, jika satu simpul pada level terakhir diletakkan di sebelah kanan sementara posisi kirinya masih kosong, akan muncul celah indeks pada array dan pohon tersebut tidak lagi memenuhi syarat isComplete() pada implementasi Java.",
      poinPenting: [
        "Pada level terakhir, anak kanan tidak boleh terisi sebelum anak kiri atau posisi di sebelah kirinya terisi, karena satu celah saja langsung memutus urutan rapat Complete Binary Tree.",
        "Pemetaan ke array menempati indeks 0 hingga size - 1 secara berurutan tanpa sel kosong, sehingga lebih hemat memori dibanding Skewed Binary Tree yang menyisakan banyak indeks tak terpakai.",
        "Karena keterisian levelnya deterministik, posisi simpul baru maupun relasi parent-anak dapat dihitung langsung melalui rumus indeks tanpa memerlukan field pointer left dan right.",
      ],
      contohKodeJava: `// Contoh array Complete Binary Tree: [10, 20, 30, 40, 50]
// Tidak ada slot kosong di antara indeks 0 sampai size - 1.`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
          ], { arrayTampil: [10, 20, 30, 40, null], keterangan: "Level terakhir terisi dari kiri (indeks 3), jadi ini Complete Binary Tree." }),
          sorotan: ["c3"],
          kodeTerkait: "size = 4; // rapat dari indeks 0..3",
          narasi:
            "Level 0 (indeks 0) dan level 1 (indeks 1 dan 2) sudah terisi penuh, sehingga simpul 40 masuk di posisi paling kiri pada level 2, yaitu indeks 3. Karena seluruh slot dari indeks 0 sampai 3 terisi berurutan tanpa celah di tengah, struktur array [10, 20, 30, 40] memenuhi syarat Complete Binary Tree dengan size = 4.",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-K-1",
          indikator: "I2",
          pertanyaan:
            "Jika root 10 memiliki anak kiri 20 dan anak kanan 30, lalu simpul 20 hanya memiliki anak kanan 40 sementara anak kirinya kosong, apakah pohon ini termasuk Complete Binary Tree?",
          opsi: [
            {
              id: "a",
              teks: "Bukan Complete Binary Tree, karena ada celah kosong di sebelah kiri simpul 40",
              benar: true,
              alasan:
                "Benar. Level terakhir harus diisi secara rapat mulai dari posisi paling kiri; karena anak kiri simpul 20 (indeks 3) masih kosong sementara anak kanannya (indeks 4) sudah terisi 40, muncul celah di tengah array sehingga syarat Complete Binary Tree tidak terpenuhi.",
            },
            {
              id: "b",
              teks: "Ya, tetap termasuk Complete Binary Tree",
              alasan:
                "Keliru. Melewati posisi anak kiri dari simpul 20 menciptakan lubang kosong di indeks 3, padahal Complete Binary Tree mewajibkan pengisian berurutan dari kiri ke kanan tanpa melompati slot.",
            },
            {
              id: "c",
              teks: "Termasuk Full Binary Tree",
              alasan:
                "Keliru. Berbeda dengan Complete Binary Tree yang mengatur kerapian pengisian level, Full Binary Tree mensyaratkan setiap simpul memiliki tepat 0 atau 2 anak, sedangkan simpul 20 di sini hanya memiliki 1 anak.",
            },
          ],
          petunjuk:
            "Periksa apakah posisi anak kiri simpul 20 (indeks 3) sudah terisi sebelum anak kanannya (indeks 4) ditempati simpul 40.",
        },
        {
          id: "CBT-K-2",
          indikator: "I5",
          pertanyaan:
            "Mengapa Complete Binary Tree sangat hemat memori ketika disimpan di dalam array?",
          opsi: [
            {
              id: "a",
              teks: "Tidak ada indeks kosong yang terbuang dan tidak memerlukan pointer left atau right",
              benar: true,
              alasan:
                "Tepat. Karena setiap level terisi rapat dari kiri ke kanan, seluruh elemen menempati indeks 0 hingga size - 1 tanpa celah memori, sekaligus meniadakan kebutuhan referensi pointer left dan right seperti pada pohon berbasis node.",
            },
            {
              id: "b",
              teks: "Karena ukurannya selalu dibatasi maksimal 3 elemen",
              alasan:
                "Keliru. Efisiensi memori Complete Binary Tree bukan berasal dari batas jumlah elemen yang kecil, melainkan dari tidak adanya slot array yang terbuang untuk jumlah simpul berapa pun.",
            },
            {
              id: "c",
              teks: "Karena array tidak dapat diisi bilangan negatif",
              alasan:
                "Keliru. Tipe int[] di Java dapat menyimpan bilangan negatif maupun positif; penghematan memori berasal dari kepadatan indeks array, bukan pembatasan rentang nilai.",
            },
          ],
          petunjuk:
            "Bandingkan kepadatan indeks array Complete Binary Tree dengan Skewed Binary Tree yang menyisakan banyak sel kosong, serta bandingkan pula dengan kebutuhan pointer pada representasi node.",
        },
        {
          id: "CBT-K-3",
          indikator: "I4",
          pertanyaan:
            "Pada Complete Binary Tree dengan 5 simpul (indeks 0 sampai 4), simpul ke-6 yang baru disisipkan akan menempati indeks...",
          opsi: [
            {
              id: "a",
              teks: "5 (anak kiri dari indeks 2)",
              benar: true,
              alasan:
                "Benar. Karena indeks 0 hingga 4 sudah terisi penuh (size = 5), posisi kosong paling kiri berikutnya tepat di indeks 5, yang merupakan anak kiri dari simpul di indeks 2 sesuai rumus 2 * 2 + 1 = 5.",
            },
            {
              id: "b",
              teks: "6",
              alasan:
                "Keliru. Jika simpul baru langsung diletakkan di indeks 6, indeks 5 akan menjadi celah kosong sehingga struktur pohon melanggar syarat Complete Binary Tree.",
            },
            {
              id: "c",
              teks: "0",
              alasan:
                "Keliru. Indeks 0 sudah ditempati oleh root, sehingga menyisipkan data di indeks 0 justru akan menimpa simpul akar yang ada.",
            },
          ],
          petunjuk:
            "Karena array terisi rapat dari 0 hingga size - 1, simpul baru selalu menempati indeks size dan relasinya ke induk dapat diperiksa lewat 2 * p + 1.",
        },
      ],
    },
    {
      kode: "OP-CBT-SISIP",
      urutan: 2,
      nama: "sisipLevelOrder(int nilai)",
      signature: "public void insert(int nilai)",
      ringkasan:
        "Menyisipkan simpul baru tepat pada indeks size dalam waktu konstan O(1) sambil menjaga keterisian level dari kiri ke kanan.",
      penjelasanKonsep:
        "Operasi penyisipan pada Complete Binary Tree bertujuan menambahkan simpul baru pada posisi kosong paling kiri di level terdalam agar bentuk pohon tetap lengkap. Berbeda dengan Binary Tree berbasis pointer yang sering memerlukan penelusuran level-order memakai antrean dalam waktu O(n) untuk menemukan slot kosong, representasi array memastikan slot kosong pertama selalu tepat berada di tree[size]. Sebelum menulis data, program wajib memeriksa kondisi size == tree.length karena menulis saat array penuh akan memicu kesalahan ArrayIndexOutOfBoundsException. Jika kapasitas masih tersedia, nilai langsung disimpan melalui tree[size] = nilai lalu variabel size dinaikkan dengan size++, sehingga seluruh operasi selesai dalam waktu konstan O(1).",
      poinPenting: [
        "Karena seluruh elemen lama tersusun rapat di indeks 0 hingga size - 1, penyisipan di tree[size] berjalan dalam waktu O(1) tanpa perulangan pencarian slot.",
        "Pemeriksaan batas kapasitas (size == tree.length) harus dijalankan sebelum pengisian agar penambahan elemen tidak melewati panjang array.",
        "Urutan penulisan tree[size] = nilai sebelum size++ penting dijaga karena membaliknya akan melompati indeks kosong dan berisiko mengakses indeks di luar batas array.",
      ],
      contohKodeJava: `public void insert(int nilai) {
  if (size == tree.length) return;
  tree[size] = nilai;
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
          ], { arrayTampil: [10, 20, 30, 40, null] }),
          sorotan: ["c1"],
          kodeTerkait: "// size = 4, nilai baru = 50",
          narasi:
            "Saat ini size bernilai 4 karena indeks 0 sampai 3 sudah terisi rapat. Akibatnya, slot level-order kosong pertama berada tepat di indeks 4, yang secara struktural menjadi anak kanan dari simpul 20 di indeks 1.",
        },
        {
          langkahId: "f2",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
            { id: "c4", nilai: 50, indeks: 4 },
          ], { arrayTampil: [10, 20, 30, 40, 50] }),
          sorotan: ["c4"],
          kodeTerkait: "tree[size] = nilai; size++;",
          narasi:
            "Pemeriksaan kapasitas lolos karena size (4) masih lebih kecil dari panjang array. Pernyataan tree[size] = nilai menyimpan 50 di indeks 4, kemudian size++ menaikkan jumlah elemen menjadi 5 agar penyisipan berikutnya mengarah ke indeks 5.",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-S-1",
          indikator: "I4",
          pertanyaan:
            "Array Complete Binary Tree berisi [10, 20, 30, 40] dengan size = 4. Setelah insert(50) dijalankan, simpul 50 menjadi anak dari simpul bernilai...",
          opsi: [
            {
              id: "a",
              teks: "20 (anak kanan, dengan indeks parent = (4 - 1) / 2 = 1)",
              benar: true,
              alasan:
                "Tepat. Simpul 50 disimpan di tree[4] karena size bernilai 4, lalu rumus indeks induk (4 - 1) / 2 menghasilkan 1 yang ditempati oleh simpul 20.",
            },
            {
              id: "b",
              teks: "30",
              alasan:
                "Keliru. Simpul 30 berada di indeks 2 sehingga anak kiri dan anak kanannya menempati indeks 5 dan 6, bukan indeks 4.",
            },
            {
              id: "c",
              teks: "10",
              alasan:
                "Keliru. Simpul 10 adalah root di indeks 0 dan kedua posisi anaknya di indeks 1 (20) serta indeks 2 (30) sudah terisi penuh.",
            },
          ],
          petunjuk:
            "Tentukan dahulu indeks tempat 50 disimpan (yaitu size = 4), lalu hitung indeks induknya dengan rumus (i - 1) / 2.",
        },
        {
          id: "CBT-S-2",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu penyisipan simpul baru pada Complete Binary Tree berbasis array?",
          opsi: [
            {
              id: "a",
              teks: "O(1)",
              benar: true,
              alasan:
                "Benar. Karena variabel size langsung menunjuk indeks kosong pertama, penyisipan hanya memerlukan pemeriksaan kapasitas, satu penulisan ke tree[size], dan satu increment size++ tanpa bergantung pada jumlah simpul n.",
            },
            {
              id: "b",
              teks: "O(n)",
              alasan:
                "Keliru. Kompleksitas O(n) terjadi jika program harus menelusuri seluruh simpul satu per satu untuk mencari slot kosong, sedangkan pada CBT berbasis array lokasi target sudah diketahui secara langsung dari size.",
            },
            {
              id: "c",
              teks: "O(n log n)",
              alasan:
                "Keliru. Penyisipan pada Complete Binary Tree tidak melibatkan proses pengurutan seluruh elemen array.",
            },
          ],
          petunjuk:
            "Perhatikan apakah method insert() memakai perulangan yang bergantung pada jumlah elemen atau hanya menjalankan operasi akses indeks langsung.",
        },
        {
          id: "CBT-S-3",
          indikator: "I2",
          pertanyaan:
            "Kondisi apa yang wajib diperiksa sebelum menjalankan pernyataan tree[size] = nilai;?",
          opsi: [
            {
              id: "a",
              teks: "size == tree.length (array sudah penuh)",
              benar: true,
              alasan:
                "Benar. Ketika size sudah sama dengan tree.length, indeks size berada di luar batas valid array (0 hingga tree.length - 1), sehingga pemeriksaan ini mencegah terjadinya ArrayIndexOutOfBoundsException.",
            },
            {
              id: "b",
              teks: "nilai == 0",
              alasan:
                "Keliru. Angka 0 adalah data bilangan bulat yang sah untuk disimpan di dalam array int[], sehingga tidak perlu ditolak.",
            },
            {
              id: "c",
              teks: "size == 0",
              alasan:
                "Keliru. Kondisi size == 0 menandakan pohon masih kosong, sehingga nilai baru justru valid dan seharusnya langsung dimasukkan sebagai root pada tree[0].",
            },
          ],
          petunjuk:
            "Pikirkan kondisi batas yang menyebabkan indeks size tidak lagi sah untuk ditulis pada array berukuran tetap.",
        },
      ],
    },
    {
      kode: "OP-CBT-PARENT",
      urutan: 3,
      nama: "indeksParent(int i)",
      signature: "public int parentIndex(int i)",
      ringkasan:
        "Menghitung indeks induk dari simpul ke-i dalam waktu O(1) memakai rumus (i - 1) / 2 pada pemetaan array 0-based.",
      penjelasanKonsep:
        "Pada Complete Binary Tree berbasis array, navigasi ke simpul induk dilakukan secara matematis tanpa perlu menyimpan referensi pointer parent di setiap simpul. Karena indeks array dimulai dari 0 (0-based), setiap induk pada indeks p memetakan anak kirinya ke 2p + 1 dan anak kanannya ke 2p + 2. Secara terbalik, untuk indeks anak i > 0, pembagian bilangan bulat (i - 1) / 2 di Java otomatis membuang sisa koma sehingga baik anak kiri maupun anak kanan sama-sama kembali ke indeks p, berbeda dari pemetaan 1-based yang cukup memakai i / 2. Khusus untuk i <= 0, method parentIndex(int i) harus langsung mengembalikan -1 karena root di indeks 0 tidak memiliki induk dan indeks negatif tidak valid.",
      poinPenting: [
        "Simpul root pada indeks 0 tidak memiliki induk, sehingga cabang if (i <= 0) mengembalikan -1 sebagai penanda bahwa tidak ada parent.",
        "Pembagian integer (i - 1) / 2 memetakan kedua anak ke induk yang sama, misalnya indeks 3 dan 4 sama-sama menghasilkan (3 - 1) / 2 = 1 dan (4 - 1) / 2 = 1.",
        "Berbeda dengan array 1-based yang memakai i / 2, array 0-based wajib mengurangi 1 terlebih dahulu agar anak kanan pada indeks genap tidak menunjuk ke induk yang salah.",
      ],
      contohKodeJava: `public int parentIndex(int i) {
  if (i <= 0) return -1;
  return (i - 1) / 2;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTree("tree-array", [
            { id: "c0", nilai: 10, indeks: 0 },
            { id: "c1", nilai: 20, indeks: 1 },
            { id: "c2", nilai: 30, indeks: 2 },
            { id: "c3", nilai: 40, indeks: 3 },
            { id: "c4", nilai: 50, indeks: 4 },
          ], { arrayTampil: [10, 20, 30, 40, 50], keterangan: "parentIndex(3) = 1 dan parentIndex(4) = 1 (keduanya anak dari 20)." }),
          sorotan: ["c1", "c3", "c4"],
          kodeTerkait: "(3 - 1) / 2 = 1; (4 - 1) / 2 = 1;",
          narasi:
            "Karena array menggunakan indeks 0-based, anak kiri dan anak kanan dari simpul 20 (indeks 1) masing-masing berada di indeks 3 (40) dan indeks 4 (50). Saat rumus (i - 1) / 2 diterapkan, keduanya sama-sama menghasilkan indeks 1 karena pembagian integer di Java membuang pecahan pada 3 / 2.",
        },
      ],
      soalGrinding: [
        {
          id: "CBT-P-1",
          indikator: "I4",
          pertanyaan:
            "Berapa hasil parentIndex(6) pada Complete Binary Tree dengan pengindeksan array 0-based?",
          opsi: [
            {
              id: "a",
              teks: "2",
              benar: true,
              alasan:
                "Benar. Dengan rumus 0-based (6 - 1) / 2 = 5 / 2, pembagian bilangan bulat di Java membuang sisa 0,5 sehingga menghasilkan indeks induk 2.",
            },
            {
              id: "b",
              teks: "3",
              alasan:
                "Keliru. Hasil 3 diperoleh dari rumus 6 / 2 milik array 1-based; jika diterapkan pada array 0-based, anak kanan pada indeks genap akan salah menunjuk simpul.",
            },
            {
              id: "c",
              teks: "1",
              alasan:
                "Keliru. Simpul pada indeks 1 hanya memiliki anak di indeks 2 * 1 + 1 = 3 dan 2 * 1 + 2 = 4, bukan indeks 6.",
            },
          ],
          petunjuk:
            "Substitusikan i = 6 ke rumus (i - 1) / 2 dan ingat bahwa pembagian integer di Java membuang angka di belakang koma.",
        },
        {
          id: "CBT-P-2",
          indikator: "I2",
          pertanyaan: "Apa nilai kembalian dari pemanggilan parentIndex(0)?",
          opsi: [
            {
              id: "a",
              teks: "-1 (root tidak memiliki parent)",
              benar: true,
              alasan:
                "Benar. Indeks 0 adalah simpul root yang berada di puncak pohon, sehingga pemeriksaan if (i <= 0) langsung mengembalikan -1 agar pemanggil tahu bahwa induk tidak tersedia.",
            },
            {
              id: "b",
              teks: "0",
              alasan:
                "Keliru. Jika mengembalikan 0, root akan dianggap sebagai induk bagi dirinya sendiri dan berpotensi memicu perulangan tanpa henti saat naik ke atas pohon.",
            },
            {
              id: "c",
              teks: "1",
              alasan:
                "Keliru. Indeks 1 justru merupakan anak kiri dari root, bukan induknya.",
            },
          ],
          petunjuk:
            "Periksa cabang kondisi awal if (i <= 0) pada implementasi parentIndex(int i).",
        },
        {
          id: "CBT-P-3",
          indikator: "I10",
          pertanyaan:
            "Jika seseorang keliru memakai rumus i / 2 (tanpa dikurangi 1) pada array 0-based, hasil salah yang muncul untuk indeks 2 (anak kanan root) adalah...",
          opsi: [
            {
              id: "a",
              teks: "1 (padahal induk sebenarnya adalah 0)",
              benar: true,
              alasan:
                "Tepat. Rumus i / 2 hanya berlaku pada array 1-based; saat dipakai pada indeks 2 di array 0-based, 2 / 2 menghasilkan 1 (anak kiri root), padahal induk sebenarnya menurut (2 - 1) / 2 adalah 0.",
            },
            {
              id: "b",
              teks: "0 (tetap benar)",
              alasan:
                "Keliru. Pembagian 2 / 2 menghasilkan 1, bukan 0, sehingga rumus 1-based langsung gagal pada semua anak kanan di indeks genap.",
            },
            {
              id: "c",
              teks: "-1",
              alasan:
                "Keliru. Nilai -1 hanya dikembalikan ketika kondisi i <= 0 terpenuhi, sedangkan 2 / 2 menghasilkan 1.",
            },
          ],
          petunjuk:
            "Bandingkan hasil 2 / 2 (rumus 1-based) dengan (2 - 1) / 2 (rumus 0-based) untuk melihat pergeseran indeks induknya.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Level-Order pada Complete Binary Tree",
    konteksKasus: "Penjadwalan Node Pohon Lengkap",
    narasiKasus:
      "Sebuah Complete Binary Tree disimpan dalam array int[] tree berkapasitas 8 dengan elemen awal [10, 20, 30, 40] dan size = 4. Karena seluruh elemen lama terisi rapat dari indeks 0 hingga 3, setiap simpul baru harus masuk tepat pada indeks size setelah kapasitas dipastikan belum penuh agar struktur pohon tetap lengkap. Lengkapi method insert(int nilai) sehingga nilai baru tersimpan di posisi level-order berikutnya dan jumlah elemen diperbarui dengan tepat.",
    ringkasanKonsep:
      "Method insert(int nilai) diawali dengan memeriksa size == tree.length agar penulisan tidak melampaui batas array. Jika ruang masih tersedia, nilai langsung disimpan ke tree[size] karena posisi tersebut adalah slot level-order kosong pertama, lalu size++ dijalankan agar penyisipan berikutnya mengarah ke indeks selanjutnya.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTree("tree-array", [
          { id: "c0", nilai: 10, indeks: 0 },
          { id: "c1", nilai: 20, indeks: 1 },
          { id: "c2", nilai: 30, indeks: 2 },
          { id: "c3", nilai: 40, indeks: 3 },
        ], { arrayTampil: [10, 20, 30, 40, null] }),
        sorotan: ["c3"],
        kodeTerkait: "if (size == tree.length) return;",
        narasi:
          "Array saat ini berisi 4 elemen pada indeks 0 sampai 3, sedangkan kapasitasnya 8. Karena kondisi size == tree.length bernilai false, penyisipan aman dilanjutkan dan slot kosong pertama berada tepat di indeks 4.",
      },
      {
        langkahId: "u2",
        state: buatTree("tree-array", [
          { id: "c0", nilai: 10, indeks: 0 },
          { id: "c1", nilai: 20, indeks: 1 },
          { id: "c2", nilai: 30, indeks: 2 },
          { id: "c3", nilai: 40, indeks: 3 },
          { id: "c4", nilai: 50, indeks: 4 },
        ], { arrayTampil: [10, 20, 30, 40, 50] }),
        sorotan: ["c4"],
        kodeTerkait: "tree[size] = nilai; size++;",
        narasi:
          "Pernyataan tree[size] = nilai menuliskan angka 50 ke indeks 4 (anak kanan dari simpul 20), lalu size++ memperbarui jumlah elemen menjadi 5 sehingga seluruh array tetap rapat dari indeks 0 sampai 4.",
      },
    ],
    keadaanAwal: buatTree("tree-array", [
      { id: "c0", nilai: 10, indeks: 0 },
      { id: "c1", nilai: 20, indeks: 1 },
      { id: "c2", nilai: 30, indeks: 2 },
      { id: "c3", nilai: 40, indeks: 3 },
    ], { arrayTampil: [10, 20, 30, 40, null] }),
    keadaanAkhir: buatTree("tree-array", [
      { id: "c0", nilai: 10, indeks: 0 },
      { id: "c1", nilai: 20, indeks: 1 },
      { id: "c2", nilai: 30, indeks: 2 },
      { id: "c3", nilai: 40, indeks: 3 },
      { id: "c4", nilai: 50, indeks: 4 },
    ], { arrayTampil: [10, 20, 30, 40, 50] }),
    soalTahap1: {
      id: "UA-CBT-1",
      indikator: "I2",
      pertanyaan:
        "Pada Complete Binary Tree berbasis array, di indeks manakah elemen baru selalu ditempatkan?",
      opsi: [
        {
          id: "a",
          teks: "Indeks size (slot kosong paling kiri berikutnya)",
          benar: true,
          alasan:
            "Benar. Karena elemen yang sudah ada selalu menempati indeks 0 hingga size - 1 secara rapat, indeks size secara otomatis menunjuk posisi level-order kosong pertama.",
        },
        {
          id: "b",
          teks: "Indeks 0",
          alasan:
            "Keliru. Indeks 0 ditempati oleh root; menuliskan elemen baru di indeks 0 akan menimpa akar pohon yang sudah ada.",
        },
        {
          id: "c",
          teks: "Indeks size - 1",
          alasan:
            "Keliru. Indeks size - 1 masih ditempati elemen terakhir yang sudah tersimpan, sehingga menulis di sana akan menghilangkan data lama.",
        },
      ],
      petunjuk:
        "Jika sudah ada 4 elemen yang mengisi indeks 0 sampai 3 secara berurutan, tentukan indeks pertama yang masih kosong.",
    },
    soalTahap2: {
      id: "UA-CBT-2",
      indikator: "I4",
      pertanyaan:
        "Setelah 50 masuk di indeks 4, jika kita menyisipkan 60 berikutnya, simpul 60 akan menjadi anak kiri dari simpul...",
      opsi: [
        {
          id: "a",
          teks: "30 (indeks 2)",
          benar: true,
          alasan:
            "Benar. Setelah 50 masuk, size menjadi 5 sehingga 60 ditempatkan di indeks 5; rumus parent (5 - 1) / 2 menghasilkan indeks 2 yang berisi 30, dan 2 * 2 + 1 = 5 memastikan posisinya adalah anak kiri.",
        },
        {
          id: "b",
          teks: "20 (indeks 1)",
          alasan:
            "Keliru. Simpul 20 pada indeks 1 sudah memiliki dua anak penuh, yaitu 40 (indeks 3) dan 50 (indeks 4), sehingga tidak dapat menerima anak lagi.",
        },
        {
          id: "c",
          teks: "40 (indeks 3)",
          alasan:
            "Keliru. Anak kiri dari simpul 40 berada di indeks 2 * 3 + 1 = 7, padahal indeks 5 dan 6 pada level yang sama harus diisi terlebih dahulu.",
        },
      ],
      petunjuk:
        "Tentukan indeks tujuan simpul 60 (indeks 5), lalu hitung indeks induknya menggunakan rumus (i - 1) / 2.",
    },
    soalTahap3I1: {
      id: "UA-CBT-3A",
      indikator: "I1",
      pertanyaan:
        "Dari keadaan awal [10, 20, 30, 40] dengan size = 4, setelah insert(50) dijalankan, isi array aktif dan nilai size menjadi...",
      opsi: [
        {
          id: "a",
          teks: "[10, 20, 30, 40, 50], size = 5",
          benar: true,
          alasan:
            "Benar. Operasi insert(50) menuliskan 50 tepat pada tree[4] tanpa memindahkan elemen lama, kemudian menaikkan size dari 4 menjadi 5.",
        },
        {
          id: "b",
          teks: "[50, 10, 20, 30, 40], size = 5",
          alasan:
            "Keliru. Complete Binary Tree tidak menggeser elemen maupun menukar root saat menyisip; elemen baru selalu diletakkan di belakang pada indeks size.",
        },
        {
          id: "c",
          teks: "[10, 20, 30, 50], size = 4",
          alasan:
            "Keliru. Elemen 40 berada di indeks 3 (size - 1) sehingga tidak ditimpa, dan nilai size seharusnya bertambah menjadi 5.",
        },
      ],
      petunjuk:
        "Telusuri langkah tree[size] = 50 lalu size++ mulai dari size = 4.",
    },
    soalTahap3I2: {
      id: "UA-CBT-3B",
      indikator: "I2",
      pertanyaan:
        "Saat array Complete Binary Tree masih kosong (size = 0) lalu dipanggil insert(15), di indeks manakah nilai 15 tersimpan?",
      opsi: [
        {
          id: "a",
          teks: "Indeks 0 (sebagai root)",
          benar: true,
          alasan:
            "Benar. Karena size bernilai 0 dan masih lebih kecil dari kapasitas array, tree[size] = 15 langsung mengisi indeks 0 sebagai root lalu size naik menjadi 1.",
        },
        {
          id: "b",
          teks: "Indeks 1",
          alasan:
            "Keliru. Implementasi ini memakai pengindeksan 0-based sehingga root wajib menempati indeks 0; menulis ke indeks 1 akan menyisakan celah di indeks 0.",
        },
        {
          id: "c",
          teks: "Ditolak karena array kosong",
          alasan:
            "Keliru. Array kosong berarti kapasitasnya masih tersedia penuh, bukan penuh; penyisipan hanya ditolak ketika size == tree.length.",
        },
      ],
      petunjuk: "Substitusikan size = 0 pada pernyataan tree[size] = 15.",
    },
    langkahIdentifikasi: [
      {
        id: "L1",
        teks: "Periksa apakah array sudah penuh (size == tree.length); jika penuh, hentikan penyisipan agar tidak melampaui batas indeks.",
      },
      {
        id: "L2",
        teks: "Simpan nilai baru tepat pada slot kosong pertama di tree[size].",
      },
      {
        id: "L3",
        teks: "Naikkan penghitung size sebesar 1 agar menunjuk indeks kosong berikutnya.",
      },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Tukar nilai baru dengan root setiap kali menyisip.",
        alasan:
          "Keliru. Berbeda dengan Heap Tree yang melakukan penukaran (sift-up) untuk menjaga urutan nilai minimum atau maksimum, Complete Binary Tree hanya menjaga kelengkapan struktur level tanpa mengurutkan nilai antarsimpul.",
      },
    ],
    petunjukIdentifikasi:
      "Susun urutan sebab-akibat yang aman: periksa kapasitas penuh dahulu, tulis nilai di tree[size], lalu perbarui size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA size = panjang(tree) MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "tree[size] <- nilai", indent: 0 },
      { id: "P3", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "tree[0] <- nilai",
        alasan:
          "Keliru. Menulis langsung ke tree[0] akan menimpa root yang sudah ada, bukan menambahkan simpul baru pada slot level-order berikutnya di tree[size].",
      },
    ],
    petunjukPseudocode:
      "Urutkan tiga langkah inti secara logis: jaga batas kapasitas, isi elemen pada indeks size, lalu tambahkan nilai size.",
    soalEvaluasiAlgoritma: {
      id: "UA-CBT-5",
      indikator: "I5",
      pertanyaan:
        "Jika pernyataan size++ ditulis sebelum tree[size] = nilai;, lubang kosong akan muncul di indeks mana saat array awal masih kosong?",
      opsi: [
        {
          id: "a",
          teks: "Indeks 0 kosong dan nilai masuk di indeks 1 sehingga melanggar sifat Complete Binary Tree",
          benar: true,
          alasan:
            "Tepat. Ketika size = 0 dinaikkan terlebih dahulu menjadi 1, nilai pertama justru ditulis ke tree[1] sementara tree[0] dibiarkan kosong, sehingga muncul celah di posisi root dan berisiko memicu ArrayIndexOutOfBoundsException saat array hampir penuh.",
        },
        {
          id: "b",
          teks: "Tetap valid sebagai Complete Binary Tree",
          alasan:
            "Keliru. Pemetaan 0-based mewajibkan indeks 0 terisi sebagai root tanpa celah; meninggalkan indeks 0 kosong langsung merusak rumus indeks anak dan induk.",
        },
        {
          id: "c",
          teks: "Nilai masuk di indeks -1",
          alasan:
            "Keliru. Operator size++ menambah nilai dari 0 menjadi 1, bukan menguranginya menjadi -1.",
        },
      ],
      petunjuk:
        "Telusuri perubahan nilai size mulai dari 0 ketika size++ dijalankan sebelum penulisan ke array.",
    },
    soalVariabelTipe: {
      id: "UA-CBT-6A",
      indikator: "I6",
      pertanyaan:
        "Tipe data array penyimpan nilai simpul pada class CompleteBinaryTree adalah...",
      opsi: [
        {
          id: "a",
          teks: "int[]",
          benar: true,
          alasan:
            "Benar. Kerangka class mendeklarasikan int[] tree agar dapat menyimpan kumpulan nilai bilangan bulat secara berurutan berdasarkan indeks level-order.",
        },
        {
          id: "b",
          teks: "boolean[]",
          alasan:
            "Keliru. Tipe boolean[] hanya mampu menyimpan nilai true atau false, sedangkan simpul pada kasus ini menyimpan nilai bilangan bulat seperti 10, 20, dan 30.",
        },
        {
          id: "c",
          teks: "String",
          alasan:
            "Keliru. String adalah satu objek teks tunggal, bukan struktur array yang dapat diakses per indeks untuk menyimpan banyak simpul angka.",
        },
      ],
      petunjuk:
        "Periksa kembali deklarasi atribut tree pada kerangka class CompleteBinaryTree.",
    },
    namaBerkasJava: "CompleteBinaryTree.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void insert(int nilai) {
  if ({{b:1}}) {
      return;
  }
  tree[{{b:2}}] = nilai;
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "size == tree.length", petunjuk: "Kondisi array penuh." },
      "2": { jawaban: "size", petunjuk: "Indeks level-order kosong pertama." },
      "3": { jawaban: "size++", petunjuk: "Naikkan jumlah simpul." },
    },
    solusiReferensiJava: `public void insert(int nilai) {
  if (size == tree.length) {
      return;
  }
  tree[size] = nilai;
  size++;
}`,
    kasusUjiJava: [
      { nama: "normal", tag: "normal", ringkasanInput: "[10, 20, 30, 40] + 50", argumenEksekusi: { elemenAwal: [10, 20, 30, 40], nilaiBaru: 50, mode: "cbt" }, hasilDiharapkan: { elemen: [10, 20, 30, 40, 50], size: 5 } },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + 15", argumenEksekusi: { elemenAwal: [], nilaiBaru: 15, mode: "cbt" }, hasilDiharapkan: { elemen: [15], size: 1 } },
    ],
    evaluasiKodeSandbox: "tree-array",
    soalUjiProgramI8: {
      id: "UA-CBT-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Setelah menjalankan insert(5), insert(8), dan insert(12) secara berurutan pada Complete Binary Tree kosong, nilai tree[2] dan size adalah...",
      opsi: [
        {
          id: "a",
          teks: "tree[2] = 12, size = 3",
          benar: true,
          alasan:
            "Benar. Setiap pemanggilan insert() menuliskan nilai pada indeks size saat itu lalu menaikkannya 1, sehingga 5 masuk di tree[0], 8 di tree[1], dan 12 di tree[2] dengan size akhir 3.",
        },
        {
          id: "b",
          teks: "tree[2] = 8, size = 3",
          alasan:
            "Keliru. Nilai 8 adalah elemen kedua yang masuk saat size bernilai 1, sehingga tersimpan di tree[1], bukan tree[2].",
        },
        {
          id: "c",
          teks: "tree[2] = 12, size = 2",
          alasan:
            "Keliru. Karena sudah ada tiga kali penyisipan yang berhasil, variabel size naik tiga kali dari 0 menjadi 3, bukan berhenti di 2.",
        },
      ],
      petunjuk:
        "Lacak pasangan indeks dan nilai satu per satu mulai dari size = 0: 5 masuk di indeks 0, 8 di indeks 1, lalu 12 di indeks 2.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-CBT-6D-I9",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan sintaks pada potongan kode berikut:",
      kodeBaris: [
        "public void insert(int nilai) {",
        "    if (size == tree.length) return;",
        "    tree[size] = nilai",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 tidak memiliki tanda titik koma (;) di akhir pernyataan tree[size] = nilai. Dalam sintaks Java, setiap pernyataan penugasan wajib diakhiri titik koma agar kompilator mengetahui batas akhir instruksi; tanpanya, proses kompilasi gagal sebelum program sempat dijalankan.",
      petunjuk:
        "Periksa penutup pernyataan pada akhir baris 3 sesuai aturan sintaks Java.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-CBT-6D-I10",
      pertanyaan:
        "Temukan baris yang mengandung kesalahan logika pada potongan kode berikut:",
      kodeBaris: [
        "public void insert(int nilai) {",
        "    if (size == tree.length) return;",
        "    size++;",
        "    tree[size] = nilai;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 menaikkan size terlalu dini sebelum nilai disimpan ke array. Akibatnya, saat array kosong (size = 0) indeks 0 dilewati sehingga elemen pertama masuk ke tree[1] dan merusak sifat Complete Binary Tree; selain itu, ketika size = tree.length - 1, increment dini membuat tree[size] mengakses indeks tree.length dan memicu ArrayIndexOutOfBoundsException.",
      petunjuk:
        "Bandingkan urutan eksekusi size++ dan tree[size] = nilai, lalu telusuri dampaknya saat size = 0 maupun saat array tersisa satu slot.",
    },
  },
};
