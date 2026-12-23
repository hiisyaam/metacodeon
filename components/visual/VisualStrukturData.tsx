"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type {
  BingkaiVisual,
  KeadaanSLL,
  KeadaanStackArray,
  KeadaanStrukturData,
} from "@/lib/simulator/mesin-simulator";
import { putarSuaraLangkah } from "@/lib/suara";

interface PropsVisualStruktur {
  state: KeadaanStrukturData;
  sorotan?: string[];
  judul?: string;
  kompak?: boolean;
}

export function VisualStrukturData({
  state,
  sorotan = [],
  judul,
  kompak = false,
}: PropsVisualStruktur) {
  if (state.jenis === "stack-array") {
    const s = state as KeadaanStackArray;
    return (
      <div className={`rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex items-center justify-between text-xs font-bold text-[#42544D]">
          <span>{judul || "KEADAAN STACK (ARRAY)"}</span>
          <span className="font-mono text-[#11241E]">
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
                className={`flex items-center justify-between rounded-xl border-2 px-4 py-2.5 font-mono text-xs transition-all ${
                  adalahTop
                    ? "border-[#11241E] bg-[#F6D34B]/45 font-extrabold text-[#11241E]"
                    : disorot
                      ? "border-[#164435] bg-[#CBEAD5] font-bold text-[#11241E]"
                      : isi !== null
                        ? "border-[#CFC8B6] bg-[#F6F3EB] font-semibold text-[#11241E]"
                        : "border-dashed border-[#CFC8B6] bg-[#F6F3EB]/50 text-[#5B6863]"
                }`}
              >
                <span>[{idx}]</span>
                <span>{isi !== null ? String(isi) : "(kosong)"}</span>
                <span className="w-14 text-right">
                  {adalahTop && (
                    <span className="rounded bg-[#11241E] px-1.5 py-0.5 text-[10px] text-[#F6F3EB]">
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

  const s = state as KeadaanSLL;
  return (
    <div className={`rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] ${kompak ? "p-3.5" : "p-5"}`}>
      <div className="flex items-center justify-between text-xs font-bold text-[#42544D]">
        <span>{judul || "KEADAAN SINGLY LINKED LIST"}</span>
        <span className="font-mono text-[#11241E]">size = {s.size}</span>
      </div>

      <div className="mt-4 flex min-h-[118px] flex-wrap items-center gap-2.5 overflow-x-auto pb-1">
        {s.nodes.length === 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#11241E] px-2.5 py-1 font-mono text-xs font-bold text-[#F6F3EB]">
              head -&gt; null
            </span>
            <span className="rounded-lg bg-[#164435] px-2.5 py-1 font-mono text-xs font-bold text-[#F6F3EB]">
              tail -&gt; null
            </span>
            {s.pointers.temp && (
              <span className="rounded-lg bg-[#F6D34B] px-2.5 py-1 font-mono text-xs font-bold text-[#11241E]">
                temp (dilepas)
              </span>
            )}
          </div>
        ) : (
          s.nodes.map((node, idx) => {
            const labelPointer: { nama: string; gaya: string }[] = [];
            if (s.pointers.temp === node.id) {
              labelPointer.push({
                nama: "temp",
                gaya: "bg-[#F6D34B] text-[#11241E]",
              });
            }
            if (s.pointers.baru === node.id) {
              labelPointer.push({
                nama: "input",
                gaya: "bg-[#F6D34B] text-[#11241E]",
              });
            }
            if (s.pointers.head === node.id) {
              labelPointer.push({
                nama: "head",
                gaya: "bg-[#11241E] text-[#F6F3EB]",
              });
            }
            if (s.pointers.current === node.id) {
              labelPointer.push({
                nama: "current",
                gaya: "bg-[#B93815] text-[#F6F3EB]",
              });
            }
            if (s.pointers.tail === node.id) {
              labelPointer.push({
                nama: "tail",
                gaya: "bg-[#164435] text-[#F6F3EB]",
              });
            }

            const disorot = sorotan.includes(node.id);
            const nextId = s.next[node.id];

            return (
              <div key={node.id} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className="mb-1.5 flex min-h-[22px] flex-wrap justify-center gap-1">
                    {labelPointer.map((p) => (
                      <span
                        key={p.nama}
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${p.gaya}`}
                      >
                        {p.nama}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`min-w-[88px] rounded-xl border-2 px-3 py-2 text-center transition-all duration-300 ${
                      s.pointers.temp === node.id && s.pointers.head !== node.id
                        ? "border-[#11241E] bg-[#F6D34B]/40"
                        : disorot
                          ? "border-[#164435] bg-[#CBEAD5]"
                          : "border-[#CFC8B6] bg-[#F6F3EB]"
                    }`}
                  >
                    <div className="text-[9px] font-bold uppercase tracking-wider text-[#42544D]">
                      NODE
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-[#11241E]">
                      {String(node.data)}
                    </div>
                    <div className="mt-1 border-t border-[#11241E]/10 pt-0.5 font-mono text-[10px] text-[#42544D]">
                      next: {nextId ? "->" : "null"}
                    </div>
                  </div>
                </div>
                {idx < s.nodes.length - 1 ? (
                  <span
                    className="mt-5 font-mono text-sm font-bold text-[#164435]"
                    aria-hidden="true"
                  >
                    {nextId ? "->" : "x"}
                  </span>
                ) : (
                  <span className="mt-5 rounded-lg bg-[#E7E2D4] px-2 py-0.5 font-mono text-[11px] font-bold text-[#42544D]">
                    -&gt; null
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

interface PropsPemutarVisualisasi {
  frames: BingkaiVisual[];
  modeVisualisasi:
    | "animasi_narasi"
    | "animasi_singkat"
    | "manual"
    | "awal_akhir"
    | "awal";
  saatSelesaiPutar?: () => void;
}

export function PemutarVisualisasi({
  frames,
  modeVisualisasi,
  saatSelesaiPutar,
}: PropsPemutarVisualisasi) {
  const [indeks, setIndeks] = useState(0);
  const [sedangPutar, setSedangPutar] = useState(
    modeVisualisasi === "animasi_narasi" || modeVisualisasi === "animasi_singkat",
  );
  const [suaraAktif, setSuaraAktif] = useState(false);

  const frameAktif = frames[Math.min(indeks, frames.length - 1)];

  useEffect(() => {
    if (!sedangPutar || frames.length <= 1) return;
    const jeda = window.setInterval(() => {
      setIndeks((i) => {
        if (i >= frames.length - 1) {
          setSedangPutar(false);
          saatSelesaiPutar?.();
          return i;
        }
        putarSuaraLangkah(suaraAktif);
        return i + 1;
      });
    }, 1100);
    return () => window.clearInterval(jeda);
  }, [sedangPutar, frames.length, suaraAktif, saatSelesaiPutar]);

  useEffect(() => {
    if (frames.length <= 1 || indeks === frames.length - 1) {
      saatSelesaiPutar?.();
    }
  }, [indeks, frames.length, saatSelesaiPutar]);

  if (!frameAktif) return null;

  const teksNarasi =
    modeVisualisasi === "animasi_singkat"
      ? frameAktif.narasi.singkat
      : frameAktif.narasi.lengkap;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-[#11241E]">
          {frameAktif.langkahId} · {frameAktif.narasi.singkat}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSuaraAktif((s) => !s)}
            aria-label={suaraAktif ? "Matikan efek suara" : "Aktifkan efek suara"}
            aria-pressed={suaraAktif}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CFC8B6] bg-[#EFECE3] px-2.5 text-xs font-bold text-[#11241E] hover:bg-[#E5DFCF]"
          >
            {suaraAktif ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{suaraAktif ? "Suara Aktif" : "Suara Mati"}</span>
          </button>
          <span className="rounded-lg border border-[#CFC8B6] bg-[#F6F3EB] px-2.5 py-1 font-mono text-xs font-bold text-[#11241E]">
            Langkah {indeks + 1} / {frames.length}
          </span>
        </div>
      </div>

      <VisualStrukturData
        state={frameAktif.state}
        sorotan={frameAktif.sorotan}
      />

      <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4">
        <p className="text-sm leading-relaxed text-[#11241E]">{teksNarasi}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {frames.length > 1 ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSedangPutar(false);
                  setIndeks(0);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-3 text-xs font-bold text-[#11241E] hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Awal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSedangPutar(false);
                  setIndeks((i) => Math.max(0, i - 1));
                  putarSuaraLangkah(suaraAktif);
                }}
                disabled={indeks === 0}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-3 text-xs font-bold text-[#11241E] hover:bg-white disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (indeks >= frames.length - 1) setIndeks(0);
                  setSedangPutar((p) => !p);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E5945]"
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
                  putarSuaraLangkah(suaraAktif);
                }}
                disabled={indeks >= frames.length - 1}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#F6D34B] px-4 text-xs font-extrabold text-[#11241E] hover:bg-[#EBC435] disabled:opacity-40"
              >
                <span>Langkah</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <span className="text-xs font-semibold text-[#42544D]">
              Mode level ini menampilkan keadaan awal saja sebagai tantangan mandiri.
            </span>
          )}

          <code className="rounded-lg bg-[#164435] px-3 py-1.5 font-mono text-xs text-[#F6D34B]">
            {frameAktif.kodeTerkait}
          </code>
        </div>
      </div>
    </div>
  );
}
