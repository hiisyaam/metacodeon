/**
 * Mesin Penilai Otomatis untuk Bank 40 Soal Evaluasi Metacodeon.
 * - Menilai 20 Pilihan Ganda (0 atau 5)
 * - Menilai 10 Uraian Interaktif (susun kartu, isian kode, prediksi I/O, jejak, perbaikan error)
 * - Memvalidasi sintaks dan mengeksekusi langsung kode Java pada 10 soal Praktik Kinerja (PK-01..PK-10)
 *   terhadap struktur data nyata di lingkungan aman (tanpa akses Node/sistem).
 */

import type {
  HasilKasusUjiKinerja,
  HasilPenilaianEvaluasi,
  SoalEvaluasiLengkap,
  SoalKinerja,
  SoalPilihanGanda,
  SoalUraian,
} from "./tipe-evaluasi";

const BATAS_LANGKAH_LOOP = 12000;

function rapikanEkspresi(teks: string): string {
  return teks
    .trim()
    .replace(/;+$/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([=<>!+\-*/()[\],.])\s*/g, "$1");
}

function normalisasiTokenSpasi(teks: string): string {
  return teks
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
}

// ============================================================================
// 1. PENILAI PILIHAN GANDA (PG-01 .. PG-20)
// ============================================================================

export function nilaiJawabanPilihanGanda(
  soal: SoalPilihanGanda,
  pilihan: string,
): HasilPenilaianEvaluasi {
  const hurufBersih = pilihan.trim().toUpperCase();
  const benar = hurufBersih === soal.kunciJawaban;

  return {
    soalKode: soal.kode,
    skor: benar ? soal.skorMaks : 0,
    skorMaks: soal.skorMaks,
    lulus: benar,
    pesanUtama: benar
      ? `Mantap! Jawaban ${hurufBersih} tepat.`
      : `Belum tepat. Pilihanmu ${hurufBersih}, sedangkan kunci yang benar adalah ${soal.kunciJawaban}.`,
    pembahasan: soal.pembahasan,
  };
}

// ============================================================================
// 2. PENILAI URAIAN TERSTRUKTUR (UR-01 .. UR-10)
// ============================================================================

function cekUrutanDenganGrupSetara(
  jawabanUrut: string[],
  urutanBenar: string[],
  grupSetara: string[][] = [],
): { cocokJumlah: number; sempurna: boolean } {
  // Normalisasi posisi pasangan yang boleh bertukar
  const salinJawab = [...jawabanUrut];
  const salinKunci = [...urutanBenar];

  for (const grup of grupSetara) {
    if (grup.length !== 2) continue;
    const [a, b] = grup;
    const idxA = salinKunci.indexOf(a);
    const idxB = salinKunci.indexOf(b);
    if (idxA !== -1 && idxB !== -1 && Math.abs(idxA - idxB) === 1) {
      const posMin = Math.min(idxA, idxB);
      const p1 = salinJawab[posMin];
      const p2 = salinJawab[posMin + 1];
      if ((p1 === a && p2 === b) || (p1 === b && p2 === a)) {
        salinJawab[posMin] = salinKunci[posMin];
        salinJawab[posMin + 1] = salinKunci[posMin + 1];
      }
    }
  }

  let cocokJumlah = 0;
  for (let i = 0; i < salinKunci.length; i++) {
    if (salinJawab[i] === salinKunci[i]) {
      cocokJumlah += 1;
    }
  }

  const sempurna =
    salinJawab.length === salinKunci.length && cocokJumlah === salinKunci.length;
  return { cocokJumlah, sempurna };
}

