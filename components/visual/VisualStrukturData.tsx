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
import { TeksKode } from "@/components/kode/TeksKode";
import { BarisKodeTersorot } from "@/components/kode/TampilanKodeVSCode";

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
      <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
        <div className="flex items-center justify-between text-xs font-bold text-[var(--tg-ink-muted)]">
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
                className={`flex items-center justify-between rounded-[14px] px-4 py-2.5 font-mono text-xs transition-all ${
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

  const s = state as KeadaanSLL;
  return (
    <div className={`tg-inset ${kompak ? "p-3.5" : "p-5"}`}>
      <div className="flex items-center justify-between text-xs font-bold text-[var(--tg-ink-muted)]">
        <span className="tg-caps">{judul || "KEADAAN SINGLY LINKED LIST"}</span>
        <span className="font-mono text-[var(--tg-ink)]">size = {s.size}</span>
      </div>

      <div className="mt-4 flex min-h-[118px] flex-wrap items-center gap-2.5 overflow-x-auto pb-1">
        {s.nodes.length === 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--tg-ink-fixed)] px-3 py-1 font-mono text-xs font-bold text-[#F5F1E8]">
              head -&gt; null
            </span>
            <span className="rounded-full bg-[var(--tg-primary)] px-3 py-1 font-mono text-xs font-bold text-[var(--tg-on-primary)]">
              tail -&gt; null
            </span>
            {s.pointers.temp && (
              <span className="rounded-full bg-[var(--tg-accent)] px-3 py-1 font-mono text-xs font-bold text-[var(--tg-on-accent)]">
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
                gaya: "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]",
              });
            }
            if (s.pointers.baru === node.id) {
              labelPointer.push({
                nama: "input",
                gaya: "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]",
              });
            }
            if (s.pointers.head === node.id) {
              labelPointer.push({
                nama: "head",
                gaya: "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]",
              });
            }
            if (s.pointers.current === node.id) {
              labelPointer.push({
                nama: "current",
                gaya: "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]",
              });
            }
            if (s.pointers.tail === node.id) {
              labelPointer.push({
                nama: "tail",
                gaya: "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]",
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
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${p.gaya}`}
                      >
                        {p.nama}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`min-w-[88px] rounded-[16px] px-3 py-2.5 text-center transition-all duration-300 ${
                      s.pointers.temp === node.id && s.pointers.head !== node.id
                        ? "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                        : disorot
                          ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                          : "bg-[var(--tg-surface)] text-[var(--tg-ink)]"
                    }`}
                  >
                    <div className="text-[9px] font-bold uppercase tracking-wider opacity-70">
                      NODE
                    </div>
                    <div className="mt-0.5 font-display text-sm font-extrabold">
                      {String(node.data)}
                    </div>
                    <div className="mt-1 pt-0.5 font-mono text-[10px] opacity-75">
                      next: {nextId ? "->" : "null"}
                    </div>
                  </div>
                </div>
                {idx < s.nodes.length - 1 ? (
                  <span
                    className="mt-5 font-mono text-sm font-bold text-[var(--tg-ink)]"
                    aria-hidden="true"
                  >
                    {nextId ? "->" : "x"}
                  </span>
                ) : (
                  <span className="mt-5 rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--tg-ink-muted)]">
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
        <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
          Langkah {indeks + 1} · <TeksKode teks={frameAktif.narasi.singkat} />
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSuaraAktif((s) => !s)}
            aria-label={suaraAktif ? "Matikan efek suara" : "Aktifkan efek suara"}
            aria-pressed={suaraAktif}
            className="tg-btn tg-btn--soft tg-btn--sm"
          >
            {suaraAktif ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{suaraAktif ? "Suara Aktif" : "Suara Mati"}</span>
          </button>
          <span className="tg-chip font-mono">
            Langkah {indeks + 1} / {frames.length}
          </span>
        </div>
      </div>

      <VisualStrukturData
        state={frameAktif.state}
        sorotan={frameAktif.sorotan}
      />

      <div className="tg-inset p-4">
        <p className="text-sm leading-relaxed text-[var(--tg-ink)]">
          <TeksKode teks={teksNarasi} />
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {frames.length > 1 ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSedangPutar(false);
                  setIndeks(0);
                }}
                className="tg-btn tg-btn--surface tg-btn--sm"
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
                className="tg-btn tg-btn--surface tg-btn--sm"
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
                  putarSuaraLangkah(suaraAktif);
                }}
                disabled={indeks >= frames.length - 1}
                className="tg-btn tg-btn--accent tg-btn--sm"
              >
                <span>Langkah</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <span className="text-xs font-semibold text-[var(--tg-ink-muted)]">
              Mode level ini menampilkan keadaan awal saja sebagai tantangan mandiri.
            </span>
          )}

          <code className="rounded-[12px] border border-[#333333] bg-[#1e1e1e] px-3.5 py-1.5 font-mono text-xs">
            <BarisKodeTersorot baris={frameAktif.kodeTerkait} bahasa="java" />
          </code>
        </div>
      </div>
    </div>
  );
}
