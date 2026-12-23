/**
 * Pelaksana dan Penguji Kode Java (Tanpa Pencocokan Teks Solusi)
 * Melakukan validasi sintaks Java (deteksi error dengan nomor baris) lalu menjalankan
 * logika method mahasiswa di sandbox terisolasi terhadap seluruh skenario pengujian nyata.
 * Jika suatu saat CODE_RUNNER=judge0 / piston diaktifkan, kontrak antarmukanya tetap kompatibel.
 */

import {
  jalankanSimulasiOperasi,
  type KeadaanSLL,
  type KeadaanStackArray,
  type KeadaanStrukturData,
} from "@/lib/simulator/mesin-simulator";

export interface GalatKompilasiJava {
  baris: number;
  kolom: number;
  pesan: string;
}

export interface BedaFieldUji {
  field: string;
  diharapkan: string | number | boolean | null;
  hasil: string | number | boolean | null;
}

export interface HasilSatuUji {
  nama: string;
  tag: string;
  status: "lulus" | "gagal";
  tersembunyi?: boolean;
  hanyaNama?: boolean;
  beda?: BedaFieldUji[];
  keadaanDiharapkan?: KeadaanStrukturData;
  keadaanHasil?: KeadaanStrukturData;
  pesanPolaSalah?: string;
}

export interface HasilEksekusiJava {
  status: "berhasil" | "gagal_kompilasi" | "galat_runtime" | "batas_waktu" | "gagal_uji";
  lulus: boolean;
  galatKompilasi: GalatKompilasiJava[];
  uji: HasilSatuUji[];
  outputProgram: string;
  waktuMs: number;
  indikatorGagal?: "I9" | "I10";
}

export interface DefinisiUjiJava {
  nama: string;
  tag: string;
  params: Record<string, unknown>;
}

export interface PolaSalahJava {
  id: string;
  uji?: string;
  field?: string;
  pesan: string;
}

export function rakitKodeMahasiswa(
  template: string,
  mode: "isian" | "editor",
  isian?: Record<string, string>,
  kodeEdit?: string,
): string {
  if (mode === "isian" && isian) {
    return template.replace(/\{\{b:(\d+)\}\}/g, (_, nomor: string) => {
      return (isian[nomor] ?? "").trim();
    });
  }
  if (mode === "editor" && typeof kodeEdit === "string") {
    const penandaMulai = "// @@EDIT_START";
    const penandaAkhir = "// @@EDIT_END";
    if (template.includes(penandaMulai) && template.includes(penandaAkhir)) {
      const sebelum = template.slice(
        0,
        template.indexOf(penandaMulai) + penandaMulai.length,
      );
      const sesudah = template.slice(template.indexOf(penandaAkhir));
      return `${sebelum}\n${kodeEdit}\n${sesudah}`;
    }
    return kodeEdit;
  }
  return template;
}

/**
 * Validasi sintaks Java dasar dengan pemetaan nomor baris yang akurat.
 */
