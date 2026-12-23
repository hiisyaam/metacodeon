"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

export interface DataButirKlien {
  butirRondeId: string;
  kode: string;
  tahapan: number;
  subTahap?: "6a" | "6d";
  jenis: string;
  bentukJawaban: "pg" | "pilihan_jamak" | "isian" | "kelompok_io" | "nomor_baris";
  indikator: {
    id: string;
    komponen: string;
    namaKomponen: string;
    aspek: string;
    namaAspek: string;
    teks: string;
  };
  soal: string;
  pseudocode?: string[];
  kodeBaris?: string[];
  opsi?: { id: string; teks: string }[];
  kartuIO?: { id: string; teks: string }[];
  status: "belum" | "selesai";
  percobaan: number;
}

interface UmpanBalikButir {
  benar: boolean;
  komponen: string;
  aspek: string;
  indikator: string;
  kalimat: string;
  pertanyaanPemandu?: string;
  penjelasan?: string;
}

interface PropsKartuButir {
  rondeId: string;
  butir: DataButirKlien;
  saatSelesai: () => void;
}

export function KartuButir({ rondeId, butir, saatSelesai }: PropsKartuButir) {
  const [pilihanPg, setPilihanPg] = useState<string>("");
  const [pilihanJamak, setPilihanJamak] = useState<string[]>([]);
  const [teksIsian, setTeksIsian] = useState<string>("");
  const [kelompokInput, setKelompokInput] = useState<string[]>([]);
  const [kelompokOutput, setKelompokOutput] = useState<string[]>([]);
  const [barisDipilih, setBarisDipilih] = useState<number | null>(null);

  const [sedangPeriksa, setSedangPeriksa] = useState(false);
  const [umpanBalik, setUmpanBalik] = useState<UmpanBalikButir | null>(null);
  const [sudahBenar, setSudahBenar] = useState(butir.status === "selesai");

  const ubahPilihanJamak = (idOpsi: string) => {
    setPilihanJamak((prev) =>
      prev.includes(idOpsi)
        ? prev.filter((x) => x !== idOpsi)
        : [...prev, idOpsi],
    );
  };

  const tempatkanKartuIO = (kartuId: string, tujuan: "input" | "output") => {
    if (tujuan === "input") {
      setKelompokOutput((p) => p.filter((x) => x !== kartuId));
      setKelompokInput((p) => (p.includes(kartuId) ? p : [...p, kartuId]));
    } else {
      setKelompokInput((p) => p.filter((x) => x !== kartuId));
      setKelompokOutput((p) => (p.includes(kartuId) ? p : [...p, kartuId]));
    }
  };

  const kirimJawaban = async () => {
    let jawaban: unknown = pilihanPg;
    if (butir.bentukJawaban === "pilihan_jamak") jawaban = pilihanJamak;
    if (butir.bentukJawaban === "isian") jawaban = teksIsian;
    if (butir.bentukJawaban === "kelompok_io") {
      jawaban = { input: kelompokInput, output: kelompokOutput };
    }
    if (butir.bentukJawaban === "nomor_baris") {
      jawaban = { baris: barisDipilih };
    }

    setSedangPeriksa(true);
    try {
      const res = await fetch(
        `/api/ronde/${rondeId}/butir/${butir.butirRondeId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ jawaban }),
        },
      );
      const json = await res.json();
      if (json.umpanBalik) {
        setUmpanBalik(json.umpanBalik);
      }
      if (json.benar) {
        setSudahBenar(true);
        saatSelesai();
      }
    } finally {
      setSedangPeriksa(false);
    }
  };

  const siapKirim =
    !sudahBenar &&
    ((butir.bentukJawaban === "pg" && Boolean(pilihanPg)) ||
      (butir.bentukJawaban === "pilihan_jamak" && pilihanJamak.length > 0) ||
      (butir.bentukJawaban === "isian" && teksIsian.trim().length > 0) ||
      (butir.bentukJawaban === "kelompok_io" &&
        kelompokInput.length + kelompokOutput.length ===
          (butir.kartuIO?.length ?? 0)) ||
      (butir.bentukJawaban === "nomor_baris" && barisDipilih !== null));

  return (
    <div className="tg-inset space-y-3 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tg-chip tg-chip--primary">
          {butir.indikator.id} · {butir.indikator.teks}
        </span>
        {sudahBenar && (
          <span className="tg-chip tg-chip--good">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tepat</span>
          </span>
        )}
      </div>

      <p className="font-display text-sm font-extrabold leading-relaxed text-[var(--tg-ink)]">
        {butir.soal}
      </p>

      {/* Pseudocode untuk evaluasi algoritma */}
      {butir.pseudocode && butir.pseudocode.length > 0 && (
        <pre className="overflow-x-auto rounded-[16px] bg-[#0F241D] p-4 font-mono text-xs leading-relaxed text-[#F5F1E8]">
          <code>{butir.pseudocode.join("\n")}</code>
        </pre>
      )}

      {/* Pilihan ganda */}
      {butir.bentukJawaban === "pg" && butir.opsi && (
        <div className="space-y-2">
          {butir.opsi.map((o, idx) => {
            const huruf = String.fromCharCode(65 + idx);
            const dipilih = pilihanPg === o.id;
            return (
              <button
                key={o.id}
                type="button"
                disabled={sudahBenar}
                onClick={() => setPilihanPg(o.id)}
                className={`flex min-h-[48px] w-full items-start gap-3 rounded-[16px] px-4 py-3 text-left text-sm transition-colors ${
                  dipilih
                    ? "bg-[var(--tg-good)] font-bold text-[var(--tg-on-accent)]"
                    : "bg-[var(--tg-surface)] text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold ${
                    dipilih
                      ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                      : "bg-[var(--tg-inset)] text-[var(--tg-ink)]"
                  }`}
                >
                  {huruf}
                </span>
                <span className="pt-0.5">{o.teks}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Pilihan jamak */}
      {butir.bentukJawaban === "pilihan_jamak" && butir.opsi && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[var(--tg-ink-muted)]">
            Pilih semua jawaban yang benar (bisa lebih dari satu):
          </p>
          {butir.opsi.map((o) => {
            const dipilih = pilihanJamak.includes(o.id);
            return (
              <label
                key={o.id}
                className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-[16px] px-4 py-2.5 text-sm transition-colors ${
                  dipilih
                    ? "bg-[var(--tg-good)] font-bold text-[var(--tg-on-accent)]"
                    : "bg-[var(--tg-surface)] text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={dipilih}
                  disabled={sudahBenar}
                  onChange={() => ubahPilihanJamak(o.id)}
                  className="h-4 w-4 accent-[var(--tg-primary)]"
                />
                <span>{o.teks}</span>
              </label>
            );
          })}
        </div>
      )}

      {/* Isian singkat */}
      {butir.bentukJawaban === "isian" && (
        <div className="space-y-1.5">
          <label
            htmlFor={`isian-${butir.butirRondeId}`}
            className="block text-xs font-bold text-[var(--tg-ink-muted)]"
          >
            Tulis jawabanmu di bawah ini:
          </label>
          <input
            id={`isian-${butir.butirRondeId}`}
            type="text"
            value={teksIsian}
            disabled={sudahBenar}
            onChange={(e) => setTeksIsian(e.target.value)}
            placeholder="Ketik jawaban singkat di sini..."
            className="tg-input-pill bg-[var(--tg-surface)] font-mono"
          />
        </div>
      )}

      {/* Kelompokkan Kartu Input / Output */}
      {butir.bentukJawaban === "kelompok_io" && butir.kartuIO && (
        <div className="space-y-2">
          {butir.kartuIO.map((kartu) => {
            const diInput = kelompokInput.includes(kartu.id);
            const diOutput = kelompokOutput.includes(kartu.id);
            return (
              <div
                key={kartu.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[16px] bg-[var(--tg-surface)] p-3.5"
              >
                <span className="text-xs font-bold text-[var(--tg-ink)]">
                  {kartu.teks}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={sudahBenar}
                    onClick={() => tempatkanKartuIO(kartu.id, "input")}
                    className={`tg-btn tg-btn--sm ${
                      diInput ? "tg-btn--primary" : "tg-btn--soft"
                    }`}
                  >
                    Input
                  </button>
                  <button
                    type="button"
                    disabled={sudahBenar}
                    onClick={() => tempatkanKartuIO(kartu.id, "output")}
                    className={`tg-btn tg-btn--sm ${
                      diOutput ? "tg-btn--accent" : "tg-btn--soft"
                    }`}
                  >
                    Output
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pilih Nomor Baris Kode (I9 / I10) */}
      {butir.bentukJawaban === "nomor_baris" && butir.kodeBaris && (
        <div className="overflow-hidden rounded-[18px] bg-[#0F241D] p-3">
          <p className="px-2 pb-2 text-[11px] font-semibold text-[#9BE3B8]">
            Klik atau tekan Enter pada nomor baris yang mengandung kesalahan:
          </p>
          <div className="space-y-0.5">
            {butir.kodeBaris.map((baris, idx) => {
              const no = idx + 1;
              const aktif = barisDipilih === no;
              return (
                <button
                  key={no}
                  type="button"
                  disabled={sudahBenar}
                  onClick={() => setBarisDipilih(no)}
                  className={`flex w-full items-start gap-3 rounded-[10px] px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                    aktif
                      ? "bg-[#F5CF47] font-bold text-[#12241E]"
                      : "text-[#F5F1E8] hover:bg-white/10"
                  }`}
                >
                  <span className="w-6 shrink-0 select-none text-right opacity-70">
                    {no}
                  </span>
                  <span className="whitespace-pre-wrap">{baris}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Umpan balik berlabel indikator */}
      {umpanBalik && (
        <div
          role="status"
          className={`rounded-[18px] px-4 py-3 text-xs leading-relaxed ${
            umpanBalik.benar
              ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
              : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
          }`}
        >
          <div className="flex items-start gap-2">
            {umpanBalik.benar ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="font-extrabold">
                {umpanBalik.komponen} · {umpanBalik.aspek}
              </p>
              <p className="mt-0.5 font-semibold">{umpanBalik.kalimat}</p>
              {umpanBalik.pertanyaanPemandu && (
                <p className="mt-1 italic">{umpanBalik.pertanyaanPemandu}</p>
              )}
              {umpanBalik.penjelasan && (
                <p className="mt-1">{umpanBalik.penjelasan}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {!sudahBenar && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={kirimJawaban}
            disabled={!siapKirim || sedangPeriksa}
            className="tg-btn tg-btn--primary tg-btn--sm"
          >
            {sedangPeriksa ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Memeriksa...</span>
              </>
            ) : (
              <span>Periksa Jawaban</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
