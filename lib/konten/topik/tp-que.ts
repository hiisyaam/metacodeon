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

export const TOPIK_TP_QUE: DefinisiJalurTopik = {
  kode: "TP-QUE",
  kelompokKode: "QUE",
  kelompokNama: "Queue",
  urutanKelompok: 2,
  urutanTopik: 1,
  nama: "Queue",
  deskripsi:
    "Struktur antrean FIFO (First In First Out) memakai array melingkar (circular queue) dengan pointer front, rear, dan size.",
  prasyaratDisarankan: ["Singly Linked List"],
  jenisVisual: "queue-array",
  kerangkaKelasJava: `class ArrayQueue {
  Object[] data;
  int front;
  int rear;
  int size;
  // Circular: indeks bergerak memakai (indeks + 1) % data.length
}`,
  pengantarMateri:
    "Queue bekerja seperti antrean loket: yang masuk duluan keluar duluan (FIFO). Kamu akan melatih 3 operasi inti Circular Queue secara berurutan lalu menyelesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-QUE-DASAR",
      urutan: 1,
      nama: "isEmpty(), isFull() & peek()",
      signature: "public boolean isEmpty()",
      ringkasan: "Mengecek antrean kosong, penuh, dan mengintip elemen paling depan (front).",
      penjelasanKonsep:
        "Dengan menyimpan variabel size, pengecekan pada Circular Array Queue menjadi sangat bersih: isEmpty() benar jika size == 0, isFull() benar jika size == data.length, dan peek() membaca data[front] tanpa menghapusnya.",
      poinPenting: [
        "Prinsip utama Queue adalah FIFO (First In, First Out).",
        "front menunjuk elemen yang akan keluar pertama; rear menunjuk posisi elemen paling belakang.",
        "peek() hanya membaca data[front] tanpa mengubah front atau size.",
      ],
      contohKodeJava: `public boolean isEmpty() { return size == 0; }
public boolean isFull() { return size == data.length; }
public Object peek() {
  if (isEmpty()) return null;
  return data[front];
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatQueue(["A01", "A02", null, null, null], 0, 1, 2),
          sorotan: ["0"],
          kodeTerkait: "peek() -> data[front] = \"A01\"",
          narasi: "Elemen terdepan berada di indeks front = 0 yaitu A01, dan size = 2.",
        },
        {
          langkahId: "f2",
          state: buatQueue(["A01", "A02", "A03", "A04", "A05"], 0, 4, 5),
          sorotan: ["4"],
          kodeTerkait: "isFull() -> size == 5 (true)",
          narasi: "Ketika size sama dengan kapasitas (5), antrean penuh.",
        },
      ],
      soalGrinding: [
        {
          id: "QUE-D-1",
          indikator: "I2",
          pertanyaan: "Pada antrean yang menerima masuk berturut-turut: A, B, C, elemen mana yang keluar pertama saat dequeue?",
          opsi: [
            { id: "a", teks: "A (prinsip FIFO)", benar: true, alasan: "Tepat! First In First Out berarti yang datang paling awal dilayani pertama." },
            { id: "b", teks: "C (prinsip LIFO)", alasan: "LIFO adalah prinsip Stack, bukan Queue." },
            { id: "c", teks: "B", alasan: "Elemen tengah tidak bisa keluar lebih dulu." },
          ],
          petunjuk: "Bayangkan antrean kasir supermarket.",
        },
        {
          id: "QUE-D-2",
          indikator: "I5",
          pertanyaan: "Mengapa Circular Array Queue lebih efisien dibanding Array Queue biasa yang menggeser semua elemen saat dequeue?",
          opsi: [
            { id: "a", teks: "Dequeue tetap O(1) karena cukup menggeser indeks front secara melingkar tanpa geser array", benar: true, alasan: "Benar! Menggeser elemen array memakan waktu O(n)." },
            { id: "b", teks: "Karena kapasitasnya otomatis tidak terbatas", alasan: "Array tetap punya kapasitas kecuali dilakukan resizing." },
            { id: "c", teks: "Karena tidak butuh variabel front", alasan: "Circular queue tetap memakai front dan rear." },
          ],
          petunjuk: "Bandingkan biaya memindahkan indeks dengan menyalin seluruh isi array.",
        },
        {
          id: "QUE-D-3",
          indikator: "I1",
          pertanyaan: "Apa hasil peek() jika antrean berisi front=1, data=[null, \"Budi\", \"Siti\", null]?",
          opsi: [
            { id: "a", teks: "\"Budi\" dan size tidak berubah", benar: true, alasan: "Benar! peek() membaca data[front] tanpa menghapusnya." },
            { id: "b", teks: "\"Siti\"", alasan: "Siti berada di rear, bukan front." },
            { id: "c", teks: "\"Budi\" dan size berkurang 1", alasan: "Yang mengurangi size adalah dequeue(), bukan peek()." },
          ],
          petunjuk: "peek() hanya mengintip, tidak mengambil.",
        },
      ],
    },
    {
      kode: "OP-QUE-ENQUEUE",
      urutan: 2,
      nama: "enqueue(Object item)",
      signature: "public void enqueue(Object item)",
      ringkasan: "Memasukkan elemen baru di belakang antrean melingkar memakai operasi modulo.",
      penjelasanKonsep:
        "Sebelum enqueue, cek dulu apakah antrean penuh (size == data.length). Jika masih muat, hitung posisi belakang berikutnya dengan rear = (rear + 1) % data.length (saat kosong, front = 0 dan rear = 0), simpan data[rear] = item, lalu naikkan size++.",
      poinPenting: [
        "Rumus wraparound: rear = (rear + 1) % data.length.",
        "Jika rear di indeks terakhir (mis. 4 dari kapasitas 5) dan slot 0 kosong, (4 + 1) % 5 kembali ke indeks 0!",
        "Cek isFull() agar data depan tidak tertimpa.",
      ],
      contohKodeJava: `public void enqueue(Object item) {
  if (size == data.length) return;
  rear = (rear + 1) % data.length;
  data[rear] = item;
  size++;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatQueue(["Tugas1", "Tugas2", null, null, null], 0, 1, 2),
          sorotan: ["1"],
          kodeTerkait: "// Awal: front = 0, rear = 1, size = 2",
          narasi: "Antrean berisi Tugas1 dan Tugas2. Dokumen Skripsi akan masuk di belakang.",
        },
        {
          langkahId: "f2",
          state: buatQueue(["Tugas1", "Tugas2", "Skripsi", null, null], 0, 2, 3),
          sorotan: ["2"],
          kodeTerkait: "rear = (rear + 1) % data.length; data[rear] = item; size++;",
          narasi: "rear maju ke indeks 2, Skripsi disimpan di data[2], dan size menjadi 3.",
        },
      ],
      soalGrinding: [
        {
          id: "QUE-ENQ-1",
          indikator: "I4",
          pertanyaan: "Kapasitas array adalah 5 (indeks 0..4). Jika rear = 4 dan slot 0 kosong, berapa nilai (rear + 1) % 5?",
          opsi: [
            { id: "a", teks: "0 (melingkar kembali ke awal array)", benar: true, alasan: "Tepat! (4 + 1) % 5 = 5 % 5 = 0." },
            { id: "b", teks: "5", alasan: "Indeks 5 di luar batas array ukuran 5 (ArrayIndexOutOfBounds)." },
            { id: "c", teks: "4", alasan: "rear harus bergeser maju." },
          ],
          petunjuk: "Hitung sisa bagi 5 dibagi 5.",
        },
        {
          id: "QUE-ENQ-2",
          indikator: "I2",
          pertanyaan: "Apa yang harus dilakukan enqueue(item) saat isFull() bernilai true?",
          opsi: [
            { id: "a", teks: "Tolak penyisipan (return) agar elemen lama tidak tertimpa", benar: true, alasan: "Benar! Kondisi overflow harus dicegah." },
            { id: "b", teks: "Timpa elemen di indeks front", alasan: "Menimpa front menghilangkan data yang belum diproses." },
            { id: "c", teks: "Kurangi size menjadi 0", alasan: "Tidak boleh mengosongkan antrean." },
          ],
          petunjuk: "Ingat syarat keamanan kapasitas array.",
        },
        {
          id: "QUE-ENQ-3",
          indikator: "I3",
          pertanyaan: "Pada Circular Queue kapasitas 5 dengan front=0, rear=1, size=2, setelah enqueue(\"X\") maka rear dan size menjadi...",
          opsi: [
            { id: "a", teks: "rear = 2, size = 3", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "front = 1, size = 3", alasan: "enqueue tidak menggeser front." },
            { id: "c", teks: "rear = 2, size = 2", alasan: "size wajib bertambah." },
          ],
          petunjuk: "Hanya rear dan size yang bertambah.",
        },
      ],
    },
    {
      kode: "OP-QUE-DEQUEUE",
      urutan: 3,
      nama: "dequeue()",
      signature: "public Object dequeue()",
      ringkasan: "Mengeluarkan elemen paling depan (front) dan menggeser front memakai modulo.",
      penjelasanKonsep:
        "Cek apakah antrean kosong (size == 0). Jika ada data, ambil item = data[front], bersihkan data[front] = null, geser front = (front + 1) % data.length, kurangi size--, lalu kembalikan item.",
      poinPenting: [
        "Dequeue selalu mengambil dari indeks front, bukan rear.",
        "Geser front dengan (front + 1) % data.length.",
        "Kurangi size-- setiap kali elemen berhasil keluar.",
      ],
      contohKodeJava: `public Object dequeue() {
  if (size == 0) return null;
  Object hasil = data[front];
  data[front] = null;
  front = (front + 1) % data.length;
  size--;
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatQueue(["Tugas1", "Tugas2", "Skripsi", null, null], 0, 2, 3),
          sorotan: ["0"],
          kodeTerkait: "Object hasil = data[front];",
          narasi: "Ambil elemen paling depan yaitu Tugas1 di indeks front = 0.",
        },
        {
          langkahId: "f2",
          state: buatQueue([null, "Tugas2", "Skripsi", null, null], 1, 2, 2),
          sorotan: ["1"],
          kodeTerkait: "data[front] = null; front = (front + 1) % data.length; size--;",
          narasi: "Slot 0 dikosongkan, front maju ke 1 (Tugas2), dan size menjadi 2.",
        },
      ],
      soalGrinding: [
        {
          id: "QUE-DEQ-1",
          indikator: "I4",
          pertanyaan: "Antrean berisi [\"A\", \"B\", \"C\", null] dengan front=0, rear=2, size=3. Setelah dequeue() 1 kali, nilai front adalah...",
          opsi: [
            { id: "a", teks: "1 (menunjuk \"B\")", benar: true, alasan: "Benar! front maju satu posisi secara melingkar." },
            { id: "b", teks: "0", alasan: "Indeks 0 sudah keluar." },
            { id: "c", teks: "2", alasan: "Hanya 1 elemen yang diambil." },
          ],
          petunjuk: "Hitung (0 + 1) % 4.",
        },
        {
          id: "QUE-DEQ-2",
          indikator: "I2",
          pertanyaan: "Apa yang terjadi jika dequeue() dipanggil saat size == 0?",
          opsi: [
            { id: "a", teks: "Mengembalikan null dan size tetap 0", benar: true, alasan: "Tepat! Kondisi underflow dicegah." },
            { id: "b", teks: "size menjadi -1", alasan: "size tidak boleh negatif." },
            { id: "c", teks: "front mundur ke -1", alasan: "Pointer tidak boleh diubah saat kosong." },
          ],
          petunjuk: "Periksa baris pertama di method dequeue().",
        },
        {
          id: "QUE-DEQ-3",
          indikator: "I1",
          pertanyaan: "Antrean kosong menerima enqueue(10), enqueue(20), lalu dequeue(). Nilai yang dikembalikan adalah...",
          opsi: [
            { id: "a", teks: "10", benar: true, alasan: "Benar! 10 masuk duluan sehingga keluar duluan." },
            { id: "b", teks: "20", alasan: "20 masuk kedua." },
            { id: "c", teks: "null", alasan: "Antrean tidak kosong." },
          ],
          petunjuk: "Ikuti prinsip FIFO.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Memasukkan Data ke Circular Queue (enqueue)",
    konteksKasus: "Antrean Cetak Printer",
    narasiKasus:
      "Antrean printer berkapasitas 5 menyimpan [Tugas1, Tugas2] (front=0, rear=1, size=2). Lengkapi method enqueue(Object item) memakai indeks melingkar.",
    ringkasanKonsep:
      "enqueue mengecek kapasitas penuh, menggeser rear = (rear + 1) % data.length, menyimpan item, lalu menaikkan size.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatQueue(["Tugas1", "Tugas2", null, null, null], 0, 1, 2),
        sorotan: ["1"],
        kodeTerkait: "if (size == data.length) return;",
        narasi: "Cek apakah antrean penuh. Saat ini size = 2 < 5 sehingga masih muat.",
      },
      {
        langkahId: "u2",
        state: buatQueue(["Tugas1", "Tugas2", "Skripsi", null, null], 0, 2, 3),
        sorotan: ["2"],
        kodeTerkait: "rear = (rear + 1) % data.length; data[rear] = item; size++;",
        narasi: "rear maju ke indeks 2, Skripsi disimpan, dan size naik menjadi 3.",
      },
    ],
    keadaanAwal: buatQueue(["Tugas1", "Tugas2", null, null, null], 0, 1, 2),
    keadaanAkhir: buatQueue(["Tugas1", "Tugas2", "Skripsi", null, null], 0, 2, 3),
    soalTahap1: {
      id: "UA-QUE-1",
      indikator: "I2",
      pertanyaan: "Fungsi operator modulo (%) pada Circular Array Queue adalah...",
      opsi: [
        { id: "a", teks: "Membuat indeks kembali ke 0 saat mencapai ujung array", benar: true, alasan: "Tepat! Slot kosong di awal array bisa dipakai lagi." },
        { id: "b", teks: "Mengurutkan data dari kecil ke besar", alasan: "Queue tidak mengurutkan nilai." },
        { id: "c", teks: "Menghapus isi array secara otomatis", alasan: "Modulo hanya menghitung indeks." },
      ],
      petunjuk: "Coba hitung (4 + 1) % 5.",
    },
    soalTahap2: {
      id: "UA-QUE-2",
      indikator: "I4",
      pertanyaan: "Jika array kapasitas 5 punya front=2, rear=4, size=3, di indeks mana item baru masuk saat enqueue?",
      opsi: [
        { id: "a", teks: "Indeks 0", benar: true, alasan: "Benar! (4 + 1) % 5 = 0." },
        { id: "b", teks: "Indeks 5", alasan: "Melebihi batas array." },
        { id: "c", teks: "Indeks 2", alasan: "Indeks 2 masih terisi elemen front." },
      ],
      petunjuk: "Gunakan rumus (rear + 1) % kapasitas.",
    },
    soalTahap3I1: {
      id: "UA-QUE-3A",
      indikator: "I1",
      pertanyaan: "Pada antrean [Tugas1, Tugas2] (front=0, rear=1), setelah enqueue(\"Skripsi\"), indeks rear dan size adalah...",
      opsi: [
        { id: "a", teks: "rear = 2, size = 3", benar: true, alasan: "Benar!" },
        { id: "b", teks: "rear = 1, size = 3", alasan: "rear harus bergeser dulu agar Tugas2 tidak tertimpa." },
        { id: "c", teks: "rear = 0, size = 2", alasan: "size bertambah menjadi 3." },
      ],
      petunjuk: "Hitung (1 + 1) % 5.",
    },
    soalTahap3I2: {
      id: "UA-QUE-3B",
      indikator: "I2",
      pertanyaan: "Kondisi batas apa yang wajib dicek di awal enqueue()?",
      opsi: [
        { id: "a", teks: "size == data.length (antrean penuh)", benar: true, alasan: "Benar! Mencegah data yang belum keluar tertimpa." },
        { id: "b", teks: "front == 0", alasan: "front == 0 adalah posisi normal, bukan kondisi error." },
        { id: "c", teks: "item == null saja", alasan: "Kapasitas penuh adalah batas utama array." },
      ],
      petunjuk: "Kapan array tidak bisa menampung elemen lagi?",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Periksa apakah antrean sudah penuh (size == data.length); jika ya hentikan." },
      { id: "L2", teks: "Geser indeks rear secara melingkar dengan (rear + 1) % data.length." },
      { id: "L3", teks: "Simpan item ke dalam array pada posisi data[rear]." },
      { id: "L4", teks: "Tambahkan nilai size sebesar 1." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Geser semua elemen ke kanan sebanyak 1 langkah.", alasan: "Circular queue tidak pernah menggeser elemen." },
    ],
    petunjukIdentifikasi: "Cek penuh, hitung rear baru, simpan item, naikkan size.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA size = panjang(data) MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "rear <- (rear + 1) MOD panjang(data)", indent: 0 },
      { id: "P3", teks: "data[rear] <- item", indent: 0 },
      { id: "P4", teks: "size <- size + 1", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "front <- front + 1", alasan: "front hanya berubah saat dequeue." },
    ],
    petunjukPseudocode: "Ikuti 4 langkah singkat dari identifikasi masalah.",
    soalEvaluasiAlgoritma: {
      id: "UA-QUE-5",
      indikator: "I5",
      pertanyaan: "Jika baris P2 ditulis rear <- rear + 1 tanpa MOD panjang(data), kapan algoritma mulai crash?",
      opsi: [
        { id: "a", teks: "Saat rear sudah di indeks terakhir lalu dipanggil enqueue lagi meski slot depan kosong", benar: true, alasan: "Tepat! Akan terjadi ArrayIndexOutOfBoundsException." },
        { id: "b", teks: "Saat antrean kosong", alasan: "Di indeks 0 belum terjadi batas atas." },
        { id: "c", teks: "Tidak pernah crash", alasan: "Indeks akan terus naik melewati panjang array." },
      ],
      petunjuk: "Bayangkan rear = 4 pada array berukuran 5.",
    },
    soalVariabelTipe: {
      id: "UA-QUE-6A",
      indikator: "I6",
      pertanyaan: "Tipe data untuk indeks front, rear, dan size pada ArrayQueue adalah...",
      opsi: [
        { id: "a", teks: "int", benar: true, alasan: "Benar! Indeks array di Java bertipe int." },
        { id: "b", teks: "Node", alasan: "ArrayQueue memakai indeks array, bukan Node." },
        { id: "c", teks: "boolean", alasan: "boolean hanya true/false." },
      ],
      petunjuk: "Indeks array berupa bilangan bulat.",
    },
    namaBerkasJava: "ArrayQueue.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void enqueue(Object item) {
  if ({{b:1}}) {
      return;
  }
  rear = {{b:2}};
  data[rear] = item;
  {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "size == data.length", petunjuk: "Syarat antrean penuh." },
      "2": { jawaban: "(rear + 1) % data.length", petunjuk: "Rumus geser rear melingkar." },
      "3": { jawaban: "size++", petunjuk: "Naikkan jumlah elemen." },
    },
    solusiReferensiJava: `public void enqueue(Object item) {
  if (size == data.length) {
      return;
  }
  rear = (rear + 1) % data.length;
  data[rear] = item;
  size++;
}`,
    kasusUjiJava: [
      { nama: "normal", tag: "normal", ringkasanInput: "[Tugas1, Tugas2] + Skripsi (kap 5)", argumenEksekusi: { elemenAwal: ["Tugas1", "Tugas2"], nilaiBaru: "Skripsi", kapasitas: 5 }, hasilDiharapkan: { elemen: ["Tugas1", "Tugas2", "Skripsi"], rear: 2, size: 3 } },
      { nama: "wraparound", tag: "wraparound", ringkasanInput: "front=3, rear=4, kap=5 + Baru", argumenEksekusi: { elemenAwal: ["D1", "D2"], frontAwal: 3, rearAwal: 4, nilaiBaru: "Baru", kapasitas: 5 }, hasilDiharapkan: { rear: 0, size: 3 } },
      { nama: "penuh", tag: "penuh", ringkasanInput: "penuh (3/3) + X", argumenEksekusi: { elemenAwal: ["A", "B", "C"], nilaiBaru: "X", kapasitas: 3 }, hasilDiharapkan: { size: 3 } },
    ],
    evaluasiKodeSandbox: "queue",
    soalUjiProgramI8: {
      id: "UA-QUE-6D-I8",
      indikator: "I8",
      pertanyaan: "Queue berkapasitas 3 diisi enqueue(\"A\"), enqueue(\"B\"), dequeue(), enqueue(\"C\"), enqueue(\"D\"). Nilai size sekarang adalah...",
      opsi: [
        { id: "a", teks: "3", benar: true, alasan: "Benar! 4 kali masuk dikurangi 1 kali keluar = 3 (penuh)." },
        { id: "b", teks: "4", alasan: "1 elemen sudah keluar saat dequeue()." },
        { id: "c", teks: "2", alasan: "Hitung ulang: +1, +1, -1, +1, +1 = 3." },
      ],
      petunjuk: "Hitung perubahan size di setiap operasi.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-QUE-6D-I9",
      pertanyaan: "Temukan nomor baris yang salah sintaks pada kode enqueue berikut:",
      kodeBaris: [
        "public void enqueue(Object item) {",
        "    if (size == data.length) return;",
        "    rear = (rear + 1) % data.length;",
        "    data[rear] = item",
        "    size++;",
        "}",
      ],
      barisKunci: 4,
      alasanKunci: "Baris 4 lupa titik koma (;) setelah data[rear] = item.",
      petunjuk: "Periksa akhir setiap pernyataan.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-QUE-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode enqueue berikut:",
      kodeBaris: [
        "public void enqueue(Object item) {",
        "    if (size == data.length) return;",
        "    data[rear] = item;",
        "    rear = (rear + 1) % data.length;",
        "    size++;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 menulis ke data[rear] sebelum rear digeser sehingga elemen belakang sebelumnya tertimpa (ketika rear menunjuk elemen terakhir terisi).",
      petunjuk: "Perhatikan urutan penggeseran rear dan penulisan data[rear].",
    },
  },
};