export function nilaiJawabanUraian(
  soal: SoalUraian,
  jawaban: Record<string, unknown>,
): HasilPenilaianEvaluasi {
  // A. Susun Langkah & Susun Pseudocode (UR-01, UR-03, UR-07, UR-09)
  if (
    soal.bentukInteraksi === "susun_langkah" ||
    soal.bentukInteraksi === "susun_pseudocode"
  ) {
    const urutanUser = Array.isArray(jawaban.urutan)
      ? jawaban.urutan.map((x) => String(x))
      : [];
    const pengecohUser = Array.isArray(jawaban.pengecohDipilih)
      ? jawaban.pengecohDipilih.map((x) => String(x))
      : [];

    const urutanBenar = soal.urutanBenar || [];
    const kunciPengecoh = soal.kartuPengecoh || [];

    const { cocokJumlah, sempurna } = cekUrutanDenganGrupSetara(
      urutanUser,
      urutanBenar,
      soal.grupSetara,
    );

    const adaPengecohDiUrutan = urutanUser.some((id) =>
      kunciPengecoh.includes(id),
    );
    const jumlahPengecohBenar = kunciPengecoh.filter((id) =>
      pengecohUser.includes(id),
    ).length;
    const semuaPengecohTepat =
      jumlahPengecohBenar === kunciPengecoh.length &&
      pengecohUser.length === kunciPengecoh.length;

    let skor = 1;
    if (sempurna && semuaPengecohTepat && !adaPengecohDiUrutan) {
      skor = 5;
    } else if (sempurna && !adaPengecohDiUrutan) {
      skor = 4;
    } else if (cocokJumlah >= Math.max(4, urutanBenar.length - 2) && !adaPengecohDiUrutan) {
      skor = 3;
    } else if (cocokJumlah >= 2) {
      skor = 2;
    } else {
      skor = 1;
    }

    const detailBenar: string[] = [];
    const detailPerbaikan: string[] = [];

    detailBenar.push(
      `Posisi langkah tepat: ${cocokJumlah} dari ${urutanBenar.length} kartu.`,
    );
    if (semuaPengecohTepat) {
      detailBenar.push("Kedua kartu pengecoh berhasil kamu tandai dengan tepat.");
    } else {
      detailPerbaikan.push(
        `Kartu pengecoh yang tepat adalah: ${kunciPengecoh.join(", ")}.`,
      );
    }
    if (adaPengecohDiUrutan) {
      detailPerbaikan.push(
        "Masih ada kartu pengecoh yang ikut masuk ke dalam urutan langkah.",
      );
    }
    if (!sempurna) {
      detailPerbaikan.push(`Urutan ideal: ${urutanBenar.join(" -> ")}.`);
    }

    return {
      soalKode: soal.kode,
      skor,
      skorMaks: soal.skorMaks,
      lulus: skor >= 4,
      pesanUtama:
        skor === 5
          ? "Sempurna! Susunan langkah dan pemisahan pengecoh kamu pas semua."
          : `Skor ${skor}/5. Masih ada bagian urutan atau pengecoh yang bisa dirapikan.`,
      pembahasan: soal.pembahasan,
      detailBenar,
      detailPerbaikan,
    };
  }

  // B. Fill-in-the-Blank Kode Java (UR-02, UR-05, UR-08)
  if (soal.bentukInteraksi === "isian_kode" && soal.daftarSlot) {
    const isianUser = (jawaban.isian as Record<string, string>) || {};
    let jumlahBenar = 0;
    const detailBenar: string[] = [];
    const detailPerbaikan: string[] = [];

    for (const slot of soal.daftarSlot) {
      const mentah = String(isianUser[String(slot.nomor)] || "");
      const bersih = rapikanEkspresi(mentah);
      const cocok = slot.kunciDiterima.some(
        (k) => rapikanEkspresi(k) === bersih,
      );
      if (cocok) {
        jumlahBenar += 1;
        detailBenar.push(`Isian [${slot.nomor}] benar (${mentah.trim()}).`);
      } else {
        detailPerbaikan.push(
          `Isian [${slot.nomor}] belum pas. Jawaban yang diharapkan: ${slot.contohBenar}`,
        );
      }
    }

    // Rubrik: 0 benar -> 1, 1 benar -> 2, 2 benar -> 3, 3 benar -> 4, 4 benar -> 5
    const skor = Math.min(5, jumlahBenar + 1);
    return {
      soalKode: soal.kode,
      skor,
      skorMaks: soal.skorMaks,
      lulus: skor >= 4,
      pesanUtama:
        skor === 5
          ? "Keren! Semua 4 bagian kode rumpang terisi akurat."
          : `Baru ${jumlahBenar} dari ${soal.daftarSlot.length} isian yang tepat (Skor ${skor}/5).`,
      pembahasan: soal.pembahasan,
      detailBenar,
      detailPerbaikan,
    };
  }

  // C. Prediksi Input-Output Priority Queue (UR-04)
  if (soal.bentukInteraksi === "prediksi_io") {
    const pasienDipanggil = String(jawaban.pasienDipanggil || "")
      .trim()
      .toLowerCase();
    const urutanTeks = String(jawaban.urutanAkhir || "");
    const catatanIO = String(jawaban.catatanIO || "").trim();

    const namaUrut = urutanTeks
      .split(/[,>\-;\n]+/)
      .map((s) => s.replace(/\(.*?\)|prn\s*=?\s*\d+|\d+/gi, "").trim().toLowerCase())
      .filter(Boolean);

    const pasienBenar = pasienDipanggil.includes("budi");
    const target = ["dono", "siti", "rina", "andi"];
    const urutanSempurna =
      namaUrut.length === target.length &&
      target.every((n, idx) => namaUrut[idx] === n);
    const isiTepatTapiUrutSalah =
      !urutanSempurna && target.every((n) => namaUrut.includes(n));
    const ioMemadai = catatanIO.length >= 12;

    let skor = 1;
    if (pasienBenar && urutanSempurna && ioMemadai) skor = 5;
    else if (pasienBenar && urutanSempurna) skor = 4;
    else if (pasienBenar && isiTepatTapiUrutSalah) skor = 3;
    else if (pasienBenar || ioMemadai) skor = 2;

    const detailBenar: string[] = [];
    const detailPerbaikan: string[] = [];
    if (pasienBenar) detailBenar.push("Pasien yang dipanggil tepat: Budi (prn=1).");
    else detailPerbaikan.push("Pasien yang dipanggil seharusnya Budi karena prn=1 dan datang paling dulu.");

    if (urutanSempurna) {
      detailBenar.push("Urutan akhir antrean tepat: Dono -> Siti -> Rina -> Andi.");
    } else {
      detailPerbaikan.push(
        "Urutan akhir yang tepat adalah: Dono, Siti, Rina, Andi (ingat aturan FIFO saat prn sama!).",
      );
    }

    if (!ioMemadai) {
      detailPerbaikan.push(
        "Lengkapi catatan singkat tentang komponen input dan output operasi agar mendapat skor penuh 5.",
      );
    }

    return {
      soalKode: soal.kode,
      skor,
      skorMaks: soal.skorMaks,
      lulus: skor >= 4,
      pesanUtama:
        skor === 5
          ? "Tepat sekali! Aturan prioritas dan FIFO-mu sudah klop."
          : `Skor ${skor}/5. Cek detail evaluasi di bawah untuk melihat posisi antrean.`,
      pembahasan: soal.pembahasan,
      detailBenar,
      detailPerbaikan,
    };
  }

  // D. Jejak Output Konversi Infix -> Postfix (UR-06)
  if (soal.bentukInteraksi === "jejak_output") {
    const hasilPostfix = normalisasiTokenSpasi(String(jawaban.hasilPostfix || ""));
    const setelahKurung = normalisasiTokenSpasi(
      String(jawaban.setelahKurungTutup || ""),
    );
    const saatMinus = normalisasiTokenSpasi(String(jawaban.saatKetemuMinus || ""));
    const stackAkhir = normalisasiTokenSpasi(
      String(jawaban.stackSebelumAkhir || ""),
    );

    const hasilBenar = hasilPostfix === "AB+C*DE/-";
    let cekJejak = 0;
    const detailBenar: string[] = [];
    const detailPerbaikan: string[] = [];

    if (setelahKurung === "AB+") {
      cekJejak += 1;
      detailBenar.push("Output setelah ')' tepat: AB+.");
    } else {
      detailPerbaikan.push("Setelah ketemu ')', operator '+' keluar jadi output sementara AB+.");
    }

    if (saatMinus === "AB+C*") {
      cekJejak += 1;
      detailBenar.push("Output saat ketemu '-' tepat: AB+C* (karena '*' lebih tinggi dari '-').");
    } else {
      detailPerbaikan.push("Saat ketemu '-', '*' harus di-pop duluan sehingga output sementara jadi AB+C*.");
    }

    if (stackAkhir === "-/") {
      cekJejak += 1;
      detailBenar.push("Isi stack sebelum akhir ekspresi tepat: -/.");
    } else {
      detailPerbaikan.push("Setelah membaca '/', isi stack dari bawah ke atas adalah '-/' sebelum di-pop di akhir.");
    }

    if (hasilBenar) {
      detailBenar.push("Hasil akhir Postfix tepat: A B + C * D E / -.");
    } else {
      detailPerbaikan.push("Hasil akhir Postfix yang tepat adalah: A B + C * D E / -.");
    }

    let skor = 1;
    if (hasilBenar && cekJejak === 3) skor = 5;
    else if (hasilBenar && cekJejak >= 1) skor = 4;
    else if (setelahKurung === "AB+" || cekJejak >= 2) skor = 3;
    else if (cekJejak === 1) skor = 2;

    return {
      soalKode: soal.kode,
      skor,
      skorMaks: soal.skorMaks,
      lulus: skor >= 4,
      pesanUtama:
        skor === 5
          ? "Sempurna! Jejak stack dan hasil akhir Postfix kamu akurat."
          : `Skor ${skor}/5. Cek lagi urutan prioritas operator dan tanda kurungnya.`,
      pembahasan: soal.pembahasan,
      detailBenar,
      detailPerbaikan,
    };
  }

  // E. Cari & Perbaiki Error Sintaks + Logika (UR-10)
  const barisSintaks = String(jawaban.barisSintaks || "").replace(/[^0-9]/g, "");
  const perbaikanSintaks = String(jawaban.perbaikanSintaks || "").trim();
  const perbaikanLogika = String(jawaban.perbaikanLogika || "").trim();
  const penjelasanDampak = String(jawaban.penjelasanDampak || "").trim();

  const barisOk = barisSintaks === "8";
  const sintaksOk =
    barisOk &&
    (perbaikanSintaks.replace(/\s+/g, "") === "deg++;" ||
      perbaikanSintaks.replace(/\s+/g, "") === "deg=deg+1;" ||
      perbaikanSintaks.replace(/\s+/g, "") === "deg+=1;");

  const logikaBersih = perbaikanLogika.replace(/\s+/g, "");
  const logikaOk =
    logikaBersih.includes("adj[v][u]=1") ||
    logikaBersih.includes("adj[v][u]=1;");
  const dampakOk = penjelasanDampak.length >= 12;

  let skor = 1;
  if (sintaksOk && logikaOk && dampakOk) skor = 5;
  else if (sintaksOk && logikaOk) skor = 4;
  else if (sintaksOk || logikaOk) skor = 3;
  else if (barisOk || perbaikanLogika.toLowerCase().includes("addedge")) skor = 2;

  const detailBenar: string[] = [];
  const detailPerbaikan: string[] = [];
  if (sintaksOk) detailBenar.push("Kesalahan sintaks baris 8 (deg++;) ketemu dan diperbaiki dengan benar.");
  else detailPerbaikan.push("Error sintaks ada di Baris 8: kurang titik koma -> deg++;");

  if (logikaOk) detailBenar.push("Perbaikan simetri graf tak berarah (adj[v][u] = 1;) tepat.");
  else detailPerbaikan.push("Pada addEdge untuk graf tak berarah, tambahkan baris adj[v][u] = 1;.");

  if (!dampakOk) {
    detailPerbaikan.push("Tambahkan alasan singkat dampaknya terhadap getDegree(v) untuk mendapat skor penuh 5.");
  }

  return {
    soalKode: soal.kode,
    skor,
    skorMaks: soal.skorMaks,
    lulus: skor >= 4,
    pesanUtama:
      skor === 5
        ? "Top! Kedua bug sintaks dan logika graf berhasil kamu bongkar."
        : `Skor ${skor}/5. Cek catatan perbaikan di bawah ini.`,
    pembahasan: soal.pembahasan,
    detailBenar,
    detailPerbaikan,
  };
}

