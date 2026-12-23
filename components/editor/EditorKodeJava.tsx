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
      tengah: template.slice(idxMulai + mulai.length, idxAkhir).replace(/^\n/, "").replace(/\n$/, ""),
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
    (HasilEksekusiJava & { umpanBalik?: { komponen: string; aspek: string; indikator: string; kalimat: string } }) | null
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

      // Pilih otomatis uji pertama yang gagal agar langsung terlihat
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

  const renderModeIsian = () => {
    const bagianTeks = template.split(/(\{\{b:\d+\}\})/g);
    return (
      <div className="overflow-x-auto bg-[#0F241D] p-5 font-mono text-xs leading-7 text-[#F5F1E8]">
        <pre className="whitespace-pre-wrap">
          {bagianTeks.map((potong, idx) => {
            const cocok = potong.match(/^\{\{b:(\d+)\}\}$/);
            if (!cocok) {
              return <span key={idx}>{potong}</span>;
            }
            const nomor = cocok[1];
            return (
              <input
                key={idx}
                type="text"
                aria-label={`Isian kode bagian ${nomor}: ${petunjukIsian[nomor] || ""}`}
                value={isian[nomor] ?? ""}
                onChange={(e) =>
                  setIsian((prev) => ({ ...prev, [nomor]: e.target.value }))
                }
                placeholder={`isi #${nomor}`}
                className="mx-1 inline-block w-32 rounded-full bg-black/40 px-3 py-0.5 font-mono text-xs font-bold text-[#F5CF47] placeholder:text-[#9BE3B8]/55 focus:outline focus:outline-2 focus:outline-[#F5CF47]"
              />
            );
          })}
        </pre>

        {Object.keys(petunjukIsian).length > 0 && (
          <div className="mt-4 pt-3 font-sans text-xs text-[#9BE3B8]">
            <p className="font-bold">Petunjuk tiap kotak isian:</p>
            <ul className="mt-1 space-y-0.5">
              {Object.entries(petunjukIsian).map(([no, teks]) => (
                <li key={no}>
                  <span className="font-mono font-bold text-[#F5CF47]">
                    #{no}
                  </span>
                  : {teks}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const ujiAktif = hasilUji?.uji?.[ujiDipilihIdx];
  const jumlahLulus = (hasilUji?.uji || []).filter((u) => u.status === "lulus").length;

  return (
    <div className="space-y-4">
      {/* Header tab berkas */}
      <div className="overflow-hidden rounded-[22px] bg-[var(--tg-inset)]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tabAktif === namaBerkas}
              onClick={() => setTabAktif(namaBerkas)}
              className={`tg-btn tg-btn--sm font-mono ${
                tabAktif === namaBerkas ? "tg-btn--primary" : "tg-btn--ghost"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{namaBerkas}</span>
            </button>
            {berkasHanyaBaca.map((berkas) => (
              <button
                key={berkas.nama}
                type="button"
                role="tab"
                aria-selected={tabAktif === berkas.nama}
                onClick={() => setTabAktif(berkas.nama)}
                className={`tg-btn tg-btn--sm font-mono ${
                  tabAktif === berkas.nama ? "tg-btn--primary" : "tg-btn--ghost"
                }`}
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{berkas.nama} (baca saja)</span>
              </button>
            ))}
          </div>

          <span className="tg-chip tg-chip--warn">
            {mode === "isian"
              ? "Mode Isian Celah Kode"
              : "Mode Editor · Region Terbuka"}
          </span>
        </div>

        {/* Isi editor */}
        {tabAktif !== namaBerkas ? (
          <pre className="overflow-x-auto bg-[#0F241D] p-5 font-mono text-xs leading-relaxed text-[#9BE3B8]">
            <code>
              {berkasHanyaBaca.find((b) => b.nama === tabAktif)?.isi || ""}
            </code>
          </pre>
        ) : mode === "isian" ? (
          renderModeIsian()
        ) : (
          <div className="bg-[#0F241D] font-mono text-xs">
            {bagian.atas && (
              <div className="flex items-start justify-between bg-black/25 px-4 py-2.5 text-[#9BE3B8]/80">
                <pre className="whitespace-pre-wrap">{bagian.atas}</pre>
                <span className="shrink-0 text-[10px] opacity-60">
                  region terkunci
                </span>
              </div>
            )}
            <div className="p-3">
              <label htmlFor="editor-java-area" className="sr-only">
                Editor kode Java
              </label>
              <textarea
                id="editor-java-area"
                value={kodeEdit}
                onChange={(e) => setKodeEdit(e.target.value)}
                rows={11}
                spellCheck={false}
                className="w-full resize-y rounded-[14px] bg-black/30 p-3.5 font-mono text-xs leading-6 text-[#F5F1E8]"
              />
            </div>
            {bagian.bawah && (
              <div className="flex items-start justify-between bg-black/25 px-4 py-2.5 text-[#9BE3B8]/80">
                <pre className="whitespace-pre-wrap">{bagian.bawah}</pre>
                <span className="shrink-0 text-[10px] opacity-60">
                  region terkunci
                </span>
              </div>
            )}
          </div>
        )}
      </div>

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
                <span>Mengompilasi &amp; menguji...</span>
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

      {/* Panel Hasil Eksekusi (H-04a) */}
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
                  {hasilUji.umpanBalik.komponen} · {hasilUji.umpanBalik.indikator}
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-[var(--tg-ink-muted)]">
              Waktu: {hasilUji.waktuMs} md
            </span>
          </div>

          {/* Galat kompilasi */}
          {hasilUji.galatKompilasi.length > 0 && (
            <div className="mt-3 space-y-2">
              {hasilUji.galatKompilasi.map((g, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-[14px] bg-[var(--tg-bad)] px-3.5 py-2.5 font-mono text-xs font-semibold text-[var(--tg-on-accent)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Baris {g.baris}: {g.pesan}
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
                      <span className="font-mono font-bold text-[var(--tg-ink)]">
                        {ujiAktif.nama}
                      </span>{" "}
                      disembunyikan pada level ini. Status:{" "}
                      <strong className="text-[var(--tg-ink)]">
                        {ujiAktif.status === "lulus" ? "Lulus" : "Gagal"}
                      </strong>
                      .
                    </p>
                  ) : (
                    <>
                      {ujiAktif.pesanPolaSalah && (
                        <div className="rounded-[14px] bg-[var(--tg-accent)] px-3.5 py-2.5 text-xs font-bold text-[var(--tg-on-accent)]">
                          Petunjuk perbaikan: {ujiAktif.pesanPolaSalah}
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
