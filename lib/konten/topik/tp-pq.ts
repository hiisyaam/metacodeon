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

export const TOPIK_TP_PQ: DefinisiJalurTopik = {
  kode: "TP-PQ",
  kelompokKode: "QUE",
  kelompokNama: "Queue",
  urutanKelompok: 2,
  urutanTopik: 2,
  nama: "Priority Queue",
  deskripsi:
    "Antrean berprioritas berbasis one-way list (INF & PRN) di mana elemen dengan prioritas tertinggi dilayani lebih dulu.",
  prasyaratDisarankan: ["Queue"],
  jenisVisual: "priority-list",
  kerangkaKelasJava: `class PQNode {
  Object inf;
  int prn; // PRN kecil = prioritas lebih tinggi
  PQNode next;
}

class PriorityQueueList {
  PQNode head;
  int size;
}`,
  pengantarMateri:
    "Pada Priority Queue (misalnya triase IGD rumah sakit), data tidak hanya mengantre berdasarkan waktu datang, tetapi berdasarkan nomor prioritas (PRN). Konvensi kita: PRN lebih kecil berarti prioritas lebih tinggi (1 lebih darurat daripada 3).",
  operasiInti: [
    {
      kode: "OP-PQ-PEEK",
      urutan: 1,
      nama: "peekPrioritas()",
      signature: "public Object peek()",
      ringkasan: "Membaca elemen berprioritas tertinggi langsung dari head dalam waktu O(1).",
      penjelasanKonsep:
        "Karena kita selalu menjaga daftar terurut dari PRN terkecil di head hingga terbesar di belakang, mencari elemen paling darurat cukup membaca head.inf dalam O(1).",
      poinPenting: [
        "Konvensi: PRN kecil = prioritas lebih tinggi (1 > 2 > 3).",
        "Jika dua elemen punya PRN sama, yang datang lebih dulu tetap di depan (FIFO).",
      ],
      contohKodeJava: `public Object peek() {
  if (head == null) return null;
  return head.inf;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("priority-list", ["Budi", "Raka", "Siti"], { prioritas: [1, 2, 3] }),
          sorotan: ["n0"],
          kodeTerkait: "head.inf -> \"Budi\" (PRN 1)",
          narasi: "Budi dengan PRN 1 berada paling depan sehingga langsung dikembalikan oleh peek().",
        },
      ],
      soalGrinding: [
        {
          id: "PQ-P-1",
          indikator: "I2",
          pertanyaan: "Dengan konvensi PRN kecil = prioritas tinggi, pasien mana yang berada di head: Budi (PRN 2), Siti (PRN 1), atau Raka (PRN 3)?",
          opsi: [
            { id: "a", teks: "Siti (PRN 1)", benar: true, alasan: "Benar! Nilai PRN terkecil selalu menempati posisi paling depan." },
            { id: "b", teks: "Raka (PRN 3)", alasan: "PRN 3 adalah prioritas paling rendah." },
            { id: "c", teks: "Budi (PRN 2)", alasan: "PRN 1 lebih tinggi prioritasnya daripada 2." },
          ],
          petunjuk: "Cari angka PRN paling kecil.",
        },
        {
          id: "PQ-P-2",
          indikator: "I5",
          pertanyaan: "Apa aturan yang dipakai jika ada dua pasien dengan nomor PRN yang sama (misal sama-sama PRN 2)?",
          opsi: [
            { id: "a", teks: "Diproses FIFO: yang masuk duluan tetap berada di depan", benar: true, alasan: "Tepat! Kondisi telusur memakai <= agar elemen baru masuk setelah elemen ber-PRN sama." },
            { id: "b", teks: "Pasien lama langsung dihapus", alasan: "Tidak ada data yang dihapus saat enqueue." },
            { id: "c", teks: "Urutannya diacak", alasan: "Priority Queue harus deterministik." },
          ],
          petunjuk: "Ingat sifat dasar Queue pada prioritas yang setara.",
        },
        {
          id: "PQ-P-3",
          indikator: "I6",
          pertanyaan: "Dua field data utama pada setiap node PQNode adalah...",
          opsi: [
            { id: "a", teks: "inf (informasi/data) dan prn (nomor prioritas)", benar: true, alasan: "Benar! Ditambah pointer next." },
            { id: "b", teks: "front dan rear", alasan: "Itu pointer di Queue Array." },
            { id: "c", teks: "left dan right", alasan: "Itu pointer di Binary Tree." },
          ],
          petunjuk: "Lihat definisi class PQNode.",
        },
      ],
    },
    {
      kode: "OP-PQ-ENQUEUE",
      urutan: 2,
      nama: "enqueue(Object inf, int prn)",
      signature: "public void enqueue(Object inf, int prn)",
      ringkasan: "Menyisipkan node baru tepat pada posisi yang menjaga urutan PRN tetap menaik.",
      penjelasanKonsep:
        "Jika list kosong atau prn baru lebih kecil dari head.prn, sisipkan di depan (head baru). Jika tidak, telusuri memakai pointer cur selama cur.next != null && cur.next.prn <= prn, lalu sisipkan tepat setelah cur.",
      poinPenting: [
        "Syarat loop cur.next.prn <= prn menjaga FIFO bagi prioritas yang sama.",
        "Penyisipan di tengah: baru.next = cur.next lalu cur.next = baru.",
      ],
      contohKodeJava: `public void enqueue(Object inf, int prn) {
  PQNode baru = new PQNode(inf, prn);
  if (head == null || prn < head.prn) {
      baru.next = head;
      head = baru;
  } else {
      PQNode cur = head;
      while (cur.next != null && cur.next.prn <= prn) {
          cur = cur.next;
      }
      baru.next = cur.next;
      cur.next = baru;
  }
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("priority-list", ["Budi", "Siti"], { prioritas: [1, 3], currentIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "// Awal: Budi(1) -> Siti(3). Masuk Raka(2)",
          narasi: "cur mulai di Budi(1). Karena cur.next.prn (3) > 2, perulangan berhenti di Budi.",
        },
        {
          langkahId: "f2",
          state: buatList("priority-list", ["Budi", "Raka", "Siti"], { prioritas: [1, 2, 3] }),
          sorotan: ["n1"],
          kodeTerkait: "baru.next = cur.next; cur.next = baru; size++;",
          narasi: "Raka(2) tersisip tepat di antara Budi(1) dan Siti(3).",
        },
      ],
      soalGrinding: [
        {
          id: "PQ-ENQ-1",
          indikator: "I4",
          pertanyaan: "Daftar berisi Budi(1) -> Siti(3). Jika masuk Dina(1), di mana posisi Dina?",
          opsi: [
            { id: "a", teks: "Setelah Budi(1) dan sebelum Siti(3)", benar: true, alasan: "Tepat! Karena PRN sama (1), Dina berada di belakang Budi (FIFO)." },
            { id: "b", teks: "Di depan Budi(1)", alasan: "prn < head.prn bernilai false untuk 1 < 1." },
            { id: "c", teks: "Di belakang Siti(3)", alasan: "PRN 1 lebih tinggi dari PRN 3." },
          ],
          petunjuk: "Perhatikan tanda < pada syarat head dan <= pada loop while.",
        },
        {
          id: "PQ-ENQ-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu terburuk enqueue() pada Priority Queue berbasis one-way list terurut?",
          opsi: [
            { id: "a", teks: "O(n) karena mungkin harus menelusuri sampai node terakhir", benar: true, alasan: "Benar! Jika PRN baru paling besar, cur berjalan sampai ekor." },
            { id: "b", teks: "O(1) selalu", alasan: "Hanya O(1) saat masuk di head." },
            { id: "c", teks: "O(log n)", alasan: "Linked list tidak mendukung lompatan biner." },
          ],
          petunjuk: "Bayangkan masuk pasien dengan PRN 99 di daftar berisi n pasien.",
        },
        {
          id: "PQ-ENQ-3",
          indikator: "I10",
          pertanyaan: "Saat menyisip di tengah, mengapa baru.next = cur.next harus ditulis sebelum cur.next = baru?",
          opsi: [
            { id: "a", teks: "Agar sisa rantai di kanan cur tidak hilang", benar: true, alasan: "Tepat! Kalau cur.next ditimpa dulu, alamat node berikutnya lepas." },
            { id: "b", teks: "Supaya head ikut berpindah", alasan: "head tidak berubah saat sisip tengah." },
            { id: "c", teks: "Tidak berpengaruh sama sekali", alasan: "Urutannya sangat menentukan." },
          ],
          petunjuk: "Sama seperti prinsip menyambung rantai pada SLL.",
        },
      ],
    },
    {
      kode: "OP-PQ-DEQUEUE",
      urutan: 3,
      nama: "dequeue()",
      signature: "public Object dequeue()",
      ringkasan: "Mengeluarkan elemen prioritas tertinggi langsung dari head dalam waktu O(1).",
      penjelasanKonsep:
        "Karena enqueue sudah menaruh prioritas tertinggi di head, dequeue sangat cepat: ambil data head.inf, geser head = head.next, kurangi size--, lalu kembalikan data.",
      poinPenting: [
        "Dequeue berjalan O(1) karena data terurut sejak enqueue.",
        "Jika head == null, kembalikan null.",
      ],
      contohKodeJava: `public Object dequeue() {
  if (head == null) return null;
  Object hasil = head.inf;
  head = head.next;
  size--;
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatList("priority-list", ["Budi", "Raka", "Siti"], { prioritas: [1, 2, 3], tempIdx: 0 }),
          sorotan: ["n0"],
          kodeTerkait: "Object hasil = head.inf; head = head.next;",
          narasi: "Budi(1) dipanggil pertama dan dilepas dari head.",
        },
        {
          langkahId: "f2",
          state: buatList("priority-list", ["Raka", "Siti"], { prioritas: [2, 3] }),
          sorotan: ["n0"],
          kodeTerkait: "size--; return hasil;",
          narasi: "Raka(2) naik menjadi head baru dengan size = 2.",
        },
      ],
      soalGrinding: [
        {
          id: "PQ-DEQ-1",
          indikator: "I1",
          pertanyaan: "Dari daftar Budi(1) -> Raka(2) -> Siti(3), dua kali dequeue() berturut-turut mengembalikan...",
          opsi: [
            { id: "a", teks: "Budi lalu Raka", benar: true, alasan: "Benar! Sesuai urutan PRN terkecil." },
            { id: "b", teks: "Siti lalu Raka", alasan: "Siti prioritas terendah." },
            { id: "c", teks: "Budi lalu Siti", alasan: "Raka punya PRN 2 yang lebih dulu dari Siti(3)." },
          ],
          petunjuk: "Ambil dari head dua kali.",
        },
        {
          id: "PQ-DEQ-2",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu dequeue() pada Priority Queue berbasis list terurut ini?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Tepat! Langsung melepas head." },
            { id: "b", teks: "O(n)", alasan: "Tidak perlu mencari lagi karena sudah terurut." },
            { id: "c", teks: "O(n log n)", alasan: "Tidak ada pengurutan ulang saat dequeue." },
          ],
          petunjuk: "Apakah dequeue memakai loop?",
        },
        {
          id: "PQ-DEQ-3",
          indikator: "I2",
          pertanyaan: "Apa nilai kembalian dequeue() ketika Priority Queue kosong?",
          opsi: [
            { id: "a", teks: "null", benar: true, alasan: "Benar!" },
            { id: "b", teks: "-1", alasan: "Tipe return adalah Object." },
            { id: "c", teks: "Melempar loop tak berhingga", alasan: "Langsung berhenti pada if (head == null)." },
          ],
          petunjuk: "Cek baris pertama method dequeue.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Sisip Berdasarkan Prioritas (enqueue)",
    konteksKasus: "Triase Pasien IGD",
    narasiKasus:
      "Antrean IGD berisi Budi(PRN 1) -> Siti(PRN 3). Lengkapi enqueue(Object inf, int prn) agar pasien Raka(PRN 2) masuk tepat sesuai prioritasnya.",
    ringkasanKonsep:
      "enqueue menyisipkan di head jika list kosong atau prn < head.prn; selain itu menelusuri hingga posisi sebelum PRN yang lebih besar.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatList("priority-list", ["Budi", "Siti"], { prioritas: [1, 3], currentIdx: 0 }),
        sorotan: ["n0"],
        kodeTerkait: "while (cur.next != null && cur.next.prn <= prn)",
        narasi: "cur berhenti di Budi(1) karena tetangga berikutnya Siti punya PRN 3 > 2.",
      },
      {
        langkahId: "u2",
        state: buatList("priority-list", ["Budi", "Raka", "Siti"], { prioritas: [1, 2, 3] }),
        sorotan: ["n1"],
        kodeTerkait: "baru.next = cur.next; cur.next = baru; size++;",
        narasi: "Raka(2) berhasil disisipkan di tengah dengan size = 3.",
      },
    ],
    keadaanAwal: buatList("priority-list", ["Budi", "Siti"], { prioritas: [1, 3] }),
    keadaanAkhir: buatList("priority-list", ["Budi", "Raka", "Siti"], { prioritas: [1, 2, 3] }),
    soalTahap1: {
      id: "UA-PQ-1",
      indikator: "I2",
      pertanyaan: "Kapan node baru langsung menjadi head baru pada Priority Queue?",
      opsi: [
        { id: "a", teks: "Saat head == null atau prn < head.prn", benar: true, alasan: "Tepat! Kosong atau prioritasnya lebih tinggi dari head." },
        { id: "b", teks: "Saat prn > head.prn", alasan: "PRN lebih besar berarti prioritas lebih rendah." },
        { id: "c", teks: "Selalu menjadi head baru", alasan: "Salah, bisa di tengah atau belakang." },
      ],
      petunjuk: "Ingat PRN kecil = lebih prioritas.",
    },
    soalTahap2: {
      id: "UA-PQ-2",
      indikator: "I4",
      pertanyaan: "Pada list Budi(1) -> Siti(3), ketika masuk Raka(2), di node mana pointer cur berhenti?",
      opsi: [
        { id: "a", teks: "Budi(1)", benar: true, alasan: "Benar! Raka disisipkan tepat setelah cur (Budi)." },
        { id: "b", teks: "Siti(3)", alasan: "Kalau berhenti di Siti, Raka masuk di belakang Siti." },
        { id: "c", teks: "null", alasan: "cur tidak boleh sampai null sebelum menyambung." },
      ],
      petunjuk: "Kita butuh node tepat SEBELUM titik sisip.",
    },
    soalTahap3I1: {
      id: "UA-PQ-3A",
      indikator: "I1",
      pertanyaan: "Hasil urutan antrean setelah enqueue(\"Raka\", 2) pada [Budi(1), Siti(3)] adalah...",
      opsi: [
        { id: "a", teks: "Budi(1) -> Raka(2) -> Siti(3)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Raka(2) -> Budi(1) -> Siti(3)", alasan: "PRN 1 lebih tinggi dari PRN 2." },
        { id: "c", teks: "Budi(1) -> Siti(3) -> Raka(2)", alasan: "PRN 2 harus di depan PRN 3." },
      ],
      petunjuk: "Urutkan dari PRN kecil ke besar.",
    },
    soalTahap3I2: {
      id: "UA-PQ-3B",
      indikator: "I2",
      pertanyaan: "Mengapa syarat loop memakai cur.next.prn <= prn (bukan < saja)?",
      opsi: [
        { id: "a", teks: "Agar elemen dengan prioritas sama tetap diproses FIFO (yang lama tetap di depan)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "Agar program berhenti lebih cepat", alasan: "Tujuannya menjaga urutan FIFO pada PRN setara." },
        { id: "c", teks: "Supaya elemen ber-PRN sama ditolak", alasan: "Priority Queue menerima PRN duplikat." },
      ],
      petunjuk: "Pikirkan apa yang terjadi bila masuk dua pasien dengan PRN 2.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Buat objek PQNode baru berisi inf dan prn." },
      { id: "L2", teks: "Jika head null atau prn < head.prn, pasang di depan sebagai head baru." },
      { id: "L3", teks: "Selain itu, telusuri cur selama cur.next tidak null dan cur.next.prn <= prn." },
      { id: "L4", teks: "Sisipkan node baru setelah cur lalu tambah size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Hapus head setiap kali enqueue dipanggil.", alasan: "enqueue hanya menambah data." },
    ],
    petunjukIdentifikasi: "Buat node, cek posisi depan, telusuri jika di tengah/belakang, sisipkan.",
    blokPseudocode: [
      { id: "P1", teks: "baru <- PQNode(inf, prn)", indent: 0 },
      { id: "P2", teks: "JIKA head = null ATAU prn < head.prn MAKA baru.next <- head; head <- baru", indent: 0 },
      { id: "P3", teks: "SELAIN ITU cur <- head; SELAMA cur.next != null DAN cur.next.prn <= prn: cur <- cur.next", indent: 0 },
      { id: "P4", teks: "baru.next <- cur.next; cur.next <- baru", indent: 1 },
      { id: "P5", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "cur <- cur.prev", alasan: "One-way list tidak punya pointer prev." },
    ],
    petunjukPseudocode: "Pastikan baru.next diisi sebelum cur.next.",
    soalEvaluasiAlgoritma: {
      id: "UA-PQ-5",
      indikator: "I5",
      pertanyaan: "Apa yang terjadi jika syarat while ditulis cur.next.prn <= prn && cur.next != null (terbalik)?",
      opsi: [
        { id: "a", teks: "NullPointerException saat cur berada di node terakhir karena cur.next.prn dicek dulu", benar: true, alasan: "Tepat! Pengecekan cur.next != null wajib di sebelah kiri." },
        { id: "b", teks: "Tetap aman di Java", alasan: "Java mengevaluasi && dari kiri ke kanan." },
        { id: "c", teks: "Hasilnya hanya melambat", alasan: "Program langsung crash." },
      ],
      petunjuk: "Ingat urutan evaluasi short-circuit && dari kiri ke kanan.",
    },
    soalVariabelTipe: {
      id: "UA-PQ-6A",
      indikator: "I6",
      pertanyaan: "Tipe data parameter prn pada enqueue(Object inf, int prn) adalah...",
      opsi: [
        { id: "a", teks: "int", benar: true, alasan: "Benar! Nomor prioritas dibandingkan dengan operator < dan <=." },
        { id: "b", teks: "boolean", alasan: "Prioritas punya banyak tingkatan angka." },
        { id: "c", teks: "void", alasan: "void bukan tipe variabel." },
      ],
      petunjuk: "Lihat signature method enqueue.",
    },
    namaBerkasJava: "PriorityQueueList.java",
    kelasPendukung: [{ nama: "PQNode.java", isi: KELAS_PQ_NODE }],
    modeKode: "isian",
    templateKodeJava: `public void enqueue(Object inf, int prn) {
  PQNode baru = new PQNode(inf, prn);
  if (head == null || {{b:1}}) {
      baru.next = head;
      head = baru;
  } else {
      PQNode cur = head;
      while (cur.next != null && {{b:2}}) {
          cur = cur.next;
      }
      baru.next = cur.next;
      cur.next = baru;
  }
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "prn < head.prn", petunjuk: "Syarat prioritas baru lebih tinggi dari head." },
      "2": { jawaban: "cur.next.prn <= prn", petunjuk: "Tetap maju selama prioritas node berikutnya lebih tinggi atau sama." },
      "3": { jawaban: "size++", petunjuk: "Tambahkan jumlah node." },
    },
    solusiReferensiJava: `public void enqueue(Object inf, int prn) {
  PQNode baru = new PQNode(inf, prn);
  if (head == null || prn < head.prn) {
      baru.next = head;
      head = baru;
  } else {
      PQNode cur = head;
      while (cur.next != null && cur.next.prn <= prn) {
          cur = cur.next;
      }
      baru.next = cur.next;
      cur.next = baru;
  }
  size++;
}`,
    kasusUjiJava: [
      { nama: "sisip_tengah", tag: "normal", ringkasanInput: "[Budi(1), Siti(3)] + Raka(2)", argumenEksekusi: { elemenAwal: [{ data: "Budi", prn: 1 }, { data: "Siti", prn: 3 }], nilaiBaru: "Raka", prnBaru: 2 }, hasilDiharapkan: { elemen: ["Budi", "Raka", "Siti"], size: 3 } },
      { nama: "prioritas_tertinggi", tag: "prioritas_tertinggi", ringkasanInput: "[Budi(2)] + Darurat(1)", argumenEksekusi: { elemenAwal: [{ data: "Budi", prn: 2 }], nilaiBaru: "Darurat", prnBaru: 1 }, hasilDiharapkan: { elemen: ["Darurat", "Budi"], size: 2 } },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + Dina(1)", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Dina", prnBaru: 1 }, hasilDiharapkan: { elemen: ["Dina"], size: 1 } },
    ],
    evaluasiKodeSandbox: "pq",
    soalUjiProgramI8: {
      id: "UA-PQ-6D-I8",
      indikator: "I8",
      pertanyaan: "Setelah enqueue(\"A\", 3), enqueue(\"B\", 1), enqueue(\"C\", 2), apa output System.out.println(pq.head.inf)?",
      opsi: [
        { id: "a", teks: "B", benar: true, alasan: "Benar! B punya PRN terkecil yaitu 1." },
        { id: "b", teks: "A", alasan: "A punya PRN 3 (paling belakang)." },
        { id: "c", teks: "C", alasan: "C punya PRN 2 (di tengah)." },
      ],
      petunjuk: "Cari data dengan angka PRN paling kecil.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-PQ-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks Java berikut:",
      kodeBaris: [
        "public void enqueue(Object inf, int prn) {",
        "    PQNode baru = new PQNode(inf, prn);",
        "    baru.next = head",
        "    head = baru;",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) setelah baru.next = head.",
      petunjuk: "Periksa akhir setiap baris kode.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-PQ-6D-I10",
      pertanyaan: "Temukan baris yang mengandung kesalahan logika penyisipan berikut:",
      kodeBaris: [
        "public void enqueue(Object inf, int prn) {",
        "    PQNode baru = new PQNode(inf, prn);",
        "    PQNode cur = head;",
        "    while (cur.next != null && cur.next.prn <= prn) cur = cur.next;",
        "    cur.next = baru;",
        "    baru.next = cur.next;",
        "}",
      ],
      barisKunci: 5,
      alasanKunci: "Baris 5 menimpa cur.next sebelum baru.next disimpan sehingga baru.next malah menunjuk dirinya sendiri.",
      petunjuk: "Cek urutan dua baris penyambungan pointer.",
    },
  },
};
