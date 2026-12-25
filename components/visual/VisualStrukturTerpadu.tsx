"use client";

/**
 * Komponen Visualisasi Interaktif Terpadu untuk Seluruh 17 Topik Struktur Data:
 * - Linked List (Singly, Doubly, Circular, Priority Queue, Linked Stack)
 * - Queue Array (Circular front/rear)
 * - Stack Array (top)
 * - Tabel Jejak Infix/Postfix
 * - Binary Tree & Complete Binary Tree / Max-Heap (Pohon + Array sinkron)
 * - Graph (Graf SVG + Adjacency Matrix / Adjacency List / Queue BFS / Stack DFS)
 */

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type {
  BingkaiVisualTerpadu,
  KeadaanVisualGraph,
  KeadaanVisualList,
  KeadaanVisualQueue,
  KeadaanVisualStack,
  KeadaanVisualTerpadu,
  KeadaanVisualTraceTable,
  KeadaanVisualTree,
} from "@/lib/konten/jalur-topik-tipe";
import { TeksKode } from "@/components/kode/TeksKode";
import { BarisKodeTersorot } from "@/components/kode/TampilanKodeVSCode";

function koordinatSimpulTree(indeks: number): { x: number; y: number } {
  const level = Math.floor(Math.log2(indeks + 1));
  const posisiDiLevel = indeks - (Math.pow(2, level) - 1);
  const jumlahDiLevel = Math.pow(2, level);
  const lebar = 460;
  const x = ((posisiDiLevel + 0.5) / jumlahDiLevel) * lebar + 20;
  const y = 34 + level * 66;
  return { x, y };
}

function koordinatSimpulGraf(indeks: number, jumlah: number): { x: number; y: number } {
  const cx = 135;
  const cy = 92;
  const r = 64;
  const sudut = -Math.PI / 2 + (indeks * 2 * Math.PI) / Math.max(1, jumlah);
  return {
    x: cx + r * Math.cos(sudut),
    y: cy + r * Math.sin(sudut),
  };
}