// ============================================================================
// 3. VALIDATOR SINTAKS & PELAKSANA JAVA NYATA (PK-01 .. PK-10)
// ============================================================================

function validasiSintaksJavaDasar(kode: string): { baris: number; pesan: string }[] {
  const galat: { baris: number; pesan: string }[] = [];
  const barisList = kode.split("\n");

  let kurungKurawal = 0;
  let kurungBiasa = 0;
  let kurungSiku = 0;

  for (let idx = 0; idx < barisList.length; idx++) {
    const nomorBaris = idx + 1;
    const barisAsli = barisList[idx];
    const tanpaKomentar = barisAsli.replace(/\/\/.*$/, "").trim();
    if (!tanpaKomentar || tanpaKomentar.startsWith("/*") || tanpaKomentar.startsWith("*")) {
      continue;
    }

    let dalamString = false;
    for (let i = 0; i < tanpaKomentar.length; i++) {
      const ch = tanpaKomentar[i];
      if (ch === '"' && tanpaKomentar[i - 1] !== "\\") {
        dalamString = !dalamString;
        continue;
      }
      if (dalamString) continue;
      if (ch === "{") kurungKurawal++;
      else if (ch === "}") kurungKurawal--;
      else if (ch === "(") kurungBiasa++;
      else if (ch === ")") kurungBiasa--;
      else if (ch === "[") kurungSiku++;
      else if (ch === "]") kurungSiku--;

      if (kurungKurawal < 0) {
        galat.push({ baris: nomorBaris, pesan: "Ada kurung kurawal tutup '}' berlebih." });
        kurungKurawal = 0;
      }
      if (kurungBiasa < 0) {
        galat.push({ baris: nomorBaris, pesan: "Ada tanda kurung tutup ')' berlebih." });
        kurungBiasa = 0;
      }
      if (kurungSiku < 0) {
        galat.push({ baris: nomorBaris, pesan: "Ada kurung siku tutup ']' berlebih." });
        kurungSiku = 0;
      }
    }

    // Cek titik koma pada pernyataan biasa
    const bukanBlok =
      !tanpaKomentar.endsWith("{") &&
      !tanpaKomentar.endsWith("}") &&
      !tanpaKomentar.endsWith(";") &&
      !tanpaKomentar.endsWith(":") &&
      !tanpaKomentar.endsWith(",") &&
      !/^(if|else|for|while|switch|case|default)\b/.test(tanpaKomentar) &&
      !/^(public|private|protected)\s+/.test(tanpaKomentar);

    if (bukanBlok || /\{\s*return\b[^;{}]*\}/.test(tanpaKomentar)) {
      galat.push({
        baris: nomorBaris,
        pesan: "Sepertinya lupa tanda titik koma ';' di akhir baris ini.",
      });
    }
  }

  if (kurungKurawal > 0) {
    galat.push({ baris: barisList.length, pesan: "Ada kurung kurawal '{' yang belum ditutup '}'." });
  }
  if (kurungBiasa > 0) {
    galat.push({ baris: barisList.length, pesan: "Ada tanda kurung '(' yang belum ditutup ')'." });
  }
  if (kurungSiku > 0) {
    galat.push({ baris: barisList.length, pesan: "Ada kurung siku '[' yang belum ditutup ']'." });
  }

  return galat;
}

function ekstrakBadanMethod(kode: string, namaMethod: string): {
  params: string[];
  body: string;
} | null {
  const regex = new RegExp(
    `(?:public|private|protected)?\\s*(?:static\\s+)?[\\w<>\\[\\]]+\\s+${namaMethod}\\s*\\(([^)]*)\\)\\s*\\{`,
  );
  const cocok = regex.exec(kode);
  if (!cocok) return null;

  const paramsMentah = cocok[1].trim();
  const params = paramsMentah
    ? paramsMentah.split(",").map((p) => {
        const bagian = p.trim().split(/\s+/);
        return bagian[bagian.length - 1].replace(/\[\]$/g, "");
      })
    : [];

  let kedalaman = 1;
  let i = cocok.index + cocok[0].length;
  const mulai = i;
  let dalamString = false;

  while (i < kode.length && kedalaman > 0) {
    const ch = kode[i];
    if (ch === '"' && kode[i - 1] !== "\\") {
      dalamString = !dalamString;
    } else if (!dalamString) {
      if (ch === "{") kedalaman++;
      else if (ch === "}") kedalaman--;
    }
    i++;
  }

  if (kedalaman !== 0) return null;
  return { params, body: kode.slice(mulai, i - 1) };
}

function konversiJavaKeJs(
  bodyJava: string,
  fieldObjek: string[],
  helperMethod: string[] = [],
): string {
  let js = bodyJava
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  // Enhanced for-each: for (String t : tokens) -> for (let t of tokens)
  js = js.replace(
    /for\s*\(\s*[A-Za-z_][\w<>\[\]]*\s+([A-Za-z_]\w*)\s*:\s*([^)]+)\)/g,
    "for (let $1 of $2)",
  );

  // Integer.parseInt -> parseInt
  js = js.replace(/\bInteger\.parseInt\s*\(/g, "parseInt(");

  // Cast Java: (int), (Object), (String), (Node), (Node2P), (TreeNode)
  js = js.replace(
    /\(\s*(?:int|double|boolean|Object|String|Node|Node2P|PQNode|TreeNode)\s*\)/g,
    "",
  );

  // new Object[expr], new boolean[expr], new int[expr]
  js = js.replace(
    /new\s+(?:Object|int|String)\s*\[([^\]]+)\]/g,
    "new Array($1).fill(null)",
  );
  js = js.replace(
    /new\s+boolean\s*\[([^\]]+)\]/g,
    "new Array($1).fill(false)",
  );

  // new StringBuilder() -> __buatStringBuilder()
  js = js.replace(/new\s+StringBuilder\s*\(\s*\)/g, "__buatStringBuilder()");

  // String/Object methods: !x.equals(y) -> (x !== y), x.equals(y) -> (x === y), .contains(x) -> .includes(x), .length() -> .length
  js = js.replace(/!\s*([A-Za-z_][\w.[\]]*)\.equals\s*\(([^)]+)\)/g, "(($1) !== ($2))");
  js = js.replace(/([A-Za-z_][\w.[\]]*)\.equals\s*\(([^)]+)\)/g, "(($1) === ($2))");
  js = js.replace(/\.contains\s*\(/g, ".includes(");
  js = js.replace(/\.length\s*\(\s*\)/g, ".length");

  // Deklarasi variabel Java (termasuk array dan tipe kelas)
  const tipeJava =
    "(?:int|double|float|long|boolean|char|Object|String|StringBuilder|Node|Node2P|PQNode|TreeNode|ArrayStack|ArrayQueue|SinglyLinkedList)";
  js = js.replace(
    new RegExp(`\\b${tipeJava}\\s*(?:\\[\\s*\\])?\\s+([A-Za-z_]\\w*)`, "g"),
    "let $1",
  );

  // Pembagian bulat Java jika memakai / 2 pada integer (biar aman untuk int)
  js = js.replace(/\bop1\s*\/\s*op2\b/g, "Math.trunc(op1 / op2)");

  // Sisipkan penjaga loop tak berhingga pada while dan for
  js = js.replace(/(while\s*\([^)]*\)\s*\{)/g, `$1 if (++__langkah > ${BATAS_LANGKAH_LOOP}) throw new Error("Loop melebihi batas (infinite loop).");`);
  js = js.replace(
    /(while\s*\([^)]*\))\s*([^{;\n]+;)/g,
    `$1 { if (++__langkah > ${BATAS_LANGKAH_LOOP}) throw new Error("Loop melebihi batas (infinite loop)."); $2 }`,
  );
  js = js.replace(/(for\s*\([^)]*\)\s*\{)/g, `$1 if (++__langkah > ${BATAS_LANGKAH_LOOP}) throw new Error("Loop melebihi batas (infinite loop).");`);

  // Arahkan akses atribut & helper method ke objek `this` bila belum diawali titik/this
  for (const field of fieldObjek) {
    const rx = new RegExp(`(?<![.\\w$])\\b${field}\\b(?!\\s*:)`, "g");
    js = js.replace(rx, `this.${field}`);
  }
  // Perbaiki kalau ada `this.this.` atau `let this.x`
  js = js.replace(/\bthis\.this\./g, "this.");
  js = js.replace(/\blet\s+this\./g, "let ");

  for (const mh of helperMethod) {
    const rx = new RegExp(`(?<![.\\w$])\\b${mh}\\s*\\(`, "g");
    js = js.replace(rx, `this.${mh}(`);
  }
  js = js.replace(/\bthis\.this\./g, "this.");

  return `let __langkah = 0;\n${js}`;
}

