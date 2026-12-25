import type { DefinisiJalurTopik } from "../jalur-topik-tipe";
import {
  KELAS_NODE,
  KELAS_NODE_2P,
  KELAS_PQ_NODE,
  buatList,
  buatQueue,
  buatStack,
  buatTrace,
} from "./bantu-visual";

export const TOPIK_TP_CLL: DefinisiJalurTopik = {
  kode: "TP-CLL",
  kelompokKode: "LL",
  kelompokNama: "Linked List",
  urutanKelompok: 1,
  urutanTopik: 3,
  nama: "Circular Linked List",
  deskripsi:
    "Struktur linked list melingkar yang mengarahkan referensi tail.next kembali ke head sehingga tidak memiliki ujung null. Karena rantai tidak terputus di node terakhir, penelusuran dapat berputar kembali ke elemen awal tanpa memulai ulang dari luar struktur, sehingga sesuai untuk daftar putar berulang dan penjadwalan proses round-robin.",
  prasyaratDisarankan: ["Doubly Linked List"],
  jenisVisual: "circular-list",
  kerangkaKelasJava: `class CircularSinglyLinkedList {
  Node head;
  Node tail;
  int size;
  // Invarian: jika tidak kosong, tail.next == head
}`,
  pengantarMateri:
    "Berbeda dengan Singly Linked List dan Doubly Linked List yang mengakhiri rantai node pada nilai null, Circular Linked List menyambungkan pointer tail.next kembali ke head agar alur akses dapat berputar secara berkesinambungan. Karena perubahan pada node pertama atau terakhir langsung memengaruhi titik temu lingkaran, setiap operasi penyisipan dan penghapusan harus menjaga invarian tail.next == head dalam waktu O(1). Pelajari ketiga operasi intinya secara berurutan untuk memahami konsekuensi setiap pembaruan pointer di memori, lalu selesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-CLL-ADD-FIRST",
      urutan: 1,
      nama: "addFirst(Node input)",
      signature: "public void addFirst(Node input)",
      ringkasan:
        "Menyisipkan node baru di posisi terdepan dalam waktu O(1), lalu mengarahkan ulang tail.next ke head baru agar rantai melingkar tidak terputus.",
      penjelasanKonsep:
        "Menyisipkan elemen di bagian depan Circular Linked List bukan sekadar menambahkan node sebelum elemen pertama, melainkan juga mengubah titik tujuan akhir dari putaran list. Ketika list masih kosong, node baru sekaligus berperan sebagai head dan tail sehingga pointer next miliknya harus diarahkan ke dirinya sendiri agar invarian lingkaran langsung terpenuhi. Jika list sudah berisi, tautan input.next diarahkan terlebih dahulu ke head lama agar rangkaian node berikutnya tidak terlepas di memori, kemudian referensi head digeser ke input. Setelah head berpindah, tail.next masih merujuk ke head lama sehingga tanpa pembaruan tail.next = head, penelusuran yang berputar dari tail akan melewatkan node baru tersebut. Dalam implementasi Java, urutan input.next = head;, head = input;, dan tail.next = head; menjaga seluruh tautan tetap konsisten dalam kompleksitas O(1) sebelum size++ dijalankan.",
      poinPenting: [
        "Saat list hanya memuat satu node, kondisi head == tail dan tail.next == head membuat node tersebut menunjuk dirinya sendiri sehingga lingkaran tetap valid.",
        "Penyambungan input.next = head wajib dilakukan sebelum menggeser head = input agar referensi menuju rangkaian node lama tidak hilang di memori.",
        "Berbeda dengan Singly Linked List biasa, setiap perpindahan head pada Circular Linked List mewajibkan pembaruan tail.next = head agar node baru tetap terjangkau saat penelusuran berputar.",
      ],
      contohKodeJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
      tail.next = head;
  } else {
      input.next = head;
      head = input;
      tail.next = head;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n0", "n1"],
          kodeTerkait: "// Awal: Lagu A -> Lagu B -> (kembali ke Lagu A)",
          narasi:
            "Sebelum penyisipan, list melingkar memuat dua node dengan Lagu A sebagai head dan Lagu B sebagai tail yang pointer next-nya mengarah kembali ke Lagu A.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
          sorotan: ["n0", "n2"],
          kodeTerkait: "input.next = head; head = input; tail.next = head;",
          narasi:
            "Setelah input.next diarahkan ke Lagu A dan head berpindah ke Intro, pembaruan tail.next = head mengarahkan pointer next milik Lagu B ke Intro sehingga lingkaran tertutup kembali tanpa melewatkan node baru.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-AF-1",
          indikator: "I2",
          pertanyaan:
            "Apa perbedaan mendasar struktur Circular Linked List dibandingkan dengan Singly Linked List biasa?",
          opsi: [
            {
              id: "a",
              teks: "tail.next menunjuk kembali ke head, bukan bernilai null",
              benar: true,
              alasan:
                "Benar. Pada Singly Linked List, tail.next bernilai null sebagai penanda akhir rantai, sedangkan pada Circular Linked List tail.next diarahkan kembali ke head sehingga penelusuran dapat berputar kembali ke awal.",
            },
            {
              id: "b",
              teks: "Tidak memiliki pointer head",
              alasan:
                "Kurang tepat. Circular Linked List tetap memerlukan pointer head sebagai titik masuk awal untuk mengakses elemen pertama dan sebagai batas berhenti saat traversal.",
            },
            {
              id: "c",
              teks: "Hanya dapat menyimpan bilangan bulat",
              alasan:
                "Kurang tepat. Perbedaan antara Circular Linked List dan Singly Linked List terletak pada pola sambungan pointer tail.next, bukan pada tipe data yang disimpan di dalam Node.",
            },
          ],
          petunjuk:
            "Bandingkan arah pointer next milik node terakhir (tail) pada kedua jenis linked list tersebut.",
        },
        {
          id: "CLL-AF-2",
          indikator: "I10",
          pertanyaan:
            "Jika pada operasi addFirst di Circular Linked List baris tail.next = head; terlewat, konsekuensi apa yang terjadi pada struktur list?",
          opsi: [
            {
              id: "a",
              teks: "tail masih menunjuk head lama sehingga node baru tidak pernah tercapai saat penelusuran berputar",
              benar: true,
              alasan:
                "Benar. Karena tail.next belum diperbarui, putaran dari node terakhir langsung melompat ke head lama sehingga node baru terlewat dari siklus lingkaran dan merusak invarian tail.next == head.",
            },
            {
              id: "b",
              teks: "Program langsung gagal dikompilasi oleh Java",
              alasan:
                "Kurang tepat. Melewatkan pembaruan pointer merupakan kesalahan logika saat runtime karena secara aturan tata bahasa Java tidak ada sintaks yang dilanggar.",
            },
            {
              id: "c",
              teks: "Nilai size tidak bertambah meskipun node sudah disisipkan",
              alasan:
                "Kurang tepat. Pertambahan variabel size bergantung pada pernyataan size++ di akhir method, bukan pada baris pembaruan tail.next.",
            },
          ],
          petunjuk:
            "Telusuri ke mana pergerakan pointer ketika traversal mencapai node tail lalu melangkah ke tail.next.",
        },
        {
          id: "CLL-AF-3",
          indikator: "I4",
          pertanyaan:
            "Pada Circular Linked List yang hanya berisi satu node [X], ke mana pointer X.next menunjuk?",
          opsi: [
            {
              id: "a",
              teks: "Menunjuk ke node X itu sendiri (head)",
              benar: true,
              alasan:
                "Benar. Karena pada kondisi satu node berlaku head == tail == X, penerapan invarian tail.next == head membuat X.next mengarah langsung ke X agar rantai tetap melingkar.",
            },
            {
              id: "b",
              teks: "Bernilai null",
              alasan:
                "Kurang tepat. Jika X.next bernilai null, struktur tersebut menjadi Singly Linked List linear dan melanggar invarian Circular Linked List yang mengharuskan tail.next == head.",
            },
            {
              id: "c",
              teks: "Menunjuk ke node kosong tersembunyi",
              alasan:
                "Kurang tepat. Implementasi Circular Linked List ini tidak menggunakan node dummy; node X sendiri langsung menjadi head sekaligus tail.",
            },
          ],
          petunjuk:
            "Terapkan invarian tail.next == head pada kondisi ketika head dan tail merujuk pada node yang sama.",
        },
      ],
    },
    {
      kode: "OP-CLL-ADD-LAST",
      urutan: 2,
      nama: "addLast(Node input)",
      signature: "public void addLast(Node input)",
      ringkasan:
        "Menambahkan node baru di posisi paling belakang dalam waktu O(1), lalu menyambungkan tail baru kembali ke head agar sifat melingkar tetap terjaga.",
      penjelasanKonsep:
        "Penambahan elemen di bagian belakang Circular Linked List bertujuan memperpanjang urutan data tanpa memutus sambungan melingkar menuju elemen pertama. Karena kelas ini menyimpan referensi tail secara langsung, penyisipan di akhir tidak memerlukan penelusuran dari head seperti pada linked list tanpa tail, sehingga tetap berjalan dalam waktu O(1). Jika list kosong, node baru langsung ditetapkan sebagai head dan tail dengan tautan ke dirinya sendiri; jika sudah berisi, tautan tail.next lama diarahkan ke input terlebih dahulu, lalu referensi tail digeser ke input. Tanpa langkah penutup tail.next = head, node baru di posisi ekor masih memiliki next bernilai null sehingga sifat melingkar akan terputus. Pada kode Java, urutan tail.next = input;, tail = input;, dan tail.next = head; memastikan perpanjangan rantai dan penutupan lingkaran terjadi secara berurutan sebelum size++ dieksekusi.",
      poinPenting: [
        "Keberadaan pointer tail memungkinkan operasi addLast berjalan dalam O(1), lebih efisien dibandingkan dengan O(n) jika harus menelusuri seluruh rantai dari head.",
        "Pembaruan tail.next = head wajib dijalankan setelah tail berpindah ke input agar node terakhir baru tidak meninggalkan nilai null pada pointer next-nya.",
        "Berbeda dengan Singly Linked List yang berhenti pada kondisi while (current != null), traversal pada Circular Linked List menggunakan pola do-while dengan syarat current != head agar tidak terjebak infinite loop.",
      ],
      contohKodeJava: `public void addLast(Node input) {
  if (head == null) {
      head = input;
      tail = input;
      tail.next = head;
  } else {
      tail.next = input;
      tail = input;
      tail.next = head;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n1"],
          kodeTerkait: "// Awal: Lagu A -> Lagu B -> head",
          narasi:
            "Pada kondisi awal, Lagu B berperan sebagai tail yang tautan next-nya masih mengarah ke Lagu A sebelum node baru disisipkan di belakangnya.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Lagu A", "Lagu B", "Lagu C"]),
          sorotan: ["n2", "n0"],
          kodeTerkait: "tail.next = input; tail = input; tail.next = head;",
          narasi:
            "Setelah tail.next lama diarahkan ke Lagu C dan referensi tail digeser ke Lagu C, perintah tail.next = head menutup kembali lingkaran menuju Lagu A.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-AL-1",
          indikator: "I5",
          pertanyaan:
            "Mengapa traversal pada Circular Linked List tidak boleh menggunakan kondisi berhenti while (cur != null) seperti pada Singly Linked List?",
          opsi: [
            {
              id: "a",
              teks: "Akan menimbulkan infinite loop karena tidak ada pointer next yang bernilai null",
              benar: true,
              alasan:
                "Benar. Pada Singly Linked List, node terakhir memiliki next == null sehingga loop berhenti secara alami, sedangkan pada Circular Linked List tail.next kembali ke head sehingga kondisi cur != null selalu bernilai true.",
            },
            {
              id: "b",
              teks: "Karena pointer head pada Circular Linked List selalu bernilai null",
              alasan:
                "Kurang tepat. Pointer head hanya bernilai null saat list kosong; saat list berisi, head menunjuk node pertama sehingga loop tetap berjalan tanpa henti.",
            },
            {
              id: "c",
              teks: "Karena perulangan hanya akan berjalan satu kali lalu berhenti",
              alasan:
                "Kurang tepat. Karena setiap node selalu memiliki penerus yang valid, perulangan justru tidak pernah berhenti dan terus berputar dari tail kembali ke head.",
            },
          ],
          petunjuk:
            "Bandingkan nilai pointer next pada node terakhir di Circular Linked List dengan syarat berhenti while (cur != null).",
        },
        {
          id: "CLL-AL-2",
          indikator: "I4",
          pertanyaan:
            "Setelah menjalankan addLast(C) pada Circular Linked List [A -> B -> A], apa nilai dari tail.next.data?",
          opsi: [
            {
              id: "a",
              teks: "A",
              benar: true,
              alasan:
                "Benar. Operasi addLast(C) menggeser tail ke node C lalu menutup lingkaran dengan tail.next = head, sedangkan head tetap berada di node A sehingga tail.next.data bernilai A.",
            },
            {
              id: "b",
              teks: "B",
              alasan:
                "Kurang tepat. Node B kini berada di posisi tengah sebagai pendahulu node C, bukan sebagai head yang dituju oleh tail.next.",
            },
            {
              id: "c",
              teks: "null",
              alasan:
                "Kurang tepat. Karena tail.next = head menutup kembali rantai ke node pertama, akses tail.next tidak bernilai null selama list tidak kosong.",
            },
          ],
          petunjuk:
            "Tentukan node mana yang menjadi tail baru dan node mana yang tetap menjadi head setelah penyisipan di belakang.",
        },
        {
          id: "CLL-AL-3",
          indikator: "I3",
          pertanyaan:
            "Baris perintah terakhir yang wajib dijalankan sebelum size++ pada method addLast Circular Linked List adalah...",
          opsi: [
            {
              id: "a",
              teks: "tail.next = head;",
              benar: true,
              alasan:
                "Benar. Setelah tail berpindah ke node input, perintah tail.next = head; menyambungkan ekor baru kembali ke head agar invarian melingkar tetap terpenuhi.",
            },
            {
              id: "b",
              teks: "tail.next = null;",
              alasan:
                "Kurang tepat. Mengisi tail.next dengan null justru memutus sifat melingkar dan mengubah perilaku list menjadi Singly Linked List linear.",
            },
            {
              id: "c",
              teks: "head = tail;",
              alasan:
                "Kurang tepat. Menggeser head ke tail akan menghilangkan akses ke seluruh node sebelumnya di memori dan membuat list seolah hanya berisi satu elemen.",
            },
          ],
          petunjuk:
            "Perhatikan tautan mana yang belum tersambung setelah tail digeser ke node baru.",
        },
      ],
    },
    {
      kode: "OP-CLL-REMOVE-FIRST",
      urutan: 3,
      nama: "removeFirst()",
      signature: "public Node removeFirst()",
      ringkasan:
        "Melepas node terdepan dalam waktu O(1) dan memperbarui tail.next ke head baru, atau mengosongkan head dan tail jika node terakhir yang dihapus.",
      penjelasanKonsep:
        "Penghapusan di bagian depan Circular Linked List bertujuan mengeluarkan node head sambil memastikan sisa node tetap membentuk lingkaran yang valid. Sebelum posisi head diubah, alamat node terdepan disimpan terlebih dahulu ke variabel sementara temp agar datanya tetap dapat dikembalikan dan tautannya bisa dibersihkan. Jika list hanya memiliki satu node (head == tail), perintah head = head.next tidak akan mengosongkan list karena node tunggal menunjuk dirinya sendiri; oleh sebab itu, head dan tail wajib diatur ulang ke null. Sebaliknya, jika list memiliki lebih dari satu node, head digeser ke head.next lalu tail.next diperbarui ke head baru agar node ekor tidak lagi merujuk ke node yang sudah dilepas. Pada implementasi Java, pemutusan temp.next = null; dilakukan sebelum size-- dan return temp; agar node yang telah dihapus benar-benar terisolasi dari lingkaran di memori.",
      poinPenting: [
        "Cabang if (head == tail) wajib ada pada Circular Linked List karena pada kondisi satu node, head.next menunjuk dirinya sendiri sehingga pergeseran head = head.next tidak menghasilkan null seperti pada Singly Linked List.",
        "Setiap penghapusan head pada list berisi lebih dari satu node wajib diikuti tail.next = head agar node ekor tidak menahan referensi ke node lama.",
        "Pernyataan temp.next = null memutus tautan keluar dari node yang dilepas sehingga tidak memicu akses tak disengaja ke dalam list atau menghambat garbage collection.",
      ],
      contohKodeJava: `public Node removeFirst() {
  if (head == null) return null;
  Node temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
      tail.next = head;
  }
  temp.next = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"], { tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Node temp = head;",
          narasi:
            "Node Intro yang menjadi head disimpan sementara pada variabel temp agar referensinya tetap terjaga sebelum dilepas dari lingkaran.",
        },
        {
          langkahId: "f2",
          state: buatList("circular-list", ["Lagu A", "Lagu B"]),
          sorotan: ["n0", "n1"],
          kodeTerkait: "head = head.next; tail.next = head;",
          narasi:
            "Setelah head berpindah ke Lagu A dan tail.next milik Lagu B diarahkan ke Lagu A, node Intro terlepas sepenuhnya dari siklus list.",
        },
      ],
      soalGrinding: [
        {
          id: "CLL-RF-1",
          indikator: "I2",
          pertanyaan:
            "Setelah removeFirst() dijalankan pada Circular Linked List [10 -> 20 -> 30 -> 10], ke mana pointer tail.next menunjuk?",
          opsi: [
            {
              id: "a",
              teks: "Node 20 (head baru)",
              benar: true,
              alasan:
                "Benar. Setelah node 10 dilepas, head berpindah ke node 20 sehingga pembaruan tail.next = head mengarahkan node 30 langsung ke node 20 agar lingkaran tetap utuh.",
            },
            {
              id: "b",
              teks: "Node 10",
              alasan:
                "Kurang tepat. Jika tail.next masih menunjuk node 10, node yang seharusnya sudah dihapus akan ikut terbaca kembali saat traversal berputar.",
            },
            {
              id: "c",
              teks: "null",
              alasan:
                "Kurang tepat. Selama masih terdapat minimal satu node di dalam Circular Linked List, tail.next tidak bernilai null melainkan menunjuk ke head.",
            },
          ],
          petunjuk:
            "Tentukan node mana yang menggantikan posisi head setelah node 10 dilepas.",
        },
        {
          id: "CLL-RF-2",
          indikator: "I10",
          pertanyaan:
            "Mengapa operasi removeFirst() pada Circular Linked List memerlukan pemeriksaan khusus if (head == tail) untuk kasus satu node?",
          opsi: [
            {
              id: "a",
              teks: "Karena head.next menunjuk dirinya sendiri sehingga tanpa cabang tersebut list tidak pernah menjadi kosong",
              benar: true,
              alasan:
                "Benar. Berbeda dengan Singly Linked List yang menghasilkan null saat head = head.next pada satu node, pada Circular Linked List perintah tersebut hanya mengembalikan head ke node yang sama sehingga head dan tail harus diatur ke null secara eksplisit.",
            },
            {
              id: "b",
              teks: "Agar nilai variabel size tetap bertahan pada angka 1",
              alasan:
                "Kurang tepat. Ketika satu-satunya node dihapus, list harus menjadi kosong dan nilai size harus berkurang dari 1 menjadi 0.",
            },
            {
              id: "c",
              teks: "Cabang tersebut sebenarnya tidak diperlukan",
              alasan:
                "Kurang tepat. Tanpa cabang if (head == tail), penghapusan node terakhir gagal mengosongkan head dan tail meskipun nilai size terus berkurang.",
            },
          ],
          petunjuk:
            "Telusuri hasil perintah head = head.next apabila terdapat satu node X dengan kondisi X.next == X.",
        },
        {
          id: "CLL-RF-3",
          indikator: "I1",
          pertanyaan:
            "Apa nilai kembalian method removeFirst() ketika dipanggil pada Circular Linked List yang kosong?",
          opsi: [
            {
              id: "a",
              teks: "null",
              benar: true,
              alasan:
                "Benar. Ketika head == null, tidak ada node yang dapat dilepas sehingga guard clause if (head == null) return null; langsung menghentikan eksekusi dan mencegah NullPointerException pada akses head.next.",
            },
            {
              id: "b",
              teks: "head",
              alasan:
                "Kurang tepat secara kejelasan spesifikasi. Meskipun nilai head saat itu kebetulan null, mengembalikan nilai literal null secara eksplisit langsung menunjukkan bahwa penghapusan tidak menghasilkan node.",
            },
            {
              id: "c",
              teks: "false",
              alasan:
                "Kurang tepat. Signature method adalah public Node removeFirst(), sehingga nilai kembaliannya harus bertipe referensi Node atau null, bukan boolean.",
            },
          ],
          petunjuk:
            "Perhatikan tipe kembalian pada signature method serta guard clause pada baris pertama removeFirst().",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Depan Circular Linked List (addFirst)",
    konteksKasus: "Playlist Musik Berulang",
    narasiKasus:
      "Sebuah pemutar musik menggunakan Circular Linked List untuk menyimpan daftar putar berulang berisi [Lagu A -> Lagu B -> Lagu A]. Karena lagu terakhir harus langsung menyambung ke lagu terdepan tanpa berhenti di null, implementasikan method addFirst(Node input) untuk menyisipkan Intro di posisi pertama sekaligus memperbarui tail.next agar invarian tail.next == head tetap terjaga.",
    ringkasanKonsep:
      "Pada operasi addFirst Circular Linked List, penyisipan di depan selalu memindahkan head ke node baru. Oleh karena itu, baik ketika list semula kosong maupun sudah berisi, pointer tail.next wajib disambungkan kembali ke head baru agar putaran dari node terakhir tidak melewatkan node yang baru disisipkan.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("circular-list", ["Lagu A", "Lagu B"]),
        sorotan: ["n0"],
        kodeTerkait: "// Awal: Lagu A -> Lagu B -> head",
        narasi:
          "Keadaan awal menunjukkan daftar putar melingkar dengan Lagu A sebagai head dan Lagu B sebagai tail yang menunjuk kembali ke Lagu A.",
      },
      {
        langkahId: "u2",
        state: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
        sorotan: ["n0", "n2"],
        kodeTerkait: "input.next = head; head = input; tail.next = head;",
        narasi:
          "Setelah input.next diarahkan ke Lagu A, head berpindah ke Intro, dan tail.next diperbarui, node Lagu B kini menyambung kembali ke Intro sebagai head baru.",
      },
    ],
    keadaanAwal: buatList("circular-list", ["Lagu A", "Lagu B"]),
    keadaanAkhir: buatList("circular-list", ["Intro", "Lagu A", "Lagu B"]),
    soalTahap1: {
      id: "UA-CLL-1",
      indikator: "I2",
      pertanyaan:
        "Invarian wajib yang harus selalu terpenuhi pada Circular Singly Linked List yang tidak kosong adalah...",
      opsi: [
        {
          id: "a",
          teks: "tail.next == head",
          benar: true,
          alasan:
            "Benar. Hubungan tail.next == head menjaga agar ujung belakang list selalu tersambung ke elemen pertama sehingga traversal dapat berputar tanpa menemui null.",
        },
        {
          id: "b",
          teks: "tail.next == null",
          alasan:
            "Kurang tepat. Kondisi tail.next == null merupakan ciri Singly Linked List linear yang berhenti di node terakhir, bukan Circular Linked List.",
        },
        {
          id: "c",
          teks: "head.next == null",
          alasan:
            "Kurang tepat. Pada Circular Linked List yang berisi minimal satu node, tidak ada pointer next yang bernilai null, bahkan saat hanya ada satu node sekalipun.",
        },
      ],
      petunjuk:
        "Perhatikan syarat sambungan pointer yang membedakan list melingkar dari list linear biasa.",
    },
    soalTahap2: {
      id: "UA-CLL-2",
      indikator: "I4",
      pertanyaan:
        "Setelah node Intro ditambahkan di depan Circular Linked List [Lagu A, Lagu B], ke mana pointer Lagu B.next menunjuk?",
      opsi: [
        {
          id: "a",
          teks: "Intro",
          benar: true,
          alasan:
            "Benar. Node Lagu B tetap berada pada posisi tail, sehingga ketika head berpindah ke Intro, pembaruan tail.next = head mengarahkan Lagu B.next ke Intro.",
        },
        {
          id: "b",
          teks: "Lagu A",
          alasan:
            "Kurang tepat. Lagu A sudah bergeser menjadi node kedua; jika Lagu B.next tetap menunjuk Lagu A, node Intro akan terlewat saat penelusuran berputar.",
        },
        {
          id: "c",
          teks: "null",
          alasan:
            "Kurang tepat. Mengarahkan Lagu B.next ke null akan memutus lingkaran dan merusak sifat Circular Linked List.",
        },
      ],
      petunjuk:
        "Identifikasi node mana yang menjadi tail dan node mana yang menjadi head baru setelah addFirst selesai.",
    },
    soalTahap3I1: {
      id: "UA-CLL-3A",
      indikator: "I1",
      pertanyaan:
        "Jika Circular Linked List awal [Lagu A, Lagu B] menerima operasi addFirst(new Node(\"Intro\")), urutan sambungan yang terbentuk adalah...",
      opsi: [
        {
          id: "a",
          teks: "Intro -> Lagu A -> Lagu B -> (kembali ke Intro)",
          benar: true,
          alasan:
            "Benar. Node Intro masuk sebagai head baru yang menunjuk Lagu A, sedangkan Lagu B sebagai tail menutup kembali lingkaran ke Intro.",
        },
        {
          id: "b",
          teks: "Lagu A -> Lagu B -> Intro -> null",
          alasan:
            "Kurang tepat. Urutan tersebut merupakan hasil penambahan di belakang (addLast) pada Singly Linked List linear karena berakhir pada null.",
        },
        {
          id: "c",
          teks: "Intro -> null",
          alasan:
            "Kurang tepat. Operasi addFirst menambahkan node baru sebelum head lama tanpa menghapus Lagu A dan Lagu B, serta tidak memutus lingkaran menjadi null.",
        },
      ],
      petunjuk:
        "Periksa posisi masuk node baru pada operasi addFirst serta arah pointer next dari node terakhir.",
    },
    soalTahap3I2: {
      id: "UA-CLL-3B",
      indikator: "I2",
      pertanyaan:
        "Saat Circular Linked List masih kosong, langkah apa yang harus dilakukan pada addFirst agar satu node tunggal langsung memenuhi sifat melingkar?",
      opsi: [
        {
          id: "a",
          teks: "head = input; tail = input; tail.next = head;",
          benar: true,
          alasan:
            "Benar. Dengan menetapkan head dan tail ke input lalu mengarahkan tail.next ke head, node tunggal tersebut langsung menunjuk dirinya sendiri sehingga invarian melingkar terpenuhi.",
        },
        {
          id: "b",
          teks: "head = input; tail = null;",
          alasan:
            "Kurang tepat. Jika tail dibiarkan null saat list berisi satu node, akses tail.next pada operasi berikutnya akan memicu NullPointerException.",
        },
        {
          id: "c",
          teks: "input.next = null;",
          alasan:
            "Kurang tepat. Membiarkan input.next bernilai null menghasilkan list linear dan melanggar sifat Circular Linked List.",
        },
      ],
      petunjuk:
        "Pastikan head dan tail merujuk pada node pertama tersebut, lalu tutup lingkaran melalui tail.next.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah list masih kosong (head == null)." },
      {
        id: "L2",
        teks: "Jika kosong, tetapkan head dan tail ke input, lalu sambungkan tail.next ke head.",
      },
      {
        id: "L3",
        teks: "Jika berisi, sambungkan input.next ke head, geser head ke input, lalu perbarui tail.next ke head.",
      },
      { id: "L4", teks: "Tambahkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Atur tail.next menjadi null.",
        alasan:
          "Mengisi tail.next dengan null memutus lingkaran pada Circular Linked List sehingga struktur berubah menjadi list linear biasa.",
      },
    ],
    petunjukIdentifikasi:
      "Pastikan penanganan kondisi kosong maupun berisi sama-sama berakhir dengan tail.next menunjuk head.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA head = null MAKA head <- input; tail <- input", indent: 0 },
      { id: "P2", teks: "SELAIN ITU input.next <- head; head <- input", indent: 0 },
      { id: "P3", teks: "tail.next <- head", indent: 0 },
      { id: "P4", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "head.next <- null",
        alasan:
          "Mengarahkan head.next ke null memutus sambungan menuju node berikutnya di memori sehingga sisa elemen hilang dan lingkaran rusak.",
      },
    ],
    petunjukPseudocode:
      "Karena cabang kosong dan cabang berisi sama-sama membutuhkan tail.next <- head, baris tersebut dapat diletakkan satu kali tepat setelah struktur percabangan.",
    soalEvaluasiAlgoritma: {
      id: "UA-CLL-5",
      indikator: "I5",
      pertanyaan:
        "Dibandingkan dengan menulis tail.next = head; di dalam masing-masing cabang if dan else, apakah meletakkannya satu kali setelah blok if-else tetap valid untuk kasus kosong maupun berisi?",
      opsi: [
        {
          id: "a",
          teks: "Ya, lebih ringkas dan tetap menjaga invarian pada kedua kasus",
          benar: true,
          alasan:
            "Benar. Baik pada cabang kosong (tail = input) maupun cabang berisi (tail tetap merujuk node terakhir), referensi tail dijamin tidak null saat keluar dari blok if-else, sehingga satu baris tail.next = head; sudah cukup dan mengurangi duplikasi kode tanpa mengubah kompleksitas O(1).",
        },
        {
          id: "b",
          teks: "Tidak, akan memicu error saat list kosong",
          alasan:
            "Kurang tepat. Ketika list kosong, cabang if terlebih dahulu menetapkan head = input dan tail = input sebelum baris tail.next = head; dijalankan, sehingga tidak terjadi NullPointerException.",
        },
        {
          id: "c",
          teks: "Salah karena head menjadi bernilai null setelah percabangan",
          alasan:
            "Kurang tepat. Pada kedua cabang, head selalu diisi referensi node input sehingga tidak pernah bernilai null saat baris tail.next = head; dieksekusi.",
        },
      ],
      petunjuk:
        "Bandingkan nilai variabel head dan tail tepat setelah keluar dari cabang if maupun cabang else sebelum baris tail.next = head; dijalankan.",
    },
    soalVariabelTipe: {
      id: "UA-CLL-6A",
      indikator: "I6",
      pertanyaan:
        "Tipe data atribut head dan tail pada kelas CircularSinglyLinkedList adalah...",
      opsi: [
        {
          id: "a",
          teks: "Node",
          benar: true,
          alasan:
            "Benar. Atribut head dan tail menyimpan referensi objek simpul pertama dan terakhir di memori sehingga keduanya bertipe Node.",
        },
        {
          id: "b",
          teks: "int",
          alasan:
            "Kurang tepat. Tipe int digunakan untuk atribut size yang menghitung jumlah elemen, bukan untuk menyimpan referensi objek Node.",
        },
        {
          id: "c",
          teks: "Node[]",
          alasan:
            "Kurang tepat. Linked list menyimpan elemen melalui rangkaian referensi antarobjek Node secara dinamis, bukan menggunakan array statis Node[].",
        },
      ],
      petunjuk:
        "Periksa deklarasi atribut pada kerangka kelas CircularSinglyLinkedList.",
    },
    namaBerkasJava: "CircularSinglyLinkedList.java",
    kelasPendukung: [{ nama: "Node.java", isi: KELAS_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = {{b:1}};
      head = input;
  }
  tail.next = {{b:2}};
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "head", petunjuk: "Hubungkan input.next ke head lama." },
      "2": { jawaban: "head", petunjuk: "Tutup lingkaran kembali ke head baru." },
      "3": { jawaban: "size++", petunjuk: "Tambah jumlah node." },
    },
    solusiReferensiJava: `public void addFirst(Node input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head = input;
  }
  tail.next = head;
  size++;
}`,
    kasusUjiJava: [
      { nama: "list_normal", tag: "normal", ringkasanInput: "[Lagu A, Lagu B] + Intro", argumenEksekusi: { elemenAwal: ["Lagu A", "Lagu B"], nilaiBaru: "Intro" }, hasilDiharapkan: { elemen: ["Intro", "Lagu A", "Lagu B"], circular: true, size: 3 } },
      { nama: "list_kosong", tag: "kosong", ringkasanInput: "[] + Intro", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Intro" }, hasilDiharapkan: { elemen: ["Intro"], circular: true, size: 1 } },
    ],
    evaluasiKodeSandbox: "cll",
    soalUjiProgramI8: {
      id: "UA-CLL-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Setelah menjalankan addFirst(10) lalu addFirst(20) pada Circular Linked List kosong, apa keluaran dari System.out.println(tail.next.data)?",
      opsi: [
        {
          id: "a",
          teks: "20",
          benar: true,
          alasan:
            "Benar. Operasi addFirst(10) menjadikan 10 sebagai head dan tail; kemudian addFirst(20) memindahkan head ke 20 sementara tail tetap 10 dan tail.next diperbarui ke head (20), sehingga tail.next.data menghasilkan 20.",
        },
        {
          id: "b",
          teks: "10",
          alasan:
            "Kurang tepat. Nilai 10 berada pada posisi tail; apabila tail.next.data menghasilkan 10, artinya tail.next gagal diperbarui ke head baru.",
        },
        {
          id: "c",
          teks: "null",
          alasan:
            "Kurang tepat. Pada Circular Linked List yang valid, tail.next selalu menunjuk head yang berisi objek Node 20, bukan null.",
        },
      ],
      petunjuk:
        "Telusuri posisi head dan tail setelah masing-masing pemanggilan addFirst, lalu ikuti arah tail.next.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-CLL-6D-I9",
      pertanyaan:
        "Temukan nomor baris yang mengandung kesalahan sintaks pada potongan kode Circular Linked List berikut:",
      kodeBaris: [
        "public void addFirst(Node input) {",
        "    input.next = head;",
        "    head = input;",
        "    tail.next = head",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Baris 4 tidak diakhiri tanda titik koma (;) setelah pernyataan tail.next = head. Karena Java mewajibkan setiap pernyataan ekspresi ditutup dengan titik koma agar compiler dapat memisahkan akhir instruksi, kelalaian ini menyebabkan kompilasi gagal sebelum program dijalankan.",
      petunjuk:
        "Periksa kelengkapan tanda baca penutup pernyataan pada akhir setiap baris kode Java.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-CLL-6D-I10",
      pertanyaan:
        "Temukan nomor baris yang mengandung kesalahan logika pada potongan kode Circular Linked List berikut:",
      kodeBaris: [
        "public void addFirst(Node input) {",
        "    if (head == null) { head = input; tail = input; }",
        "    else { input.next = head; head = input; }",
        "    tail.next = null;",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci:
        "Baris 4 menetapkan tail.next = null; yang justru memutus rantai melingkar di ujung belakang. Akibatnya, struktur berperilaku seperti Singly Linked List linear dan penelusuran tidak dapat berputar kembali ke head; baris tersebut seharusnya ditulis tail.next = head; untuk mempertahankan invarian Circular Linked List.",
      petunjuk:
        "Periksa baris yang memperbarui pointer tail.next setelah posisi head berubah.",
    },
  },
};
