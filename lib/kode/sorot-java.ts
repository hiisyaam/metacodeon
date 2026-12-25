/**
 * Tokenizer & pemformat kode Java / Pseudocode bergaya VS Code Dark+.
 * Semua warna token diuji kontras WCAG AA (>= 4.5:1) pada latar #1e1e1e.
 */

export type JenisTokenKode =
  | "keyword"
  | "control"
  | "type"
  | "method"
  | "literal"
  | "number"
  | "string"
  | "comment"
  | "annotation"
  | "operator"
  | "punctuation"
  | "identifier"
  | "plain";

export interface TokenKode {
  jenis: JenisTokenKode;
  teks: string;
}

const KATA_KUNCI_JAVA = new Set([
  "public",
  "private",
  "protected",
  "class",
  "interface",
  "extends",
  "implements",
  "static",
  "final",
  "abstract",
  "new",
  "package",
  "import",
  "instanceof",
  "synchronized",
  "throws",
]);

const KONTROL_JAVA = new Set([
  "if",
  "else",
  "for",
  "while",
  "do",
  "switch",
  "case",
  "default",
  "break",
  "continue",
  "return",
  "try",
  "catch",
  "finally",
  "throw",
]);

const TIPE_JAVA = new Set([
  "void",
  "int",
  "long",
  "short",
  "byte",
  "float",
  "double",
  "char",
  "boolean",
  "String",
  "Object",
  "Integer",
  "Double",
  "Boolean",
  "Node",
  "SinglyLinkedList",
  "DoublyLinkedList",
  "CircularLinkedList",
  "ArrayStack",
  "LinkedStack",
  "ArrayQueue",
  "LinkedQueue",
  "BinaryTree",
  "Graph",
  "System",
  "Math",
  "Arrays",
  "List",
  "ArrayList",
]);

const LITERAL_JAVA = new Set(["null", "true", "false", "this", "super"]);

const KONTROL_PSEUDOCODE = new Set([
  "JIKA",
  "MAKA",
  "SELAIN",
  "ITU",
  "SELAMA",
  "ULANGI",
  "KEMBALIKAN",
  "AKHIR",
  "IF",
  "THEN",
  "ELSE",
  "WHILE",
  "FOR",
  "RETURN",
  "END",
  "DO",
  "AND",
  "OR",
  "NOT",
  "DAN",
  "ATAU",
  "BUKAN",
]);

const KATA_KUNCI_PSEUDOCODE = new Set([
  "BUAT",
  "SET",
  "ATUR",
  "SIMPAN",
  "GESER",
  "TAMBAH",
  "KURANGI",
  "HAPUS",
  "CETAK",
  "MULAI",
  "SELESAI",
  "FUNGSI",
  "PROSEDUR",
  "NODE",
  "BARU",
]);

