/**
 * Pelaksana dan Penguji Kode Java Terpadu untuk Seluruh 17 Topik Uji Akhir.
 * Melakukan validasi sintaks Java (I9) dan mengeksekusi logika method mahasiswa
 * di sandbox JS terhadap kasus uji nyata (I7, I10) tanpa pencocokan teks solusi.
 */

import type { DataUjiAkhirTopik } from "@/lib/konten/jalur-topik-tipe";
import {
  periksaSintaksJava,
  rakitKodeMahasiswa,
  type BedaFieldUji,
  type GalatKompilasiJava,
} from "./pelaksana-java";

export interface HasilUjiTopikSatu {
  nama: string;
  tag: string;
  ringkasanInput: string;
  status: "lulus" | "gagal";
  beda?: BedaFieldUji[];
  pesan?: string;
}

export interface HasilEksekusiUjiAkhir {
  status: "berhasil" | "gagal_kompilasi" | "gagal_uji" | "galat_runtime" | "batas_waktu";
  lulus: boolean;
  galatKompilasi: GalatKompilasiJava[];
  uji: HasilUjiTopikSatu[];
  outputProgram: string;
  waktuMs: number;
  indikatorGagal?: "I9" | "I10";
}

function terjemahkanJavaKeJsUmum(kodeMethod: string): {
  badanJs: string;
  namaParameter: string[];
} {
  const cocokSig = kodeMethod.match(
    /(?:public|private|protected)?\s*(?:static\s+)?[\w<>\[\]]+\s+\w+\s*\(([^)]*)\)\s*\{([\s\S]*)\}\s*$/,
  );

  let parameterMentah = "";
  let isi = kodeMethod;
  if (cocokSig) {
    parameterMentah = cocokSig[1].trim();
    isi = cocokSig[2];
  }

  const namaParameter = parameterMentah
    ? parameterMentah
        .split(",")
        .map((p) => p.trim().split(/\s+/).pop() || "")
        .filter(Boolean)
    : [];

  let js = isi
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "");

  const polaTerlarang =
    /\b(process|global|globalThis|window|document|fetch|eval|Function|require|import|constructor|__proto__|prototype)\b/;
  if (polaTerlarang.test(js)) {
    throw new Error("Sintaks di luar cakupan Java struktur data tidak diizinkan.");
  }

  // Konversi helper Java umum ke JS
  js = js.replace(/System\.out\.println\s*\(/g, "__cetak(");
  js = js.replace(/System\.out\.print\s*\(/g, "__cetak(");
  js = js.replace(/Integer\.parseInt\s*\(/g, "parseInt(");
  js = js.replace(/(\w+)\.equals\s*\(([^)]+)\)/g, "($1 === $2)");

  // Konversi deklarasi array Java: int[] x = new int[N]; -> let x = new Array(N).fill(0);
  js = js.replace(
    /\b(int|double|long)\[\]\s+(\w+)\s*=\s*new\s+(?:int|double|long)\[([^\]]+)\]\s*;/g,
    "let $2 = new Array($3).fill(0);",
  );
  js = js.replace(
    /\bboolean\[\]\s+(\w+)\s*=\s*new\s+boolean\[([^\]]+)\]\s*;/g,
    "let $1 = new Array($2).fill(false);",
  );
  js = js.replace(
    /\bObject\[\]\s+(\w+)\s*=\s*new\s+Object\[([^\]]+)\]\s*;/g,
    "let $1 = new Array($2).fill(null);",
  );

  // Deklarasi multi variabel tipe primitif: int front = 0, rear = 0, idx = 0;
  js = js.replace(
    /\b(int|long|double|boolean|String|Object|Node|Node2P|PQNode|TreeNode|AvlNode)\s+([^;]+);/g,
    "let $2;",
  );

  // Deklarasi di dalam for (int i = 0; ...)
  js = js.replace(/\bfor\s*\(\s*int\s+/g, "for (let ");

  // Konstruktor node Java -> helper factory
  js = js.replace(/\bnew\s+Node2P\s*\(/g, "__buatNode2P(");
  js = js.replace(/\bnew\s+PQNode\s*\(/g, "__buatPQNode(");
  js = js.replace(/\bnew\s+TreeNode\s*\(/g, "__buatTreeNode(");
  js = js.replace(/\bnew\s+AvlNode\s*\(/g, "__buatAvlNode(");
  js = js.replace(/\bnew\s+Node\s*\(/g, "__buatNode(");

  // Pembagian bulat Java pada ekspresi indeks (i - 1) / 2
  js = js.replace(/\(([^()]+)\)\s*\/\s*2\b/g, "Math.trunc(($1) / 2)");

  // Proteksi loop tak berhingga
  js = js.replace(/(while\s*\([^)]*\)\s*\{)/g, "$1 __cekLangkah(); ");
  js = js.replace(/(for\s*\([^)]*\)\s*\{)/g, "$1 __cekLangkah(); ");

  return { badanJs: js, namaParameter };
}

function periksaSintaksKetatTambahan(
  kodeMethod: string,
  tipeSandbox: DataUjiAkhirTopik["evaluasiKodeSandbox"],
): GalatKompilasiJava[] {
  const galat = periksaSintaksJava(kodeMethod);
  // Pada DLL, field .prev justru sah, jadi hapus false-positive aturan SLL
  if (tipeSandbox === "dll") {
    return galat.filter((g) => !g.pesan.includes("variable prev"));
  }
  return galat;
}

export function jalankanUjiJavaTopik(
  ujiAkhir: DataUjiAkhirTopik,
  isian?: Record<string, string>,
  kodeEdit?: string,
): HasilEksekusiUjiAkhir {
  const waktuMulai = Date.now();
  const kodeSumber = rakitKodeMahasiswa(
    ujiAkhir.templateKodeJava,
    ujiAkhir.modeKode,
    isian,
    kodeEdit,
  );

  // Cek apakah masih ada isian kosong yang belum diisi
  if (ujiAkhir.modeKode === "isian") {
    const kunciIsian = Object.keys(ujiAkhir.isianJava || {});
    for (const k of kunciIsian) {
      if (!isian || !(isian[k] ?? "").trim()) {
        return {
          status: "gagal_kompilasi",
          lulus: false,
          galatKompilasi: [
            {
              baris: 1,
              kolom: 1,
              pesan: `Bagian isian #${k} masih kosong. Lengkapi semua bagian kode terlebih dulu.`,
            },
          ],
          uji: [],
          outputProgram: "",
          waktuMs: Math.max(8, Date.now() - waktuMulai),
          indikatorGagal: "I9",
        };
      }
    }
  }

  const galatSintaks = periksaSintaksKetatTambahan(
    kodeSumber,
    ujiAkhir.evaluasiKodeSandbox,
  );
  if (galatSintaks.length > 0) {
    return {
      status: "gagal_kompilasi",
      lulus: false,
      galatKompilasi: galatSintaks,
      uji: [],
      outputProgram: "",
      waktuMs: Math.max(10, Date.now() - waktuMulai),
      indikatorGagal: "I9",
    };
  }

  let badanJs = "";
  let namaParameter: string[] = [];
  try {
    const hasilTerjemah = terjemahkanJavaKeJsUmum(kodeSumber);
    badanJs = hasilTerjemah.badanJs;
    namaParameter = hasilTerjemah.namaParameter;
  } catch (err) {
    return {
      status: "gagal_kompilasi",
      lulus: false,
      galatKompilasi: [
        {
          baris: 1,
          kolom: 1,
          pesan: err instanceof Error ? err.message : "Sintaks tidak valid.",
        },
      ],
      uji: [],
      outputProgram: "",
      waktuMs: Math.max(10, Date.now() - waktuMulai),
      indikatorGagal: "I9",
    };
  }

  const hasilDaftar: HasilUjiTopikSatu[] = [];
  let outputPertama = "";
  let adaTimeout = false;

  for (let idx = 0; idx < ujiAkhir.kasusUjiJava.length; idx++) {
    const kasus = ujiAkhir.kasusUjiJava[idx];
    const bufferCetak: string[] = [];
    let langkah = 0;
    const __cekLangkah = () => {
      langkah += 1;
      if (langkah > 3000) throw new Error("BATAS_WAKTU_LOOP");
    };
    const __cetak = (v: unknown) => {
      bufferCetak.push(String(v));
    };
    const __buatNode = (data: unknown) => ({ data, next: null });
    const __buatNode2P = (data: unknown) => ({ data, next: null, prev: null });
    const __buatPQNode = (inf: unknown, prn: number) => ({ inf, prn, next: null });
    const __buatTreeNode = (key: number) => ({ key, left: null, right: null });
    const __buatAvlNode = (key: number) => ({ key, height: 1, left: null, right: null });

    const beda: BedaFieldUji[] = [];
    const args = kasus.argumenEksekusi;
    const diharapkan = kasus.hasilDiharapkan as Record<string, unknown>;

    try {
      const jenis = ujiAkhir.evaluasiKodeSandbox;

      if (jenis === "sll") {
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const nodes = awal.map((d) => ({ data: d, next: null as unknown }));
        for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
        const ctx = {
          head: nodes[0] ?? null,
          tail: nodes[nodes.length - 1] ?? null,
          size: nodes.length,
        };
        const fn = new Function(
          "__ctx",
          "__buatNode",
          "__cetak",
          "__cekLangkah",
          `let head=__ctx.head, tail=__ctx.tail, size=__ctx.size;
           const isEmpty = () => head === null;
           const __run = () => { ${badanJs} };
           const __ret = __run();
           __ctx.head=head; __ctx.tail=tail; __ctx.size=size;
           return __ret;`,
        );
        const ret = fn(ctx, __buatNode, __cetak, __cekLangkah) as { data?: unknown } | null;
        const sisa: unknown[] = [];
        let cur = ctx.head as { data: unknown; next: unknown } | null;
        const seen = new Set();
        while (cur && !seen.has(cur) && sisa.length < 30) {
          seen.add(cur);
          sisa.push(cur.data);
          cur = cur.next as { data: unknown; next: unknown } | null;
        }
        const expEl = diharapkan.elemen as unknown[];
        if (JSON.stringify(sisa) !== JSON.stringify(expEl)) {
          beda.push({ field: "elemen", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(sisa) });
        }
        if ((ret ? ret.data : null) !== diharapkan.returnVal) {
          beda.push({ field: "return", diharapkan: String(diharapkan.returnVal), hasil: String(ret ? ret.data : null) });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "dll") {
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const nodes = awal.map((d) => ({ data: d, next: null as unknown, prev: null as unknown }));
        for (let i = 0; i < nodes.length - 1; i++) {
          nodes[i].next = nodes[i + 1];
          nodes[i + 1].prev = nodes[i];
        }
        const ctx = {
          head: nodes[0] ?? null,
          tail: nodes[nodes.length - 1] ?? null,
          size: nodes.length,
        };
        const fn = new Function(
          "__ctx",
          "__buatNode2P",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let head=__ctx.head, tail=__ctx.tail, size=__ctx.size;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.head=head; __ctx.tail=tail; __ctx.size=size;`,
        );
        fn(ctx, __buatNode2P, __cetak, __cekLangkah, __buatNode2P(args.nilaiBaru));
        const maju: unknown[] = [];
        let cur = ctx.head as { data: unknown; next: unknown; prev: unknown } | null;
        let prevNode: unknown = null;
        let konsistenPrev = true;
        const seen = new Set();
        while (cur && !seen.has(cur) && maju.length < 30) {
          seen.add(cur);
          if (cur.prev !== prevNode) konsistenPrev = false;
          maju.push(cur.data);
          prevNode = cur;
          cur = cur.next as { data: unknown; next: unknown; prev: unknown } | null;
        }
        const expEl = diharapkan.elemen as unknown[];
        if (JSON.stringify(maju) !== JSON.stringify(expEl)) {
          beda.push({ field: "elemen", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(maju) });
        }
        if (!konsistenPrev) {
          beda.push({ field: "prev", diharapkan: "Tautan dua arah konsisten", hasil: "Ada pointer prev yang tidak sinkron" });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "cll") {
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const nodes = awal.map((d) => ({ data: d, next: null as unknown }));
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].next = nodes[(i + 1) % nodes.length];
        }
        const ctx = {
          head: nodes[0] ?? null,
          tail: nodes[nodes.length - 1] ?? null,
          size: nodes.length,
        };
        const fn = new Function(
          "__ctx",
          "__buatNode",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let head=__ctx.head, tail=__ctx.tail, size=__ctx.size;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.head=head; __ctx.tail=tail; __ctx.size=size;`,
        );
        fn(ctx, __buatNode, __cetak, __cekLangkah, __buatNode(args.nilaiBaru));
        const urutan: unknown[] = [];
        let cur = ctx.head as { data: unknown; next: unknown } | null;
        if (cur) {
          let steps = 0;
          do {
            urutan.push(cur.data);
            cur = cur.next as { data: unknown; next: unknown } | null;
            steps++;
          } while (cur && cur !== ctx.head && steps < 30);
        }
        const tailNext = (ctx.tail as { next?: unknown } | null)?.next;
        const expEl = diharapkan.elemen as unknown[];
        if (JSON.stringify(urutan) !== JSON.stringify(expEl)) {
          beda.push({ field: "elemen", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(urutan) });
        }
        if (tailNext !== ctx.head) {
          beda.push({ field: "tail.next", diharapkan: "Kembali menunjuk head", hasil: "Tidak melingkar ke head" });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "queue") {
        const kap = Number(args.kapasitas ?? 5);
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const data: (string | number | null)[] = new Array(kap).fill(null);
        const frontAwal = Number(args.frontAwal ?? 0);
        for (let i = 0; i < awal.length; i++) {
          data[(frontAwal + i) % kap] = awal[i];
        }
        const rearAwal =
          args.rearAwal !== undefined
            ? Number(args.rearAwal)
            : awal.length === 0
              ? kap - 1
              : (frontAwal + awal.length - 1) % kap;
        const ctx = { data, front: frontAwal, rear: rearAwal, size: awal.length };
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let data=__ctx.data, front=__ctx.front, rear=__ctx.rear, size=__ctx.size;
           const isFull = () => size === data.length;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.data=data; __ctx.front=front; __ctx.rear=rear; __ctx.size=size;`,
        );
        fn(ctx, __cetak, __cekLangkah, args.nilaiBaru);
        if (diharapkan.rear !== undefined && ctx.rear !== diharapkan.rear) {
          beda.push({ field: "rear", diharapkan: Number(diharapkan.rear), hasil: ctx.rear });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "pq") {
        const awal = (args.elemenAwal as { data: string; prn: number }[]) || [];
        const nodes = awal.map((x) => ({ inf: x.data, prn: x.prn, next: null as unknown }));
        for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
        const ctx = { head: nodes[0] ?? null, size: nodes.length };
        const fn = new Function(
          "__ctx",
          "__buatPQNode",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let head=__ctx.head, size=__ctx.size;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.head=head; __ctx.size=size;`,
        );
        fn(ctx, __buatPQNode, __cetak, __cekLangkah, args.nilaiBaru, Number(args.prnBaru));
        const urutan: unknown[] = [];
        let cur = ctx.head as { inf: unknown; next: unknown } | null;
        const seen = new Set();
        while (cur && !seen.has(cur) && urutan.length < 30) {
          seen.add(cur);
          urutan.push(cur.inf);
          cur = cur.next as { inf: unknown; next: unknown } | null;
        }
        const expEl = diharapkan.elemen as unknown[];
        if (JSON.stringify(urutan) !== JSON.stringify(expEl)) {
          beda.push({ field: "urutan", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(urutan) });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "stack-array") {
        const kap = Number(args.kapasitas ?? 5);
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const data: (string | number | null)[] = Array.from({ length: kap }, (_, i) =>
          i < awal.length ? awal[i] : null,
        );
        const ctx = { data, top: awal.length - 1 };
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let data=__ctx.data, top=__ctx.top;
           const isFull = () => top === data.length - 1;
           const isEmpty = () => top === -1;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.data=data; __ctx.top=top;`,
        );
        fn(ctx, __cetak, __cekLangkah, args.nilaiBaru);
        const isiAktif = ctx.data.slice(0, Math.max(0, ctx.top + 1));
        const expEl = diharapkan.elemen as unknown[];
        if (ctx.top !== diharapkan.top) {
          beda.push({ field: "top", diharapkan: Number(diharapkan.top), hasil: ctx.top });
        }
        if (JSON.stringify(isiAktif) !== JSON.stringify(expEl)) {
          beda.push({ field: "data", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(isiAktif) });
        }
      } else if (jenis === "stack-list") {
        const awal = (args.elemenAwal as (string | number)[]) || [];
        const nodes = awal.map((d) => ({ data: d, next: null as unknown }));
        for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
        const ctx = { top: nodes[0] ?? null, size: nodes.length };
        const fn = new Function(
          "__ctx",
          "__buatNode",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let top=__ctx.top, size=__ctx.size;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.top=top; __ctx.size=size;`,
        );
        fn(ctx, __buatNode, __cetak, __cekLangkah, args.nilaiBaru);
        const isi: unknown[] = [];
        let cur = ctx.top as { data: unknown; next: unknown } | null;
        const seen = new Set();
        while (cur && !seen.has(cur) && isi.length < 30) {
          seen.add(cur);
          isi.push(cur.data);
          cur = cur.next as { data: unknown; next: unknown } | null;
        }
        const expEl = diharapkan.elemen as unknown[];
        if (JSON.stringify(isi) !== JSON.stringify(expEl)) {
          beda.push({ field: "stack", diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(isi) });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "postfix") {
        const fn = new Function(
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `const __run = () => { ${badanJs} }; return __run();`,
        );
        const hasilAngka = fn(__cetak, __cekLangkah, args.token);
        if (Number(hasilAngka) !== Number(kasus.hasilDiharapkan)) {
          beda.push({
            field: "hasil",
            diharapkan: Number(kasus.hasilDiharapkan),
            hasil: Number(hasilAngka),
          });
        }
      } else if (jenis === "binary-tree") {
        const arr = (args.elemenAwal as number[]) || [];
        const buildTree = (i: number): { key: number; left: unknown; right: unknown } | null => {
          if (i >= arr.length || arr[i] === null || arr[i] === undefined) return null;
          return { key: arr[i], left: buildTree(2 * i + 1), right: buildTree(2 * i + 2) };
        };
        const root = buildTree(0);
        const fn = new Function(
          "__cetak",
          "__cekLangkah",
          `function preorder(${namaParameter[0] || "node"}) { __cekLangkah(); ${badanJs} }
           return preorder;`,
        );
        const preorderFn = fn(__cetak, __cekLangkah);
        preorderFn(root);
        const aktual = bufferCetak.map((x) => Number(x.trim())).filter((n) => !Number.isNaN(n));
        const exp = kasus.hasilDiharapkan as number[];
        if (JSON.stringify(aktual) !== JSON.stringify(exp)) {
          beda.push({ field: "urutan", diharapkan: JSON.stringify(exp), hasil: JSON.stringify(aktual) });
        }
      } else if (jenis === "tree-array") {
        const awal = (args.elemenAwal as number[]) || [];
        const arr = new Array(10).fill(0);
        awal.forEach((v, i) => (arr[i] = v));
        const ctx = { arr, size: awal.length };
        const namaVar = args.mode === "heap" ? "heap" : "tree";
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let ${namaVar} = __ctx.arr; let size = __ctx.size;
           const __run = () => { ${badanJs} };
           __run();
           __ctx.arr = ${namaVar}; __ctx.size = size;`,
        );
        fn(ctx, __cetak, __cekLangkah, Number(args.nilaiBaru));
        const aktif = ctx.arr.slice(0, ctx.size);
        const expEl = diharapkan.elemen as number[];
        if (JSON.stringify(aktif) !== JSON.stringify(expEl)) {
          beda.push({ field: namaVar, diharapkan: JSON.stringify(expEl), hasil: JSON.stringify(aktif) });
        }
        if (ctx.size !== diharapkan.size) {
          beda.push({ field: "size", diharapkan: Number(diharapkan.size), hasil: ctx.size });
        }
      } else if (jenis === "bst") {
        const awal = (args.elemenAwal as number[]) || [];
        const insertRef = (r: { key: number; left: unknown; right: unknown } | null, k: number): { key: number; left: unknown; right: unknown } => {
          if (!r) return { key: k, left: null, right: null };
          if (k < r.key) r.left = insertRef(r.left as typeof r, k);
          else if (k > r.key) r.right = insertRef(r.right as typeof r, k);
          return r;
        };
        let root: { key: number; left: unknown; right: unknown } | null = null;
        for (const v of awal) root = insertRef(root, v);

        const fn = new Function(
          "__buatTreeNode",
          "__cetak",
          "__cekLangkah",
          `function insert(${namaParameter.join(", ") || "root, key"}) { __cekLangkah(); ${badanJs} }
           return insert;`,
        );
        const insertFn = fn(__buatTreeNode, __cetak, __cekLangkah);
        const rootBaru = insertFn(root, Number(args.nilaiBaru));
        const inorder: number[] = [];
        const jalan = (n: { key: number; left: unknown; right: unknown } | null) => {
          if (!n || inorder.length > 40) return;
          jalan(n.left as typeof n);
          inorder.push(n.key);
          jalan(n.right as typeof n);
        };
        jalan(rootBaru);
        const exp = kasus.hasilDiharapkan as number[];
        if (JSON.stringify(inorder) !== JSON.stringify(exp)) {
          beda.push({ field: "inorder_bst", diharapkan: JSON.stringify(exp), hasil: JSON.stringify(inorder) });
        }
      } else if (jenis === "avl") {
        const nodeUji = args.isNull
          ? null
          : {
              key: 30,
              height: Math.max(Number(args.tKiri), Number(args.tKanan)) + 1,
              left: Number(args.tKiri) > 0 ? { key: 20, height: Number(args.tKiri), left: null, right: null } : null,
              right: Number(args.tKanan) > 0 ? { key: 40, height: Number(args.tKanan), left: null, right: null } : null,
            };
        const fn = new Function(
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `const height = (x) => (x === null || x === undefined ? 0 : x.height);
           const __run = () => { ${badanJs} }; return __run();`,
        );
        const hasilBf = fn(__cetak, __cekLangkah, nodeUji);
        if (Number(hasilBf) !== Number(kasus.hasilDiharapkan)) {
          beda.push({ field: "balanceFactor", diharapkan: Number(kasus.hasilDiharapkan), hasil: Number(hasilBf) });
        }
      } else if (jenis === "graph-matrix") {
        const n = Number(args.n ?? 4);
        const adj = Array.from({ length: n }, () => new Array(n).fill(0));
        const directed = Boolean(args.directed);
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let n=__ctx.n, adj=__ctx.adj, directed=__ctx.directed;
           const __run = () => { ${badanJs} }; __run();`,
        );
        fn({ n, adj, directed }, __cetak, __cekLangkah, Number(args.u), Number(args.v));
        const uv = adj[Number(args.u)][Number(args.v)];
        const vu = adj[Number(args.v)][Number(args.u)];
        if (uv !== diharapkan.uv) {
          beda.push({ field: `adj[${args.u}][${args.v}]`, diharapkan: Number(diharapkan.uv), hasil: uv });
        }
        if (vu !== diharapkan.vu) {
          beda.push({ field: `adj[${args.v}][${args.u}]`, diharapkan: Number(diharapkan.vu), hasil: vu });
        }
      } else if (jenis === "graph-list") {
        const n = Number(args.n ?? 4);
        const adj = Array.from({ length: n }, () => {
          const arr: number[] = [];
          return { add: (x: number) => arr.push(x), _items: arr };
        });
        const directed = Boolean(args.directed);
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let n=__ctx.n, adj=__ctx.adj, directed=__ctx.directed;
           const __run = () => { ${badanJs} }; __run();`,
        );
        fn({ n, adj, directed }, __cetak, __cekLangkah, Number(args.u), Number(args.v));
        const diU = adj[Number(args.u)]._items.includes(Number(args.v));
        const diV = adj[Number(args.v)]._items.includes(Number(args.u));
        if (diU !== diharapkan.diU) {
          beda.push({ field: `adj[${args.u}]`, diharapkan: Boolean(diharapkan.diU), hasil: diU });
        }
        if (diV !== diharapkan.diV) {
          beda.push({ field: `adj[${args.v}]`, diharapkan: Boolean(diharapkan.diV), hasil: diV });
        }
      } else if (jenis === "bfs" || jenis === "dfs") {
        const n = Number(args.n ?? 4);
        const adj = Array.from({ length: n }, () => new Array(n).fill(0));
        const sisi = (args.sisi as [number, number][]) || [];
        for (const [a, b] of sisi) {
          adj[a][b] = 1;
          adj[b][a] = 1;
        }
        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `let n=__ctx.n, adj=__ctx.adj;
           const __run = () => { ${badanJs} }; return __run();`,
        );
        const ret = fn({ n, adj }, __cetak, __cekLangkah, Number(args.start ?? 0)) as number[];
        const exp = kasus.hasilDiharapkan as number[];
        if (JSON.stringify(ret) !== JSON.stringify(exp)) {
          beda.push({ field: "urutan", diharapkan: JSON.stringify(exp), hasil: JSON.stringify(ret) });
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === "BATAS_WAKTU_LOOP") {
        adaTimeout = true;
        beda.push({ field: "runtime", diharapkan: "Selesai cepat", hasil: "Infinite loop terdeteksi" });
      } else {
        beda.push({ field: "runtime", diharapkan: "Berjalan tanpa error", hasil: msg });
      }
    }

    if (idx === 0 && bufferCetak.length > 0) {
      outputPertama = bufferCetak.join(" ");
    }

    hasilDaftar.push({
      nama: kasus.nama,
      tag: kasus.tag,
      ringkasanInput: kasus.ringkasanInput,
      status: beda.length === 0 ? "lulus" : "gagal",
      ...(beda.length > 0 ? { beda } : {}),
    });
  }

  const semuaLulus = hasilDaftar.every((h) => h.status === "lulus");
  return {
    status: adaTimeout ? "batas_waktu" : semuaLulus ? "berhasil" : "gagal_uji",
    lulus: semuaLulus,
    galatKompilasi: [],
    uji: hasilDaftar,
    outputProgram: outputPertama,
    waktuMs: Math.max(14, Date.now() - waktuMulai),
    indikatorGagal: semuaLulus ? undefined : "I10",
  };
}
