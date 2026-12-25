"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Code2, Copy, Lock, RotateCcw, Wand2 } from "lucide-react";
import {
  buangIndentasiUmum,
  rapikanIndentasiKode,
  tokenisasiBarisKode,
  WARNA_TOKEN_VSCODE,
} from "@/lib/kode/sorot-java";

/** Render satu baris kode dengan pewarnaan sintaks VS Code Dark+ */
export function BarisKodeTersorot({
  baris,
  bahasa = "java",
}: {
  baris: string;
  bahasa?: "java" | "pseudocode";
}) {
  const token = useMemo(() => tokenisasiBarisKode(baris, bahasa), [baris, bahasa]);
  if (!baris) return <span>&nbsp;</span>;
  return (
    <>
      {token.map((t, idx) => (
        <span key={idx} className={WARNA_TOKEN_VSCODE[t.jenis]}>
          {t.teks}
        </span>
      ))}
    </>
  );
}

interface PropsBlokKodeVSCode {
  kode: string;
  namaBerkas?: string;
  bahasa?: "java" | "pseudocode";
  tampilkanHeader?: boolean;
  tampilkanSalin?: boolean;
  rapikanOtomatis?: boolean;
  barisMulai?: number;
  /** Mode interaktif pilih baris (untuk latihan mencari kesalahan sintaks/logika) */
  barisDipilih?: number | null;
  saatPilihBaris?: (nomorBaris: number) => void;
  nonaktifPilih?: boolean;
  labelAksiBaris?: string;
  className?: string;
}

/**
 * Tampilan kode hanya-baca (atau pilih baris) bergaya VS Code Dark+
 * dengan nomor baris, indentasi rapi, dan syntax highlighting.
 */