export function tokenisasiBarisKode(
  baris: string,
  bahasa: "java" | "pseudocode" = "java",
): TokenKode[] {
  const hasil: TokenKode[] = [];
  let i = 0;
  const n = baris.length;

  const tambah = (jenis: JenisTokenKode, teks: string) => {
    if (!teks) return;
    const terakhir = hasil[hasil.length - 1];
    if (terakhir && terakhir.jenis === jenis) {
      terakhir.teks += teks;
    } else {
      hasil.push({ jenis, teks });
    }
  };

  while (i < n) {
    const ch = baris[i];
    const next = baris[i + 1] ?? "";

    // Komentar satu baris //
    if (ch === "/" && next === "/") {
      tambah("comment", baris.slice(i));
      break;
    }

    // Komentar blok /* ... */
    if (ch === "/" && next === "*") {
      const akhir = baris.indexOf("*/", i + 2);
      if (akhir >= 0) {
        tambah("comment", baris.slice(i, akhir + 2));
        i = akhir + 2;
      } else {
        tambah("comment", baris.slice(i));
        break;
      }
      continue;
    }

    // String literal "..." atau char literal '...'
    if (ch === '"' || ch === "'") {
      const kutip = ch;
      let j = i + 1;
      while (j < n) {
        if (baris[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (baris[j] === kutip) {
          j += 1;
          break;
        }
        j += 1;
      }
      tambah("string", baris.slice(i, j));
      i = j;
      continue;
    }

    // Anotasi @Override dsb.
    if (ch === "@" && /[A-Za-z_]/.test(next)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(baris[j])) j++;
      tambah("annotation", baris.slice(i, j));
      i = j;
      continue;
    }

    // Angka
    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(baris[i - 1]))) {
      let j = i;
      while (j < n && /[0-9._]/.test(baris[j])) j++;
      tambah("number", baris.slice(i, j));
      i = j;
      continue;
    }

    // Identifier / keyword / method / type
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(baris[j])) j++;
      const kata = baris.slice(i, j);

      // Cek apakah diikuti '(' (dengan spasi opsional) -> method
      let k = j;
      while (k < n && baris[k] === " ") k++;
      const adalahPanggilan = baris[k] === "(";

      if (bahasa === "pseudocode") {
        if (KONTROL_PSEUDOCODE.has(kata)) {
          tambah("control", kata);
        } else if (KATA_KUNCI_PSEUDOCODE.has(kata)) {
          tambah("keyword", kata);
        } else if (LITERAL_JAVA.has(kata)) {
          tambah("literal", kata);
        } else if (adalahPanggilan) {
          tambah("method", kata);
        } else if (TIPE_JAVA.has(kata)) {
          tambah("type", kata);
        } else {
          tambah("identifier", kata);
        }
      } else {
        if (KONTROL_JAVA.has(kata)) {
          tambah("control", kata);
        } else if (KATA_KUNCI_JAVA.has(kata)) {
          tambah("keyword", kata);
        } else if (LITERAL_JAVA.has(kata)) {
          tambah("literal", kata);
        } else if (TIPE_JAVA.has(kata)) {
          tambah("type", kata);
        } else if (adalahPanggilan) {
          tambah("method", kata);
        } else if (/^[A-Z][A-Za-z0-9_]*$/.test(kata) && kata.length > 1) {
          tambah("type", kata);
        } else {
          tambah("identifier", kata);
        }
      }

      i = j;
      continue;
    }

    // Operator multi-karakter & tunggal
    if (/[=<>!+\-*/%&|^~?:]/.test(ch)) {
      let j = i + 1;
      if (
        j < n &&
        ["==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "->", "<-"].includes(
          ch + baris[j],
        )
      ) {
        j += 1;
      }
      tambah("operator", baris.slice(i, j));
      i = j;
      continue;
    }

    // Tanda baca & kurung
    if (/[{}()[\];,.]/.test(ch)) {
      tambah("punctuation", ch);
      i += 1;
      continue;
    }

    // Spasi dan karakter lain
    tambah("plain", ch);
    i += 1;
  }

  return hasil;
}

/** Kelas warna VS Code Dark+ (semua terverifikasi WCAG AA pada #1e1e1e) */
export const WARNA_TOKEN_VSCODE: Record<JenisTokenKode, string> = {
  keyword: "text-[#569cd6]",
  control: "text-[#c586c0]",
  type: "text-[#4ec9b0]",
  method: "text-[#dcdcaa]",
  literal: "text-[#569cd6]",
  number: "text-[#b5cea8]",
  string: "text-[#ce9178]",
  comment: "text-[#7ec699] italic",
  annotation: "text-[#dcdcaa]",
  operator: "text-[#d4d4d4]",
  punctuation: "text-[#d4d4d4]",
  identifier: "text-[#9cdcfe]",
  plain: "text-[#d4d4d4]",
};

/**
 * Memecah kode Java satu-baris atau padat (mis. `class Node { Object data; Node next; }`)
 * menjadi multi-baris rapi di luar string, komentar, dan header `for (...)`.
 */
function pecahBlokJavaPadat(kode: string): string {
  let hasil = "";
  let dalamString: string | null = null;
  let dalamKomentarBaris = false;
  let dalamKomentarBlok = false;
  let kedalamanKurung = 0;

  for (let i = 0; i < kode.length; i++) {
    const ch = kode[i];
    const next = kode[i + 1] ?? "";

    if (dalamKomentarBaris) {
      hasil += ch;
      if (ch === "\n") dalamKomentarBaris = false;
      continue;
    }

    if (dalamKomentarBlok) {
      hasil += ch;
      if (ch === "*" && next === "/") {
        hasil += "/";
        i++;
        dalamKomentarBlok = false;
      }
      continue;
    }

    if (dalamString) {
      hasil += ch;
      if (ch === "\\" && i + 1 < kode.length) {
        hasil += next;
        i++;
        continue;
      }
      if (ch === dalamString) dalamString = null;
      continue;
    }

    if (ch === "/" && next === "/") {
      dalamKomentarBaris = true;
      hasil += "//";
      i++;
      continue;
    }

    if (ch === "/" && next === "*") {
      dalamKomentarBlok = true;
      hasil += "/*";
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      dalamString = ch;
      hasil += ch;
      continue;
    }

    if (ch === "(") {
      kedalamanKurung++;
      hasil += ch;
      continue;
    }

    if (ch === ")") {
      kedalamanKurung = Math.max(0, kedalamanKurung - 1);
      hasil += ch;
      continue;
    }

    if (kedalamanKurung === 0 && ch === "{") {
      hasil += "{\n";
      continue;
    }

    if (kedalamanKurung === 0 && ch === ";") {
      // Jangan pisahkan komentar sebaris di belakang titik koma
      const sisa = kode.slice(i + 1);
      if (/^[ \t]*\/\//.test(sisa)) {
        hasil += ";";
      } else {
        hasil += ";\n";
      }
      continue;
    }

    if (kedalamanKurung === 0 && ch === "}") {
      const sisaTrim = kode.slice(i + 1).trimStart();
      const lanjutElseAtauTutup =
        sisaTrim.startsWith("else") ||
        sisaTrim.startsWith("catch") ||
        sisaTrim.startsWith("finally") ||
        sisaTrim.startsWith(";") ||
        sisaTrim.startsWith(",");
      hasil += lanjutElseAtauTutup ? "\n} " : "\n}\n";
      continue;
    }

    hasil += ch;
  }

  return hasil;
}