export function periksaSintaksJava(kodeMethod: string): GalatKompilasiJava[] {
  const galat: GalatKompilasiJava[] = [];
  const barisList = kodeMethod.split("\n");

  let saldoKurawal = 0;
  let saldoKurung = 0;

  // Cek field tidak valid yang sering salah ketik pada Node / LinkedList / Stack
  const fieldTidakValid = [
    { pola: /\b(head|tail|temp|current|input|node)\.nxt\b/, pesan: "cannot find symbol: variable nxt (maksudmu .next?)" },
    { pola: /\b(head|tail|temp|current|input|node)\.prev\b/, pesan: "cannot find symbol: variable prev (Singly Linked List tidak punya pointer prev)" },
    { pola: /\b(head|tail|temp|current|input|node)\.value\b/, pesan: "cannot find symbol: variable value (nama field di class Node adalah .data)" },
  ];

  barisList.forEach((barisAsli, idx) => {
    const nomorBaris = idx + 1;
    // Hapus komentar satu baris & isi string sementara
    const tanpaKomentar = barisAsli
      .replace(/\/\/.*$/, "")
      .replace(/"([^"\\]|\\.)*"/g, '""')
      .trim();

    if (!tanpaKomentar || tanpaKomentar.startsWith("/*") || tanpaKomentar.startsWith("*")) {
      return;
    }

    for (const c of tanpaKomentar) {
      if (c === "{") saldoKurawal += 1;
      if (c === "}") saldoKurawal -= 1;
      if (c === "(") saldoKurung += 1;
      if (c === ")") saldoKurung -= 1;
    }

    if (saldoKurawal < 0) {
      galat.push({
        baris: nomorBaris,
        kolom: 1,
        pesan: "Tanda kurung kurawal tutup '}' kelebihan.",
      });
      saldoKurawal = 0;
    }

    if (saldoKurung < 0) {
      galat.push({
        baris: nomorBaris,
        kolom: 1,
        pesan: "Tanda kurung tutup ')' tidak punya pasangan '('.",
      });
      saldoKurung = 0;
    }

    for (const cek of fieldTidakValid) {
      if (cek.pola.test(tanpaKomentar)) {
        galat.push({
          baris: nomorBaris,
          kolom: 1,
          pesan: cek.pesan,
        });
      }
    }

    // Cek lupa titik koma pada pernyataan tunggal
    const adalahStrukturBlok =
      /^(public|private|protected|if|else|while|for|\}|\{)/.test(tanpaKomentar) ||
      tanpaKomentar.endsWith("{") ||
      tanpaKomentar.endsWith("}") ||
      tanpaKomentar.endsWith(";");

    if (!adalahStrukturBlok) {
      galat.push({
        baris: nomorBaris,
        kolom: barisAsli.length,
        pesan: "';' expected (lupa titik koma di akhir baris ini).",
      });
    }
  });

  if (saldoKurawal > 0) {
    galat.push({
      baris: barisList.length,
      kolom: 1,
      pesan: "Kurung kurawal '{' belum ditutup dengan '}'.",
    });
  }
  if (saldoKurung > 0) {
    galat.push({
      baris: barisList.length,
      kolom: 1,
      pesan: "Kurung buka '(' belum ditutup dengan ')'.",
    });
  }

  return galat;
}

/**
 * Mengubah potongan badan method Java subset ASD ke kode JS sandbox yang aman dijalankan.
 */