export function VisualStrukturTerpadu({
  state,
  sorotan = [],
  judul,
  kompak = false,
}: {
  state: KeadaanVisualTerpadu;
  sorotan?: string[];
  judul?: string;
  kompak?: boolean;
}) {
  // 1. Stack Array
  if (state.jenis === "stack-array") {
    const s = state as KeadaanVisualStack;
    return (
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
          <span className="tg-caps">{judul || "KEADAAN STACK (ARRAY)"}</span>
          <span className="font-mono text-[var(--tg-ink)]">
            top = {s.top} · kapasitas = {s.kapasitas}
          </span>
        </div>
        <div className="mt-4 flex flex-col-reverse gap-2">
          {s.data.map((isi, idx) => {
            const adalahTop = idx === s.top;
            const disorot = sorotan.includes(String(idx));
            return (
              <div
                key={idx}
                className={`flex items-center justify-between rounded-[14px] px-4 py-2.5 font-mono text-xs transition-colors ${
                  adalahTop
                    ? "bg-[var(--tg-accent)] font-extrabold text-[var(--tg-on-accent)]"
                    : disorot
                      ? "bg-[var(--tg-good)] font-bold text-[var(--tg-on-accent)]"
                      : isi !== null
                        ? "bg-[var(--tg-surface)] font-semibold text-[var(--tg-ink)]"
                        : "bg-[var(--tg-surface)]/50 text-[var(--tg-ink-muted)]"
                }`}
              >
                <span>[{idx}]</span>
                <span>{isi !== null ? String(isi) : "(kosong)"}</span>
                <span className="w-14 text-right">
                  {adalahTop && (
                    <span className="rounded-full bg-[var(--tg-ink-fixed)] px-2 py-0.5 text-[10px] text-[#F5F1E8]">
                      top
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Queue Array (Circular / Linear)
  if (state.jenis === "queue-array") {
    const s = state as KeadaanVisualQueue;
    return (
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
          <span className="tg-caps">{judul || "CIRCULAR ARRAY QUEUE"}</span>
          <span className="font-mono text-[var(--tg-ink)]">
            front = {s.front} · rear = {s.rear} · size = {s.size}/{s.kapasitas}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {s.data.map((isi, idx) => {
            const adalahFront = s.size > 0 && idx === s.front;
            const adalahRear = s.size > 0 && idx === s.rear;
            const disorot = sorotan.includes(String(idx));
            return (
              <div
                key={idx}
                className={`flex flex-col items-center rounded-[16px] px-3 py-3 text-center font-mono text-xs transition-colors ${
                  disorot
                    ? "bg-[var(--tg-good)] font-extrabold text-[var(--tg-on-accent)]"
                    : isi !== null
                      ? "bg-[var(--tg-surface)] font-bold text-[var(--tg-ink)]"
                      : "bg-[var(--tg-surface)]/45 text-[var(--tg-ink-muted)]"
                }`}
              >
                <div className="mb-1 flex min-h-[20px] flex-wrap justify-center gap-1">
                  {adalahFront && (
                    <span className="rounded-full bg-[var(--tg-ink-fixed)] px-2 py-0.5 text-[10px] text-[#F5F1E8]">
                      front
                    </span>
                  )}
                  {adalahRear && (
                    <span className="rounded-full bg-[var(--tg-primary)] px-2 py-0.5 text-[10px] text-[var(--tg-on-primary)]">
                      rear
                    </span>
                  )}
                </div>
                <span className="text-[10px] opacity-70">[{idx}]</span>
                <span className="mt-0.5 font-display text-sm font-extrabold">
                  {isi !== null ? String(isi) : "(kosong)"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 3. Trace Table (Infix / Postfix)
  if (state.jenis === "trace-table") {
    const s = state as KeadaanVisualTraceTable;
    return (
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
          <span className="tg-caps">{judul || "TABEL JEJAK STACK"}</span>
          <span className="font-mono text-[var(--tg-ink)]">
            Ekspresi: {s.ekspresi}
            {s.hasilSementara ? ` -> ${s.hasilSementara}` : ""}
          </span>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[360px] border-separate border-spacing-y-1.5 text-left font-mono text-xs">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-[var(--tg-ink-3)]">
                <th className="px-3 py-1">Simbol</th>
                <th className="px-3 py-1">Isi Stack</th>
                <th className="px-3 py-1">Output / Aksi</th>
              </tr>
            </thead>
            <tbody>
              {s.baris.map((b, i) => {
                const disorot = sorotan.includes(String(i));
                return (
                  <tr
                    key={`${b.simbol}-${i}`}
                    className={
                      disorot
                        ? "bg-[var(--tg-good)] font-extrabold text-[var(--tg-on-accent)]"
                        : "bg-[var(--tg-surface)] text-[var(--tg-ink)]"
                    }
                  >
                    <td className="rounded-l-[12px] px-3 py-2 font-bold">{b.simbol}</td>
                    <td className="px-3 py-2">{b.isiStack}</td>
                    <td className="rounded-r-[12px] px-3 py-2">{b.keluaran}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 4. Binary Tree & Tree-Array (BT, CBT, Heap, BST, AVL)
  if (state.jenis === "binary-tree" || state.jenis === "tree-array") {
    const s = state as KeadaanVisualTree;
    const petaIndeks = new Map(s.simpul.map((n) => [n.indeks, n]));
    const levelMaks = s.simpul.reduce(
      (maks, n) => Math.max(maks, Math.floor(Math.log2(n.indeks + 1))),
      0,
    );
    const tinggiSvg = Math.max(130, (levelMaks + 1) * 68 + 26);

    return (
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
          <span className="tg-caps">
            {judul || (state.jenis === "tree-array" ? "VISUALISASI POHON & ARRAY" : "VISUALISASI BINARY TREE")}
          </span>
          {s.urutanKunjungan && s.urutanKunjungan.length > 0 && (
            <span className="font-mono text-[var(--tg-ink)]">
              Urutan: [{s.urutanKunjungan.join(" -> ")}]
            </span>
          )}
        </div>

        <div className="mt-3 overflow-x-auto">
          <svg
            viewBox={`0 0 500 ${tinggiSvg}`}
            className="mx-auto w-full max-w-[500px]"
            role="img"
            aria-label="Diagram struktur pohon biner"
          >
            {/* Garis penghubung induk -> anak */}
            {s.simpul.map((node) => {
              if (node.indeks === 0) return null;
              const parentIdx = Math.floor((node.indeks - 1) / 2);
              if (!petaIndeks.has(parentIdx)) return null;
              const p1 = koordinatSimpulTree(parentIdx);
              const p2 = koordinatSimpulTree(node.indeks);
              return (
                <line
                  key={`e-${node.id}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="currentColor"
                  strokeOpacity={0.35}
                  strokeWidth={2.2}
                />
              );
            })}

            {/* Simpul pohon */}
            {s.simpul.map((node) => {
              const pos = koordinatSimpulTree(node.indeks);
              const disorot = sorotan.includes(node.id);
              return (
                <g key={node.id}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={21}
                    fill={disorot ? "var(--tg-good)" : "var(--tg-surface)"}
                    stroke={disorot ? "var(--tg-ink-fixed)" : "var(--tg-ink)"}
                    strokeWidth={disorot ? 2.5 : 1.5}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    textAnchor="middle"
                    fill={disorot ? "var(--tg-on-accent)" : "var(--tg-ink)"}
                    className="font-display text-[13px] font-extrabold"
                  >
                    {String(node.nilai)}
                  </text>
                  {node.catatan && (
                    <text
                      x={pos.x}
                      y={pos.y + 34}
                      textAnchor="middle"
                      fill="var(--tg-ink-2)"
                      className="font-mono text-[10px] font-bold"
                    >
                      {node.catatan}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {s.arrayTampil && s.arrayTampil.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] font-bold text-[var(--tg-ink-3)]">
              Array:
            </span>
            {s.arrayTampil.map((val, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1 rounded-[10px] bg-[var(--tg-surface)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--tg-ink)]"
              >
                <span className="text-[10px] opacity-60">[{idx}]</span>
                <span>{val === null ? "-" : String(val)}</span>
              </div>
            ))}
          </div>
        )}

        {s.keterangan && (
          <p className="mt-2.5 text-xs font-medium text-[var(--tg-ink-2)]">
            <TeksKode teks={s.keterangan} />
          </p>
        )}
      </div>
    );
  }

  // 5. Graph (Matrix / Adjacency List / BFS / DFS)
  if (state.jenis === "graph") {
    const s = state as KeadaanVisualGraph;
    const matriks = Array.from({ length: s.jumlahSimpul }, () =>
      new Array(s.jumlahSimpul).fill(0),
    );
    const adjList: number[][] = Array.from({ length: s.jumlahSimpul }, () => []);
    for (const [u, v] of s.sisi) {
      if (u < s.jumlahSimpul && v < s.jumlahSimpul) {
        matriks[u][v] = 1;
        if (!adjList[u].includes(v)) adjList[u].push(v);
        if (!s.berarah) {
          matriks[v][u] = 1;
          if (!adjList[v].includes(u)) adjList[v].push(u);
        }
      }
    }
    adjList.forEach((l) => l.sort((a, b) => a - b));

    return (
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
          <span className="tg-caps">
            {judul || `VISUALISASI GRAF (${s.modeGraf.toUpperCase()})`}
          </span>
          <span className="font-mono text-[var(--tg-ink)]">
            V = {s.jumlahSimpul} · E = {s.sisi.length}
          </span>
        </div>

        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {/* Diagram Graf SVG */}
          <div className="flex items-center justify-center rounded-[18px] bg-[var(--tg-surface)] p-2">
            <svg
              viewBox="0 0 270 185"
              className="w-full max-w-[270px]"
              role="img"
              aria-label="Diagram simpul dan sisi graf"
            >
              {s.sisi.map(([u, v], idx) => {
                const p1 = koordinatSimpulGraf(u, s.jumlahSimpul);
                const p2 = koordinatSimpulGraf(v, s.jumlahSimpul);
                return (
                  <line
                    key={`g-e-${idx}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="currentColor"
                    strokeOpacity={0.45}
                    strokeWidth={2.5}
                  />
                );
              })}
              {Array.from({ length: s.jumlahSimpul }, (_, i) => {
                const pos = koordinatSimpulGraf(i, s.jumlahSimpul);
                const aktif = s.simpulAktif === i;
                const dikunjungi = s.terkunjungi?.includes(i);
                const disorot = sorotan.includes(String(i));
                const fill = aktif
                  ? "var(--tg-accent)"
                  : dikunjungi || disorot
                    ? "var(--tg-good)"
                    : "var(--tg-inset)";
                const teksFill =
                  aktif || dikunjungi || disorot
                    ? "var(--tg-on-accent)"
                    : "var(--tg-ink)";
                return (
                  <g key={`g-v-${i}`}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={19}
                      fill={fill}
                      stroke="var(--tg-ink)"
                      strokeWidth={aktif ? 2.6 : 1.5}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 5}
                      textAnchor="middle"
                      fill={teksFill}
                      className="font-display text-[13px] font-extrabold"
                    >
                      {i}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Panel Representasi Kanan */}
          <div className="flex flex-col justify-center space-y-2.5 rounded-[18px] bg-[var(--tg-surface)] p-3.5 font-mono text-xs">
            {s.modeGraf === "matrix" && (
              <div>
                <p className="mb-2 text-[11px] font-bold text-[var(--tg-ink-3)]">
                  Adjacency Matrix ({s.jumlahSimpul}x{s.jumlahSimpul})
                </p>
                <table className="w-full text-center">
                  <thead>
                    <tr className="text-[10px] text-[var(--tg-ink-3)]">
                      <th />
                      {Array.from({ length: s.jumlahSimpul }, (_, j) => (
                        <th key={j} className="pb-1">
                          {j}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matriks.map((baris, r) => (
                      <tr key={r}>
                        <td className="pr-2 font-bold text-[var(--tg-ink-3)]">{r}</td>
                        {baris.map((val, c) => (
                          <td
                            key={c}
                            className={`rounded-md py-1 font-bold ${
                              val === 1
                                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                : "text-[var(--tg-ink-muted)]"
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {s.modeGraf === "adj-list" && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-[var(--tg-ink-3)]">
                  Daftar Ketetanggaan (Adjacency List)
                </p>
                {adjList.map((tetangga, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-[10px] bg-[var(--tg-inset)] px-3 py-1.5"
                  >
                    <span className="font-extrabold text-[var(--tg-ink)]">
                      adj[{idx}]
                    </span>
                    <span className="text-[var(--tg-ink-3)]">-&gt;</span>
                    <span className="font-bold text-[var(--tg-ink)]">
                      {tetangga.length > 0 ? tetangga.join(" -> ") : "kosong"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {(s.modeGraf === "bfs" || s.modeGraf === "dfs") && (
              <div className="space-y-2.5">
                {s.strukturBantu && (
                  <div className="rounded-[12px] bg-[var(--tg-inset)] p-2.5">
                    <p className="text-[10px] font-bold uppercase text-[var(--tg-ink-3)]">
                      Isi {s.strukturBantu.label}
                    </p>
                    <p className="mt-1 font-bold text-[var(--tg-ink)]">
                      [{s.strukturBantu.isi.join(", ")}]
                    </p>
                  </div>
                )}
                <div className="rounded-[12px] bg-[var(--tg-inset)] p-2.5">
                  <p className="text-[10px] font-bold uppercase text-[var(--tg-ink-3)]">
                    Sudah Dikunjungi (visited)
                  </p>
                  <p className="mt-1 font-bold text-[var(--tg-ink)]">
                    [{s.terkunjungi?.join(", ") || "-"}]
                  </p>
                </div>
                <div className="rounded-[12px] bg-[var(--tg-good)] p-2.5 text-[var(--tg-on-accent)]">
                  <p className="text-[10px] font-bold uppercase opacity-80">
                    Urutan Kunjungan
                  </p>
                  <p className="mt-1 font-extrabold">
                    [{s.urutanHasil?.join(" -> ") || "mulai"}]
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 6. Semua Varian Linked List (singly, doubly, circular, priority, stack-list)
  const s = state as KeadaanVisualList;
  const labelJudulBawaan: Record<KeadaanVisualList["jenis"], string> = {
    "singly-list": "SINGLY LINKED LIST",
    "doubly-list": "DOUBLY LINKED LIST (DUA ARAH)",
    "circular-list": "CIRCULAR LINKED LIST (MELINGKAR)",
    "priority-list": "PRIORITY QUEUE (PRN KECIL = PRIORITAS TINGGI)",
    "stack-list": "STACK LINKED LIST (TOP DI DEPAN)",
  };
  const panah = s.jenis === "doubly-list" ? "<->" : "->";

  return (
    <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--tg-ink-muted)]">
        <span className="tg-caps">{judul || labelJudulBawaan[s.jenis]}</span>
        <span className="font-mono text-[var(--tg-ink)]">size = {s.size}</span>
      </div>

      <div className="mt-4 flex min-h-[104px] flex-wrap items-center gap-2.5 overflow-x-auto pb-1">
        {s.nodes.length === 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--tg-ink-fixed)] px-3 py-1 font-mono text-xs font-bold text-[#F5F1E8]">
              {s.jenis === "stack-list" ? "top -> null" : "head -> null"}
            </span>
            {s.jenis !== "stack-list" && s.jenis !== "priority-list" && (
              <span className="rounded-full bg-[var(--tg-primary)] px-3 py-1 font-mono text-xs font-bold text-[var(--tg-on-primary)]">
                tail -&gt; null
              </span>
            )}
          </div>
        ) : (
          s.nodes.map((node, idx) => {
            const labelPointer: { nama: string; gaya: string }[] = [];
            if (s.pointers.top === node.id) {
              labelPointer.push({ nama: "top", gaya: "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]" });
            }
            if (s.pointers.head === node.id) {
              labelPointer.push({ nama: "head", gaya: "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]" });
            }
            if (s.pointers.baru === node.id) {
              labelPointer.push({ nama: "baru", gaya: "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]" });
            }
            if (s.pointers.temp === node.id) {
              labelPointer.push({ nama: "temp", gaya: "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]" });
            }
            if (s.pointers.current === node.id) {
              labelPointer.push({ nama: "cur", gaya: "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]" });
            }
            if (s.pointers.tail === node.id) {
              labelPointer.push({ nama: "tail", gaya: "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]" });
            }

            const disorot = sorotan.includes(node.id);
            return (
              <div key={node.id} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className="mb-1.5 flex min-h-[22px] flex-wrap justify-center gap-1">
                    {labelPointer.map((p) => (
                      <span
                        key={p.nama}
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${p.gaya}`}
                      >
                        {p.nama}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`min-w-[84px] rounded-[16px] px-3 py-2.5 text-center transition-colors ${
                      disorot
                        ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                        : "bg-[var(--tg-surface)] text-[var(--tg-ink)]"
                    }`}
                  >
                    <div className="text-[9px] font-bold uppercase tracking-wider opacity-70">
                      {node.prioritas !== undefined ? `PRN ${node.prioritas}` : "NODE"}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-extrabold">
                      {String(node.data)}
                    </div>
                  </div>
                </div>
                {idx < s.nodes.length - 1 ? (
                  <span
                    className="mt-5 font-mono text-xs font-extrabold text-[var(--tg-ink)]"
                    aria-hidden="true"
                  >
                    {panah}
                  </span>
                ) : (
                  <span className="mt-5 rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--tg-ink-muted)]">
                    {s.jenis === "circular-list" ? "-> head" : "-> null"}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export function PemutarVisualTerpadu({
  frames,
  judul,
}: {
  frames: BingkaiVisualTerpadu[];
  judul?: string;
}) {
  const [indeks, setIndeks] = useState(0);
  const [sedangPutar, setSedangPutar] = useState(false);

  useEffect(() => {
    setIndeks(0);
    setSedangPutar(false);
  }, [frames]);

  useEffect(() => {
    if (!sedangPutar || frames.length <= 1) return;
    const jeda = window.setInterval(() => {
      setIndeks((i) => {
        if (i >= frames.length - 1) {
          setSedangPutar(false);
          return i;
        }
        return i + 1;
      });
    }, 1500);
    return () => window.clearInterval(jeda);
  }, [sedangPutar, frames.length]);

  const aktif = frames[Math.min(indeks, Math.max(0, frames.length - 1))];
  if (!aktif) return null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
          Langkah {indeks + 1} dari {frames.length}
        </p>
        {frames.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSedangPutar(false);
                setIndeks((i) => Math.max(0, i - 1));
              }}
              disabled={indeks === 0}
              aria-label="Langkah sebelumnya"
              className="tg-btn tg-btn--soft tg-btn--sm disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (indeks >= frames.length - 1) setIndeks(0);
                setSedangPutar((p) => !p);
              }}
              className="tg-btn tg-btn--primary tg-btn--sm"
            >
              {sedangPutar ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Putar</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSedangPutar(false);
                setIndeks((i) => Math.min(frames.length - 1, i + 1));
              }}
              disabled={indeks >= frames.length - 1}
              aria-label="Langkah berikutnya"
              className="tg-btn tg-btn--soft tg-btn--sm disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSedangPutar(false);
                setIndeks(0);
              }}
              aria-label="Ulangi visualisasi"
              className="tg-btn tg-btn--soft tg-btn--sm"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <VisualStrukturTerpadu
        state={aktif.state}
        sorotan={aktif.sorotan}
        judul={judul}
      />

      <div className="tg-inset flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 text-sm font-semibold tg-prosa text-[var(--tg-ink)]">
          <TeksKode teks={aktif.narasi} />
        </p>
        {aktif.kodeTerkait && (
          <div className="max-w-full shrink-0 overflow-x-auto rounded-[12px] border border-[#333333] bg-[#1e1e1e] px-3.5 py-2 font-mono text-xs text-[#d4d4d4]">
            <BarisKodeTersorot baris={aktif.kodeTerkait} />
          </div>
        )}
      </div>
    </div>
  );
}