/**
 * Merapikan indentasi kode Java secara deterministik (4 spasi per blok kurung kurawal)
 * tanpa merusak komentar, string literal, atau isi ekspresi.
 */
export function rapikanIndentasiKode(
  kode: string,
  bahasa: "java" | "pseudocode" = "java",
  indentDasar = 0,
): string {
  const normal = kode.replace(/\r\n/g, "\n").replace(/\t/g, "    ");
  if (bahasa === "pseudocode") {
    return normal
      .split("\n")
      .map((b) => b.trimEnd())
      .join("\n")
      .trim();
  }

  // Jika kode berisi pernyataan padat dalam satu baris (mis. `{ a; b; }` atau `} class`), pecah dulu
  const perluPecah =
    /\{[^\n}]*;[^\n]*\}/.test(normal) || /\}[ \t]+(?:class|public|private|protected)\b/.test(normal);
  const sumber = perluPecah ? pecahBlokJavaPadat(normal) : normal;

  const barisList = sumber.split("\n");
  const hasil: string[] = [];
  let tingkat = Math.max(0, indentDasar);

  const hitungKurungBersih = (teks: string) => {
    let buka = 0;
    let tutup = 0;
    let dalamString: string | null = null;
    for (let i = 0; i < teks.length; i++) {
      const ch = teks[i];
      const next = teks[i + 1];
      if (!dalamString && ch === "/" && next === "/") break;
      if (dalamString) {
        if (ch === "\\" && i + 1 < teks.length) {
          i++;
          continue;
        }
        if (ch === dalamString) dalamString = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        dalamString = ch;
        continue;
      }
      if (ch === "{") buka++;
      if (ch === "}") tutup++;
    }
    return { buka, tutup };
  };

  for (const mentah of barisList) {
    const bersih = mentah.trim();
    if (!bersih) {
      if (hasil.length > 0 && hasil[hasil.length - 1] !== "") {
        hasil.push("");
      }
      continue;
    }

    // Sisipkan baris kosong sebelum deklarasi class baru di tingkat dasar agar lega dibaca
    if (
      hasil.length > 0 &&
      tingkat === indentDasar &&
      /^(?:public\s+|private\s+|protected\s+)?class\b/.test(bersih) &&
      hasil[hasil.length - 1] !== ""
    ) {
      hasil.push("");
    }

    const kurungTutupAwal = bersih.match(/^}+/)?.[0].length ?? 0;
    const tingkatBaris = Math.max(indentDasar, tingkat - kurungTutupAwal);
    hasil.push(`${"    ".repeat(tingkatBaris)}${bersih}`);

    const { buka, tutup } = hitungKurungBersih(bersih);
    const tutupSetelahAwal = Math.max(0, tutup - kurungTutupAwal);
    tingkat = Math.max(indentDasar, tingkatBaris + buka - tutupSetelahAwal);
  }

  while (hasil.length > 0 && hasil[hasil.length - 1] === "") {
    hasil.pop();
  }

  return hasil.join("\n");
}

/** Menghapus indentasi umum berlebih sambil mempertahankan indentasi relatif */
export function buangIndentasiUmum(kode: string): string {
  const normal = kode.replace(/\r\n/g, "\n").replace(/\t/g, "    ");
  const baris = normal.split("\n");
  while (baris.length > 0 && baris[0].trim() === "") baris.shift();
  while (baris.length > 0 && baris[baris.length - 1].trim() === "") baris.pop();

  const minIndent = baris
    .filter((b) => b.trim().length > 0)
    .reduce((min, b) => {
      const spasi = b.match(/^ */)?.[0].length ?? 0;
      return Math.min(min, spasi);
    }, Infinity);

  if (!Number.isFinite(minIndent) || minIndent === 0) {
    return baris.map((b) => b.trimEnd()).join("\n");
  }
  return baris.map((b) => b.slice(minIndent).trimEnd()).join("\n");
}