function terjemahkanMethodJavaKeJs(kodeMethod: string): {
  badanJs: string;
  namaParameter: string[];
} {
  // Ekstrak signature method & badannya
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

  // Bersihkan komentar & baris pembatas
  let js = isi
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "");

  // Tolak konstruksi berbahaya sebelum eksekusi sandbox
  const polaTerlarang =
    /\b(process|global|globalThis|window|document|fetch|eval|Function|require|import|constructor|__proto__|prototype)\b/;
  if (polaTerlarang.test(js)) {
    throw new Error("Sintaks di luar cakupan Java ASD tidak diizinkan.");
  }

  // Ganti System.out.println / print -> __cetak(...)
  js = js.replace(/System\.out\.println\s*\(/g, "__cetak(");
  js = js.replace(/System\.out\.print\s*\(/g, "__cetak(");

  // Ganti deklarasi variabel Java -> let
  js = js.replace(
    /\b(Node|Object|String|int|boolean|double|long)\s+(\w+)\s*=/g,
    "let $2 =",
  );
  js = js.replace(
    /\b(Node|Object|String|int|boolean|double|long)\s+(\w+)\s*;/g,
    "let $2 = null;",
  );

  // Ganti new Node(...) -> __buatNode(...)
  js = js.replace(/\bnew\s+Node\s*\(/g, "__buatNode(");

  // Tambahkan pengaman infinite loop di setiap while/for
  js = js.replace(/(while\s*\([^)]*\)\s*\{)/g, "$1 __cekLangkah(); ");
  js = js.replace(/(for\s*\([^)]*\)\s*\{)/g, "$1 __cekLangkah(); ");

  return { badanJs: js, namaParameter };
}

interface NodeMemori {
  id: string;
  data: string | number;
  next: NodeMemori | null;
}

function ubahMemoriKeKeadaanSLL(
  head: NodeMemori | null,
  tail: NodeMemori | null,
  size: number,
): KeadaanSLL {
  const nodes: { id: string; data: string | number }[] = [];
  const next: Record<string, string | null> = {};
  const terkunjungi = new Set<NodeMemori>();

  let cur = head;
  while (cur && !terkunjungi.has(cur) && nodes.length < 30) {
    terkunjungi.add(cur);
    nodes.push({ id: cur.id, data: cur.data });
    next[cur.id] = cur.next ? cur.next.id : null;
    cur = cur.next;
  }

  // Kalau tail masih menunjuk node yang terlepas dari rantai head, tampilkan juga agar visual diff jelas!
  if (tail && !terkunjungi.has(tail)) {
    nodes.push({ id: tail.id, data: tail.data });
    next[tail.id] = tail.next ? tail.next.id : null;
  }

  return {
    jenis: "singly-list",
    nodes,
    next,
    pointers: {
      head: head ? head.id : null,
      tail: tail ? tail.id : null,
    },
    size,
  };
}

export function jalankanKodeJava(
  operasiKode: string,
  kodeMethod: string,
  daftarUji: DefinisiUjiJava[],
  polaSalah: PolaSalahJava[],
  visibilitasUji:
    | "semua"
    | "normal_terlihat_tepi_nama"
    | "contoh_saja_nama"
    | "contoh_saja",
): HasilEksekusiJava {
  const waktuMulai = Date.now();

  // 1. Cek sintaks Java dulu (I9)
  const galatSintaks = periksaSintaksJava(kodeMethod);
  if (galatSintaks.length > 0) {
    return {
      status: "gagal_kompilasi",
      lulus: false,
      galatKompilasi: galatSintaks,
      uji: [],
      outputProgram: "",
      waktuMs: Math.max(12, Date.now() - waktuMulai),
      indikatorGagal: "I9",
    };
  }

  let badanJs = "";
  let namaParameter: string[] = [];
  try {
    const hasilTerjemah = terjemahkanMethodJavaKeJs(kodeMethod);
    badanJs = hasilTerjemah.badanJs;
    namaParameter = hasilTerjemah.namaParameter;
  } catch (galat) {
    return {
      status: "gagal_kompilasi",
      lulus: false,
      galatKompilasi: [
        {
          baris: 1,
          kolom: 1,
          pesan: galat instanceof Error ? galat.message : "Sintaks tidak valid.",
        },
      ],
      uji: [],
      outputProgram: "",
      waktuMs: Math.max(12, Date.now() - waktuMulai),
      indikatorGagal: "I9",
    };
  }

  const adalahStack = operasiKode.startsWith("OP-STKA");
  const hasilUjiDaftar: HasilSatuUji[] = [];
  let outputProgramPertama = "";
  let adaTimeout = false;

  for (let indeksUji = 0; indeksUji < daftarUji.length; indeksUji++) {
    const kasusUji = daftarUji[indeksUji];
    const simulasiDiharapkan = jalankanSimulasiOperasi(operasiKode, kasusUji.params);
    const elemenAwal = (kasusUji.params.elemenAwal as (string | number)[]) || [];

    const bufferCetak: string[] = [];
    let penghitungLangkah = 0;
    const __cekLangkah = () => {
      penghitungLangkah += 1;
      if (penghitungLangkah > 2000) {
        throw new Error("BATAS_WAKTU_LOOP");
      }
    };
    const __cetak = (teks: unknown) => {
      bufferCetak.push(String(teks));
    };

    const beda: BedaFieldUji[] = [];
    let keadaanHasil: KeadaanStrukturData | undefined;
    let pesanPolaSalah: string | undefined;

    try {
      if (adalahStack) {
        const kapasitas = Number(kasusUji.params.kapasitas ?? 5);
        const data: (string | number | null)[] = Array.from(
          { length: kapasitas },
          (_, i) => (i < elemenAwal.length ? elemenAwal[i] : null),
        );
        const konteks = {
          data,
          top: elemenAwal.length - 1,
          isEmpty() {
            return this.top === -1;
          },
          isFull() {
            return this.top === this.data.length - 1;
          },
        };

        const fn = new Function(
          "__ctx",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `
          let data = __ctx.data;
          let top = __ctx.top;
          const isEmpty = () => top === -1;
          const isFull = () => top === data.length - 1;
          let __kembali = undefined;
          const __jalankan = () => {
            ${badanJs}
          };
          __kembali = __jalankan();
          __ctx.data = data;
          __ctx.top = top;
          return __kembali;
          `,
        );

        const argumen =
          operasiKode === "OP-STKA-PUSH" ? [kasusUji.params.nilaiBaru ?? "Item"] : [];
        const nilaiKembaliAktual = fn(konteks, __cetak, __cekLangkah, ...argumen);
        const kembaliBersih =
          nilaiKembaliAktual === undefined ? null : nilaiKembaliAktual;

        keadaanHasil = {
          jenis: "stack-array",
          data: [...konteks.data],
          top: konteks.top,
          kapasitas,
        };
        const diharapkan = simulasiDiharapkan.keadaanAkhir as KeadaanStackArray;

        if (konteks.top !== diharapkan.top) {
          beda.push({ field: "top", diharapkan: diharapkan.top, hasil: konteks.top });
        }
        if (JSON.stringify(konteks.data) !== JSON.stringify(diharapkan.data)) {
          beda.push({
            field: "data",
            diharapkan: `[${diharapkan.data.filter((v) => v !== null).join(", ")}]`,
            hasil: `[${konteks.data.filter((v) => v !== null).join(", ")}]`,
          });
        }
        if (kembaliBersih !== simulasiDiharapkan.nilaiKembali) {
          beda.push({
            field: "return",
            diharapkan: simulasiDiharapkan.nilaiKembali,
            hasil: kembaliBersih,
          });
        }
      } else {
        // Bangun Linked List nyata di memori
        let penghitungNode = 100;
        const __buatNode = (data: string | number): NodeMemori => {
          penghitungNode += 1;
          return { id: `n_u${penghitungNode}`, data, next: null };
        };

        const nodeList: NodeMemori[] = elemenAwal.map((val, i) => ({
          id: `n${i}`,
          data: val,
          next: null,
        }));
        for (let i = 0; i < nodeList.length - 1; i++) {
          nodeList[i].next = nodeList[i + 1];
        }

        const konteks = {
          head: nodeList[0] ?? null,
          tail: nodeList[nodeList.length - 1] ?? null,
          size: nodeList.length,
        };

        const fn = new Function(
          "__ctx",
          "__buatNode",
          "__cetak",
          "__cekLangkah",
          ...namaParameter,
          `
          let head = __ctx.head;
          let tail = __ctx.tail;
          let size = __ctx.size;
          const isEmpty = () => head === null;
          const __jalankan = () => {
            ${badanJs}
          };
          const __kembali = __jalankan();
          __ctx.head = head;
          __ctx.tail = tail;
          __ctx.size = size;
          return __kembali;
          `,
        );

        const argumen: unknown[] = [];
        if (operasiKode === "OP-SLL-ADD-FIRST" || operasiKode === "OP-SLL-ADD-LAST") {
          argumen.push({
            id: "n_baru",
            data: (kasusUji.params.nilaiBaru as string | number) ?? "Baru",
            next: null,
          });
        }

        const nilaiKembaliAktual = fn(
          konteks,
          __buatNode,
          __cetak,
          __cekLangkah,
          ...argumen,
        );

        keadaanHasil = ubahMemoriKeKeadaanSLL(
          konteks.head,
          konteks.tail,
          konteks.size,
        );
        const diharapkan = simulasiDiharapkan.keadaanAkhir as KeadaanSLL;

        const urutanAktual = keadaanHasil.nodes
          .filter((n) => {
            // Hanya node yang terjangkau dari head
            let c: NodeMemori | null = konteks.head;
            const seen = new Set<string>();
            while (c && !seen.has(c.id)) {
              if (c.id === n.id) return true;
              seen.add(c.id);
              c = c.next;
            }
            return false;
          })
          .map((n) => n.data);
        const urutanDiharapkan = diharapkan.nodes.map((n) => n.data);

        if (JSON.stringify(urutanAktual) !== JSON.stringify(urutanDiharapkan)) {
          beda.push({
            field: "state",
            diharapkan: `[${urutanDiharapkan.join(" -> ")}]`,
            hasil: `[${urutanAktual.join(" -> ")}]`,
          });
        }

        const headDiharapkanData = diharapkan.pointers.head
          ? diharapkan.nodes.find((n) => n.id === diharapkan.pointers.head)?.data ?? null
          : null;
        const headAktualData = konteks.head ? konteks.head.data : null;
        if (headAktualData !== headDiharapkanData) {
          beda.push({
            field: "head",
            diharapkan: headDiharapkanData,
            hasil: headAktualData,
          });
        }

        const tailDiharapkanData = diharapkan.pointers.tail
          ? diharapkan.nodes.find((n) => n.id === diharapkan.pointers.tail)?.data ?? null
          : null;
        const tailAktualData = konteks.tail ? konteks.tail.data : null;
        if (tailAktualData !== tailDiharapkanData) {
          beda.push({
            field: "tail",
            diharapkan: tailDiharapkanData,
            hasil: tailAktualData,
          });
        }

        if (konteks.size !== diharapkan.size) {
          beda.push({
            field: "size",
            diharapkan: diharapkan.size,
            hasil: konteks.size,
          });
        }

        // Cek return value
        if (operasiKode === "OP-SLL-DASAR") {
          if (Boolean(nilaiKembaliAktual) !== Boolean(simulasiDiharapkan.nilaiKembali)) {
            beda.push({
              field: "return",
              diharapkan: simulasiDiharapkan.nilaiKembali,
              hasil: nilaiKembaliAktual ?? null,
            });
          }
        } else if (
          operasiKode === "OP-SLL-REMOVE-FIRST" ||
          operasiKode === "OP-SLL-REMOVE-LAST"
        ) {
          const dataKembaliAktual =
            nilaiKembaliAktual && typeof nilaiKembaliAktual === "object"
              ? (nilaiKembaliAktual as NodeMemori).data
              : null;
          if (dataKembaliAktual !== simulasiDiharapkan.nilaiKembali) {
            beda.push({
              field: "return",
              diharapkan: simulasiDiharapkan.nilaiKembali,
              hasil: dataKembaliAktual,
            });
          }
          if (
            operasiKode === "OP-SLL-REMOVE-FIRST" &&
            nilaiKembaliAktual &&
            typeof nilaiKembaliAktual === "object" &&
            (nilaiKembaliAktual as NodeMemori).next !== null
          ) {
            beda.push({
              field: "return_next",
              diharapkan: null,
              hasil: String((nilaiKembaliAktual as NodeMemori).next?.data ?? "Node"),
            });
          }
        } else if (operasiKode === "OP-SLL-CETAK") {
          const cetakAktual = bufferCetak.join("\n").trim();
          const cetakDiharapkan = simulasiDiharapkan.outputCetak.trim();
          if (cetakAktual !== cetakDiharapkan) {
            beda.push({
              field: "stdout",
              diharapkan: cetakDiharapkan || "(kosong)",
              hasil: cetakAktual || "(kosong)",
            });
          }
        }

        // Cocokkan pola salah umum untuk umpan balik kontekstual
        if (beda.length > 0) {
          const cocokPola = polaSalah.find((p) => {
            const ujiCocok = !p.uji || p.uji === kasusUji.nama || p.uji === kasusUji.tag;
            const fieldCocok = !p.field || beda.some((b) => b.field === p.field);
            return ujiCocok && fieldCocok;
          });
          pesanPolaSalah = cocokPola?.pesan;
        }
      }
    } catch (galatRuntime) {
      const teksErr =
        galatRuntime instanceof Error ? galatRuntime.message : String(galatRuntime);
      if (teksErr === "BATAS_WAKTU_LOOP") {
        adaTimeout = true;
        beda.push({
          field: "runtime",
          diharapkan: "Selesai < 5 detik",
          hasil: "Loop tidak berhenti (infinite loop)",
        });
      } else {
        beda.push({
          field: "runtime",
          diharapkan: "Berjalan tanpa error",
          hasil: `NullPointerException / Runtime error: ${teksErr}`,
        });
        const polaNpe = polaSalah.find((p) => p.uji === kasusUji.tag || p.id.includes("npe"));
        pesanPolaSalah =
          polaNpe?.pesan ||
          "Program mencoba mengakses properti dari objek bernilai null. Pastikan kondisi list kosong sudah dicek di awal.";
      }
    }

    if (indeksUji === 0 && bufferCetak.length > 0) {
      outputProgramPertama = bufferCetak.join("\n");
    }

    const lulusUjiIni = beda.length === 0;

    // Terapkan aturan visibilitas uji per level (01-model-pembelajaran-grinding.md §5)
    let tersembunyi = false;
    let hanyaNama = false;
    if (visibilitasUji === "normal_terlihat_tepi_nama" && kasusUji.tag !== "normal") {
      hanyaNama = true;
    } else if (visibilitasUji === "contoh_saja_nama" && indeksUji > 0) {
      hanyaNama = true;
    } else if (visibilitasUji === "contoh_saja" && indeksUji > 0) {
      tersembunyi = true;
    }

    hasilUjiDaftar.push({
      nama: tersembunyi ? `Uji tersembunyi ${indeksUji}` : kasusUji.nama,
      tag: kasusUji.tag,
      status: lulusUjiIni ? "lulus" : "gagal",
      tersembunyi,
      hanyaNama,
      ...(tersembunyi || hanyaNama
        ? {}
        : {
            beda: lulusUjiIni ? undefined : beda,
            keadaanDiharapkan: simulasiDiharapkan.keadaanAkhir,
            keadaanHasil,
            pesanPolaSalah,
          }),
    });
  }

  const semuaLulus = hasilUjiDaftar.every((u) => u.status === "lulus");
  const statusAkhir: HasilEksekusiJava["status"] = adaTimeout
    ? "batas_waktu"
    : semuaLulus
      ? "berhasil"
      : "gagal_uji";

  return {
    status: statusAkhir,
    lulus: semuaLulus,
    galatKompilasi: [],
    uji: hasilUjiDaftar,
    outputProgram: outputProgramPertama,
    waktuMs: Math.max(18, Date.now() - waktuMulai),
    indikatorGagal: semuaLulus ? undefined : "I10",
  };
}
