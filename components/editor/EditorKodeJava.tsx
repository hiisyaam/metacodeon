"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { HasilEksekusiJava } from "@/lib/pelaksana-java/pelaksana-java";
import { VisualStrukturData } from "@/components/visual/VisualStrukturData";
import {
  BarisKodeTersorot,
  BlokKodeVSCode,
  EditorTeksVSCode,
} from "@/components/kode/TampilanKodeVSCode";
import { TeksKode } from "@/components/kode/TeksKode";

interface PropsEditorKodeJava {
  rondeId: string;
  mode: "isian" | "editor";
  namaBerkas: string;
  template: string;
  petunjukIsian: Record<string, string>;
  berkasHanyaBaca: { nama: string; isi: string }[];
  sudahLulus: boolean;
  saatLulusUji: () => void;
}

function ekstrakBagianEditor(template: string) {
  const mulai = "// @@EDIT_START";
  const akhir = "// @@EDIT_END";
  if (template.includes(mulai) && template.includes(akhir)) {
    const idxMulai = template.indexOf(mulai);
    const idxAkhir = template.indexOf(akhir);
    return {
      atas: template.slice(0, idxMulai).trimEnd(),
      tengah: template
        .slice(idxMulai + mulai.length, idxAkhir)
        .replace(/^\n/, "")
        .replace(/\n$/, ""),
      bawah: template.slice(idxAkhir + akhir.length).replace(/^\n/, ""),
    };
  }
  return { atas: "", tengah: template, bawah: "" };
}

