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

export const TOPIK_TP_PFX: DefinisiJalurTopik = {
  kode: "TP-PFX",
  kelompokKode: "STK",
  kelompokNama: "Stack",
  urutanKelompok: 3,
  urutanTopik: 3,
  nama: "Infix / Postfix",
  deskripsi:
    "Penerapan nyata Stack untuk mengubah ekspresi aritmetika Infix menjadi Postfix (Notasi Polish) dan mengevaluasi nilainya.",
  prasyaratDisarankan: ["Stack menggunakan Array"],
  jenisVisual: "trace-table",
  kerangkaKelasJava: `class PostfixEvaluator {
  // Konversi infix -> postfix memakai stack operator
  // Evaluasi postfix memakai stack operan (int)
}`,
  pengantarMateri:
    "Komputer lebih mudah menghitung ekspresi Postfix (seperti 5 3 + 2 *) daripada Infix ((5 + 3) * 2) karena tidak membutuhkan tanda kurung. Latih 3 langkah inti Infix/Postfix lalu selesaikan Uji Akhir 6 Tahapan.",
  operasiInti: [
    {
      kode: "OP-PFX-PRESEDENSI",
      urutan: 1,
      nama: "presedensi(char op)",
      signature: "public int presedensi(char op)",
      ringkasan: "Menentukan prioritas operator: * dan / lebih tinggi (2) daripada + dan - (1).",
      penjelasanKonsep:
        "Saat mengubah infix ke postfix, stack operator harus tahu kapan operator lama di puncak stack perlu dikeluarkan dulu. Aturannya: jika prioritas operator di puncak stack >= operator yang sedang dibaca, pop dulu operator lama ke output.",
      poinPenting: [
        "Prioritas '*' dan '/' adalah 2.",
        "Prioritas '+' dan '-' adalah 1.",
        "Tanda '(' menunggu sampai ketemu ')' untuk mengeluarkan semua operator di dalamnya.",
      ],
      contohKodeJava: `public int presedensi(char op) {
  if (op == '*' || op == '/') return 2;
  if (op == '+' || op == '-') return 1;
  return 0;
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTrace("A + B * C", [
            { simbol: "A", isiStack: "[]", keluaran: "A" },
            { simbol: "+", isiStack: "[+]", keluaran: "A" },
            { simbol: "B", isiStack: "[+]", keluaran: "A B" },
            { simbol: "*", isiStack: "[+, *]", keluaran: "A B" },
            { simbol: "C", isiStack: "[+, *]", keluaran: "A B C" },
            { simbol: "selesai", isiStack: "[]", keluaran: "A B C * +" },
          ], "A B C * +"),
          sorotan: ["3"],
          kodeTerkait: "presedensi('*') > presedensi('+') -> push('*')",
          narasi: "Karena '*' lebih tinggi prioritasnya dari '+', '*' langsung masuk stack di atas '+'.",
        },
      ],
      soalGrinding: [
        {
          id: "PFX-PR-1",
          indikator: "I2",
          pertanyaan: "Bentuk Postfix dari ekspresi Infix A + B * C adalah...",
          opsi: [
            { id: "a", teks: "A B C * +", benar: true, alasan: "Benar! Perkalian dikerjakan dulu sebelum penjumlahan." },
            { id: "b", teks: "A B + C *", alasan: "Itu bentuk dari (A + B) * C." },
            { id: "c", teks: "+ A * B C", alasan: "Itu bentuk Prefix, bukan Postfix." },
          ],
          petunjuk: "Operator * punya prioritas lebih tinggi daripada +.",
        },
        {
          id: "PFX-PR-2",
          indikator: "I4",
          pertanyaan: "Saat konversi A - B + C, ketika simbol '+' dibaca dan '-' ada di puncak stack, apa yang dilakukan?",
          opsi: [
            { id: "a", teks: "Pop '-' ke output dulu, lalu push '+' (karena prioritas sama, asosiatif kiri)", benar: true, alasan: "Tepat! - dan + punya presedensi sama (1)." },
            { id: "b", teks: "Langsung push '+' di atas '-'", alasan: "Jika tidak di-pop, B + C akan dihitung dulu dan hasilnya salah." },
            { id: "c", teks: "Buang keduanya", alasan: "Operator tidak boleh dibuang." },
          ],
          petunjuk: "Ingat syarat pop: presedensi(puncak) >= presedensi(simbol).",
        },
        {
          id: "PFX-PR-3",
          indikator: "I5",
          pertanyaan: "Mengapa ekspresi Postfix tidak lagi membutuhkan tanda kurung?",
          opsi: [
            { id: "a", teks: "Karena urutan posisi operator sudah menentukan urutan evaluasi secara tunggal", benar: true, alasan: "Benar!" },
            { id: "b", teks: "Karena Postfix hanya mendukung penjumlahan", alasan: "Postfix mendukung semua operator." },
            { id: "c", teks: "Karena tanda kurung dilarang di Java", alasan: "Tanda kurung tentu valid di Java." },
          ],
          petunjuk: "Bandingkan A B + C * dengan A B C * +.",
        },
      ],
    },
    {
      kode: "OP-PFX-KONVERSI",
      urutan: 2,
      nama: "infixKePostfix(ekspresi)",
      signature: "public String konversi(String infix)",
      ringkasan: "Mengonversi ekspresi bertanda kurung menjadi Postfix menggunakan stack operator.",
      penjelasanKonsep:
        "Operan (angka/huruf) langsung ditulis ke output. Tanda '(' masuk ke stack. Ketika ketemu ')', pop semua operator ke output sampai bertemu '(', lalu buang '(' tersebut.",
      poinPenting: [
        "Operan langsung ke output, operator ke stack.",
        "Tanda '(' dan ')' tidak pernah ditulis ke hasil Postfix.",
      ],
      contohKodeJava: `// Aturan inti saat membaca simbol c:
// 1. Jika operan -> tambah ke output
// 2. Jika '(' -> push ke stack
// 3. Jika ')' -> pop sampai ketemu '('
// 4. Jika operator -> pop selama presedensi(top) >= presedensi(c), lalu push(c)`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTrace("(5 + 3) * 2", [
            { simbol: "(", isiStack: "[(]", keluaran: "" },
            { simbol: "5", isiStack: "[(]", keluaran: "5" },
            { simbol: "+", isiStack: "[(, +]", keluaran: "5" },
            { simbol: "3", isiStack: "[(, +]", keluaran: "5 3" },
          ], "5 3"),
          sorotan: ["2", "3"],
          kodeTerkait: "// Membaca isi di dalam kurung",
          narasi: "Simbol '(' masuk stack, angka 5 dan 3 langsung masuk ke output.",
        },
        {
          langkahId: "f2",
          state: buatTrace("(5 + 3) * 2", [
            { simbol: ")", isiStack: "[]", keluaran: "5 3 +" },
            { simbol: "*", isiStack: "[*]", keluaran: "5 3 +" },
            { simbol: "2", isiStack: "[*]", keluaran: "5 3 + 2" },
            { simbol: "selesai", isiStack: "[]", keluaran: "5 3 + 2 *" },
          ], "5 3 + 2 *"),
          sorotan: ["0", "3"],
          kodeTerkait: "// ')' memicu pop '+' dan membuang '('",
          narasi: "Begitu ketemu ')', operator '+' keluar ke output lalu '* 2' menyusul di akhir.",
        },
      ],
      soalGrinding: [
        {
          id: "PFX-KV-1",
          indikator: "I4",
          pertanyaan: "Bentuk Postfix dari (5 + 3) * 2 adalah...",
          opsi: [
            { id: "a", teks: "5 3 + 2 *", benar: true, alasan: "Tepat! Penjumlahan dalam kurung diselesaikan dulu." },
            { id: "b", teks: "5 3 2 * +", alasan: "Itu hasil dari 5 + 3 * 2 tanpa kurung." },
            { id: "c", teks: "( 5 3 + ) 2 *", alasan: "Tanda kurung tidak boleh muncul di Postfix." },
          ],
          petunjuk: "Buang tanda kurung dan letakkan operator di belakang dua operannya.",
        },
        {
          id: "PFX-KV-2",
          indikator: "I3",
          pertanyaan: "Apa isi stack tepat setelah membaca simbol ')' pada (A + B) * C?",
          opsi: [
            { id: "a", teks: "Kosong []", benar: true, alasan: "Benar! '+' di-pop ke output dan '(' dibuang." },
            { id: "b", teks: "[(]", alasan: "'(' juga harus di-pop saat ketemu ')'." },
            { id: "c", teks: "[+]", alasan: "'+' sudah keluar ke output." },
          ],
          petunjuk: "Lihat baris simbol ')' pada tabel jejak.",
        },
        {
          id: "PFX-KV-3",
          indikator: "I2",
          pertanyaan: "Apa yang dilakukan saat seluruh karakter infix sudah habis dibaca namun stack masih berisi operator?",
          opsi: [
            { id: "a", teks: "Pop semua operator tersisa di stack ke output", benar: true, alasan: "Tepat!" },
            { id: "b", teks: "Biarkan saja di dalam stack", alasan: "Output akan kehilangan operator terakhir." },
            { id: "c", teks: "Ulangi pembacaan dari awal", alasan: "Cukup kosongkan stack." },
          ],
          petunjuk: "Lihat baris 'selesai' pada tabel jejak.",
        },
      ],
    },
    {
      kode: "OP-PFX-EVAL",
      urutan: 3,
      nama: "evaluasiPostfix(String[] token)",
      signature: "public int evaluasiPostfix(String[] token)",
      ringkasan: "Menghitung hasil akhir ekspresi Postfix dengan stack operan (perhatikan urutan b lalu a!).",
      penjelasanKonsep:
        "Saat mengevaluasi Postfix: jika token adalah angka, push ke stack. Jika token adalah operator, pop dua angka: pop pertama adalah operan kanan (b), pop kedua adalah operan kiri (a). Hitung a op b lalu push hasilnya kembali ke stack!",
      poinPenting: [
        "Urutan pop sangat krusial untuk '-' dan '/': int b = pop(); int a = pop(); hitung a - b (bukan b - a!).",
        "Di akhir loop, jawaban akhir ada di puncak stack.",
      ],
      contohKodeJava: `public int evaluasiPostfix(String[] token) {
  int[] st = new int[token.length];
  int top = -1;
  for (int i = 0; i < token.length; i++) {
      String t = token[i];
      if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
          int b = st[top--];
          int a = st[top--];
          if (t.equals("+")) st[++top] = a + b;
          else if (t.equals("-")) st[++top] = a - b;
          else if (t.equals("*")) st[++top] = a * b;
          else st[++top] = a / b;
      } else {
          st[++top] = Integer.parseInt(t);
      }
  }
  return st[top];
}`,
      bingkaiVisual: [
        {
          langkahId: "f1",
          state: buatTrace("5 3 + 2 *", [
            { simbol: "5", isiStack: "[5]", keluaran: "push 5" },
            { simbol: "3", isiStack: "[5, 3]", keluaran: "push 3" },
            { simbol: "+", isiStack: "[8]", keluaran: "5 + 3 = 8" },
          ], "8"),
          sorotan: ["2"],
          kodeTerkait: "b = 3; a = 5; push(5 + 3)",
          narasi: "5 dan 3 masuk stack, lalu operator '+' menjumlahkannya menjadi 8.",
        },
        {
          langkahId: "f2",
          state: buatTrace("5 3 + 2 *", [
            { simbol: "2", isiStack: "[8, 2]", keluaran: "push 2" },
            { simbol: "*", isiStack: "[16]", keluaran: "8 * 2 = 16" },
          ], "16"),
          sorotan: ["1"],
          kodeTerkait: "return st[top]; // 16",
          narasi: "2 masuk stack lalu dikalikan dengan 8 menghasilkan 16 sebagai nilai akhir.",
        },
      ],
      soalGrinding: [
        {
          id: "PFX-EV-1",
          indikator: "I4",
          pertanyaan: "Berapa hasil evaluasi ekspresi Postfix: 8 2 - 4 * ?",
          opsi: [
            { id: "a", teks: "24", benar: true, alasan: "Benar! (8 - 2) = 6, lalu 6 * 4 = 24." },
            { id: "b", teks: "0", alasan: "Hitung 8 - 2 dulu, bukan 2 * 4." },
            { id: "c", teks: "-24", alasan: "Ingat urutan operan: a = 8 (kiri), b = 2 (kanan), jadi 8 - 2 = 6." },
          ],
          petunjuk: "Pop pertama = 2 (kanan), pop kedua = 8 (kiri).",
        },
        {
          id: "PFX-EV-2",
          indikator: "I10",
          pertanyaan: "Untuk Postfix 9 4 -, jika kita salah menulis b - a alih-alih a - b (dengan b = pop pertama, a = pop kedua), hasil yang keluar adalah...",
          opsi: [
            { id: "a", teks: "-5 (salah tanda, seharusnya 5)", benar: true, alasan: "Tepat! b = 4 dan a = 9, jadi 4 - 9 = -5." },
            { id: "b", teks: "5 (tetap benar)", alasan: "Pengurangan tidak bersifat komutatif." },
            { id: "c", teks: "13", alasan: "Itu penjumlahan." },
          ],
          petunjuk: "Substitusikan b = 4 dan a = 9 ke b - a.",
        },
        {
          id: "PFX-EV-3",
          indikator: "I1",
          pertanyaan: "Saat selesai mengevaluasi ekspresi Postfix yang valid, berapa banyak angka yang tersisa di dalam stack?",
          opsi: [
            { id: "a", teks: "Tepat 1 angka (yaitu hasil akhirnya)", benar: true, alasan: "Benar!" },
            { id: "b", teks: "0 (kosong)", alasan: "Hasil akhirnya masih ada di st[top] sampai di-return." },
            { id: "c", teks: "2 angka", alasan: "Masih ada operasi yang belum dijalankan jika tersisa 2." },
          ],
          petunjuk: "Lihat baris terakhir pada tabel jejak.",
        },
      ],
    },
  ],
  ujiAkhir: {
    judulTantangan: "Uji Akhir: Evaluasi Ekspresi Postfix dengan Stack",
    konteksKasus: "Kalkulator Ekspresi Postfix",
    narasiKasus:
      "Diberikan array token Postfix [\"5\", \"3\", \"+\", \"2\", \"*\"]. Lengkapi method evaluasiPostfix(String[] token) menggunakan stack angka agar menghasilkan 16.",
    ringkasanKonsep:
      "Push angka ke stack; saat bertemu operator, pop b (kanan) lalu a (kiri), hitung a op b, dan push kembali ke stack.",
    bingkaiVisual: [
      {
        langkahId: "u1",
        state: buatTrace("5 3 + 2 *", [
          { simbol: "5", isiStack: "[5]", keluaran: "push 5" },
          { simbol: "3", isiStack: "[5, 3]", keluaran: "push 3" },
          { simbol: "+", isiStack: "[8]", keluaran: "5 + 3 = 8" },
        ], "8"),
        sorotan: ["2"],
        kodeTerkait: "b = st[top--]; a = st[top--]; st[++top] = a + b;",
        narasi: "5 dan 3 dijumlahkan menjadi 8 lalu kembali masuk stack.",
      },
      {
        langkahId: "u2",
        state: buatTrace("5 3 + 2 *", [
          { simbol: "2", isiStack: "[8, 2]", keluaran: "push 2" },
          { simbol: "*", isiStack: "[16]", keluaran: "8 * 2 = 16" },
        ], "16"),
        sorotan: ["1"],
        kodeTerkait: "return st[top]; // 16",
        narasi: "8 * 2 = 16 tersisa sebagai satu-satunya nilai di stack.",
      },
    ],
    keadaanAwal: buatTrace("5 3 + 2 *", [{ simbol: "mulai", isiStack: "[]", keluaran: "-" }]),
    keadaanAkhir: buatTrace("5 3 + 2 *", [{ simbol: "selesai", isiStack: "[16]", keluaran: "16" }], "16"),
    soalTahap1: {
      id: "UA-PFX-1",
      indikator: "I2",
      pertanyaan: "Ketika mengevaluasi Postfix dan bertemu operator '-', operan mana yang di-pop pertama kali?",
      opsi: [
        { id: "a", teks: "Operan kanan (pengurang / b)", benar: true, alasan: "Benar! Karena operan kanan masuk stack lebih terakhir (LIFO)." },
        { id: "b", teks: "Operan kiri (yang dikurangi / a)", alasan: "Operan kiri ada di bawah operan kanan." },
        { id: "c", teks: "Operator itu sendiri", alasan: "Operator tidak masuk stack saat evaluasi." },
      ],
      petunjuk: "Ingat urutan push angka kiri dulu, baru angka kanan.",
    },
    soalTahap2: {
      id: "UA-PFX-2",
      indikator: "I4",
      pertanyaan: "Pada evaluasi 5 3 + 2 *, apa isi stack tepat setelah membaca token '+'?",
      opsi: [
        { id: "a", teks: "[8]", benar: true, alasan: "Benar! 5 dan 3 keluar, diganti hasil 8." },
        { id: "b", teks: "[5, 3, 8]", alasan: "5 dan 3 harus di-pop." },
        { id: "c", teks: "[16]", alasan: "Token 2 dan * belum dibaca." },
      ],
      petunjuk: "Lihat baris ke-3 tabel jejak.",
    },
    soalTahap3I1: {
      id: "UA-PFX-3A",
      indikator: "I1",
      pertanyaan: "Input dan output untuk evaluasiPostfix([\"8\", \"2\", \"-\", \"4\", \"*\"]) adalah...",
      opsi: [
        { id: "a", teks: "Input: array token Postfix -> Output: 24", benar: true, alasan: "Benar! (8 - 2) * 4 = 24." },
        { id: "b", teks: "Input: array token -> Output: 0", alasan: "Hitung (8 - 2) dulu." },
        { id: "c", teks: "Input: array token -> Output: \"8 2 -\"", alasan: "Output evaluasi adalah angka int." },
      ],
      petunjuk: "Hitung 8 - 2 lalu kalikan 4.",
    },
    soalTahap3I2: {
      id: "UA-PFX-3B",
      indikator: "I2",
      pertanyaan: "Tipe struktur stack yang dipakai saat evaluasi Postfix menyimpan...",
      opsi: [
        { id: "a", teks: "Operan (angka int)", benar: true, alasan: "Tepat! Saat konversi kita simpan operator, saat evaluasi kita simpan operan." },
        { id: "b", teks: "Operator (+, -, *, /)", alasan: "Itu saat konversi Infix ke Postfix." },
        { id: "c", teks: "Tanda kurung saja", alasan: "Postfix tidak punya kurung." },
      ],
      petunjuk: "Apa yang di-push ke st[] pada kode?",
    },
    langkahIdentifikasi: [
      { id: "L1", teks: "Siapkan stack angka kosong (top = -1) dan baca token satu per satu." },
      { id: "L2", teks: "Jika token berupa angka, ubah ke int lalu push ke stack." },
      { id: "L3", teks: "Jika token operator, pop b lalu pop a, hitung a op b, dan push hasilnya." },
      { id: "L4", teks: "Setelah semua token selesai, kembalikan angka di puncak stack." },
    ],
    distraktorIdentifikasi: [
      { id: "D1", teks: "Urutkan seluruh token dari kecil ke besar terlebih dulu.", alasan: "Mengurutkan token merusak ekspresi." },
    ],
    petunjukIdentifikasi: "Baca token -> angka di-push -> operator mem-pop dua angka -> kembalikan puncak.",
    blokPseudocode: [
      { id: "P1", teks: "UNTUK setiap token t DALAM daftar_token LAKUKAN", indent: 0 },
      { id: "P2", teks: "JIKA t adalah operator MAKA b <- pop(); a <- pop(); push(a op b)", indent: 1 },
      { id: "P3", teks: "SELAIN ITU push(ubahKeInt(t))", indent: 1 },
      { id: "P4", teks: "KEMBALIKAN pop()", indent: 0 },
    ],
    distraktorPseudocode: [
      { id: "X1", teks: "push(t) meski t adalah operator", alasan: "Evaluasi tidak menumpuk operator." },
    ],
    petunjukPseudocode: "Pisahkan token operator dan operan di dalam loop.",
    soalEvaluasiAlgoritma: {
      id: "UA-PFX-5",
      indikator: "I5",
      pertanyaan: "Jika pada operator '-' kita menghitung b - a, ekspresi mana yang menghasilkan jawaban salah?",
      opsi: [
        { id: "a", teks: "8 2 - (menghasilkan -6 padahal seharusnya 6)", benar: true, alasan: "Benar!" },
        { id: "b", teks: "5 5 - (tetap 0)", alasan: "Kebetulan sama karena angkanya kembar." },
        { id: "c", teks: "Semua ekspresi penjumlahan", alasan: "Penjumlahan tidak terpengaruh urutan." },
      ],
      petunjuk: "Pilih dua angka berbeda pada pengurangan.",
    },
    soalVariabelTipe: {
      id: "UA-PFX-6A",
      indikator: "I6",
      pertanyaan: "Tipe data array stack st untuk menyimpan operan hasil perhitungan adalah...",
      opsi: [
        { id: "a", teks: "int[]", benar: true, alasan: "Benar! Operan dan hasil hitung bertipe int." },
        { id: "b", teks: "char[]", alasan: "char tidak bisa menampung hasil 2 digit seperti 16." },
        { id: "c", teks: "boolean[]", alasan: "Salah tipe." },
      ],
      petunjuk: "Lihat tipe kembalian evaluasiPostfix.",
    },
    namaBerkasJava: "PostfixEvaluator.java",
    kelasPendukung: [],
    modeKode: "isian",
    templateKodeJava: `public int evaluasiPostfix(String[] token) {
  int[] st = new int[token.length];
  int top = -1;
  for (int i = 0; i < token.length; i++) {
      String t = token[i];
      if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
          int b = st[top--];
          int a = st[top--];
          if (t.equals("+")) st[++top] = {{b:1}};
          else if (t.equals("-")) st[++top] = {{b:2}};
          else if (t.equals("*")) st[++top] = a * b;
          else st[++top] = a / b;
      } else {
          st[++top] = Integer.parseInt(t);
      }
  }
  return {{b:3}};
}`,
    isianJava: {
      "1": { jawaban: "a + b", petunjuk: "Jumlahkan operan kiri dan kanan." },
      "2": { jawaban: "a - b", petunjuk: "Operan kiri dikurangi operan kanan." },
      "3": { jawaban: "st[top]", petunjuk: "Nilai yang tersisa di puncak stack." },
    },
    solusiReferensiJava: `public int evaluasiPostfix(String[] token) {
  int[] st = new int[token.length];
  int top = -1;
  for (int i = 0; i < token.length; i++) {
      String t = token[i];
      if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
          int b = st[top--];
          int a = st[top--];
          if (t.equals("+")) st[++top] = a + b;
          else if (t.equals("-")) st[++top] = a - b;
          else if (t.equals("*")) st[++top] = a * b;
          else st[++top] = a / b;
      } else {
          st[++top] = Integer.parseInt(t);
      }
  }
  return st[top];
}`,
    kasusUjiJava: [
      { nama: "tambah_kali", tag: "normal", ringkasanInput: "[\"5\",\"3\",\"+\",\"2\",\"*\"]", argumenEksekusi: { token: ["5", "3", "+", "2", "*"] }, hasilDiharapkan: 16 },
      { nama: "kurang_kali", tag: "normal", ringkasanInput: "[\"8\",\"2\",\"-\",\"4\",\"*\"]", argumenEksekusi: { token: ["8", "2", "-", "4", "*"] }, hasilDiharapkan: 24 },
      { nama: "hasil_negatif", tag: "hasil_negatif", ringkasanInput: "[\"3\",\"9\",\"-\"]", argumenEksekusi: { token: ["3", "9", "-"] }, hasilDiharapkan: -6 },
    ],
    evaluasiKodeSandbox: "postfix",
    soalUjiProgramI8: {
      id: "UA-PFX-6D-I8",
      indikator: "I8",
      pertanyaan: "Apa hasil evaluasiPostfix([\"10\", \"4\", \"-\", \"2\", \"/\"])?",
      opsi: [
        { id: "a", teks: "3", benar: true, alasan: "Benar! (10 - 4) = 6, lalu 6 / 2 = 3." },
        { id: "b", teks: "8", alasan: "Ingat urutan: 10 - 4 dulu." },
        { id: "c", teks: "-3", alasan: "10 - 4 adalah positif 6." },
      ],
      petunjuk: "Hitung 10 - 4 lalu bagi 2.",
    },
    soalCariErrorSintaksI9: {
      id: "UA-PFX-6D-I9",
      pertanyaan: "Temukan baris dengan kesalahan sintaks pada kode evaluasi berikut:",
      kodeBaris: [
        "int b = st[top--];",
        "int a = st[top--];",
        "st[++top] = a - b",
        "return st[top];",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 lupa tanda titik koma (;) di akhir pernyataan.",
      petunjuk: "Periksa akhir baris 3.",
    },
    soalCariErrorLogikaI10: {
      id: "UA-PFX-6D-I10",
      pertanyaan: "Temukan baris dengan kesalahan logika pada kode evaluasi berikut:",
      kodeBaris: [
        "int b = st[top--];",
        "int a = st[top--];",
        "if (t.equals(\"-\")) st[++top] = b - a;",
        "return st[top];",
      ],
      barisKunci: 3,
      alasanKunci: "Baris 3 terbalik menghitung b - a, padahal operan kiri adalah a sehingga seharusnya a - b.",
      petunjuk: "Periksa urutan pengurangan pada baris 3.",
    },
  },
};
