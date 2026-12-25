import type {
  KeadaanVisualGraph,
  KeadaanVisualList,
  KeadaanVisualQueue,
  KeadaanVisualStack,
  KeadaanVisualTraceTable,
  KeadaanVisualTree,
  SimpulPohonVisual,
} from "../jalur-topik-tipe";

export const KELAS_NODE = `public class Node {
    Object data;
    Node next;

    public Node(Object data) {
        this.data = data;
        this.next = null;
    }
}`;

export const KELAS_NODE_2P = `public class Node2P {
    Object data;
    Node2P next;
    Node2P prev;

    public Node2P(Object data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}`;

export const KELAS_PQ_NODE = `public class PQNode {
    Object inf;
    int prn;
    PQNode next;

    public PQNode(Object inf, int prn) {
        this.inf = inf;
        this.prn = prn;
        this.next = null;
    }
}`;

export const KELAS_TREE_NODE = `public class TreeNode {
    int key;
    TreeNode left;
    TreeNode right;

    public TreeNode(int key) {
        this.key = key;
    }
}`;

export const KELAS_AVL_NODE = `public class AvlNode {
    int key;
    int height;
    AvlNode left;
    AvlNode right;

    public AvlNode(int key) {
        this.key = key;
        this.height = 1;
    }
}`;

export function buatList(
  jenis: KeadaanVisualList["jenis"],
  items: (string | number)[],
  opsi?: {
    headIdx?: number | null;
    tailIdx?: number | null;
    topIdx?: number | null;
    currentIdx?: number | null;
    baruIdx?: number | null;
    tempIdx?: number | null;
    prioritas?: number[];
  },
): KeadaanVisualList {
  const nodes = items.map((data, idx) => ({
    id: `n${idx}`,
    data,
    ...(opsi?.prioritas ? { prioritas: opsi.prioritas[idx] } : {}),
  }));
  const idKe = (i: number | null | undefined) =>
    i === null || i === undefined || i < 0 || i >= nodes.length ? null : nodes[i].id;

  const defaultHead = nodes.length > 0 ? nodes[0].id : null;
  const defaultTail = nodes.length > 0 ? nodes[nodes.length - 1].id : null;

  return {
    jenis,
    nodes,
    pointers: {
      head:
        jenis === "stack-list"
          ? undefined
          : opsi && "headIdx" in opsi
            ? idKe(opsi.headIdx)
            : defaultHead,
      tail:
        jenis === "stack-list" || jenis === "priority-list"
          ? undefined
          : opsi && "tailIdx" in opsi
            ? idKe(opsi.tailIdx)
            : defaultTail,
      top:
        jenis === "stack-list"
          ? opsi && "topIdx" in opsi
            ? idKe(opsi.topIdx)
            : defaultHead
          : undefined,
      current: idKe(opsi?.currentIdx),
      baru: idKe(opsi?.baruIdx),
      temp: idKe(opsi?.tempIdx),
    },
    size: nodes.length,
  };
}

export function buatQueue(
  data: (string | number | null)[],
  front: number,
  rear: number,
  size: number,
): KeadaanVisualQueue {
  return {
    jenis: "queue-array",
    data,
    front,
    rear,
    size,
    kapasitas: data.length,
  };
}

export function buatStack(
  data: (string | number | null)[],
  top: number,
): KeadaanVisualStack {
  return {
    jenis: "stack-array",
    data,
    top,
    kapasitas: data.length,
  };
}

export function buatTrace(
  ekspresi: string,
  baris: { simbol: string; isiStack: string; keluaran: string }[],
  hasilSementara?: string,
): KeadaanVisualTraceTable {
  return {
    jenis: "trace-table",
    ekspresi,
    baris,
    hasilSementara,
  };
}

export function buatTree(
  jenis: "binary-tree" | "tree-array",
  simpul: SimpulPohonVisual[],
  opsi?: {
    urutanKunjungan?: (string | number)[];
    arrayTampil?: (number | string | null)[];
    keterangan?: string;
  },
): KeadaanVisualTree {
  return {
    jenis,
    simpul,
    urutanKunjungan: opsi?.urutanKunjungan,
    arrayTampil: opsi?.arrayTampil,
    keterangan: opsi?.keterangan,
  };
}

export function buatGraph(
  modeGraf: KeadaanVisualGraph["modeGraf"],
  jumlahSimpul: number,
  sisi: [number, number][],
  opsi?: {
    berarah?: boolean;
    simpulAktif?: number | null;
    terkunjungi?: number[];
    strukturBantu?: { label: string; isi: number[] };
    urutanHasil?: number[];
  },
): KeadaanVisualGraph {
  return {
    jenis: "graph",
    modeGraf,
    jumlahSimpul,
    sisi,
    berarah: opsi?.berarah ?? false,
    simpulAktif: opsi?.simpulAktif ?? null,
    terkunjungi: opsi?.terkunjungi ?? [],
    strukturBantu: opsi?.strukturBantu,
    urutanHasil: opsi?.urutanHasil,
  };
}
