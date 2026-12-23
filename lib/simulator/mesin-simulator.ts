/**
 * Mesin Simulator Referensi Struktur Data (ber-seed deterministik)
 * Mendukung operasi Singly Linked List (Gelombang 1) dan Stack Array.
 */

export interface NodeList {
  id: string;
  data: string | number;
}

export interface KeadaanSLL {
  jenis: "singly-list";
  nodes: NodeList[];
  next: Record<string, string | null>;
  pointers: {
    head: string | null;
    tail: string | null;
    temp?: string | null;
    current?: string | null;
    baru?: string | null;
  };
  size: number;
}

export interface KeadaanStackArray {
  jenis: "stack-array";
  data: (string | number | null)[];
  top: number;
  kapasitas: number;
}

export type KeadaanStrukturData = KeadaanSLL | KeadaanStackArray;

export interface BingkaiVisual {
  langkahId: string;
  state: KeadaanStrukturData;
  sorotan: string[];
  kodeTerkait: string;
  narasi: {
    lengkap: string;
    singkat: string;
  };
}

export interface HasilSimulasiOperasi {
  renderer: "singly-list" | "stack-array";
  paramsTerpakai: Record<string, unknown>;
  frames: BingkaiVisual[];
  keadaanAwal: KeadaanStrukturData;
  keadaanAkhir: KeadaanStrukturData;
  nilaiKembali: string | number | boolean | null;
  outputCetak: string;
}

function buatGeneratorAcak(seed: number): () => number {
  let nilai = Math.abs(Math.floor(seed)) % 233280;
  if (nilai === 0) nilai = 42;
  return () => {
    nilai = (nilai * 9301 + 49297) % 233280;
    return nilai / 233280;
  };
}

function salinKeadaan<T>(nilai: T): T {
  return JSON.parse(JSON.stringify(nilai));
}

function bangunKeadaanAwalSLL(elemenAwal: (string | number)[]): KeadaanSLL {
  if (!elemenAwal.length) {
    return {
      jenis: "singly-list",
      nodes: [],
      next: {},
      pointers: { head: null, tail: null },
      size: 0,
    };
  }

  const nodes: NodeList[] = elemenAwal.map((data, indeks) => ({
    id: `n${indeks}`,
    data,
  }));

  const next: Record<string, string | null> = {};
  for (let i = 0; i < nodes.length - 1; i++) {
    next[nodes[i].id] = nodes[i + 1].id;
  }
  next[nodes[nodes.length - 1].id] = null;

  return {
    jenis: "singly-list",
    nodes,
    next,
    pointers: {
      head: nodes[0].id,
      tail: nodes[nodes.length - 1].id,
    },
    size: nodes.length,
  };
}

export function bangkitkanParameterVarian(
  operasiKode: string,
  tagKasus: string,
  paramsVarian: Record<string, unknown>,
  parametrik: boolean,
  seed: number,
): Record<string, unknown> {
  if (!parametrik) {
    const elemenAwal =
      (paramsVarian.elemenAwal as (string | number)[] | undefined) ||
      (paramsVarian.awal as (string | number)[] | undefined) ||
      [];
    return {
      ...paramsVarian,
      elemenAwal,
    };
  }

  const acak = buatGeneratorAcak(seed);
  const rentang = (paramsVarian.rentang as [number, number] | undefined) || [10, 99];
  const minVal = rentang[0] ?? 10;
  const maksVal = rentang[1] ?? 99;
  const ambilAngka = () => minVal + Math.floor(acak() * (maksVal - minVal + 1));

  let panjang = 3;
  if (tagKasus === "kosong") {
    panjang = 0;
  } else if (tagKasus === "satu_elemen") {
    panjang = 1;
  } else if (tagKasus === "dua_elemen") {
    panjang = 2;
  } else {
    const pMin = Number(paramsVarian.panjangMin ?? 2);
    const pMaks = Number(paramsVarian.panjangMaks ?? 4);
    panjang = pMin + Math.floor(acak() * Math.max(1, pMaks - pMin + 1));
  }

  const elemenAwal = Array.from({ length: panjang }, () => ambilAngka());
  const butuhNilaiBaru =
    operasiKode === "OP-SLL-ADD-FIRST" ||
    operasiKode === "OP-SLL-ADD-LAST" ||
    operasiKode === "OP-STKA-PUSH";

  return {
    ...paramsVarian,
    elemenAwal,
    ...(butuhNilaiBaru ? { nilaiBaru: ambilAngka() } : {}),
  };
}