export function BlokKodeVSCode({
  kode,
  namaBerkas,
  bahasa = "java",
  tampilkanHeader = true,
  tampilkanSalin = true,
  rapikanOtomatis = false,
  barisMulai = 1,
  barisDipilih = null,
  saatPilihBaris,
  nonaktifPilih = false,
  labelAksiBaris,
  className = "",
}: PropsBlokKodeVSCode) {
  const [tersalin, setTersalin] = useState(false);

  const kodeTampil = useMemo(() => {
    const dasar = buangIndentasiUmum(kode);
    return rapikanOtomatis ? rapikanIndentasiKode(dasar, bahasa) : dasar;
  }, [kode, rapikanOtomatis, bahasa]);

  const daftarBaris = useMemo(() => kodeTampil.split("\n"), [kodeTampil]);

  const salinKode = async () => {
    try {
      await navigator.clipboard.writeText(kodeTampil);
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 1800);
    } catch {
      // Abaikan jika clipboard tidak tersedia
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-[18px] border border-[#333333] bg-[#1e1e1e] text-[#d4d4d4] ${className}`.trim()}
    >
      {tampilkanHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2d2d2d] bg-[#252526] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-3.5 w-3.5 text-[#4ec9b0]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-[#d4d4d4]">
              {namaBerkas || (bahasa === "pseudocode" ? "Pseudocode" : "Java")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#323233] px-2 py-0.5 font-mono text-[11px] font-medium text-[#9cdcfe]">
              {bahasa === "pseudocode" ? "Pseudocode" : "Java"}
            </span>
            {tampilkanSalin && !saatPilihBaris && (
              <button
                type="button"
                onClick={() => void salinKode()}
                aria-label="Salin potongan kode"
                className="inline-flex h-7 items-center gap-1.5 rounded bg-[#323233] px-2.5 text-[11px] font-semibold text-[#d4d4d4] transition-colors hover:bg-[#3e3e42]"
              >
                {tersalin ? (
                  <>
                    <Check className="h-3 w-3 text-[#7ec699]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {labelAksiBaris && (
        <div className="border-b border-[#2d2d2d] bg-[#252526]/70 px-4 py-2 text-xs font-medium text-[#9cdcfe]">
          {labelAksiBaris}
        </div>
      )}

      <div className="overflow-x-auto py-3 font-mono text-[13px] leading-[1.65]">
        {saatPilihBaris ? (
          <div role="radiogroup" aria-label="Pilih baris kode">
            {daftarBaris.map((baris, idx) => {
              const no = barisMulai + idx;
              const aktif = barisDipilih === no;
              return (
                <button
                  key={no}
                  type="button"
                  role="radio"
                  aria-checked={aktif}
                  disabled={nonaktifPilih}
                  onClick={() => saatPilihBaris(no)}
                  className={`flex w-full items-start text-left transition-colors ${
                    aktif
                      ? "bg-[#264f78] ring-1 ring-inset ring-[#569cd6]"
                      : "hover:bg-[#2a2d2e]"
                  }`}
                >
                  <span
                    className={`w-11 shrink-0 select-none border-r border-[#2d2d2d] pr-3 text-right text-xs leading-[1.65] ${
                      aktif ? "font-bold text-[#dcdcaa]" : "text-[#9ca3af]"
                    }`}
                  >
                    {no}
                  </span>
                  <span className="whitespace-pre pl-4 pr-4">
                    <BarisKodeTersorot baris={baris} bahasa={bahasa} />
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="min-w-max">
            {daftarBaris.map((baris, idx) => {
              const no = barisMulai + idx;
              return (
                <div
                  key={no}
                  className="flex items-start hover:bg-[#2a2d2e]/60"
                >
                  <span className="w-11 shrink-0 select-none border-r border-[#2d2d2d] pr-3 text-right text-xs leading-[1.65] text-[#9ca3af]">
                    {no}
                  </span>
                  <span className="whitespace-pre pl-4 pr-4">
                    <BarisKodeTersorot baris={baris} bahasa={bahasa} />
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

interface PropsEditorTeksVSCode {
  id: string;
  labelAria: string;
  namaBerkas: string;
  nilai: string;
  saatUbah: (kodeBaru: string) => void;
  kodeAtasTerkunci?: string;
  kodeBawahTerkunci?: string;
  indentDasarFormat?: number;
  tinggiMinimumBaris?: number;
  saatReset?: () => void;
  berkasTabLain?: { nama: string; isi: string }[];
  tampilkanInfoMode?: string;
}

/**
 * Editor kode Java interaktif bergaya VS Code Dark+:
 * - Nomor baris kontinu (termasuk region terkunci atas & bawah)
 * - Syntax highlighting real-time tersinkronisasi piksel-ke-piksel
 * - Tombol "Rapikan Kode" (auto-indentasi) & "Reset"
 * - Dukungan tombol Tab, Shift+Tab, dan Enter auto-indent
 */
export function EditorTeksVSCode({
  id,
  labelAria,
  namaBerkas,
  nilai,
  saatUbah,
  kodeAtasTerkunci = "",
  kodeBawahTerkunci = "",
  indentDasarFormat = 0,
  tinggiMinimumBaris = 12,
  saatReset,
  berkasTabLain = [],
  tampilkanInfoMode,
}: PropsEditorTeksVSCode) {
  const [tabAktif, setTabAktif] = useState(namaBerkas);
  const [barisKursor, setBarisKursor] = useState(1);
  const [kolomKursor, setKolomKursor] = useState(1);
  const [baruDirapikan, setBaruDirapikan] = useState(false);

  const areaRef = useRef<HTMLTextAreaElement>(null);
  const sorotRef = useRef<HTMLDivElement>(null);

  const barisAtas = useMemo(
    () => (kodeAtasTerkunci ? kodeAtasTerkunci.split("\n") : []),
    [kodeAtasTerkunci],
  );
  const barisEdit = useMemo(() => nilai.split("\n"), [nilai]);
  const barisBawah = useMemo(
    () => (kodeBawahTerkunci ? kodeBawahTerkunci.split("\n") : []),
    [kodeBawahTerkunci],
  );

  const nomorMulaiEdit = barisAtas.length + 1;
  const nomorMulaiBawah = barisAtas.length + barisEdit.length + 1;

  const perbaruiPosisiKursor = (el: HTMLTextAreaElement) => {
    const sebelum = el.value.slice(0, el.selectionStart);
    const potongan = sebelum.split("\n");
    setBarisKursor(nomorMulaiEdit + potongan.length - 1);
    setKolomKursor(potongan[potongan.length - 1].length + 1);
  };

  const sinkronGulir = () => {
    if (!areaRef.current || !sorotRef.current) return;
    sorotRef.current.scrollLeft = areaRef.current.scrollLeft;
    sorotRef.current.scrollTop = areaRef.current.scrollTop;
  };

  const tanganiTombolKeyboard = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;

    if (e.key === "Tab") {
      e.preventDefault();
      if (e.shiftKey) {
        // Outdent baris aktif
        const awalBaris = nilai.lastIndexOf("\n", start - 1) + 1;
        const potong = nilai.slice(awalBaris, start);
        const spasiHapus = potong.startsWith("    ")
          ? 4
          : potong.match(/^ +/)?.[0].length ?? 0;
        if (spasiHapus > 0) {
          const baru =
            nilai.slice(0, awalBaris) + nilai.slice(awalBaris + spasiHapus);
          saatUbah(baru);
          requestAnimationFrame(() => {
            target.selectionStart = target.selectionEnd = Math.max(
              awalBaris,
              start - spasiHapus,
            );
            perbaruiPosisiKursor(target);
          });
        }
        return;
      }

      const baru = nilai.slice(0, start) + "    " + nilai.slice(end);
      saatUbah(baru);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
        perbaruiPosisiKursor(target);
      });
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const awalBaris = nilai.lastIndexOf("\n", start - 1) + 1;
      const barisSekarang = nilai.slice(awalBaris, start);
      const indentSekarang = barisSekarang.match(/^ */)?.[0] ?? "";
      const tambahIndent = barisSekarang.trimEnd().endsWith("{") ? "    " : "";
      const sisipan = `\n${indentSekarang}${tambahIndent}`;
      const baru = nilai.slice(0, start) + sisipan + nilai.slice(end);
      saatUbah(baru);
      requestAnimationFrame(() => {
        const posBaru = start + sisipan.length;
        target.selectionStart = target.selectionEnd = posBaru;
        perbaruiPosisiKursor(target);
      });
    }
  };

  const jalankanRapikan = () => {
    const rapi = rapikanIndentasiKode(nilai, "java", indentDasarFormat);
    saatUbah(rapi);
    setBaruDirapikan(true);
    window.setTimeout(() => setBaruDirapikan(false), 1600);
  };

  const jumlahBarisTampil = Math.max(tinggiMinimumBaris, barisEdit.length);

  return (
    <div className="overflow-hidden rounded-[20px] border border-[#333333] bg-[#1e1e1e] text-[#d4d4d4]">
      {/* Tab Bar bergaya VS Code */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2d2d2d] bg-[#252526] px-2.5 py-2">
        <div className="flex flex-wrap items-center gap-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tabAktif === namaBerkas}
            onClick={() => setTabAktif(namaBerkas)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3 font-mono text-xs font-semibold transition-colors ${
              tabAktif === namaBerkas
                ? "bg-[#1e1e1e] text-[#ffffff] ring-1 ring-[#3c3c3c]"
                : "text-[#9ca3af] hover:bg-[#2d2d2d] hover:text-[#d4d4d4]"
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#4ec9b0]" aria-hidden="true" />
            <span>{namaBerkas}</span>
          </button>

          {berkasTabLain.map((b) => (
            <button
              key={b.nama}
              type="button"
              role="tab"
              aria-selected={tabAktif === b.nama}
              onClick={() => setTabAktif(b.nama)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3 font-mono text-xs font-semibold transition-colors ${
                tabAktif === b.nama
                  ? "bg-[#1e1e1e] text-[#ffffff] ring-1 ring-[#3c3c3c]"
                  : "text-[#9ca3af] hover:bg-[#2d2d2d] hover:text-[#d4d4d4]"
              }`}
            >
              <Lock className="h-3 w-3 text-[#9ca3af]" aria-hidden="true" />
              <span>{b.nama}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tampilkanInfoMode && (
            <span className="rounded-full bg-[#323233] px-2.5 py-1 text-[11px] font-semibold text-[#dcdcaa]">
              {tampilkanInfoMode}
            </span>
          )}
          {tabAktif === namaBerkas && (
            <>
              <button
                type="button"
                onClick={jalankanRapikan}
                className="inline-flex h-8 items-center gap-1.5 rounded-[10px] bg-[#323233] px-3 text-xs font-semibold text-[#d4d4d4] transition-colors hover:bg-[#3e3e42]"
              >
                {baruDirapikan ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#7ec699]" aria-hidden="true" />
                    <span>Indentasi Rapi</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="h-3.5 w-3.5 text-[#dcdcaa]" aria-hidden="true" />
                    <span>Rapikan Kode</span>
                  </>
                )}
              </button>
              {saatReset && (
                <button
                  type="button"
                  onClick={saatReset}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[10px] bg-[#323233] px-3 text-xs font-semibold text-[#d4d4d4] transition-colors hover:bg-[#3e3e42]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Konten Tab */}
      {tabAktif !== namaBerkas ? (
        <BlokKodeVSCode
          kode={berkasTabLain.find((b) => b.nama === tabAktif)?.isi || ""}
          bahasa="java"
          tampilkanHeader={false}
          rapikanOtomatis
          className="rounded-none border-0"
        />
      ) : (
        <div className="font-mono text-[13px] leading-[1.65]">
          {/* Region terkunci atas */}
          {barisAtas.length > 0 && (
            <div className="border-b border-[#2d2d2d] bg-[#19191a] py-2">
              <div className="flex items-center justify-between px-3 pb-1 text-[10px] font-sans font-semibold uppercase tracking-wider text-[#9ca3af]">
                <span>Bagian kelas terkunci</span>
              </div>
              <div className="overflow-x-auto">
                {barisAtas.map((baris, idx) => (
                  <div key={idx} className="flex items-start opacity-80">
                    <span className="w-11 shrink-0 select-none border-r border-[#2d2d2d] pr-3 text-right text-xs leading-[1.65] text-[#9ca3af]">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre pl-4 pr-4">
                      <BarisKodeTersorot baris={baris} bahasa="java" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Area Editor Interaktif dengan Nomor Baris + Highlight Tersinkronisasi */}
          <div className="relative flex bg-[#1e1e1e]">
            {/* Gutter nomor baris */}
            <div
              aria-hidden="true"
              className="w-11 shrink-0 select-none border-r border-[#2d2d2d] bg-[#1e1e1e] py-3 pr-3 text-right text-xs leading-[1.65] text-[#9ca3af]"
            >
              {Array.from({ length: jumlahBarisTampil }).map((_, idx) => {
                const no = nomorMulaiEdit + idx;
                const aktif = no === barisKursor;
                return (
                  <div
                    key={no}
                    className={`h-[21.45px] leading-[21.45px] ${
                      aktif ? "font-bold text-[#dcdcaa]" : ""
                    }`}
                  >
                    {no}
                  </div>
                );
              })}
            </div>

            {/* Lapisan syntax highlight + textarea transparan */}
            <div className="relative min-w-0 flex-1 overflow-hidden">
              <label htmlFor={id} className="sr-only">
                {labelAria}
              </label>

              {/* Layer warna VS Code di belakang */}
              <div
                ref={sorotRef}
                aria-hidden="true"
                className="pointer-events-none overflow-hidden py-3 pl-4 pr-4 font-mono text-[13px] leading-[21.45px]"
              >
                {barisEdit.map((baris, idx) => {
                  const no = nomorMulaiEdit + idx;
                  const aktif = no === barisKursor;
                  return (
                    <div
                      key={idx}
                      className={`min-h-[21.45px] whitespace-pre ${
                        aktif ? "-mx-4 bg-[#282a2e] px-4" : ""
                      }`}
                    >
                      <BarisKodeTersorot baris={baris} bahasa="java" />
                    </div>
                  );
                })}
              </div>

              {/* Textarea interaktif di atas (caret terang, teks transparan) */}
              <textarea
                ref={areaRef}
                id={id}
                value={nilai}
                onChange={(e) => {
                  saatUbah(e.target.value);
                  perbaruiPosisiKursor(e.target);
                }}
                onKeyDown={tanganiTombolKeyboard}
                onClick={(e) => perbaruiPosisiKursor(e.currentTarget)}
                onKeyUp={(e) => perbaruiPosisiKursor(e.currentTarget)}
                onScroll={sinkronGulir}
                rows={jumlahBarisTampil}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                wrap="off"
                className="absolute inset-0 h-full w-full resize-none overflow-x-auto bg-transparent py-3 pl-4 pr-4 font-mono text-[13px] leading-[21.45px] text-transparent caret-[#f6d75e] selection:bg-[#264f78]/70 focus:outline-none"
              />
            </div>
          </div>

          {/* Region terkunci bawah */}
          {barisBawah.length > 0 && (
            <div className="border-t border-[#2d2d2d] bg-[#19191a] py-2">
              <div className="overflow-x-auto">
                {barisBawah.map((baris, idx) => (
                  <div key={idx} className="flex items-start opacity-80">
                    <span className="w-11 shrink-0 select-none border-r border-[#2d2d2d] pr-3 text-right text-xs leading-[1.65] text-[#9ca3af]">
                      {nomorMulaiBawah + idx}
                    </span>
                    <span className="whitespace-pre pl-4 pr-4">
                      <BarisKodeTersorot baris={baris} bahasa="java" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Bar bergaya VS Code */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2d2d2d] bg-[#007acc]/20 px-4 py-1.5 font-sans text-[11px] font-medium text-[#d4d4d4]">
            <span>
              Baris {barisKursor}, Kolom {kolomKursor}
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px] text-[#9cdcfe]">
              <span>4 Spasi</span>
              <span>Tab untuk indentasi</span>
              <span>Java</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
