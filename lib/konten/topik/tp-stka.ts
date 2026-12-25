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

export const TOPIK_TP_STKA: DefinisiJalurTopik = {
  kode: "TP-STKA",
  kelompokKode: "STK",
  kelompokNama: "Stack",
  urutanKelompok: 3,
  urutanTopik: 1,
  nama: "Stack menggunakan Array",
  deskripsi:
    "Tumpukan LIFO (Last In First Out) berbasis array dengan penunjuk indeks top = -1 saat kosong.",
  prasyaratDisarankan: [],
  jenisVisual: "stack-array",
  kerangkaKelasJava: `class ArrayStack {
  Object[] data;
  int top; // -1 saat stack kosong
}`,
  pengantarMateri:
    "Stack bekerja seperti tumpukan piring: piring yang terakhir ditaruh harus diambil pertama kali (LIFO). Latih 4 operasi inti Stack Array secara berurutan lalu selesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-STKA-DASAR",
      urutan: 1,
      nama: "isEmpty(), isFull() & peek()",
      signature: "public boolean isEmpty()",
      ringkasan: "Memeriksa tumpukan kosong (top == -1), penuh (top == data.length - 1), dan melihat puncak.",
      penjelasanKonsep:
        "Pada Stack berbasis array, variabel top menyimpan indeks elemen paling atas. Saat stack kosong, top bernilai -1. Saat penuh, top bernilai data.length - 1. peek() membaca data[top] tanpa menggeser top.",
      poinPenting: [
        "top == -1 berarti stack kosong.",
        "top == data.length - 1 berarti stack penuh.",
        "Semua operasi dasar stack berjalan O(1).",
      ],
      contohKodeJava: `public boolean isEmpty() { return top == -1; }
public boolean isFull() { return top == data.length - 1; }
public Object peek() {
  if (isEmpty()) return null;
  return data[top];
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatStack([null, null, null, null], -1),
          sorotan: [],
          kodeTerkait: "top == -1 // isEmpty() == true",
          narasi: "Saat baru dibuat, belum ada elemen di array sehingga top bernilai -1.",
        },
        {
          langkahId: "f2",
          state: buatStack(["Buku1", "Buku2", null, null], 1),
          sorotan: ["1"],
          kodeTerkait: "peek() -> data[1] = \"Buku2\"",
          narasi: "Elemen paling atas berada di indeks top = 1 yaitu Buku2.",
        },
      ],
      soalGrinding: [
        {
          id: "STKA-D-1",
          indikator: "I2",
          pertanyaan: "Berapa nilai top ketika ArrayStack berisi tepat 1 elemen?",
          opsi: [
            { id: "a", teks: "0", benar: true, alasan: "Benar! Elemen pertama menempati indeks array 0." },
            { id: "b", teks: "-1", alasan: "-1 menandakan stack kosong." },
            { id: "c", teks: "1", alasan: "Indeks 1 artinya sudah ada 2 elemen (indeks 0 dan 1)." },
          ],
          petunjuk: "Ingat indeks array Java dimulai dari 0.",
        },
        {
          id: "STKA-D-2",
          indikator: "I1",
          pertanyaan: "Prinsip keluar-masuk data pada Stack adalah...",
          opsi: [
            { id: "a", teks: "LIFO (Last In, First Out)", benar: true, alasan: "Tepat! Yang masuk terakhir keluar paling dulu." },
            { id: "b", teks: "FIFO (First In, First Out)", alasan: "FIFO adalah prinsip Queue." },
            { id: "c", teks: "Acak berdasarkan prioritas", alasan: "Itu Priority Queue." },
          ],
          petunjuk: "Bayangkan tombol Undo pada editor teks.",
        },
        {
          id: "STKA-D-3",
          indikator: "I2",
          pertanyaan: "Untuk array berkapasitas 5, kapan isFull() bernilai true?",
          opsi: [
            { id: "a", teks: "Saat top == 4", benar: true, alasan: "Benar! Indeks terakhir array panjang 5 adalah 4." },
            { id: "b", teks: "Saat top == 5", alasan: "Indeks 5 melebihi batas array." },
            { id: "c", teks: "Saat top == 0", alasan: "top == 0 baru terisi 1 elemen." },
          ],
          petunjuk: "Gunakan rumus data.length - 1.",
        },
      ],
    },
    {
      kode: "OP-STKA-PUSH",
      urutan: 2,
      nama: "push(Object item)",
      signature: "public void push(Object item)",
      ringkasan: "Menaikkan top sebesar 1 lalu menaruh elemen baru di data[top].",
      penjelasanKonsep:
        "Sebelum push, pastikan stack belum penuh (top == data.length - 1). Naikkan top terlebih dulu (top++), lalu simpan item ke data[top]. Urutan ini penting karena saat kosong top bernilai -1.",
      poinPenting: [
        "Cek isFull() agar tidak terjadi ArrayIndexOutOfBoundsException.",
        "Naikkan top++ dulu, baru isi data[top] = item.",
      ],
      contohKodeJava: `public void push(Object item) {
  if (isFull()) return;
  top++;
  data[top] = item;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatStack(["Halaman1", "Halaman2", null, null], 1),
          sorotan: ["1"],
          kodeTerkait: "// Awal: top = 1",
          narasi: "Tumpukan berisi Halaman1 dan Halaman2.",
        },
        {
          langkahId: "f2",
          state: buatStack(["Halaman1", "Halaman2", "Halaman3", null], 2),
          sorotan: ["2"],
          kodeTerkait: "top++; data[top] = item;",
          narasi: "top naik ke 2 dan Halaman3 disimpan di posisi puncak.",
        },
      ],
      soalGrinding: [
        {
          id: "STKA-PU-1",
          indikator: "I10",
          pertanyaan: "Apa yang terjadi saat push() pada stack kosong (top = -1) jika kita menulis data[top] = item SEBELUM top++?",
          opsi: [
            { id: "a", teks: "ArrayIndexOutOfBoundsException karena mengakses data[-1]", benar: true, alasan: "Tepat! Indeks negatif tidak valid di array Java." },
            { id: "b", teks: "Data masuk di indeks 0", alasan: "top masih -1 saat baris itu jalan." },
            { id: "c", teks: "Stack otomatis melingkar", alasan: "Array biasa tidak melingkar ke belakang." },
          ],
          petunjuk: "Substitusikan nilai top = -1 ke data[top].",
        },
        {
          id: "STKA-PU-2",
          indikator: "I4",
          pertanyaan: "Stack kosong menjalankan push(10), push(20), push(30). Nilai data[top] dan top adalah...",
          opsi: [
            { id: "a", teks: "data[top] = 30, top = 2", benar: true, alasan: "Benar! 30 berada di indeks 2." },
            { id: "b", teks: "data[top] = 10, top = 0", alasan: "10 berada di dasar tumpukan." },
            { id: "c", teks: "data[top] = 30, top = 3", alasan: "Indeks dimulai dari 0, jadi elemen ke-3 ada di indeks 2." },
          ],
          petunjuk: "Hitung top mulai dari -1 lalu naik 3 kali.",
        },
        {
          id: "STKA-PU-3",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu operasi push() tanpa resizing?",
          opsi: [
            { id: "a", teks: "O(1)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "O(n)", alasan: "Tidak ada loop." },
            { id: "c", teks: "O(log n)", alasan: "Akses array langsung konstan." },
          ],
          petunjuk: "Apakah ada perulangan di dalam push()?",
        },
      ],
    },
    {
      kode: "OP-STKA-POP",
      urutan: 3,
      nama: "pop()",
      signature: "public Object pop()",
      ringkasan: "Mengambil elemen di indeks top, mengosongkan slotnya, lalu menurunkan top--.",
      penjelasanKonsep:
        "Saat pop(), cek apakah stack kosong (isEmpty()). Simpan data[top] ke variabel hasil, atur data[top] = null, turunkan top--, lalu kembalikan hasil.",
      poinPenting: [
        "Simpan data[top] dulu sebelum top-- agar elemen yang diambil tepat.",
        "Saat stack kosong, kembalikan null (cegah underflow).",
      ],
      contohKodeJava: `public Object pop() {
  if (isEmpty()) return null;
  Object hasil = data[top];
  data[top] = null;
  top--;
  return hasil;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatStack(["Halaman1", "Halaman2", "Halaman3", null], 2),
          sorotan: ["2"],
          kodeTerkait: "Object hasil = data[top];",
          narasi: "Ambil Halaman3 dari indeks top = 2.",
        },
        {
          langkahId: "f2",
          state: buatStack(["Halaman1", "Halaman2", null, null], 1),
          sorotan: ["1"],
          kodeTerkait: "data[top] = null; top--; return hasil;",
          narasi: "Slot 2 dikosongkan dan top turun ke 1 (Halaman2).",
        },
      ],
      soalGrinding: [
        {
          id: "STKA-PO-1",
          indikator: "I4",
          pertanyaan: "Setelah push(5), push(9), pop(), push(12), elemen apa yang berada di puncak stack?",
          opsi: [
            { id: "a", teks: "12", benar: true, alasan: "Benar! 9 keluar saat pop, lalu 12 masuk di atas 5." },
            { id: "b", teks: "9", alasan: "9 sudah dikeluarkan oleh pop()." },
            { id: "c", teks: "5", alasan: "5 berada di bawah 12." },
          ],
          petunjuk: "Simulasikan isi stack langkah demi langkah.",
        },
        {
          id: "STKA-PO-2",
          indikator: "I2",
          pertanyaan: "Apa nilai top setelah pop() dipanggil pada stack yang hanya memiliki 1 elemen?",
          opsi: [
            { id: "a", teks: "-1", benar: true, alasan: "Tepat! Stack kembali kosong." },
            { id: "b", teks: "0", alasan: "0 artinya masih ada 1 elemen." },
            { id: "c", teks: "null", alasan: "top bertipe int, tidak bisa null." },
          ],
          petunjuk: "0 dikurangi 1 adalah...",
        },
        {
          id: "STKA-PO-3",
          indikator: "I10",
          pertanyaan: "Jika top-- ditulis SEBELUM Object hasil = data[top];, kesalahan apa yang terjadi?",
          opsi: [
            { id: "a", teks: "Method mengembalikan elemen di bawah puncak (atau crash saat 1 elemen)", benar: true, alasan: "Benar! top sudah bergeser turun sebelum data dibaca." },
            { id: "b", teks: "Tidak ada perbedaan", alasan: "Urutannya mengubah indeks yang dibaca." },
            { id: "c", teks: "Program gagal dikompilasi", alasan: "Kesalahan logika, bukan sintaks." },
          ],
          petunjuk: "Coba telusuri saat top = 0.",
        },
      ],
    },
    {
      kode: "OP-STKA-RESIZE",
      urutan: 4,
      nama: "resizing()",
      signature: "public void resizing()",
      ringkasan: "Memperbesar kapasitas array dua kali lipat ketika stack penuh agar push tetap bisa lanjut.",
      penjelasanKonsep:
        "Array memiliki ukuran tetap. Agar stack array tidak mentok, method resizing() membuat array baru berukuran 2 * data.length, menyalin seluruh elemen dari indeks 0 sampai top, lalu mengarahkan referensi data ke array baru tersebut.",
      poinPenting: [
        "Ukuran array baru: new Object[data.length * 2].",
        "Salin indeks 0..top lalu ganti referensi data = baru.",
      ],
      contohKodeJava: `public void resizing() {
  Object[] baru = new Object[data.length * 2];
  for (int i = 0; i <= top; i++) {
      baru[i] = data[i];
  }
  data = baru;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatStack(["A", "B"], 1),
          sorotan: ["0", "1"],
          kodeTerkait: "// Array penuh (kapasitas 2)",
          narasi: "Array lama penuh di kapasitas 2. Kita buat array baru berukuran 4.",
        },
        {
          langkahId: "f2",
          state: buatStack(["A", "B", null, null], 1),
          sorotan: ["2", "3"],
          kodeTerkait: "data = baru; // kapasitas kini 4, top tetap 1",
          narasi: "Seluruh isi disalin ke array baru berkapasitas 4; top tetap 1 dan 2 slot baru siap dipakai.",
        },
      ],
      soalGrinding: [
        {
          id: "STKA-RS-1",
          indikator: "I5",
          pertanyaan: "Berapa kompleksitas waktu satu kali pemanggilan resizing() untuk n elemen?",
          opsi: [
            { id: "a", teks: "O(n) karena menyalin semua elemen ke array baru", benar: true, alasan: "Benar! Loop berjalan dari 0 sampai top." },
            { id: "b", teks: "O(1)", alasan: "Proses penyalinan bergantung pada jumlah elemen." },
            { id: "c", teks: "O(n^2)", alasan: "Hanya satu loop tunggal." },
          ],
          petunjuk: "Lihat batas perulangan for di method resizing().",
        },
        {
          id: "STKA-RS-2",
          indikator: "I4",
          pertanyaan: "Setelah resizing() selesai pada stack berisi 2 elemen (kapasitas awal 2), nilai top adalah...",
          opsi: [
            { id: "a", teks: "Tetap 1", benar: true, alasan: "Tepat! Jumlah elemen tidak berubah, hanya kapasitas array yang menjadi 4." },
            { id: "b", teks: "Berubah jadi 3", alasan: "Slot 2 dan 3 masih kosong." },
            { id: "c", teks: "Kembali ke -1", alasan: "Data lama sudah disalin ke array baru." },
          ],
          petunjuk: "Apakah jumlah elemen bertambah saat resizing?",
        },
        {
          id: "STKA-RS-3",
          indikator: "I6",
          pertanyaan: "Bagaimana deklarasi array baru dua kali lipat ukuran lama di Java?",
          opsi: [
            { id: "a", teks: "Object[] baru = new Object[data.length * 2];", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Object baru = new Object(2);", alasan: "Itu membuat satu objek, bukan array." },
            { id: "c", teks: "int[] baru = new int[top];", alasan: "Tipe dan ukurannya tidak sesuai." },
          ],
          petunjuk: "Perhatikan tanda kurung siku [] untuk array.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Menumpuk Data ke Stack Array (push)",
    konteksKasus: "Riwayat Navigasi Halaman",
    narasiKasus:
      "Stack berkapasitas 5 menyimpan [Beranda, Profil] dengan top = 1. Lengkapi method push(Object item) agar aman terhadap stack penuh dan menempatkan item baru di posisi puncak.",
    ringkasanKonsep:
      "push() memeriksa apakah top == data.length - 1, menaikkan top++, lalu mengisi data[top] = item.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatStack(["Beranda", "Profil", null, null, null], 1),
        sorotan: ["1"],
        kodeTerkait: "if (top == data.length - 1) return;",
        narasi: "Stack belum penuh (top = 1 < 4).",
      },
      {
        langkahId: "u2",
        state: buatStack(["Beranda", "Profil", "Materi", null, null], 2),
        sorotan: ["2"],
        kodeTerkait: "top++; data[top] = item;",
        narasi: "top naik menjadi 2 dan Materi masuk ke indeks 2.",
      },
    ],
    keadaanAwal: buatStack(["Beranda", "Profil", null, null, null], 1),
    keadaanAkhir: buatStack(["Beranda", "Profil", "Materi", null, null], 2),
    soalTahap1: {
      id: "UA-STKA-1",
      indikator: "I2",
      pertanyaan: "Syarat yang benar untuk mengecek apakah ArrayStack sudah penuh adalah...",
      opsi: [
        { id: "a", teks: "top == data.length - 1", benar: true, alasan: "Tepat!" },
        { id: "b", teks: "top == -1", alasan: "Itu syarat stack kosong." },
        { id: "c", teks: "top == data.length", alasan: "Indeks tertinggi adalah data.length - 1." },
      ],
      petunjuk: "Ingat indeks array mulai dari 0.",
    },
    soalTahap2: {
      id: "UA-STKA-2",
      indikator: "I4",
      pertanyaan: "Dari top = 1, setelah push(\"Materi\") dijalankan, indeks mana yang terisi?",
      opsi: [
        { id: "a", teks: "Indeks 2", benar: true, alasan: "Benar! top dinaikkan dulu dari 1 menjadi 2." },
        { id: "b", teks: "Indeks 1", alasan: "Indeks 1 masih berisi Profil." },
        { id: "c", teks: "Indeks 0", alasan: "Indeks 0 adalah dasar stack." },
      ],
      petunjuk: "top + 1 = 2.",
    },
    soalTahap3I1: {
      id: "UA-STKA-3A",
      indikator: "I1",
      pertanyaan: "Untuk stack [Beranda, Profil] (top=1) dan input \"Materi\", keadaan akhir stack adalah...",
      opsi: [
        { id: "a", teks: "[Beranda, Profil, Materi] dengan top = 2", benar: true, alasan: "Benar!" },
        { id: "b", teks: "[Materi, Beranda, Profil] dengan top = 2", alasan: "push menaruh di puncak (kanan/atas), bukan dasar." },
        { id: "c", teks: "[Beranda, Materi] dengan top = 1", alasan: "Profil tidak boleh tertimpa." },
      ],
      petunjuk: "Tambahkan di atas indeks top.",
    },
    soalTahap3I2: {
      id: "UA-STKA-3B",
      indikator: "I2",
      pertanyaan: "Pada stack kosong (top = -1), apa yang terjadi pada push pertama?",
      opsi: [
        { id: "a", teks: "top naik dari -1 ke 0, lalu data[0] diisi item", benar: true, alasan: "Benar!" },
        { id: "b", teks: "data[-1] diisi item", alasan: "Akan crash ArrayIndexOutOfBounds." },
        { id: "c", teks: "top langsung melompat ke 1", alasan: "top hanya naik 1." },
      ],
      petunjuk: "-1 + 1 = 0.",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Cek apakah stack penuh (top == data.length - 1); jika penuh hentikan." },
      { id: "L2", teks: "Naikkan nilai top sebesar 1." },
      { id: "L3", teks: "Simpan item baru ke dalam array data[top]." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Turunkan top sebelum menyimpan data.", alasan: "Menurunkan top adalah langkah pop." },
    ],
    petunjukIdentifikasi: "Cek penuh -> naikkan top -> simpan item.",
    blokPseudocode: [
      { id: "P1", teks: "JIKA top = panjang(data) - 1 MAKA KEMBALI", indent: 0 },
      { id: "P2", teks: "top <- top + 1", indent: 0 },
      { id: "P3", teks: "data[top] <- item", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "data[0] <- item", alasan: "Menimpa dasar tumpukan." },
    ],
    petunjukPseudocode: "Urutannya sama persis dengan 3 langkah identifikasi.",
    soalEvaluasiAlgoritma: {
      id: "UA-STKA-5",
      indikator: "I5",
      pertanyaan: "Jika pengecekan penuh dihapus dari push(), pada kasus uji mana program pasti crash?",
      opsi: [
        { id: "a", teks: "Saat push dipanggil ketika stack sudah penuh (top == data.length - 1)", benar: true, alasan: "Tepat! top menjadi data.length dan memicu ArrayIndexOutOfBounds." },
        { id: "b", teks: "Saat stack kosong", alasan: "Stack kosong justru punya ruang." },
        { id: "c", teks: "Saat berisi 1 elemen", alasan: "Masih ada sisa kapasitas." },
      ],
      petunjuk: "Periksa batas atas indeks array.",
    },
    soalVariabelTipe: {
      id: "UA-STKA-6A",
      indikator: "I6",
      pertanyaan: "Tipe parameter item pada method push(Object item) adalah...",
      opsi: [
        { id: "a", teks: "Object", benar: true, alasan: "Benar! Cocok dengan tipe array Object[] data." },
        { id: "b", teks: "boolean", alasan: "Array menyimpan Object." },
        { id: "c", teks: "void", alasan: "void bukan tipe data parameter." },
      ],
      petunjuk: "Samakan dengan tipe elemen array data.",
    },
    namaBerkasJava: "ArrayStack.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public void push(Object item) {
  if ({{b:1}}) {
      return;
  }
  {{b:2}};
  data[top] = {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "top == data.length - 1", petunjuk: "Syarat stack penuh (boleh juga isFull())." },
      "2": { jawaban: "top++", petunjuk: "Naikkan indeks puncak." },
      "3": { jawaban: "item", petunjuk: "Parameter yang dimasukkan." },
    },
    solusiReferensiJava: `public void push(Object item) {
  if (top == data.length - 1) {
      return;
  }
  top++;
  data[top] = item;
}`,
    kasusUjiJava: [
      { nama: "normal", tag: "normal", ringkasanInput: "[Beranda, Profil] + Materi", argumenEksekusi: { elemenAwal: ["Beranda", "Profil"], nilaiBaru: "Materi", kapasitas: 5 }, hasilDiharapkan: { elemen: ["Beranda", "Profil", "Materi"], top: 2 } },
      { nama: "kosong", tag: "kosong", ringkasanInput: "[] + Awal", argumenEksekusi: { elemenAwal: [], nilaiBaru: "Awal", kapasitas: 5 }, hasilDiharapkan: { elemen: ["Awal"], top: 0 } },
      { nama: "penuh", tag: "penuh", ringkasanInput: "[A, B] (kap 2) + C", argumenEksekusi: { elemenAwal: ["A", "B"], nilaiBaru: "C", kapasitas: 2 }, hasilDiharapkan: { elemen: ["A", "B"], top: 1 } },
    ],
    evaluasiKodeSandbox: "stack-array",
    soalUjiProgramI8: {
      id: "UA-STKA-6D-I8",
      indikator: "I8",
      pertanyaan: "Jika stack kosong menerima push(1), push(2), push(3), apa output System.out.println(stack.top)?",
      opsi: [
        { id: "a", teks: "2", benar: true, alasan: "Benar! -1 naik 3 kali menjadi 2." },
        { id: "b", teks: "3", alasan: "top dimulai dari -1, bukan 0." },
        { id: "c", teks: "1", alasan: "Ada 3 elemen di stack." },
      ],
      petunjuk: "Hitung -1 + 3.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-STKA-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada method push berikut:",
      kodeBaris: [
        "public void push(Object item) {",
        "    if (top == data.length - 1) return;",
        "    top++",
        "    data[top] = item;",
        "}",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) setelah top++.",
      petunjuk: "Cek tanda baca di akhir baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-STKA-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada method push berikut:",
      kodeBaris: [
        "public void push(Object item) {",
        "    if (top == data.length) return;",
        "    top++;",
        "    data[top] = item;",
        "}",
      ],
      barisKunci: 2,
      alasanKunci: "Baris 2 seharusnya mengecek top == data.length - 1; jika memakai data.length, saat top = length-1 tetap lolos lalu crash di data[length].",
      petunjuk: "Cek kondisi batas penuh pada baris 2.",
    },
  },
};