export function EditorKodeJava({
  rondeId,
  mode,
  namaBerkas,
  template,
  petunjukIsian,
  berkasHanyaBaca,
  sudahLulus,
  saatLulusUji,
}: PropsEditorKodeJava) {
  const bagian = useMemo(() => ekstrakBagianEditor(template), [template]);

  const [tabAktif, setTabAktif] = useState<string>(namaBerkas);
  const [isian, setIsian] = useState<Record<string, string>>({});
  const [kodeEdit, setKodeEdit] = useState<string>(bagian.tengah);
  const [sedangJalan, setSedangJalan] = useState(false);
  const [hasilUji, setHasilUji] = useState<
    | (HasilEksekusiJava & {
        umpanBalik?: {
          komponen: string;
          aspek: string;
          indikator: string;
          kalimat: string;
        };
      })
    | null
  >(null);
  const [ujiDipilihIdx, setUjiDipilihIdx] = useState<number>(0);

  const jalankanUji = async () => {
    setSedangJalan(true);
    try {
      const res = await fetch(`/api/ronde/${rondeId}/jalankan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "isian" ? { isian } : { kode: kodeEdit }),
      });
      const json = await res.json();
      setHasilUji(json);

      const idxGagal = (json.uji || []).findIndex(
        (u: { status: string }) => u.status === "gagal",
      );
      setUjiDipilihIdx(idxGagal >= 0 ? idxGagal : 0);

      if (json.lulus) {
        saatLulusUji();
      }
    } finally {
      setSedangJalan(false);
    }
  };

  const aturUlangKode = () => {
    setIsian({});
    setKodeEdit(bagian.tengah);
    setHasilUji(null);
  };

  const indentDasarEditable = useMemo(() => {
    if (!bagian.atas) return 0;
    const barisPertama = bagian.tengah
      .split("\n")
      .find((b) => b.trim().length > 0);
    if (!barisPertama) return 1;
    const spasi = barisPertama.match(/^ */)?.[0].length ?? 0;
    return Math.floor(spasi / 4);
  }, [bagian.atas, bagian.tengah]);

  const renderModeIsian = () => {
    const daftarBaris = template.replace(/\r\n/g, "\n").split("\n");

    return (
      <div className="overflow-hidden rounded-[20px] border border-[#333333] bg-[#1e1e1e] text-[#d4d4d4]">
        {/* Tab Bar VS Code */}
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
            {berkasHanyaBaca.map((berkas) => (
              <button
                key={berkas.nama}
                type="button"
                role="tab"
                aria-selected={tabAktif === berkas.nama}
                onClick={() => setTabAktif(berkas.nama)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3 font-mono text-xs font-semibold transition-colors ${
                  tabAktif === berkas.nama
                    ? "bg-[#1e1e1e] text-[#ffffff] ring-1 ring-[#3c3c3c]"
                    : "text-[#9ca3af] hover:bg-[#2d2d2d] hover:text-[#d4d4d4]"
                }`}
              >
                <Lock className="h-3 w-3 text-[#9ca3af]" aria-hidden="true" />
                <span>{berkas.nama}</span>
              </button>
            ))}
          </div>

          <span className="rounded-full bg-[#323233] px-2.5 py-1 text-[11px] font-semibold text-[#dcdcaa]">
            Lengkapi Celah Kode
          </span>
        </div>

        {tabAktif !== namaBerkas ? (
          <BlokKodeVSCode
            kode={berkasHanyaBaca.find((b) => b.nama === tabAktif)?.isi || ""}
            bahasa="java"
            tampilkanHeader={false}
            rapikanOtomatis
            className="rounded-none border-0"
          />
        ) : (
          <>
            <div className="overflow-x-auto py-3 font-mono text-[13px] leading-[1.9]">
              <div className="min-w-max">
                {daftarBaris.map((baris, idxBaris) => {
                  const potongan = baris.split(/(\{\{b:\d+\}\})/g);
                  return (
                    <div
                      key={idxBaris}
                      className="flex items-center hover:bg-[#2a2d2e]/60"
                    >
                      <span className="w-11 shrink-0 select-none border-r border-[#2d2d2d] pr-3 text-right text-xs text-[#9ca3af]">
                        {idxBaris + 1}
                      </span>
                      <span className="whitespace-pre pl-4 pr-4">
                        {potongan.map((bag, idx) => {
                          const cocok = bag.match(/^\{\{b:(\d+)\}\}$/);
                          if (!cocok) {
                            return (
                              <BarisKodeTersorot
                                key={idx}
                                baris={bag}
                                bahasa="java"
                              />
                            );
                          }
                          const nomor = cocok[1];
                          return (
                            <input
                              key={idx}
                              type="text"
                              aria-label={`Isian kode nomor ${nomor}. ${petunjukIsian[nomor] || ""}`}
                              value={isian[nomor] ?? ""}
                              onChange={(e) =>
                                setIsian((prev) => ({
                                  ...prev,
                                  [nomor]: e.target.value,
                                }))
                              }
                              placeholder={`bagian ${nomor}`}
                              className="mx-1 inline-block w-36 rounded-md border border-[#569cd6] bg-[#252526] px-2.5 py-0.5 font-mono text-xs font-bold text-[#dcdcaa] placeholder:text-[#9ca3af] focus:border-[#f6d75e] focus:outline-none focus:ring-2 focus:ring-[#f6d75e]/40"
                            />
                          );
                        })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {Object.keys(petunjukIsian).length > 0 && (
              <div className="border-t border-[#2d2d2d] bg-[#252526] px-4 py-3 font-sans text-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#9cdcfe]">
                  Panduan Pengisian
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {Object.entries(petunjukIsian).map(([no, teks]) => (
                    <div
                      key={no}
                      className="flex items-start gap-2.5 rounded-[12px] bg-[#1e1e1e] px-3 py-2 text-[#d4d4d4]"
                    >
                      <span className="inline-flex h-5 shrink-0 items-center justify-center rounded bg-[#323233] px-1.5 font-mono text-[11px] font-bold text-[#dcdcaa]">
                        #{no}
                      </span>
                      <span className="leading-relaxed">
                        <TeksKode teks={teks} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    );
  };

  const ujiAktif = hasilUji?.uji?.[ujiDipilihIdx];
  const jumlahLulus = (hasilUji?.uji || []).filter(
    (u) => u.status === "lulus",
  ).length;

  return (
    <div className="space-y-4">
      {mode === "isian" ? (
        renderModeIsian()
      ) : (
        <EditorTeksVSCode
          id="editor-java-area"
          labelAria="Editor kode Java"
          namaBerkas={namaBerkas}
          nilai={kodeEdit}
          saatUbah={setKodeEdit}
          kodeAtasTerkunci={bagian.atas}
          kodeBawahTerkunci={bagian.bawah}
          indentDasarFormat={indentDasarEditable}
          tinggiMinimumBaris={11}
          saatReset={aturUlangKode}
          berkasTabLain={berkasHanyaBaca}
          tampilkanInfoMode="Editor Java"
        />
      )}

      {/* Tombol aksi kode */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={jalankanUji}
            disabled={sedangJalan}
            className="tg-btn tg-btn--accent"
          >
            {sedangJalan ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Mengompilasi dan menguji...</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Jalankan &amp; Uji Kode</span>
              </>
            )}
          </button>

          {sudahLulus && (
            <span className="tg-chip tg-chip--good">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Semua skenario uji lulus</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={aturUlangKode}
          className="tg-btn tg-btn--soft tg-btn--sm"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Kode</span>
        </button>
      </div>

      {/* Panel Hasil Eksekusi */}
      {hasilUji && (
        <section
          aria-label="Panel hasil pengujian kode Java"
          className="tg-inset p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`tg-chip ${
                  hasilUji.lulus ? "tg-chip--good" : "tg-chip--bad"
                }`}
              >
                {hasilUji.lulus ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {hasilUji.status === "gagal_kompilasi"
                    ? "Gagal Kompilasi"
                    : hasilUji.lulus
                      ? `Semua Uji Lulus (${jumlahLulus}/${hasilUji.uji.length})`
                      : `Gagal Uji (${jumlahLulus} dari ${hasilUji.uji.length} lulus)`}
                </span>
              </span>
              {hasilUji.umpanBalik && !hasilUji.lulus && (
                <span className="text-xs font-bold text-[var(--tg-ink)]">
                  {hasilUji.umpanBalik.indikator}
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-[var(--tg-ink-muted)]">
              {hasilUji.waktuMs} md
            </span>
          </div>

          {/* Galat kompilasi */}
          {hasilUji.galatKompilasi.length > 0 && (
            <div className="mt-3 space-y-2">
              {hasilUji.galatKompilasi.map((g, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-[14px] bg-[var(--tg-bad)] px-3.5 py-2.5 text-xs font-semibold text-[var(--tg-on-accent)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="mr-1.5 rounded bg-black/15 px-1.5 py-0.5 font-mono text-[11px] font-bold">
                      Baris {g.baris}
                    </span>
                    <TeksKode teks={g.pesan} />
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tab daftar skenario uji */}
          {hasilUji.uji.length > 0 && (
            <>
              <div className="mt-4 flex flex-wrap gap-2">
                {hasilUji.uji.map((u, idx) => (
                  <button
                    key={`${u.nama}-${idx}`}
                    type="button"
                    onClick={() => setUjiDipilihIdx(idx)}
                    className={`tg-btn tg-btn--sm font-mono ${
                      u.status === "lulus"
                        ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                        : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
                    } ${
                      ujiDipilihIdx === idx
                        ? "outline outline-2 outline-offset-2 outline-[var(--tg-ink)]"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <span>{u.status === "lulus" ? "✓" : "✕"}</span>
                    <span>{u.nama}</span>
                  </button>
                ))}
              </div>

              {ujiAktif && (
                <div className="mt-4 space-y-3 rounded-[18px] bg-[var(--tg-surface)] p-4">
                  {ujiAktif.tersembunyi || ujiAktif.hanyaNama ? (
                    <p className="text-xs font-semibold text-[var(--tg-ink-muted)]">
                      Detail input dan keadaan untuk skenario{" "}
                      <code className="tg-inline-code">{ujiAktif.nama}</code>{" "}
                      disembunyikan pada level ini. Hasilnya{" "}
                      <strong className="text-[var(--tg-ink)]">
                        {ujiAktif.status === "lulus" ? "Lulus" : "Gagal"}
                      </strong>
                      .
                    </p>
                  ) : (
                    <>
                      {ujiAktif.pesanPolaSalah && (
                        <div className="rounded-[14px] bg-[var(--tg-accent)] px-3.5 py-2.5 text-xs font-bold text-[var(--tg-on-accent)]">
                          <span className="block text-[10px] uppercase tracking-wider opacity-75">
                            Saran Perbaikan
                          </span>
                          <p className="mt-0.5">
                            <TeksKode teks={ujiAktif.pesanPolaSalah} />
                          </p>
                        </div>
                      )}

                      {ujiAktif.beda && ujiAktif.beda.length > 0 && (
                        <div className="overflow-x-auto">
                          <table className="tg-table text-xs">
                            <thead>
                              <tr>
                                <th>Field</th>
                                <th>Diharapkan</th>
                                <th>Hasil Kodemu</th>
                              </tr>
                            </thead>
                            <tbody className="font-mono">
                              {ujiAktif.beda.map((b, i) => (
                                <tr key={i}>
                                  <td className="font-bold">{b.field}</td>
                                  <td>{String(b.diharapkan ?? "null")}</td>
                                  <td className="font-bold text-[#C94D34]">
                                    {String(b.hasil ?? "null")}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Visualisasi Pembanding Diharapkan vs Kodemu */}
                      {ujiAktif.keadaanDiharapkan && ujiAktif.keadaanHasil && (
                        <div className="grid gap-3 pt-1 md:grid-cols-2">
                          <VisualStrukturData
                            state={ujiAktif.keadaanDiharapkan}
                            judul="DIHARAPKAN"
                            kompak
                          />
                          <VisualStrukturData
                            state={ujiAktif.keadaanHasil}
                            judul="HASIL KODEMU"
                            kompak
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