function kompilasiFungsiAman(
  params: string[],
  kodeJs: string,
  extraArgNames: string[],
) {
  // Cegah akses global berbahaya
  const kataTerlarang = /\b(process|require|global|globalThis|window|document|fetch|eval|Function|import|child_process)\b/;
  if (kataTerlarang.test(kodeJs)) {
    throw new Error("Kode mengandung kata kunci yang tidak diizinkan di sandbox Java.");
  }
  return new Function(...extraArgNames, ...params, kodeJs);
}

function buatHelperStringBuilder() {
  return {
    _bagian: [] as string[],
    get length() {
      return this._bagian.join("").length;
    },
    append(v: unknown) {
      this._bagian.push(String(v));
      return this;
    },
    toString() {
      return this._bagian.join("");
    },
  };
}

function jalankanPengujianKinerja(
  soal: SoalKinerja,
  kodeJava: string,
): HasilKasusUjiKinerja[] {
  const kode = soal.kode;

  // PK-01: SinglyLinkedList.removeLast()
  if (kode === "PK-01") {
    const m = ekstrakBadanMethod(kodeJava, "removeLast");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "public Node removeLast()", aktual: "Tidak ditemukan", pesan: "Pastikan kamu menulis signature public Node removeLast() { ... }" }];
    }
    const js = konversiJavaKeJs(m.body, ["head", "tail", "size"]);
    const fn = kompilasiFungsiAman(m.params, js, ["Node", "__buatStringBuilder"]);

    class NodeSim {
      data: unknown;
      next: NodeSim | null = null;
      constructor(data: unknown) {
        this.data = data;
      }
    }

    const buatList = (arr: unknown[]) => {
      const obj = { head: null as NodeSim | null, tail: null as NodeSim | null, size: 0 };
      for (const x of arr) {
        const n = new NodeSim(x);
        if (!obj.head) {
          obj.head = n;
          obj.tail = n;
        } else {
          obj.tail!.next = n;
          obj.tail = n;
        }
        obj.size++;
      }
      return obj;
    };

    const bacaIsi = (obj: { head: NodeSim | null }) => {
      const out: unknown[] = [];
      let c = obj.head;
      let guard = 0;
      while (c && guard++ < 50) {
        out.push(c.data);
        c = c.next;
      }
      return out;
    };

    const kasus = [
      { nama: "Uji 1 (kosong)", awal: [], hRet: null, hList: [], hSize: 0, hTail: null },
      { nama: "Uji 2 (satu_elemen)", awal: [42], hRet: 42, hList: [], hSize: 0, hTail: null },
      { nama: "Uji 3 (dua_elemen)", awal: [10, 20], hRet: 20, hList: [10], hSize: 1, hTail: 10 },
      { nama: "Uji 4 (normal)", awal: ["A", "B", "C", "D"], hRet: "D", hList: ["A", "B", "C"], hSize: 3, hTail: "C" },
    ];

    return kasus.map((k) => {
      try {
        const list = buatList(k.awal);
        const ret = fn.call(list, NodeSim, buatHelperStringBuilder);
        const retVal = ret && typeof ret === "object" && "data" in ret ? (ret as NodeSim).data : ret;
        const isi = bacaIsi(list);
        const tailVal = list.tail ? list.tail.data : null;
        const tailNextNull = list.tail ? list.tail.next === null : true;
        const lulus =
          retVal === k.hRet &&
          JSON.stringify(isi) === JSON.stringify(k.hList) &&
          list.size === k.hSize &&
          tailVal === k.hTail &&
          tailNextNull;
        return {
          nama: k.nama,
          lulus,
          harapan: `return=${k.hRet}, list=[${k.hList.join(", ")}], tail=${k.hTail}, size=${k.hSize}`,
          aktual: `return=${retVal}, list=[${isi.join(", ")}], tail=${tailVal}, size=${list.size}`,
          pesan: lulus ? "Lulus" : "Periksa kembali perubahan head, tail, tail.next, dan size.",
        };
      } catch (err) {
        return {
          nama: k.nama,
          lulus: false,
          harapan: `return=${k.hRet}`,
          aktual: "Error runtime",
          pesan: err instanceof Error ? err.message : "Gagal dijalankan",
        };
      }
    });
  }

  // PK-02: DoublyLinkedList.insertBefore(Object key, Node2P baru)
  if (kode === "PK-02") {
    const m = ekstrakBadanMethod(kodeJava, "insertBefore");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "public boolean insertBefore(Object key, Node2P baru)", aktual: "Tidak ditemukan", pesan: "Pastikan signature public boolean insertBefore(Object key, Node2P baru) ditulis lengkap." }];
    }
    const js = konversiJavaKeJs(m.body, ["head", "tail", "size"]);
    const fn = kompilasiFungsiAman(m.params, js, ["Node2P", "__buatStringBuilder"]);

    class Node2PSim {
      data: unknown;
      next: Node2PSim | null = null;
      prev: Node2PSim | null = null;
      constructor(data: unknown) {
        this.data = data;
      }
    }

    const buatDLL = (arr: unknown[]) => {
      const obj = { head: null as Node2PSim | null, tail: null as Node2PSim | null, size: 0 };
      for (const x of arr) {
        const n = new Node2PSim(x);
        if (!obj.head) {
          obj.head = n;
          obj.tail = n;
        } else {
          obj.tail!.next = n;
          n.prev = obj.tail;
          obj.tail = n;
        }
        obj.size++;
      }
      return obj;
    };

    const cekDLL = (obj: { head: Node2PSim | null; tail: Node2PSim | null }) => {
      const maju: unknown[] = [];
      let c = obj.head;
      let konsisten = true;
      let guard = 0;
      while (c && guard++ < 50) {
        maju.push(c.data);
        if (c.next && c.next.prev !== c) konsisten = false;
        c = c.next;
      }
      return { maju, konsisten };
    };

    const kasus = [
      { nama: "Uji 1 (normal)", awal: ["A", "C", "D"], key: "C", baru: "B", hRet: true, hList: ["A", "B", "C", "D"], hSize: 4 },
      { nama: "Uji 2 (key_di_head)", awal: ["B", "C"], key: "B", baru: "A", hRet: true, hList: ["A", "B", "C"], hSize: 3 },
      { nama: "Uji 3 (key_tidak_ada)", awal: ["A", "B"], key: "Z", baru: "X", hRet: false, hList: ["A", "B"], hSize: 2 },
      { nama: "Uji 4 (kosong)", awal: [], key: "A", baru: "X", hRet: false, hList: [], hSize: 0 },
    ];

    return kasus.map((k) => {
      try {
        const list = buatDLL(k.awal);
        const ret = fn.call(list, Node2PSim, buatHelperStringBuilder, k.key, new Node2PSim(k.baru));
        const { maju, konsisten } = cekDLL(list);
        const lulus =
          ret === k.hRet &&
          konsisten &&
          JSON.stringify(maju) === JSON.stringify(k.hList) &&
          list.size === k.hSize;
        return {
          nama: k.nama,
          lulus,
          harapan: `return=${k.hRet}, list=[${k.hList.join(", ")}], duaArah=konsisten`,
          aktual: `return=${ret}, list=[${maju.join(", ")}], duaArah=${konsisten ? "konsisten" : "putus"}, size=${list.size}`,
          pesan: lulus ? "Lulus" : "Cek tautan next/prev dua arah, kasus head, dan pembaruan size.",
        };
      } catch (err) {
        return { nama: k.nama, lulus: false, harapan: `return=${k.hRet}`, aktual: "Error runtime", pesan: err instanceof Error ? err.message : "Gagal" };
      }
    });
  }

  // PK-03: Circular ArrayQueue enqueue() & dequeue()
  if (kode === "PK-03") {
    const mEnq = ekstrakBadanMethod(kodeJava, "enqueue");
    const mDeq = ekstrakBadanMethod(kodeJava, "dequeue");
    if (!mEnq || !mDeq) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "enqueue(Object x) dan dequeue()", aktual: "Method belum lengkap", pesan: "Tulis kedua method enqueue(Object x) dan dequeue()." }];
    }
    const fnEnq = kompilasiFungsiAman(mEnq.params, konversiJavaKeJs(mEnq.body, ["data", "front", "rear", "count"]), ["__buatStringBuilder"]);
    const fnDeq = kompilasiFungsiAman(mDeq.params, konversiJavaKeJs(mDeq.body, ["data", "front", "rear", "count"]), ["__buatStringBuilder"]);

    const buatQ = (kap: number) => ({ data: new Array(kap).fill(null), front: 0, rear: -1, count: 0 });
    const hasil: HasilKasusUjiKinerja[] = [];

    // Uji 1: kosong
    try {
      const q = buatQ(3);
      const r = fnDeq.call(q, buatHelperStringBuilder);
      const lulus = r === null && q.count === 0;
      hasil.push({ nama: "Uji 1 (kosong)", lulus, harapan: "return=null, count=0", aktual: `return=${r}, count=${q.count}`, pesan: lulus ? "Lulus" : "Saat count == 0, dequeue() harus kembalikan null." });
    } catch (e) {
      hasil.push({ nama: "Uji 1 (kosong)", lulus: false, harapan: "return=null", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    // Uji 2: normal FIFO
    try {
      const q = buatQ(4);
      fnEnq.call(q, buatHelperStringBuilder, "A");
      fnEnq.call(q, buatHelperStringBuilder, "B");
      fnEnq.call(q, buatHelperStringBuilder, "C");
      const out = fnDeq.call(q, buatHelperStringBuilder);
      const lulus = out === "A" && q.count === 2;
      hasil.push({ nama: "Uji 2 (normal)", lulus, harapan: "dequeue=A, count=2", aktual: `dequeue=${out}, count=${q.count}`, pesan: lulus ? "Lulus" : "Urutan FIFO belum cocok." });
    } catch (e) {
      hasil.push({ nama: "Uji 2 (normal)", lulus: false, harapan: "dequeue=A", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    // Uji 3: wraparound
    try {
      const q = buatQ(3);
      fnEnq.call(q, buatHelperStringBuilder, "1");
      fnEnq.call(q, buatHelperStringBuilder, "2");
      fnEnq.call(q, buatHelperStringBuilder, "3");
      fnDeq.call(q, buatHelperStringBuilder);
      fnDeq.call(q, buatHelperStringBuilder);
      const ok4 = fnEnq.call(q, buatHelperStringBuilder, "4");
      const ok5 = fnEnq.call(q, buatHelperStringBuilder, "5");
      const lulus = ok4 === true && ok5 === true && q.rear === 1 && q.count === 3 && q.data[0] === "4" && q.data[1] === "5";
      hasil.push({ nama: "Uji 3 (wraparound)", lulus, harapan: "rear=1, data[0]=4, data[1]=5, count=3", aktual: `rear=${q.rear}, data[0]=${q.data[0]}, data[1]=${q.data[1]}, count=${q.count}`, pesan: lulus ? "Lulus" : "Gunakan modulo % data.length supaya indeks memutar kembali ke 0." });
    } catch (e) {
      hasil.push({ nama: "Uji 3 (wraparound)", lulus: false, harapan: "wraparound sukses", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    // Uji 4: penuh
    try {
      const q = buatQ(2);
      fnEnq.call(q, buatHelperStringBuilder, "X");
      fnEnq.call(q, buatHelperStringBuilder, "Y");
      const ditolak = fnEnq.call(q, buatHelperStringBuilder, "Z");
      const lulus = ditolak === false && q.count === 2 && q.data[0] === "X";
      hasil.push({ nama: "Uji 4 (penuh)", lulus, harapan: "return=false, count=2", aktual: `return=${ditolak}, count=${q.count}`, pesan: lulus ? "Lulus" : "Saat penuh, enqueue harus return false tanpa menimpa data lama." });
    } catch (e) {
      hasil.push({ nama: "Uji 4 (penuh)", lulus: false, harapan: "return=false", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    return hasil;
  }

  // PK-04: PriorityQueueList.enqueue(Object inf, int prn)
  if (kode === "PK-04") {
    const m = ekstrakBadanMethod(kodeJava, "enqueue");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "public void enqueue(Object inf, int prn)", aktual: "Tidak ditemukan", pesan: "Tulis signature public void enqueue(Object inf, int prn)." }];
    }
    const fn = kompilasiFungsiAman(m.params, konversiJavaKeJs(m.body, ["head", "size"]), ["PQNode", "__buatStringBuilder"]);

    class PQNodeSim {
      inf: unknown;
      prn: number;
      next: PQNodeSim | null = null;
      constructor(inf: unknown, prn: number) {
        this.inf = inf;
        this.prn = prn;
      }
    }

    const baca = (pq: { head: PQNodeSim | null }) => {
      const out: string[] = [];
      let c = pq.head;
      let g = 0;
      while (c && g++ < 50) {
        out.push(`${c.inf}:${c.prn}`);
        c = c.next;
      }
      return out;
    };

    const pq = { head: null as PQNodeSim | null, size: 0 };
    const langkah = [
      { nama: "Uji 1 (kosong)", inf: "A", prn: 2, harapan: ["A:2"], size: 1 },
      { nama: "Uji 2 (prioritas_tertinggi)", inf: "B", prn: 1, harapan: ["B:1", "A:2"], size: 2 },
      { nama: "Uji 3 (prioritas_sama)", inf: "C", prn: 1, harapan: ["B:1", "C:1", "A:2"], size: 3 },
      { nama: "Uji 4 (prioritas_terendah)", inf: "D", prn: 5, harapan: ["B:1", "C:1", "A:2", "D:5"], size: 4 },
    ];

    return langkah.map((l) => {
      try {
        fn.call(pq, PQNodeSim, buatHelperStringBuilder, l.inf, l.prn);
        const akt = baca(pq);
        const lulus = JSON.stringify(akt) === JSON.stringify(l.harapan) && pq.size === l.size;
        return {
          nama: l.nama,
          lulus,
          harapan: `[${l.harapan.join(", ")}], size=${l.size}`,
          aktual: `[${akt.join(", ")}], size=${pq.size}`,
          pesan: lulus ? "Lulus" : "Cek perbandingan <= agar prioritas sama tetap menjaga urutan FIFO dan perbarui size.",
        };
      } catch (e) {
        return { nama: l.nama, lulus: false, harapan: `[${l.harapan.join(", ")}]`, aktual: "Error", pesan: e instanceof Error ? e.message : "Error" };
      }
    });
  }

  // PK-05: ArrayStack resizing() dan push(Object x)
  if (kode === "PK-05") {
    const mRes = ekstrakBadanMethod(kodeJava, "resizing");
    const mPush = ekstrakBadanMethod(kodeJava, "push");
    if (!mRes || !mPush) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "resizing() dan push(Object x)", aktual: "Method belum lengkap", pesan: "Tulis kedua method resizing() dan push(Object x)." }];
    }
    const fnRes = kompilasiFungsiAman(mRes.params, konversiJavaKeJs(mRes.body, ["data", "top"]), ["__buatStringBuilder"]);
    const fnPush = kompilasiFungsiAman(mPush.params, konversiJavaKeJs(mPush.body, ["data", "top"], ["resizing"]), ["__buatStringBuilder"]);

    const buatStack = (kap: number) => ({
      data: new Array(kap).fill(null),
      top: -1,
      resizing() {
        return fnRes.call(this, buatHelperStringBuilder);
      },
    });

    const hasil: HasilKasusUjiKinerja[] = [];
    const st = buatStack(2);

    try {
      fnPush.call(st, buatHelperStringBuilder, "A");
      fnPush.call(st, buatHelperStringBuilder, "B");
      const lulus1 = st.top === 1 && st.data.length === 2 && st.data[0] === "A" && st.data[1] === "B";
      hasil.push({ nama: "Uji 1 (normal)", lulus: lulus1, harapan: "top=1, length=2, [A, B]", aktual: `top=${st.top}, length=${st.data.length}`, pesan: lulus1 ? "Lulus" : "Cek penambahan top dan penyimpanan data[top]." });

      fnPush.call(st, buatHelperStringBuilder, "C");
      const lulus2 = st.top === 2 && st.data.length === 4 && st.data[0] === "A" && st.data[1] === "B" && st.data[2] === "C";
      hasil.push({ nama: "Uji 2 (penuh_resize)", lulus: lulus2, harapan: "top=2, length=4, [A, B, C]", aktual: `top=${st.top}, length=${st.data.length}, [${st.data.slice(0, 3).join(", ")}]`, pesan: lulus2 ? "Lulus" : "Saat penuh, gandakan ukuran array dan salin i <= top." });

      fnPush.call(st, buatHelperStringBuilder, "D");
      fnPush.call(st, buatHelperStringBuilder, "E");
      fnPush.call(st, buatHelperStringBuilder, "F");
      const lulus3 = st.top === 5 && st.data.length === 8 && st.data[5] === "F" && st.data[0] === "A";
      hasil.push({ nama: "Uji 3 (resize_berulang)", lulus: lulus3, harapan: "top=5, length=8, elemen A..F utuh", aktual: `top=${st.top}, length=${st.data.length}`, pesan: lulus3 ? "Lulus" : "Resize kedua belum mempertahankan seluruh elemen." });
    } catch (e) {
      hasil.push({ nama: "Eksekusi Stack", lulus: false, harapan: "Tanpa error runtime", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }
    return hasil;
  }

  // PK-06: evaluasiPostfix(String[] tokens)
  if (kode === "PK-06") {
    const m = ekstrakBadanMethod(kodeJava, "evaluasiPostfix");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "public int evaluasiPostfix(String[] tokens)", aktual: "Tidak ditemukan", pesan: "Tulis signature public int evaluasiPostfix(String[] tokens)." }];
    }
    const fn = kompilasiFungsiAman(m.params, konversiJavaKeJs(m.body, []), ["ArrayStack", "__buatStringBuilder"]);

    class ArrayStackSim {
      data: unknown[];
      top = -1;
      constructor(kap = 32) {
        this.data = new Array(kap).fill(null);
      }
      push(x: unknown) {
        this.data[++this.top] = x;
      }
      pop() {
        if (this.top < 0) return null;
        return this.data[this.top--];
      }
      isEmpty() {
        return this.top < 0;
      }
    }

    const kasus = [
      { nama: "Uji 1 (satu_operator)", tokens: ["9", "4", "-"], harapan: 5 },
      { nama: "Uji 2 (normal)", tokens: ["6", "2", "3", "+", "*", "4", "-"], harapan: 26 },
      { nama: "Uji 3 (hasil_negatif)", tokens: ["3", "8", "-", "2", "*"], harapan: -10 },
      { nama: "Uji 4 (pembagian)", tokens: ["20", "4", "/", "2", "+"], harapan: 7 },
    ];

    return kasus.map((k) => {
      try {
        const akt = fn.call({}, ArrayStackSim, buatHelperStringBuilder, k.tokens);
        const lulus = akt === k.harapan;
        return {
          nama: k.nama,
          lulus,
          harapan: String(k.harapan),
          aktual: String(akt),
          pesan: lulus ? "Lulus" : "Cek urutan op2 (pop pertama) dan op1 (pop kedua) untuk '-' dan '/'.",
        };
      } catch (e) {
        return { nama: k.nama, lulus: false, harapan: String(k.harapan), aktual: "Error", pesan: e instanceof Error ? e.message : "Error" };
      }
    });
  }

  // PK-07: BinarySearchTree deleteRec(TreeNode node, int key)
  if (kode === "PK-07") {
    const m = ekstrakBadanMethod(kodeJava, "deleteRec");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "private TreeNode deleteRec(TreeNode node, int key)", aktual: "Tidak ditemukan", pesan: "Tulis signature private TreeNode deleteRec(TreeNode node, int key)." }];
    }
    const fn = kompilasiFungsiAman(m.params, konversiJavaKeJs(m.body, ["root"], ["deleteRec"]), ["TreeNode", "__buatStringBuilder"]);

    class TreeNodeSim {
      key: number;
      left: TreeNodeSim | null = null;
      right: TreeNodeSim | null = null;
      constructor(key: number) {
        this.key = key;
      }
    }

    const insertBST = (r: TreeNodeSim | null, k: number): TreeNodeSim => {
      if (!r) return new TreeNodeSim(k);
      if (k < r.key) r.left = insertBST(r.left, k);
      else if (k > r.key) r.right = insertBST(r.right, k);
      return r;
    };

    const inorder = (r: TreeNodeSim | null, out: number[] = []): number[] => {
      if (!r || out.length > 50) return out;
      inorder(r.left, out);
      out.push(r.key);
      inorder(r.right, out);
      return out;
    };

    const bst = {
      root: null as TreeNodeSim | null,
      deleteRec(node: TreeNodeSim | null, key: number): TreeNodeSim | null {
        return fn.call(this, TreeNodeSim, buatHelperStringBuilder, node, key);
      },
    };
    for (const v of [50, 30, 70, 20, 40, 60, 80]) bst.root = insertBST(bst.root, v);

    const langkah = [
      { nama: "Uji 1 (daun)", hapus: 20, harapan: [30, 40, 50, 60, 70, 80] },
      { nama: "Uji 2 (satu_anak)", hapus: 30, harapan: [40, 50, 60, 70, 80] },
      { nama: "Uji 3 (dua_anak_root)", hapus: 50, harapan: [40, 60, 70, 80], rootHarapan: 60 },
      { nama: "Uji 4 (tidak_ditemukan)", hapus: 999, harapan: [40, 60, 70, 80] },
    ];

    return langkah.map((l) => {
      try {
        bst.root = bst.deleteRec(bst.root, l.hapus);
        const akt = inorder(bst.root);
        const rootOk = l.rootHarapan ? bst.root?.key === l.rootHarapan : true;
        const lulus = JSON.stringify(akt) === JSON.stringify(l.harapan) && rootOk;
        return {
          nama: l.nama,
          lulus,
          harapan: `Inorder=[${l.harapan.join(", ")}]${l.rootHarapan ? `, root=${l.rootHarapan}` : ""}`,
          aktual: `Inorder=[${akt.join(", ")}], root=${bst.root?.key ?? null}`,
          pesan: lulus ? "Lulus" : "Cek penghapusan 0, 1, dan 2 anak (inorder successor).",
        };
      } catch (e) {
        return { nama: l.nama, lulus: false, harapan: `[${l.harapan.join(", ")}]`, aktual: "Error", pesan: e instanceof Error ? e.message : "Error" };
      }
    });
  }

  // PK-08: AVLTree rotateRight(TreeNode y)
  if (kode === "PK-08") {
    const m = ekstrakBadanMethod(kodeJava, "rotateRight");
    if (!m) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "private TreeNode rotateRight(TreeNode y)", aktual: "Tidak ditemukan", pesan: "Tulis signature private TreeNode rotateRight(TreeNode y)." }];
    }
    const fn = kompilasiFungsiAman(m.params, konversiJavaKeJs(m.body, [], ["h"]), ["TreeNode", "__buatStringBuilder"]);

    class AVLNode {
      key: number;
      height = 1;
      left: AVLNode | null = null;
      right: AVLNode | null = null;
      constructor(key: number, height = 1) {
        this.key = key;
        this.height = height;
      }
    }

    const inorder = (r: AVLNode | null, out: number[] = []): number[] => {
      if (!r || out.length > 50) return out;
      inorder(r.left, out);
      out.push(r.key);
      inorder(r.right, out);
      return out;
    };

    const avlCtx = {
      h(n: AVLNode | null) {
        return n ? n.height : 0;
      },
    };

    const hasil: HasilKasusUjiKinerja[] = [];

    // Uji 1: [30, 20, 10]
    try {
      const y = new AVLNode(30, 3);
      const x = new AVLNode(20, 2);
      const t1 = new AVLNode(10, 1);
      y.left = x;
      x.left = t1;
      const rootBaru: AVLNode = fn.call(avlCtx, AVLNode, buatHelperStringBuilder, y);
      const lulus = rootBaru?.key === 20 && rootBaru.height === 2 && rootBaru.right?.key === 30 && rootBaru.right?.height === 1;
      hasil.push({
        nama: "Uji 1 (normal_di_root)",
        lulus,
        harapan: "root=20, height(20)=2, height(30)=1",
        aktual: `root=${rootBaru?.key}, height(root)=${rootBaru?.height}, height(30)=${rootBaru?.right?.height}`,
        pesan: lulus ? "Lulus" : "Perbarui height y dulu, baru height x, lalu kembalikan x.",
      });
    } catch (e) {
      hasil.push({ nama: "Uji 1 (normal_di_root)", lulus: false, harapan: "root=20", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    // Uji 2 & 3: dengan subtree tengah T2 = 25 & Inorder terjaga
    try {
      const y = new AVLNode(30, 3);
      const x = new AVLNode(20, 2);
      const t1 = new AVLNode(10, 1);
      const t2 = new AVLNode(25, 1);
      y.left = x;
      x.left = t1;
      x.right = t2;
      const sebelum = inorder(y);
      const rootBaru: AVLNode = fn.call(avlCtx, AVLNode, buatHelperStringBuilder, y);
      const sesudah = inorder(rootBaru);

      const lulus2 = rootBaru?.key === 20 && rootBaru.right?.key === 30 && rootBaru.right?.left?.key === 25;
      hasil.push({
        nama: "Uji 2 (dengan_subtree_tengah)",
        lulus: lulus2,
        harapan: "25 berpindah menjadi y.left (30.left)",
        aktual: `30.left=${rootBaru?.right?.left?.key ?? null}`,
        pesan: lulus2 ? "Lulus" : "Simpan T2 = x.right lalu pasang y.left = T2.",
      });

      const lulus3 = JSON.stringify(sebelum) === JSON.stringify(sesudah);
      hasil.push({
        nama: "Uji 3 (inorder_terjaga)",
        lulus: lulus3,
        harapan: `[${sebelum.join(", ")}]`,
        aktual: `[${sesudah.join(", ")}]`,
        pesan: lulus3 ? "Lulus" : "Urutan Inorder berubah setelah rotasi.",
      });
    } catch (e) {
      hasil.push({ nama: "Uji 2 (dengan_subtree_tengah)", lulus: false, harapan: "30.left=25", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
      hasil.push({ nama: "Uji 3 (inorder_terjaga)", lulus: false, harapan: "Inorder identik", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }

    return hasil;
  }

  // PK-09: GraphList addEdge & getOutDegree
  if (kode === "PK-09") {
    const mAdd = ekstrakBadanMethod(kodeJava, "addEdge");
    const mDeg = ekstrakBadanMethod(kodeJava, "getOutDegree");
    if (!mAdd || !mDeg) {
      return [{ nama: "Struktur Method", lulus: false, harapan: "addEdge(int u, int v) dan getOutDegree(int u)", aktual: "Method belum lengkap", pesan: "Tulis kedua method addEdge dan getOutDegree." }];
    }
    const fnAdd = kompilasiFungsiAman(mAdd.params, konversiJavaKeJs(mAdd.body, ["n", "adj", "directed"]), ["Node", "__buatStringBuilder"]);
    const fnDeg = kompilasiFungsiAman(mDeg.params, konversiJavaKeJs(mDeg.body, ["n", "adj", "directed"]), ["Node", "__buatStringBuilder"]);

    class NodeSim {
      data: unknown;
      constructor(data: unknown) {
        this.data = data;
      }
    }
    class SLLSim {
      items: unknown[] = [];
      get size() {
        return this.items.length;
      }
      addLast(n: NodeSim) {
        this.items.push(n.data);
      }
    }

    const buatG = (n: number, directed: boolean) => ({
      n,
      directed,
      adj: Array.from({ length: n }, () => new SLLSim()),
    });

    const hasil: HasilKasusUjiKinerja[] = [];

    try {
      const g1 = buatG(4, false);
      fnAdd.call(g1, NodeSim, buatHelperStringBuilder, 0, 1);
      const d0 = fnDeg.call(g1, NodeSim, buatHelperStringBuilder, 0);
      const d1 = fnDeg.call(g1, NodeSim, buatHelperStringBuilder, 1);
      const lulus1 = g1.adj[0].items.includes(1) && g1.adj[1].items.includes(0) && d0 === 1 && d1 === 1;
      hasil.push({ nama: "Uji 1 (undirected)", lulus: lulus1, harapan: "adj[0]=[1], adj[1]=[0], deg=1", aktual: `adj[0]=[${g1.adj[0].items}], adj[1]=[${g1.adj[1].items}], d0=${d0}, d1=${d1}`, pesan: lulus1 ? "Lulus" : "Pada graf tak berarah, tambahkan juga sisi balik u ke adj[v]." });

      const g2 = buatG(4, true);
      fnAdd.call(g2, NodeSim, buatHelperStringBuilder, 0, 1);
      const lulus2 = g2.adj[0].items.includes(1) && g2.adj[1].size === 0;
      hasil.push({ nama: "Uji 2 (directed)", lulus: lulus2, harapan: "adj[0]=[1], adj[1]=[]", aktual: `adj[0]=[${g2.adj[0].items}], adj[1]=[${g2.adj[1].items}]`, pesan: lulus2 ? "Lulus" : "Pada graf berarah, jangan tambahkan sisi balik." });

      const d3 = fnDeg.call(g1, NodeSim, buatHelperStringBuilder, 3);
      const lulus3 = d3 === 0;
      hasil.push({ nama: "Uji 3 (vertex_terisolasi)", lulus: lulus3, harapan: "getOutDegree(3)=0", aktual: `getOutDegree(3)=${d3}`, pesan: lulus3 ? "Lulus" : "Simpul tanpa sisi harus bernilai 0." });

      fnAdd.call(g1, NodeSim, buatHelperStringBuilder, -1, 5);
      const dBad = fnDeg.call(g1, NodeSim, buatHelperStringBuilder, 99);
      const lulus4 = dBad === 0;
      hasil.push({ nama: "Uji 4 (indeks_tidak_valid)", lulus: lulus4, harapan: "Tidak error, getOutDegree(99)=0", aktual: `getOutDegree(99)=${dBad}`, pesan: lulus4 ? "Lulus" : "Tambahkan cek batas 0 <= u < n." });
    } catch (e) {
      hasil.push({ nama: "Uji Validasi Graf", lulus: false, harapan: "Aman tanpa exception", aktual: "Error", pesan: e instanceof Error ? e.message : "Error" });
    }
    return hasil;
  }

  // PK-10: GraphMatrix bfs(int start)
  const m = ekstrakBadanMethod(kodeJava, "bfs");
  if (!m) {
    return [{ nama: "Struktur Method", lulus: false, harapan: "public String bfs(int start)", aktual: "Tidak ditemukan", pesan: "Tulis signature public String bfs(int start)." }];
  }
  const fn = kompilasiFungsiAman(m.params, konversiJavaKeJs(m.body, ["n", "adj"]), ["ArrayQueue", "__buatStringBuilder"]);

  class ArrayQueueSim {
    items: unknown[] = [];
    enqueue(x: unknown) {
      this.items.push(x);
    }
    dequeue() {
      return this.items.shift() ?? null;
    }
    isEmpty() {
      return this.items.length === 0;
    }
  }

  const buatMatriks = (n: number, edges: [number, number][], directed = false) => {
    const adj = Array.from({ length: n }, () => new Array(n).fill(0));
    for (const [u, v] of edges) {
      adj[u][v] = 1;
      if (!directed) adj[v][u] = 1;
    }
    return { n, adj };
  };

  const kasusBfs = [
    { nama: "Uji 1 (normal_terhubung)", g: buatMatriks(5, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]]), start: 0, harapan: "0 1 2 3 4" },
    { nama: "Uji 2 (ada_siklus)", g: buatMatriks(3, [[0, 1], [1, 2], [2, 0]]), start: 0, harapan: "0 1 2" },
    { nama: "Uji 3 (tidak_terhubung)", g: buatMatriks(4, [[0, 1], [2, 3]]), start: 0, harapan: "0 1" },
    { nama: "Uji 4 (directed)", g: buatMatriks(3, [[0, 2], [2, 1]], true), start: 0, harapan: "0 2 1" },
  ];

  return kasusBfs.map((k) => {
    try {
      const akt = String(fn.call(k.g, ArrayQueueSim, buatHelperStringBuilder, k.start) ?? "").trim();
      const lulus = akt === k.harapan;
      return {
        nama: k.nama,
        lulus,
        harapan: `"${k.harapan}"`,
        aktual: `"${akt}"`,
        pesan: lulus ? "Lulus" : "Pastikan visited[v] = true ditandai saat enqueue dan tetangga dicek 0..n-1.",
      };
    } catch (e) {
      return { nama: k.nama, lulus: false, harapan: `"${k.harapan}"`, aktual: "Error", pesan: e instanceof Error ? e.message : "Error" };
    }
  });
}

export function nilaiJawabanKinerjaJava(
  soal: SoalKinerja,
  kodeJava: string,
): HasilPenilaianEvaluasi {
  const bersih = kodeJava.trim();
  if (!bersih || bersih === soal.kodeAwal.trim()) {
    return {
      soalKode: soal.kode,
      skor: 1,
      skorMaks: soal.skorMaks,
      lulus: false,
      pesanUtama: "Tulis dulu implementasi method Java-mu sebelum menjalankan pengujian.",
      pembahasan: soal.pembahasan,
      hasilUji: [],
    };
  }

  const galatSintaks = validasiSintaksJavaDasar(bersih);
  if (galatSintaks.length > 0) {
    return {
      soalKode: soal.kode,
      skor: 1,
      skorMaks: soal.skorMaks,
      lulus: false,
      pesanUtama: `Ada ${galatSintaks.length} kesalahan sintaks Java yang bikin kode gagal dikompilasi.`,
      pembahasan: soal.pembahasan,
      galatSintaks,
      hasilUji: [],
    };
  }

  try {
    const hasilUji = jalankanPengujianKinerja(soal, bersih);
    const totalUji = hasilUji.length;
    const jumlahLulus = hasilUji.filter((u) => u.lulus).length;

    let skor = 1;
    if (totalUji > 0 && jumlahLulus === totalUji) {
      skor = 5;
    } else if (jumlahLulus >= totalUji - 1 && jumlahLulus > 0) {
      skor = 4;
    } else if (jumlahLulus >= Math.ceil(totalUji / 2) && jumlahLulus > 0) {
      skor = 3;
    } else if (jumlahLulus >= 1) {
      skor = 2;
    } else {
      skor = 1;
    }

    return {
      soalKode: soal.kode,
      skor,
      skorMaks: soal.skorMaks,
      lulus: jumlahLulus === totalUji && totalUji > 0,
      pesanUtama:
        skor === 5
          ? `Mantap! Semua ${totalUji} skenario uji lulus tanpa error.`
          : `Lulus ${jumlahLulus} dari ${totalUji} skenario uji (Skor ${skor}/5). Cek detail uji yang masih gagal di bawah.`,
      pembahasan: soal.pembahasan,
      hasilUji,
    };
  } catch (err) {
    return {
      soalKode: soal.kode,
      skor: 1,
      skorMaks: soal.skorMaks,
      lulus: false,
      pesanUtama:
        err instanceof Error
          ? `Kode gagal dijalankan: ${err.message}`
          : "Kode gagal dijalankan di sandbox Java.",
      pembahasan: soal.pembahasan,
      galatSintaks: [
        {
          baris: 1,
          pesan: err instanceof Error ? err.message : "Kesalahan kompilasi Java.",
        },
      ],
      hasilUji: [],
    };
  }
}

export function nilaiJawabanEvaluasi(
  soal: SoalEvaluasiLengkap,
  payload: Record<string, unknown>,
): HasilPenilaianEvaluasi {
  if (soal.kategori === "pilihan_ganda") {
    return nilaiJawabanPilihanGanda(soal, String(payload.pilihan || ""));
  }
  if (soal.kategori === "uraian") {
    return nilaiJawabanUraian(soal, payload);
  }
  return nilaiJawabanKinerjaJava(soal, String(payload.kodeJava || ""));
}