export function formatNarasiVarian(
  template: string,
  paramsTerpakai: Record<string, unknown>,
): string {
  const elemenAwal = (paramsTerpakai.elemenAwal as (string | number)[]) || [];
  const teksAwal =
    elemenAwal.length === 0 ? "[] (kosong)" : `[${elemenAwal.join(" -> ")}]`;

  let hasil = template.replaceAll("{{awal}}", teksAwal);
  if (paramsTerpakai.nilaiBaru !== undefined) {
    hasil = hasil.replaceAll("{{nilaiBaru}}", String(paramsTerpakai.nilaiBaru));
  }
  return hasil.trim();
}

export function jalankanSimulasiOperasi(
  operasiKode: string,
  paramsTerpakai: Record<string, unknown>,
): HasilSimulasiOperasi {
  const elemenAwal =
    (paramsTerpakai.elemenAwal as (string | number)[] | undefined) || [];
  const nilaiBaru = paramsTerpakai.nilaiBaru as string | number | undefined;

  if (operasiKode === "OP-SLL-DASAR") {
    const awal = bangunKeadaanAwalSLL(elemenAwal);
    const kosong = awal.size === 0;
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(awal),
        sorotan: awal.pointers.head ? [awal.pointers.head] : [],
        kodeTerkait: "Node head; Node tail; int size;",
        narasi: {
          lengkap: kosong
            ? "List baru dibuat dan masih kosong. Baik head maupun tail menunjuk null, dan size = 0."
            : `List berisi ${awal.size} node. head menunjuk node pertama (${awal.nodes[0].data}) dan tail di node terakhir (${awal.nodes[awal.nodes.length - 1].data}).`,
          singkat: "Keadaan awal list.",
        },
      },
      {
        langkahId: "L1",
        state: salinKeadaan(awal),
        sorotan: awal.pointers.head ? [awal.pointers.head] : [],
        kodeTerkait: "return head == null;",
        narasi: {
          lengkap: kosong
            ? "isEmpty() mengecek `head == null`. Karena benar-benar null, hasilnya true."
            : "isEmpty() mengecek `head == null`. Karena head sedang menunjuk sebuah node, hasilnya false.",
          singkat: `isEmpty() -> ${kosong}`,
        },
      },
      {
        langkahId: "L2",
        state: salinKeadaan(awal),
        sorotan: [],
        kodeTerkait: "return size;",
        narasi: {
          lengkap: `size() langsung mengembalikan nilai variabel size, yaitu ${awal.size}.`,
          singkat: `size() -> ${awal.size}`,
        },
      },
    ];

    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(awal),
      nilaiKembali: kosong,
      outputCetak: `${kosong} ${awal.size}`,
    };
  }

  if (operasiKode === "OP-SLL-ADD-FIRST") {
    const nilaiMasuk = nilaiBaru ?? "Baru";
    const awal = bangunKeadaanAwalSLL(elemenAwal);
    const state = salinKeadaan(awal);
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: `// addFirst(new Node(${JSON.stringify(nilaiMasuk)}))`,
        narasi: {
          lengkap:
            state.size === 0
              ? `List masih kosong. Kita mau memasukkan node baru "${nilaiMasuk}" di paling depan.`
              : `List awalnya punya ${state.size} node. Node baru "${nilaiMasuk}" akan ditaruh di depan head.`,
          singkat: "Keadaan awal sebelum addFirst().",
        },
      },
    ];

    const idBaru = "n_baru";
    const nodeBaru: NodeList = { id: idBaru, data: nilaiMasuk };

    if (state.size === 0) {
      state.nodes = [nodeBaru];
      state.next = { [idBaru]: null };
      state.pointers.head = idBaru;
      state.pointers.tail = idBaru;
      frames.push({
        langkahId: "L1",
        state: salinKeadaan(state),
        sorotan: [idBaru],
        kodeTerkait: "if (isEmpty()) { head = input; tail = input; }",
        narasi: {
          lengkap: `Karena list masih kosong, node baru "${nilaiMasuk}" langsung jadi head sekaligus tail.`,
          singkat: "List kosong: head dan tail = input.",
        },
      });
    } else {
      const headLama = state.pointers.head!;
      state.nodes = [nodeBaru, ...state.nodes];
      state.next[idBaru] = headLama;
      state.pointers.baru = idBaru;
      frames.push({
        langkahId: "L2",
        state: salinKeadaan(state),
        sorotan: [idBaru, headLama],
        kodeTerkait: "input.next = head;",
        narasi: {
          lengkap: `Arahkan panah next milik node baru "${nilaiMasuk}" ke node head lama dulu supaya list lama tidak lepas.`,
          singkat: "Sambungkan input.next ke head lama.",
        },
      });

      state.pointers.head = idBaru;
      delete state.pointers.baru;
      frames.push({
        langkahId: "L3",
        state: salinKeadaan(state),
        sorotan: [idBaru],
        kodeTerkait: "head = input;",
        narasi: {
          lengkap: `Geser pointer head supaya menunjuk node baru "${nilaiMasuk}". Pointer tail tetap di ujung belakang.`,
          singkat: "Pindahkan head ke input.",
        },
      });
    }

    state.size += 1;
    frames.push({
      langkahId: "L4",
      state: salinKeadaan(state),
      sorotan: [idBaru],
      kodeTerkait: "size++;",
      narasi: {
        lengkap: `Tambah size jadi ${state.size}. Operasi addFirst selesai dalam waktu O(1).`,
        singkat: `size++ (sekarang ${state.size}).`,
      },
    });

    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(state),
      nilaiKembali: null,
      outputCetak: `${state.nodes.map((n) => n.data).join(" ")}`,
    };
  }

  if (operasiKode === "OP-SLL-ADD-LAST") {
    const nilaiMasuk = nilaiBaru ?? "Baru";
    const awal = bangunKeadaanAwalSLL(elemenAwal);
    const state = salinKeadaan(awal);
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: `// addLast(new Node(${JSON.stringify(nilaiMasuk)}))`,
        narasi: {
          lengkap:
            state.size === 0
              ? `List masih kosong. Kita mau menambahkan "${nilaiMasuk}" di bagian akhir.`
              : `List berisi ${state.size} node. Karena ada pointer tail, kita langsung sambung "${nilaiMasuk}" di belakang tail.`,
          singkat: "Keadaan awal sebelum addLast().",
        },
      },
    ];

    const idBaru = "n_baru";
    const nodeBaru: NodeList = { id: idBaru, data: nilaiMasuk };

    if (state.size === 0) {
      state.nodes = [nodeBaru];
      state.next = { [idBaru]: null };
      state.pointers.head = idBaru;
      state.pointers.tail = idBaru;
      frames.push({
        langkahId: "L1",
        state: salinKeadaan(state),
        sorotan: [idBaru],
        kodeTerkait: "if (isEmpty()) { head = input; tail = input; }",
        narasi: {
          lengkap: `Karena list masih kosong, node "${nilaiMasuk}" langsung menjadi head dan tail sekaligus.`,
          singkat: "List kosong: head & tail = input.",
        },
      });
    } else {
      const tailLama = state.pointers.tail!;
      state.nodes = [...state.nodes, nodeBaru];
      state.next[tailLama] = idBaru;
      state.next[idBaru] = null;
      state.pointers.baru = idBaru;
      frames.push({
        langkahId: "L2",
        state: salinKeadaan(state),
        sorotan: [tailLama, idBaru],
        kodeTerkait: "tail.next = input;",
        narasi: {
          lengkap: `Sambungkan panah next milik tail lama ke node baru "${nilaiMasuk}".`,
          singkat: "tail.next = input.",
        },
      });

      state.pointers.tail = idBaru;
      delete state.pointers.baru;
      frames.push({
        langkahId: "L3",
        state: salinKeadaan(state),
        sorotan: [idBaru],
        kodeTerkait: "tail = input;",
        narasi: {
          lengkap: `Geser pointer tail ke node baru "${nilaiMasuk}" agar tail selalu menunjuk ujung paling akhir.`,
          singkat: "tail = input.",
        },
      });
    }

    state.size += 1;
    frames.push({
      langkahId: "L4",
      state: salinKeadaan(state),
      sorotan: [idBaru],
      kodeTerkait: "size++;",
      narasi: {
        lengkap: `Naikkan size menjadi ${state.size}. Berkat pointer tail, addLast berjalan cepat O(1).`,
        singkat: `size++ (sekarang ${state.size}).`,
      },
    });

    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(state),
      nilaiKembali: null,
      outputCetak: `${state.nodes.map((n) => n.data).join(" ")}`,
    };
  }

  if (operasiKode === "OP-SLL-CETAK") {
    const awal = bangunKeadaanAwalSLL(elemenAwal);
    const state = salinKeadaan(awal);
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "// cetakLinkedList()",
        narasi: {
          lengkap: "Kita mau membaca isi semua node dari depan ke belakang tanpa mengubah posisi head.",
          singkat: "Keadaan awal sebelum traversal.",
        },
      },
    ];

    if (state.size === 0) {
      frames.push({
        langkahId: "L1",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "if (isEmpty()) return;",
        narasi: {
          lengkap: "List kosong (head == null), jadi tidak ada node yang perlu dicetak.",
          singkat: "List kosong, langsung berhenti.",
        },
      });
      return {
        renderer: "singly-list",
        paramsTerpakai,
        frames,
        keadaanAwal: awal,
        keadaanAkhir: salinKeadaan(awal),
        nilaiKembali: null,
        outputCetak: "",
      };
    }

    const barisCetak: string[] = [];
    let cur: string | null = state.pointers.head;
    let langkahKe = 1;
    while (cur) {
      const nodeAktif = state.nodes.find((n) => n.id === cur)!;
      state.pointers.current = cur;
      barisCetak.push(String(nodeAktif.data));
      frames.push({
        langkahId: `L${langkahKe}`,
        state: salinKeadaan(state),
        sorotan: [cur],
        kodeTerkait: "System.out.println(current.data); current = current.next;",
        narasi: {
          lengkap: `Pointer current ada di "${nodeAktif.data}". Cetak datanya, lalu lanjut ke current.next.`,
          singkat: `Cetak "${nodeAktif.data}", geser current.`,
        },
      });
      cur = state.next[cur] ?? null;
      langkahKe += 1;
    }

    state.pointers.current = null;
    frames.push({
      langkahId: "L_akhir",
      state: salinKeadaan(state),
      sorotan: [],
      kodeTerkait: "// current == null -> loop berhenti",
      narasi: {
        lengkap: "Pointer current sudah menyentuh null, artinya seluruh node selesai dibaca dan head tetap aman di depan.",
        singkat: "current == null, selesai.",
      },
    });

    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(awal),
      nilaiKembali: null,
      outputCetak: barisCetak.join("\n"),
    };
  }

  if (operasiKode === "OP-SLL-REMOVE-LAST") {
    const awal = bangunKeadaanAwalSLL(elemenAwal);
    const state = salinKeadaan(awal);
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "// removeLast()",
        narasi: {
          lengkap: "Kita mau melepas node paling belakang (tail). Karena SLL cuma punya panah maju, kita perlu cari node tepat sebelum tail.",
          singkat: "Keadaan awal sebelum removeLast().",
        },
      },
    ];

    if (state.size === 0) {
      frames.push({
        langkahId: "L1",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "if (isEmpty()) return null;",
        narasi: {
          lengkap: "List masih kosong, tidak ada node yang bisa dihapus. Langsung kembalikan null.",
          singkat: "Kosong -> return null.",
        },
      });
      return {
        renderer: "singly-list",
        paramsTerpakai,
        frames,
        keadaanAwal: awal,
        keadaanAkhir: salinKeadaan(state),
        nilaiKembali: null,
        outputCetak: "true 0",
      };
    }

    const tailLamaId = state.pointers.tail!;
    const tailLamaData = state.nodes.find((n) => n.id === tailLamaId)?.data ?? null;
    state.pointers.temp = tailLamaId;

    frames.push({
      langkahId: "L2",
      state: salinKeadaan(state),
      sorotan: [tailLamaId],
      kodeTerkait: "Node temp = tail;",
      narasi: {
        lengkap: `Simpan node paling belakang ("${tailLamaData}") ke variabel temp biar bisa dikembalikan di akhir.`,
        singkat: "Simpan tail ke temp.",
      },
    });

    if (state.size === 1) {
      state.pointers.head = null;
      state.pointers.tail = null;
      state.nodes = [];
      state.next = {};
      state.size = 0;
      frames.push({
        langkahId: "L3",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "if (head == tail) { head = null; tail = null; } size--;",
        narasi: {
          lengkap: "List cuma punya satu node. Setelah dihapus, head dan tail sama-sama jadi null dan size jadi 0.",
          singkat: "Satu node: head & tail = null.",
        },
      });
      return {
        renderer: "singly-list",
        paramsTerpakai,
        frames,
        keadaanAwal: awal,
        keadaanAkhir: salinKeadaan(state),
        nilaiKembali: tailLamaData,
        outputCetak: `${tailLamaData} true true`,
      };
    }

    let cur = state.pointers.head!;
    while (state.next[cur] && state.next[cur] !== tailLamaId) {
      state.pointers.current = cur;
      frames.push({
        langkahId: "L4",
        state: salinKeadaan(state),
        sorotan: [cur],
        kodeTerkait: "while (current.next != tail) { current = current.next; }",
        narasi: {
          lengkap: `current belum tepat di sebelum tail, jadi geser current maju satu langkah.`,
          singkat: "Telusuri cari node sebelum tail.",
        },
      });
      cur = state.next[cur]!;
    }

    state.pointers.current = cur;
    const namaSebelumTail = state.nodes.find((n) => n.id === cur)?.data;
    frames.push({
      langkahId: "L4_ketemu",
      state: salinKeadaan(state),
      sorotan: [cur, tailLamaId],
      kodeTerkait: "// current berhenti tepat sebelum tail",
      narasi: {
        lengkap: `Ketemu! Node "${namaSebelumTail}" adalah node tepat sebelum tail.`,
        singkat: `Node sebelum tail: "${namaSebelumTail}".`,
      },
    });

    state.next[cur] = null;
    state.pointers.tail = cur;
    state.nodes = state.nodes.filter((n) => n.id !== tailLamaId);
    delete state.next[tailLamaId];
    delete state.pointers.current;
    state.size -= 1;

    frames.push({
      langkahId: "L5",
      state: salinKeadaan(state),
      sorotan: [cur],
      kodeTerkait: "current.next = null; tail = current; size--; return temp;",
      narasi: {
        lengkap: `Putus sambungan ke node lama, pindahkan tail ke "${namaSebelumTail}", kurangi size jadi ${state.size}, lalu kembalikan "${tailLamaData}".`,
        singkat: `Putus tail lama, size jadi ${state.size}.`,
      },
    });

    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(state),
      nilaiKembali: tailLamaData,
      outputCetak: `${tailLamaData} ${state.size} ${namaSebelumTail}`,
    };
  }

  if (operasiKode === "OP-STKA-PUSH" || operasiKode === "OP-STKA-POP") {
    const kapasitas = Number(paramsTerpakai.kapasitas ?? 5);
    const dataAwal: (string | number | null)[] = Array.from(
      { length: kapasitas },
      (_, i) => (i < elemenAwal.length ? elemenAwal[i] : null),
    );
    const awal: KeadaanStackArray = {
      jenis: "stack-array",
      data: dataAwal,
      top: elemenAwal.length - 1,
      kapasitas,
    };
    const state = salinKeadaan(awal);
    const frames: BingkaiVisual[] = [
      {
        langkahId: "L0",
        state: salinKeadaan(state),
        sorotan: state.top >= 0 ? [String(state.top)] : [],
        kodeTerkait: `// Stack kapasitas ${kapasitas}, top = ${state.top}`,
        narasi: {
          lengkap:
            state.top < 0
              ? "Tumpukan masih kosong, jadi indeks top berada di -1."
              : `Tumpukan berisi ${state.top + 1} elemen. Indeks teratas (top) ada di posisi ${state.top}.`,
          singkat: `Keadaan awal (top = ${state.top}).`,
        },
      },
    ];

    if (operasiKode === "OP-STKA-PUSH") {
      const itemBaru = nilaiBaru ?? "Item";
      if (state.top >= state.kapasitas - 1) {
        frames.push({
          langkahId: "L1",
          state: salinKeadaan(state),
          sorotan: [String(state.top)],
          kodeTerkait: "if (top == data.length - 1) return false;",
          narasi: {
            lengkap: "Tumpukan sudah penuh! Tidak ada slot tersisa, jadi push() mengembalikan false agar tidak overflow.",
            singkat: "Stack penuh -> return false.",
          },
        });
        return {
          renderer: "stack-array",
          paramsTerpakai,
          frames,
          keadaanAwal: awal,
          keadaanAkhir: salinKeadaan(state),
          nilaiKembali: false,
          outputCetak: `false ${state.top}`,
        };
      }

      state.top += 1;
      state.data[state.top] = itemBaru;
      frames.push({
        langkahId: "L2",
        state: salinKeadaan(state),
        sorotan: [String(state.top)],
        kodeTerkait: "top++; data[top] = item; return true;",
        narasi: {
          lengkap: `Naikkan top ke indeks ${state.top}, taruh "${itemBaru}" di data[${state.top}], lalu kembalikan true.`,
          singkat: `Taruh "${itemBaru}" di indeks ${state.top}.`,
        },
      });

      return {
        renderer: "stack-array",
        paramsTerpakai,
        frames,
        keadaanAwal: awal,
        keadaanAkhir: salinKeadaan(state),
        nilaiKembali: true,
        outputCetak: `true ${state.top} ${itemBaru}`,
      };
    }

    // OP-STKA-POP
    if (state.top < 0) {
      frames.push({
        langkahId: "L1",
        state: salinKeadaan(state),
        sorotan: [],
        kodeTerkait: "if (top == -1) return null;",
        narasi: {
          lengkap: "Tumpukan sedang kosong (top == -1), jadi tidak ada elemen untuk diambil. Kembalikan null.",
          singkat: "Stack kosong -> return null.",
        },
      });
      return {
        renderer: "stack-array",
        paramsTerpakai,
        frames,
        keadaanAwal: awal,
        keadaanAkhir: salinKeadaan(state),
        nilaiKembali: null,
        outputCetak: "true -1",
      };
    }

    const diambil = state.data[state.top];
    state.data[state.top] = null;
    state.top -= 1;
    frames.push({
      langkahId: "L2",
      state: salinKeadaan(state),
      sorotan: state.top >= 0 ? [String(state.top)] : [],
      kodeTerkait: "Object hasil = data[top]; data[top] = null; top--; return hasil;",
      narasi: {
        lengkap: `Ambil "${diambil}" dari posisi teratas, kosongkan slotnya, lalu turunkan top menjadi ${state.top}.`,
        singkat: `Ambil "${diambil}", top jadi ${state.top}.`,
      },
    });

    return {
      renderer: "stack-array",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(state),
      nilaiKembali: diambil,
      outputCetak: `${diambil} ${state.top}`,
    };
  }

  // Default: OP-SLL-REMOVE-FIRST (sesuai 10-contoh-unit-sll-removeFirst.md)
  const awal = bangunKeadaanAwalSLL(elemenAwal);
  const state = salinKeadaan(awal);
  const frames: BingkaiVisual[] = [
    {
      langkahId: "L0",
      state: salinKeadaan(state),
      sorotan: [],
      kodeTerkait: "// Keadaan awal sebelum removeFirst()",
      narasi: {
        lengkap:
          state.size === 0
            ? "Antrean list lagi kosong (head dan tail sama-sama null)."
            : `Keadaan awal list punya ${state.size} node. Node terdepan ditunjuk oleh head (${state.nodes[0].data}).`,
        singkat: "Keadaan awal list.",
      },
    },
    {
      langkahId: "L1",
      state: salinKeadaan(state),
      sorotan: [],
      kodeTerkait: "if (isEmpty()) return null;",
      narasi: {
        lengkap:
          state.size === 0
            ? "Cek dulu apakah list kosong. Karena head == null, langsung kembalikan null."
            : "Cek apakah list kosong. Karena masih ada node, lanjut ke langkah berikutnya.",
        singkat: "Cek apakah list kosong.",
      },
    },
  ];

  if (state.size === 0) {
    return {
      renderer: "singly-list",
      paramsTerpakai,
      frames,
      keadaanAwal: awal,
      keadaanAkhir: salinKeadaan(state),
      nilaiKembali: null,
      outputCetak: "true 0",
    };
  }

  const headLamaId = state.pointers.head!;
  const headLamaData = state.nodes.find((n) => n.id === headLamaId)!.data;
  state.pointers.temp = headLamaId;

  frames.push({
    langkahId: "L2",
    state: salinKeadaan(state),
    sorotan: [headLamaId],
    kodeTerkait: "Node temp = head;",
    narasi: {
      lengkap: `Titipkan node pertama ("${headLamaData}") ke variabel temp biar tidak hilang saat head digeser.`,
      singkat: "Simpan head ke temp.",
    },
  });

  if (state.size === 1) {
    state.pointers.head = null;
    state.pointers.tail = null;
    frames.push({
      langkahId: "L3",
      state: salinKeadaan(state),
      sorotan: [headLamaId],
      kodeTerkait: "if (head == tail) { head = null; tail = null; }",
      narasi: {
        lengkap: "List cuma punya satu node. Setelah dilepas list jadi kosong, jadi head dan tail harus sama-sama di-null-kan.",
        singkat: "Satu node: head & tail = null.",
      },
    });
  } else {
    const headBaruId = state.next[headLamaId]!;
    const headBaruData = state.nodes.find((n) => n.id === headBaruId)?.data;
    state.pointers.head = headBaruId;
    frames.push({
      langkahId: "L4",
      state: salinKeadaan(state),
      sorotan: [headLamaId, headBaruId],
      kodeTerkait: "head = head.next;",
      narasi: {
        lengkap: `Karena node lebih dari satu, geser head ke node kedua ("${headBaruData}"). Pointer tail tidak berubah.`,
        singkat: `Geser head ke "${headBaruData}".`,
      },
    });
  }

  state.next[headLamaId] = null;
  frames.push({
    langkahId: "L5",
    state: salinKeadaan(state),
    sorotan: [headLamaId],
    kodeTerkait: "temp.next = null;",
    narasi: {
      lengkap: `Putus panah next milik temp ("${headLamaData}") jadi null supaya node lama benar-benar lepas dari list.`,
      singkat: "Putus temp.next = null.",
    },
  });

  state.size -= 1;
  state.nodes = state.nodes.filter((n) => n.id !== headLamaId);
  delete state.next[headLamaId];

  frames.push({
    langkahId: "L6",
    state: salinKeadaan(state),
    sorotan: state.pointers.head ? [state.pointers.head] : [],
    kodeTerkait: "size--; return temp;",
    narasi: {
      lengkap: `Kurangi size menjadi ${state.size}, lalu kembalikan node temp ("${headLamaData}").`,
      singkat: `size-- (${state.size}), return temp.`,
    },
  });

  const headAkhirData = state.pointers.head
    ? state.nodes.find((n) => n.id === state.pointers.head)?.data
    : null;

  const outputCetak =
    state.size === 0
      ? `${headLamaData} true true`
      : `${headLamaData} ${state.size} ${headAkhirData}`;

  return {
    renderer: "singly-list",
    paramsTerpakai,
    frames,
    keadaanAwal: awal,
    keadaanAkhir: salinKeadaan(state),
    nilaiKembali: headLamaData,
    outputCetak,
  };
}
