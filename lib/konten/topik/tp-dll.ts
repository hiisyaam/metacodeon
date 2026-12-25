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

export const TOPIK_TP_DLL: DefinisiJalurTopik = {
  kode: "TP-DLL",
  kelompokKode: "LL",
  kelompokNama: "Linked List",
  urutanKelompok: 1,
  urutanTopik: 2,
  nama: "Doubly Linked List",
  deskripsi:
    "Struktur data linked list dua arah yang menyimpan referensi next dan prev pada setiap node. Kehadiran pointer prev menambah kebutuhan memori per node dibandingkan Singly Linked List, tetapi memungkinkan penelusuran maju-mundur sekaligus penghapusan elemen terakhir dalam O(1) karena tail dapat mundur langsung tanpa penelusuran dari head.",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "doubly-list",
  kerangkaKelasJava: `class Node2P {
  Object data;
  Node2P next;
  Node2P prev;
  Node2P(Object data) { this.data = data; }
}

class DoublyLinkedList {
  Node2P head;
  Node2P tail;
  int size;
}`,
  pengantarMateri:
    "Berbeda dari Singly Linked List yang hanya menyimpan referensi satu arah (next), setiap node pada Doubly Linked List (DLL) menyimpan dua referensi sekaligus: next ke node sesudahnya dan prev ke node sebelumnya. Tambahan referensi ini menuntut pengelolaan pointer yang lebih cermat saat menyisipkan atau menghapus node, namun sebagai imbalannya penelusuran dapat dilakukan dua arah dan penghapusan di ujung belakang tidak lagi memerlukan perulangan dari head. Pada topik ini, kamu akan mempelajari empat operasi inti secara bertahap lalu menerapkan pemahaman tersebut pada Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-DLL-ADD-FIRST",
      urutan: 1,
      nama: "addFirst(Node2P input)",
      signature: "public void addFirst(Node2P input)",
      ringkasan:
        "Menyisipkan node baru di posisi terdepan sambil menjaga tautan dua arah antara node baru (input.next) dan head lama (head.prev) agar penelusuran maju maupun mundur tetap utuh dalam O(1).",
      penjelasanKonsep:
        "Berbeda dari Singly Linked List yang cukup mengarahkan input.next ke head lama saat menyisipkan elemen di depan, Doubly Linked List mewajibkan kedua arah tautan tetap simetris agar setiap pasangan node bersebelahan saling terhubung. Ketika list belum kosong, pointer input.next harus diarahkan ke head lama dan head.prev diarahkan kembali ke input sebelum referensi head dipindahkan ke input. Apabila urutan pemindahan head didahulukan sebelum mengatur tautan, referensi ke node head lama akan hilang sehingga input menunjuk dirinya sendiri; sebaliknya, apabila head.prev terlupakan, penelusuran mundur dari tail akan terputus di node kedua. Di Java, kondisi list kosong (head == null) ditangani terpisah dengan menetapkan head = input dan tail = input agar kedua ujung tetap konsisten, kemudian jumlah elemen diperbarui dengan size++ dalam waktu konstan O(1).",
      poinPenting: [
        "Invarian dasar Doubly Linked List: untuk setiap dua node bersebelahan a dan b, kondisi a.next == b dan b.prev == a harus terpenuhi secara bersamaan.",
        "Karena node terdepan tidak memiliki pendahulu pada DLL non-circular, nilai head.prev harus selalu null; menyisipkan node baru mengharuskan pembaruan head.prev lama sebelum head berpindah.",
        "Saat list masih kosong (head == null), node input menjadi elemen tunggal sehingga head dan tail sama-sama diarahkan ke input sebelum size dinaikkan.",
      ],
      contohKodeJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head.prev = input;
      head = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "// List awal: B <-> C",
          narasi:
            "Kondisi awal memiliki head di B dan tail di C, dengan B.prev bernilai null. Node baru A akan disisipkan di depan B sehingga nantinya A mengambil alih peran head.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B", "C"], { headIdx: 1, tailIdx: 2, baruIdx: 0 }),
          sorotan: ["n0", "n1"],
          kodeTerkait: "input.next = head; head.prev = input;",
          narasi:
            "Pointer A.next diarahkan ke B dan B.prev diarahkan kembali ke A selagi head masih menunjuk B. Tautan dua arah ini dipasang terlebih dahulu agar referensi ke B tidak hilang sebelum head berpindah.",
        },
        {
          langkahId: "f3",
          state: buatList("doubly-list", ["A", "B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "head = input; size++;",
          narasi:
            "Setelah tautan maju dan mundur antara A dan B lengkap, head digeser ke A sehingga A menjadi elemen pertama dengan A.prev tetap null, lalu size diperbarui menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-AF-1",
          indikator: "I2",
          pertanyaan:
            "Setelah addFirst(input) dijalankan pada Doubly Linked List yang sudah berisi [B <-> C], apa nilai input.prev dan B.prev?",
          opsi: [
            {
              id: "a",
              teks: "input.prev == null dan B.prev == input",
              benar: true,
              alasan:
                "Benar. Karena input menjadi head baru pada DLL non-circular, tidak ada node sebelum input sehingga input.prev bernilai null, sedangkan B kini berada tepat setelah input sehingga B.prev harus menunjuk input agar tautan mundur tersambung.",
            },
            {
              id: "b",
              teks: "input.prev == tail dan B.prev == null",
              alasan:
                "Kurang tepat. Berbeda dari Circular Doubly Linked List yang menghubungkan ujung kepala dan ekor, DLL biasa tidak melingkar sehingga input.prev bernilai null dan B.prev seharusnya menunjuk input.",
            },
            {
              id: "c",
              teks: "Keduanya null",
              alasan:
                "Kurang tepat. Jika B.prev tetap bernilai null setelah input disisipkan di depannya, penelusuran mundur dari tail akan terhenti di B dan tidak pernah mencapai input.",
            },
          ],
          petunjuk:
            "Perhatikan posisi node baru sebagai head pada DLL non-circular, lalu telusuri arah pointer prev dari node kedua (B) ke node pertama.",
        },
        {
          id: "DLL-AF-2",
          indikator: "I10",
          pertanyaan:
            "Apa akibatnya jika pada operasi addFirst DLL kamu lupa menuliskan baris head.prev = input;?",
          opsi: [
            {
              id: "a",
              teks: "Penelusuran dari tail ke head berhenti di head lama dan tidak mencapai node baru",
              benar: true,
              alasan:
                "Tepat. Karena head.prev milik node lama masih bernilai null, penelusuran mundur menggunakan pointer prev berhenti di node kedua tersebut sehingga node baru di depan tidak terjangkau dari arah belakang.",
            },
            {
              id: "b",
              teks: "Penelusuran dari head ke tail gagal",
              alasan:
                "Kurang tepat. Penelusuran maju dari head ke tail tetap berjalan normal karena baris input.next = head sudah menyambungkan arah maju dari node baru ke head lama.",
            },
            {
              id: "c",
              teks: "Ukuran size tidak bertambah",
              alasan:
                "Kurang tepat. Variabel size dikelola secara terpisah oleh pernyataan size++, sehingga ketiadaan head.prev = input tidak menghalangi penambahan nilai size.",
            },
          ],
          petunjuk:
            "Telusuri rantai pointer prev mulai dari tail menuju head ketika atribut prev milik head lama tidak diperbarui.",
        },
        {
          id: "DLL-AF-3",
          indikator: "I3",
          pertanyaan:
            "Urutan pengaturan pointer yang aman saat menyisipkan input di depan DLL tidak kosong adalah...",
          opsi: [
            {
              id: "a",
              teks: "input.next = head -> head.prev = input -> head = input",
              benar: true,
              alasan:
                "Benar. Menyambungkan input.next dan head.prev sebelum memindahkan head memastikan alamat node lama masih tersimpan di variabel head, sehingga kedua arah tautan terbentuk utuh.",
            },
            {
              id: "b",
              teks: "head = input -> head.prev = input",
              alasan:
                "Kurang tepat. Memindahkan head terlebih dahulu menimpa referensi ke node lama sehingga baris head.prev = input justru membuat input menunjuk dirinya sendiri dan memutus sisa list.",
            },
            {
              id: "c",
              teks: "tail.next = input -> head = input",
              alasan:
                "Kurang tepat. Mengubah tail.next akan menyambungkan node baru di ujung belakang, bukan di depan, sementara mengubah head ke input membuat struktur tautan menjadi tidak konsisten.",
            },
          ],
          petunjuk:
            "Pastikan referensi ke node head lama belum tertimpa ketika kamu masih membutuhkannya untuk mengisi input.next dan head.prev.",
        },
      ],
    },
    {
      kode: "OP-DLL-ADD-LAST",
      urutan: 2,
      nama: "addLast(Node2P input)",
      signature: "public void addLast(Node2P input)",
      ringkasan:
        "Menyisipkan node baru di ujung belakang (tail) dengan menyambungkan tail.next dan input.prev secara langsung dalam O(1) tanpa menelusuri list dari awal.",
      penjelasanKonsep:
        "Sama seperti Singly Linked List yang menyimpan pointer tail, penyisipan di akhir Doubly Linked List tidak memerlukan penelusuran dari head karena lokasi elemen terakhir sudah diketahui langsung oleh tail. Perbedaannya, selain mengarahkan tail.next = input untuk jalur maju, DLL juga wajib mengarahkan input.prev = tail sebelum memindahkan tail = input agar node baru dapat melacak balik ke elemen sebelumnya. Jika baris input.prev = tail dilewatkan atau tail dipindahkan lebih dahulu, tautan mundur dari ujung belakang akan terputus sehingga keunggulan navigasi dua arah DLL menjadi hilang. Pada implementasi Java, kasus list kosong (head == null) ditangani dengan mengarahkan head dan tail ke input sekaligus, sedangkan pada list berisi seluruh pengaturan pointer dan penambahan size++ selesai dalam kompleksitas waktu konstan O(1).",
      poinPenting: [
        "Karena node yang disisipkan menjadi elemen terakhir pada DLL non-circular, pointer tail.next pada node baru harus tetap bernilai null.",
        "Tautan dua arah wajib disambungkan lengkap (tail.next = input dan input.prev = tail) sebelum pointer tail digeser ke input agar referensi ke ekor lama tidak hilang.",
        "Keberadaan pointer tail membuat addLast berjalan dalam O(1) sebagaimana SLL yang menyimpan tail, tetapi tetap memerlukan tambahan satu pengaturan pointer prev.",
      ],
      contohKodeJava: `public void addLast(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      tail.next = input;
      input.prev = tail;
      tail = input;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B"]),
          sorotan: ["n1"],
          kodeTerkait: "// Awal: A <-> B",
          narasi:
            "List awal terdiri atas A <-> B dengan tail menunjuk B dan B.next bernilai null. Node baru C akan ditambahkan tepat di belakang B.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B", "C"], { headIdx: 0, tailIdx: 1, baruIdx: 2 }),
          sorotan: ["n1", "n2"],
          kodeTerkait: "tail.next = input; input.prev = tail;",
          narasi:
            "Pointer B.next diarahkan ke C dan C.prev diarahkan kembali ke B selagi tail masih berada di B. Kedua sambungan ini memastikan jalur maju dan mundur antara B dan C terbentuk lengkap.",
        },
        {
          langkahId: "f3",
          state: buatList("doubly-list", ["A", "B", "C"]),
          sorotan: ["n2"],
          kodeTerkait: "tail = input; size++;",
          narasi:
            "Setelah kedua arah tersambung, pointer tail digeser ke C sehingga C menjadi ekor baru dengan C.next bernilai null, lalu size dinaikkan menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-AL-1",
          indikator: "I4",
          pertanyaan:
            "Setelah addLast(C) dijalankan pada [A <-> B], pointer C.prev dan C.next masing-masing menunjuk...",
          opsi: [
            {
              id: "a",
              teks: "C.prev = B dan C.next = null",
              benar: true,
              alasan:
                "Benar. Karena C diletakkan tepat setelah ekor lama B, pendahulu langsung C adalah B (C.prev = B), dan karena C menjadi ujung paling belakang pada DLL biasa, C.next bernilai null.",
            },
            {
              id: "b",
              teks: "C.prev = null dan C.next = B",
              alasan:
                "Kurang tepat. Konfigurasi tersebut menggambarkan posisi node di depan (head), bukan di belakang (tail), sebab tidak ada node setelah C.",
            },
            {
              id: "c",
              teks: "C.prev = A dan C.next = null",
              alasan:
                "Kurang tepat. Pointer prev selalu menunjuk tetangga langsung di sebelah kiri, yaitu B sebagai tail sebelumnya, bukan A yang berada di head.",
            },
          ],
          petunjuk:
            "Amati tetangga langsung di sebelah kiri node C dan pastikan apakah ada node di sebelah kanannya.",
        },
        {
          id: "DLL-AL-2",
          indikator: "I5",
          pertanyaan:
            "Berapa kompleksitas waktu addLast pada Doubly Linked List yang menyimpan pointer tail?",
          opsi: [
            {
              id: "a",
              teks: "O(1)",
              benar: true,
              alasan:
                "Tepat. Karena alamat node terakhir langsung tersedia di variabel tail, penyisipan hanya memerlukan sejumlah tetap operasi pengaturan pointer tanpa perlu perulangan dari head.",
            },
            {
              id: "b",
              teks: "O(n)",
              alasan:
                "Kurang tepat. Kompleksitas O(n) hanya terjadi apabila struktur list tidak menyimpan pointer tail sehingga program terpaksa menelusuri semua node dari head terlebih dahulu.",
            },
            {
              id: "c",
              teks: "O(n^2)",
              alasan:
                "Kurang tepat. Operasi addLast tidak melibatkan perulangan bersarang karena penyisipan di ujung belakang cukup memperbarui beberapa referensi pointer.",
            },
          ],
          petunjuk:
            "Bandingkan apakah jumlah langkah pengaturan pointer bergantung pada banyak elemen n ketika variabel tail sudah tersedia.",
        },
        {
          id: "DLL-AL-3",
          indikator: "I1",
          pertanyaan:
            "Jika Doubly Linked List awalnya kosong lalu dipanggil addLast(X), maka kondisi akhirnya adalah...",
          opsi: [
            {
              id: "a",
              teks: "head = X, tail = X, size = 1",
              benar: true,
              alasan:
                "Benar. Ketika list kosong (head == null), node X menjadi satu-satunya elemen sehingga X berperan sebagai head sekaligus tail dan size bertambah menjadi 1.",
            },
            {
              id: "b",
              teks: "head = null, tail = X, size = 1",
              alasan:
                "Kurang tepat. Jika head dibiarkan null sementara list berisi satu node, operasi lain yang memeriksa kondisi head == null akan keliru menganggap list masih kosong.",
            },
            {
              id: "c",
              teks: "Terjadi error karena tail masih null",
              alasan:
                "Kurang tepat. Kesalahan NullPointerException dicegah oleh percabangan if (head == null) yang langsung menetapkan head dan tail tanpa mengakses tail.next.",
            },
          ],
          petunjuk:
            "Periksa cabang if (head == null) pada method addLast untuk melihat bagaimana kasus list kosong ditangani.",
        },
      ],
    },
    {
      kode: "OP-DLL-REMOVE-FIRST",
      urutan: 3,
      nama: "removeFirst()",
      signature: "public Node2P removeFirst()",
      ringkasan:
        "Melepas node terdepan (head), memindahkan head ke node berikutnya, dan mengatur head.prev menjadi null agar tidak tersisa referensi ke node yang sudah dihapus.",
      penjelasanKonsep:
        "Menghapus elemen paling depan pada Doubly Linked List bertujuan mengeluarkan node head saat ini sambil mempromosikan node kedua menjadi head baru tanpa merusak konsistensi dua arah. Berbeda dari Singly Linked List yang cukup menggeser head = head.next, pada DLL kita juga wajib menetapkan head.prev = null pada head baru serta memutus temp.next = null pada node yang dilepas. Jika head.prev tidak diatur menjadi null, head baru masih menyimpan referensi ke node yang seharusnya sudah keluar dari list sehingga melanggar invarian head dan berpotensi menahan objek lama di memori. Dalam kode Java, kondisi kosong (head == null) langsung mengembalikan null, sedangkan kondisi satu elemen (head == tail) ditangani terpisah dengan mengosongkan head dan tail menjadi null agar pemanggilan head.prev tidak memicu NullPointerException, lalu size dikurangi satu sebelum mengembalikan temp.",
      poinPenting: [
        "Putuskan kedua arah tautan antara node lama dan head baru dengan head.prev = null dan temp.next = null agar node yang dilepas benar-benar terpisah dari list.",
        "Tangani dua kasus batas sebelum menggeser pointer: saat list kosong langsung kembalikan null, dan saat hanya ada satu elemen (head == tail) atur head = null serta tail = null agar tidak terjadi NullPointerException pada head.prev.",
        "Simpan referensi head lama ke variabel temp terlebih dahulu supaya node yang dihapus tetap dapat dibersihkan tautannya dan dikembalikan sebagai nilai return.",
      ],
      contohKodeJava: `public Node2P removeFirst() {
  if (head == null) return null;
  Node2P temp = head;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      head = head.next;
      head.prev = null;
  }
  temp.next = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B", "C"], { tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Node2P temp = head;",
          narasi:
            "Node terdepan A disimpan sementara ke variabel temp agar alamatnya tidak hilang saat head bergeser, sementara list masih terhubung penuh sebagai A <-> B <-> C.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["B", "C"]),
          sorotan: ["n0"],
          kodeTerkait: "head = head.next; head.prev = null; size--;",
          narasi:
            "Pointer head dipindahkan ke B dan B.prev diatur menjadi null untuk memutus tautan balik ke A, lalu temp.next diputus dan size berkurang menjadi 2 sehingga B resmi menjadi head baru.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-RF-1",
          indikator: "I10",
          pertanyaan:
            "Setelah baris head = head.next; dijalankan pada removeFirst() DLL yang memiliki lebih dari satu node, baris wajib berikutnya adalah...",
          opsi: [
            {
              id: "a",
              teks: "head.prev = null;",
              benar: true,
              alasan:
                "Benar. Karena node kedua kini menjadi head baru, pointer prev miliknya harus diatur menjadi null agar tidak lagi menunjuk node lama yang sudah dilepas dari list.",
            },
            {
              id: "b",
              teks: "tail.next = head;",
              alasan:
                "Kurang tepat. Menghubungkan tail.next ke head akan mengubah struktur menjadi Circular Linked List, padahal pada DLL biasa tail.next harus tetap null.",
            },
            {
              id: "c",
              teks: "head.next = null;",
              alasan:
                "Kurang tepat. Mengatur head.next menjadi null justru memutus head baru dari seluruh sisa node di belakangnya.",
            },
          ],
          petunjuk:
            "Ingat invarian pointer prev untuk node yang menempati posisi head pada DLL non-circular.",
        },
        {
          id: "DLL-RF-2",
          indikator: "I2",
          pertanyaan:
            "Apa nilai kembalian method removeFirst() saat Doubly Linked List berada dalam kondisi kosong?",
          opsi: [
            {
              id: "a",
              teks: "null",
              benar: true,
              alasan:
                "Benar. Pemeriksaan if (head == null) langsung mengembalikan null karena tidak ada node di dalam list yang dapat dilepas dan menghindari akses pointer kosong.",
            },
            {
              id: "b",
              teks: "Node2P baru yang kosong",
              alasan:
                "Kurang tepat. Operasi penghapusan pada list kosong tidak boleh mengalokasikan node baru, melainkan menandakan ketiadaan elemen dengan nilai null.",
            },
            {
              id: "c",
              teks: "0",
              alasan:
                "Kurang tepat. Signature method removeFirst() memiliki tipe kembalian Node2P, bukan tipe primitif int, sehingga nilai kembalian untuk objek kosong di Java adalah null.",
            },
          ],
          petunjuk:
            "Periksa tipe kembalian method serta kondisi penjaga pada baris pertama removeFirst().",
        },
        {
          id: "DLL-RF-3",
          indikator: "I4",
          pertanyaan:
            "List [10 <-> 20 <-> 30] menjalankan operasi removeFirst(). Nilai head.data sekarang adalah...",
          opsi: [
            {
              id: "a",
              teks: "20",
              benar: true,
              alasan:
                "Benar. Node 10 sebagai head lama dilepas dan pointer head bergeser satu langkah ke kanan melalui head.next menuju node 20.",
            },
            {
              id: "b",
              teks: "10",
              alasan:
                "Kurang tepat. Node 10 merupakan elemen yang baru saja dikeluarkan oleh removeFirst() dan dikembalikan melalui variabel temp.",
            },
            {
              id: "c",
              teks: "30",
              alasan:
                "Kurang tepat. Node 30 berada di posisi tail dan tidak terpengaruh oleh penghapusan satu elemen di ujung depan.",
            },
          ],
          petunjuk:
            "Ikuti pergeseran pointer head satu langkah ke kanan setelah elemen terdepan dilepas.",
        },
      ],
    },
    {
      kode: "OP-DLL-REMOVE-LAST",
      urutan: 4,
      nama: "removeLast()",
      signature: "public Node2P removeLast()",
      ringkasan:
        "Keunggulan utama Doubly Linked List dibandingkan Singly Linked List: menghapus elemen terakhir langsung melalui tail.prev dalam waktu O(1) tanpa perulangan dari head.",
      penjelasanKonsep:
        "Pada Singly Linked List, penghapusan elemen terakhir (removeLast) membutuhkan kompleksitas O(n) karena tidak ada referensi ke node sebelum tail sehingga program terpaksa menelusuri list dari head satu per satu. Sebaliknya, pada Doubly Linked List setiap node menyimpan pointer prev, sehingga setelah menyimpan tail lama ke variabel temp, program dapat memundurkan ekor secara langsung melalui tail = tail.prev dalam satu langkah. Setelah ekor berpindah, tail.next wajib diatur menjadi null dan temp.prev menjadi null agar ekor baru tidak lagi menunjuk node yang dilepas; efisiensi O(1) inilah yang menjadi alasan utama memilih DLL ketika aplikasi sering menghapus dari ujung belakang, meski dengan biaya tambahan satu referensi memori per node. Dalam kode Java, kondisi kosong (tail == null) langsung mengembalikan null dan kondisi satu elemen (head == tail) mengosongkan head serta tail secara bersamaan agar pernyataan tail.next = null tidak dijalankan pada referensi null.",
      poinPenting: [
        "Pointer prev memungkinkan tail mundur langsung dengan tail = tail.prev tanpa perulangan, menurunkan kompleksitas removeLast() dari O(n) pada SLL menjadi O(1) pada DLL.",
        "Putuskan kedua sisi tautan dengan tail.next = null dan temp.prev = null supaya node yang dilepas tidak lagi terhubung ke ekor baru.",
        "Tangani kasus kosong (tail == null) dan satu elemen (head == tail) secara eksplisit sebelum mengakses tail.prev atau tail.next agar aman dari NullPointerException.",
      ],
      contohKodeJava: `public Node2P removeLast() {
  if (tail == null) return null;
  Node2P temp = tail;
  if (head == tail) {
      head = null;
      tail = null;
  } else {
      tail = tail.prev;
      tail.next = null;
  }
  temp.prev = null;
  size--;
  return temp;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("doubly-list", ["A", "B", "C"], { tempIdx: 2 }),
          sorotan: ["n2"],
          kodeTerkait: "Node2P temp = tail;",
          narasi:
            "Node ekor C disimpan ke variabel temp agar referensinya tetap terjaga untuk dilepas dan dikembalikan, sementara tail masih menunjuk C.",
        },
        {
          langkahId: "f2",
          state: buatList("doubly-list", ["A", "B"]),
          sorotan: ["n1"],
          kodeTerkait: "tail = tail.prev; tail.next = null; size--;",
          narasi:
            "Pointer tail dimundurkan langsung ke B melalui tail.prev tanpa menelusuri dari A, lalu B.next diatur menjadi null dan size berkurang menjadi 2 sehingga B menjadi ekor baru.",
        },
      ],
      soalGrinding: [
        {
          id: "DLL-RL-1",
          indikator: "I5",
          pertanyaan:
            "Mengapa removeLast() pada Doubly Linked List dapat berjalan dalam O(1), sedangkan pada Singly Linked List membutuhkan O(n)?",
          opsi: [
            {
              id: "a",
              teks: "Karena DLL memiliki pointer prev sehingga tail dapat mundur langsung ke node sebelumnya",
              benar: true,
              alasan:
                "Tepat. Keberadaan atribut prev pada setiap Node2P memungkinkan program menemukan kandidat tail baru dalam satu langkah konstan (tail.prev) tanpa perlu menelusuri n node dari head seperti pada SLL.",
            },
            {
              id: "b",
              teks: "Karena ukuran DLL selalu dibatasi maksimal tiga node",
              alasan:
                "Kurang tepat. Baik SLL maupun DLL bersifat dinamis tanpa batas jumlah node tetap; perbedaan kompleksitas berasal dari ketersediaan tautan balik, bukan kapasitas.",
            },
            {
              id: "c",
              teks: "Karena DLL tidak menyimpan pointer head",
              alasan:
                "Kurang tepat. DLL tetap menyimpan pointer head dan tail; percepatan removeLast() terjadi karena tail dapat mengakses pendahulunya lewat prev.",
            },
          ],
          petunjuk:
            "Bandingkan atribut class Node2P pada DLL dengan class Node satu arah pada SLL.",
        },
        {
          id: "DLL-RL-2",
          indikator: "I10",
          pertanyaan:
            "Setelah baris tail = tail.prev; dijalankan pada removeLast(), baris manakah yang memutus node lama dari ekor baru?",
          opsi: [
            {
              id: "a",
              teks: "tail.next = null;",
              benar: true,
              alasan:
                "Benar. Setelah tail bergeser mundur ke node sebelumnya, pointer next miliknya masih mengarah ke node yang sedang dihapus, sehingga harus diatur menjadi null untuk memutus tautan maju.",
            },
            {
              id: "b",
              teks: "tail.prev = null;",
              alasan:
                "Kurang tepat. Mengubah tail.prev menjadi null justru memutus ekor baru dari node di sebelah kirinya sehingga merusak tautan mundur sisa list.",
            },
            {
              id: "c",
              teks: "head.next = null;",
              alasan:
                "Kurang tepat. Operasi removeLast() bekerja pada ujung belakang; memutus head.next akan memutuskan seluruh rangkaian node mulai dari elemen kedua.",
            },
          ],
          petunjuk:
            "Identifikasi pointer milik tail baru yang sebelumnya mengarah ke node temp di sebelah kanannya.",
        },
        {
          id: "DLL-RL-3",
          indikator: "I4",
          pertanyaan:
            "Pada list [5 <-> 15 <-> 25], setelah operasi removeLast() selesai dijalankan, node manakah yang menjadi tail baru dan berapa nilai size?",
          opsi: [
            {
              id: "a",
              teks: "tail = 15, size = 2",
              benar: true,
              alasan:
                "Tepat. Node 25 dilepas dari ujung belakang sehingga tail bergeser mundur ke pendahulunya, yaitu 15, dan jumlah elemen berkurang satu dari 3 menjadi 2.",
            },
            {
              id: "b",
              teks: "tail = 5, size = 1",
              alasan:
                "Kurang tepat. Satu pemanggilan removeLast() hanya menghapus satu node paling belakang, bukan dua node sekaligus.",
            },
            {
              id: "c",
              teks: "tail = 25, size = 2",
              alasan:
                "Kurang tepat. Meskipun size berkurang menjadi 2, node 25 sudah dikeluarkan dari list sehingga tidak mungkin lagi menjadi tail.",
            },
          ],
          petunjuk:
            "Mundurkan pointer tail satu langkah ke kiri dari node 25, lalu kurangi jumlah elemen sebesar satu.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menyisipkan Node di Depan DLL (addFirst)",
    konteksKasus: "Riwayat Tab Browser",
    narasiKasus:
      "Sebuah browser menyimpan riwayat halaman dalam Doubly Linked List [Beranda <-> Materi <-> Kuis] agar pengguna dapat berpindah maju dan mundur antarhalaman secara langsung. Ketika halaman Profil dibuka di posisi terdepan, method addFirst(Node2P input) harus menyambungkan tautan maju dan mundur antara Profil dan Beranda sekaligus menangani kondisi jika riwayat masih kosong.",
    ringkasanKonsep:
      "Operasi addFirst pada DLL harus memisahkan kondisi list kosong (head = input dan tail = input) dari kondisi list berisi. Saat list berisi, program wajib menyambungkan kedua arah (input.next = head dan head.prev = input) sebelum menggeser head = input agar tautan mundur tidak terputus dan referensi ke head lama tidak hilang, lalu menambah size dalam O(1).",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("doubly-list", ["Beranda", "Materi", "Kuis"]),
        sorotan: ["n0"],
        kodeTerkait: "// Awal: Beranda <-> Materi <-> Kuis",
        narasi:
          "Kondisi awal riwayat memiliki head di Beranda dan tail di Kuis dengan tautan dua arah penuh. Node baru Profil akan disisipkan tepat di depan Beranda.",
      },
      {
        langkahId: "u2",
        state: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"], { headIdx: 1, tailIdx: 3, baruIdx: 0 }),
        sorotan: ["n0", "n1"],
        kodeTerkait: "input.next = head; head.prev = input;",
        narasi:
          "Pointer Profil.next diarahkan ke Beranda dan Beranda.prev diarahkan kembali ke Profil selagi head masih berada di Beranda, sehingga tautan dua arah terbentuk sebelum posisi head berubah.",
      },
      {
        langkahId: "u3",
        state: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"]),
        sorotan: ["n0"],
        kodeTerkait: "head = input; size++;",
        narasi:
          "Setelah kedua tautan tersambung, head dipindahkan ke Profil dengan Profil.prev tetap null dan size bertambah menjadi 4.",
      },
    ],
    keadaanAwal: buatList("doubly-list", ["Beranda", "Materi", "Kuis"]),
    keadaanAkhir: buatList("doubly-list", ["Profil", "Beranda", "Materi", "Kuis"]),
    soalTahap1: {
      id: "UA-DLL-1",
      indikator: "I2",
      pertanyaan:
        "Apa syarat konsistensi dua arah yang wajib terpenuhi pada setiap dua node bersebelahan di Doubly Linked List?",
      opsi: [
        {
          id: "a",
          teks: "Jika A.next == B, maka B.prev harus == A",
          benar: true,
          alasan:
            "Tepat. Hubungan simetris ini menjamin bahwa setiap langkah maju dari A ke B selalu dapat dibalikkan secara konsisten dari B ke A melalui pointer prev.",
        },
        {
          id: "b",
          teks: "tail.next harus menunjuk head",
          alasan:
            "Kurang tepat. Kondisi tersebut merupakan ciri Circular Linked List yang melingkar, sedangkan pada DLL biasa tail.next harus bernilai null.",
        },
        {
          id: "c",
          teks: "head.prev harus menunjuk tail",
          alasan:
            "Kurang tepat. Menghubungkan head.prev ke tail hanya berlaku pada Circular Doubly Linked List; pada DLL non-circular, head.prev wajib bernilai null.",
        },
      ],
      petunjuk:
        "Perhatikan hubungan timbal balik antara pointer next pada node kiri dan pointer prev pada node kanan.",
    },
    soalTahap2: {
      id: "UA-DLL-2",
      indikator: "I4",
      pertanyaan:
        "Setelah node Profil disisipkan di depan [Beranda <-> Materi <-> Kuis], apa nilai Beranda.prev.data?",
      opsi: [
        {
          id: "a",
          teks: "Profil",
          benar: true,
          alasan:
            "Benar. Penyisipan di depan memperbarui Beranda.prev agar menunjuk Profil, sehingga mengakses data melalui Beranda.prev.data menghasilkan Profil.",
        },
        {
          id: "b",
          teks: "null",
          alasan:
            "Kurang tepat. Nilai Beranda.prev bernilai null hanya sebelum penyisipan; setelah Profil masuk di depannya, Beranda tidak lagi menjadi head.",
        },
        {
          id: "c",
          teks: "Materi",
          alasan:
            "Kurang tepat. Materi berada di sebelah kanan Beranda sehingga hanya dapat diakses melalui Beranda.next, bukan Beranda.prev.",
        },
      ],
      petunjuk:
        "Ikuti arah pointer prev dari node Beranda menuju tetangga langsung di sebelah kirinya.",
    },
    soalTahap3I1: {
      id: "UA-DLL-3A",
      indikator: "I1",
      pertanyaan:
        "Input dan hasil perubahan dari pemanggilan addFirst(new Node2P(\"Profil\")) pada [Beranda <-> Materi <-> Kuis] adalah...",
      opsi: [
        {
          id: "a",
          teks: "Input: Node2P(\"Profil\") -> Hasil: [Profil <-> Beranda <-> Materi <-> Kuis], size = 4",
          benar: true,
          alasan:
            "Benar. Method menerima objek Node2P(\"Profil\"), menyambungkannya secara dua arah di depan Beranda sebagai head baru, dan menaikkan size dari 3 menjadi 4.",
        },
        {
          id: "b",
          teks: "Input: index -> Hasil: [Beranda <-> Materi <-> Kuis <-> Profil]",
          alasan:
            "Kurang tepat. Method addFirst menerima objek Node2P (bukan indeks) dan selalu menyisipkan node di ujung depan, bukan di ujung belakang seperti addLast.",
        },
        {
          id: "c",
          teks: "Input: void -> Hasil: menghapus Beranda",
          alasan:
            "Kurang tepat. Operasi addFirst berfungsi menambah node baru di posisi head berdasarkan parameter input, bukan menghapus elemen seperti removeFirst.",
        },
      ],
      petunjuk:
        "Periksa parameter yang diterima oleh signature method addFirst serta posisi penempatan node barunya.",
    },
    soalTahap3I2: {
      id: "UA-DLL-3B",
      indikator: "I2",
      pertanyaan:
        "Saat addFirst dipanggil pada Doubly Linked List yang masih kosong, bagaimana status head dan tail?",
      opsi: [
        {
          id: "a",
          teks: "head = input dan tail = input",
          benar: true,
          alasan:
            "Benar. Ketika list kosong (head == null), node input menjadi satu-satunya elemen sehingga harus ditunjuk oleh head sekaligus tail agar operasi selanjutnya di kedua ujung tetap valid.",
        },
        {
          id: "b",
          teks: "head = input dan tail tetap null",
          alasan:
            "Kurang tepat. Jika tail dibiarkan null saat list berisi satu node, pemanggilan operasi di belakang seperti addLast atau removeLast akan gagal mengenali node ekor.",
        },
        {
          id: "c",
          teks: "Keduanya tetap null",
          alasan:
            "Kurang tepat. Jika head dan tail tidak diarahkan ke input, node baru tidak pernah terhubung ke struktur list.",
        },
      ],
      petunjuk:
        "Periksa cabang kondisi if (head == null) untuk melihat perlakuan terhadap elemen pertama.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah list kosong (head == null)." },
      { id: "L2", teks: "Jika kosong, arahkan head dan tail ke node input." },
      { id: "L3", teks: "Jika berisi, sambungkan input.next ke head dan head.prev ke input, lalu geser head ke input." },
      { id: "L4", teks: "Tambahkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      {
        id: "D1",
        teks: "Geser tail ke tail.prev sebelum menyisipkan.",
        alasan:
          "Operasi penyisipan di depan pada list yang sudah berisi hanya mengubah ujung head; menggeser tail justru memutus elemen terakhir dan merusak isi list.",
      },
    ],
    petunjukIdentifikasi:
      "Pisahkan penanganan kasus list kosong dari list berisi, sambungkan tautan dua arah sebelum memindahkan head, lalu perbarui size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA head = null MAKA", indent: 0 },
      { id: "P2", teks: "head <- input; tail <- input", indent: 1 },
      { id: "P3", teks: "SELAIN ITU", indent: 0 },
      { id: "P4", teks: "input.next <- head; head.prev <- input; head <- input", indent: 1 },
      { id: "P5", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      {
        id: "X1",
        teks: "input.prev <- tail",
        alasan:
          "Pada DLL non-circular, head baru tidak terhubung ke tail sehingga head.prev harus tetap null; mengarahkan input.prev ke tail justru membentuk tautan melingkar yang keliru.",
      },
    ],
    petunjukPseudocode:
      "Pastikan kedua arah tautan (input.next dan head.prev) disambungkan terlebih dahulu pada cabang SELAIN ITU sebelum menggeser head.",
    soalEvaluasiAlgoritma: {
      id: "UA-DLL-5",
      indikator: "I5",
      pertanyaan:
        "Jika cabang else pada addFirst DLL hanya menulis input.next = head; head = input; seperti pada Singly Linked List tanpa head.prev = input;, apa kelemahannya?",
      opsi: [
        {
          id: "a",
          teks: "Tautan mundur dari node lama ke head baru hilang sehingga sifat dua arah DLL rusak",
          benar: true,
          alasan:
            "Tepat. Meskipun pola tersebut valid pada Singly Linked List yang hanya satu arah, pada DLL ketiadaan head.prev = input membuat prev milik node kedua tetap bernilai null sehingga penelusuran mundur dari tail terputus sebelum mencapai head baru.",
        },
        {
          id: "b",
          teks: "Tidak ada masalah karena pointer prev bersifat opsional",
          alasan:
            "Kurang tepat. Pointer prev merupakan pembeda utama DLL dari SLL; jika tidak dijaga konsisten pada setiap penyisipan, seluruh operasi mundur dan removeLast() kehilangan jaminan kebenarannya.",
        },
        {
          id: "c",
          teks: "Kompilasi gagal di Java",
          alasan:
            "Kurang tepat. Kompiler Java hanya memeriksa kebenaran sintaks dan tipe data, bukan kelengkapan logika pointer, sehingga kode tetap terkompilasi tetapi menimbulkan bug saat dijalankan.",
        },
      ],
      petunjuk:
        "Bandingkan kebutuhan pointer pada SLL dan DLL, lalu periksa nilai prev milik node kedua setelah head berpindah.",
    },
    soalVariabelTipe: {
      id: "UA-DLL-6A",
      indikator: "I6",
      pertanyaan:
        "Tipe parameter yang diterima method addFirst pada kelas DoublyLinkedList adalah...",
      opsi: [
        {
          id: "a",
          teks: "Node2P",
          benar: true,
          alasan:
            "Benar. Method addFirst menerima objek bertipe Node2P karena setiap elemen DLL memerlukan atribut data beserta dua referensi pointer, yaitu next dan prev.",
        },
        {
          id: "b",
          teks: "int[]",
          alasan:
            "Kurang tepat. Berbeda dari struktur berbasis array yang menyimpan elemen pada blok indeks berurutan, DLL disusun dari objek node yang saling terhubung melalui pointer.",
        },
        {
          id: "c",
          teks: "boolean",
          alasan:
            "Kurang tepat. Tipe boolean hanya menyimpan nilai kebenaran true atau false dan tidak memiliki atribut data, next, maupun prev untuk membentuk node.",
        },
      ],
      petunjuk: "Periksa deklarasi parameter pada kerangka kelas DoublyLinkedList.",
    },
    namaBerkasJava: "DoublyLinkedList.java",
    kelasPendukung: [{ nama: "Node2P.java", isi: KELAS_NODE_2P }],
    modeKode: "isian",
    templateKodeJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = {{b:1}};
      head.prev = {{b:2}};
      head = input;
  }
  {{b:3}};
}`,
    isianJava: {
      "1": {
        jawaban: "head",
        petunjuk: "Referensi ke node terdepan lama yang akan menjadi tetangga kanan node baru.",
      },
      "2": {
        jawaban: "input",
        petunjuk: "Node baru yang ditunjuk balik oleh pointer prev milik head lama.",
      },
      "3": {
        jawaban: "size++",
        petunjuk: "Pernyataan untuk menaikkan penghitung jumlah node sebesar satu setelah penyisipan.",
      },
    },
    solusiReferensiJava: `public void addFirst(Node2P input) {
  if (head == null) {
      head = input;
      tail = input;
  } else {
      input.next = head;
      head.prev = input;
      head = input;
  }
  size++;
}`,
    kasusUjiJava: [
      { nama: "list_normal", tag: "normal", ringkasanInput: "[Beranda, Materi] + Profil", argumenEksekusi: { elemenAwal: ["Beranda", "Materi"], nilaiBaru: "Profil" }, hasilDiharapkan: { elemen: ["Profil", "Beranda", "Materi"], size: 3 } },
      { nama: "list_kosong", tag: "kosong", ringkasanInput: "[] + Beranda", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Beranda" }, hasilDiharapkan: { elemen: ["Beranda"], size: 1 } },
    ],
    evaluasiKodeSandbox: "dll",
    soalUjiProgramI8: {
      id: "UA-DLL-6D-I8",
      indikator: "I8",
      pertanyaan:
        "Setelah addFirst(\"A\") lalu addFirst(\"B\") dijalankan pada DLL kosong, apa keluaran dari System.out.println(tail.prev.data)?",
      opsi: [
        {
          id: "a",
          teks: "B",
          benar: true,
          alasan:
            "Benar. Pemanggilan pertama menempatkan A sebagai head sekaligus tail; pemanggilan kedua menyisipkan B di depan A sehingga susunannya menjadi [B <-> A]. Dengan demikian tail tetap di A dan tail.prev menunjuk B.",
        },
        {
          id: "b",
          teks: "A",
          alasan:
            "Kurang tepat. Node A berada pada posisi tail itu sendiri (tail.data), bukan pada tail.prev.",
        },
        {
          id: "c",
          teks: "null",
          alasan:
            "Kurang tepat. Nilai tail.prev hanya bernilai null saat list berisi satu elemen; setelah B disisipkan di depan A, A.prev diperbarui agar menunjuk B.",
        },
      ],
      petunjuk:
        "Lacak perubahan posisi head, tail, dan pointer prev secara berurutan setelah masing-masing pemanggilan addFirst.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-DLL-6D-I9",
      pertanyaan:
        "Temukan baris yang memiliki kesalahan sintaks pada potongan kode Doubly Linked List berikut:",
      kodeBaris: [
        "public void addFirst(Node2P input) {",
        "    input.next = head;",
        "    head.prev = input",
        "    head = input;",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 tidak memiliki tanda titik koma (;) di akhir pernyataan head.prev = input. Karena Java mewajibkan titik koma sebagai penutup setiap pernyataan ekspresi, kompiler gagal memisahkan baris 3 dan baris 4 sehingga proses kompilasi berhenti dengan kesalahan sintaks.",
      petunjuk:
        "Periksa kelengkapan tanda baca penutup pernyataan pada akhir setiap baris di dalam blok method.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-DLL-6D-I10",
      pertanyaan:
        "Potongan kode berikut dapat dikompilasi, tetapi mengandung kesalahan logika urutan baris. Baris manakah yang menyebabkan tautan rusak?",
      kodeBaris: [
        "public void addFirst(Node2P input) {",
        "    if (head != null) {",
        "        head = input;",
        "        input.next = head;",
        "        head.prev = input;",
        "    }",
        "}",
      ],
      barisKunci: 3,
      alasanKunci:
        "Baris 3 memindahkan head = input terlalu dini sebelum tautan ke node lama dibuat. Akibatnya, saat baris 4 menjalankan input.next = head, variabel head sudah berisi input sehingga input.next menunjuk dirinya sendiri (self-loop), begitu pula baris 5 membuat head.prev menunjuk input sendiri, sementara alamat node head lama hilang tanpa referensi.",
      petunjuk:
        "Lacak nilai variabel head dari baris ke baris dan tentukan kapan referensi head lama masih dibutuhkan sebelum ditimpa.",
    },
  },
};
