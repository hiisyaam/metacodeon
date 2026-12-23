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
    <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg bg-[#164435] px-2.5 py-1 text-[11px] font-bold text-[#F6F3EB]">
          {butir.indikator.id} · {butir.indikator.teks}
        </span>
        {sudahBenar && (
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#CBEAD5] px-2.5 py-1 text-xs font-extrabold text-[#11241E]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#164435]" aria-hidden="true" />
            <span>Tepat</span>
          </span>
        )}
      </div>

      <p className="mt-3 text-sm font-extrabold leading-relaxed text-[#11241E]">
        {butir.soal}
      </p>

      {/* Pseudocode untuk evaluasi algoritma */}
      {butir.pseudocode && butir.pseudocode.length > 0 && (
        <pre className="mt-3 overflow-x-auto rounded-xl bg-[#164435] p-3.5 font-mono text-xs leading-relaxed text-[#F6F3EB]">
          <code>{butir.pseudocode.join("\n")}</code>
        </pre>
      )}

      {/* Pilihan ganda */}
      {butir.bentukJawaban === "pg" && butir.opsi && (
        <div className="mt-3 space-y-2">
          {butir.opsi.map((o, idx) => {
            const huruf = String.fromCharCode(65 + idx);
            const dipilih = pilihanPg === o.id;
            return (
              <button
                key={o.id}
                type="button"
                disabled={sudahBenar}
                onClick={() => setPilihanPg(o.id)}
                className={`flex min-h-[46px] w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  dipilih
                    ? "border-[#164435] bg-[#CBEAD5] font-bold text-[#11241E]"
                    : "border-[#CFC8B6] bg-[#F6F3EB] text-[#11241E] hover:bg-white"
                }`}
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E2DDD0] font-mono text-xs font-extrabold text-[#11241E]">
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
        <div className="mt-3 space-y-2">
          <p className="text-xs font-semibold text-[#42544D]">
            Pilih semua jawaban yang benar (bisa lebih dari satu):
          </p>
          {butir.opsi.map((o) => {
            const dipilih = pilihanJamak.includes(o.id);
            return (
              <label
                key={o.id}
                className={`flex min-h-[44px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                  dipilih
                    ? "border-[#164435] bg-[#CBEAD5] font-bold text-[#11241E]"
                    : "border-[#CFC8B6] bg-[#F6F3EB] text-[#11241E] hover:bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={dipilih}
                  disabled={sudahBenar}
                  onChange={() => ubahPilihanJamak(o.id)}
                  className="h-4 w-4 accent-[#164435]"
                />
                <span>{o.teks}</span>
              </label>
            );
          })}
        </div>
      )}

      {/* Isian singkat */}
      {butir.bentukJawaban === "isian" && (
        <div className="mt-3">
          <label
            htmlFor={`isian-${butir.butirRondeId}`}
            className="block text-xs font-bold text-[#42544D]"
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
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3.5 font-mono text-sm text-[#11241E] focus:border-[#164435] focus:outline-none"
          />
        </div>
      )}

      {/* Kelompokkan Kartu Input / Output */}
      {butir.bentukJawaban === "kelompok_io" && butir.kartuIO && (
        <div className="mt-3 space-y-3">
          <div className="space-y-2">
            {butir.kartuIO.map((kartu) => {
              const diInput = kelompokInput.includes(kartu.id);
              const diOutput = kelompokOutput.includes(kartu.id);
              return (
                <div
                  key={kartu.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] p-3"
                >
                  <span className="text-xs font-bold text-[#11241E]">
                    {kartu.teks}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      disabled={sudahBenar}
                      onClick={() => tempatkanKartuIO(kartu.id, "input")}
                      className={`min-h-[36px] rounded-lg px-3 text-xs font-extrabold ${
                        diInput
                          ? "bg-[#164435] text-[#F6F3EB]"
                          : "border border-[#CFC8B6] bg-white text-[#11241E]"
                      }`}
                    >
                      Input
                    </button>
                    <button
                      type="button"
                      disabled={sudahBenar}
                      onClick={() => tempatkanKartuIO(kartu.id, "output")}
                      className={`min-h-[36px] rounded-lg px-3 text-xs font-extrabold ${
                        diOutput
                          ? "bg-[#F6D34B] text-[#11241E]"
                          : "border border-[#CFC8B6] bg-white text-[#11241E]"
                      }`}
                    >
                      Output
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pilih Nomor Baris Kode (I9 / I10) */}
      {butir.bentukJawaban === "nomor_baris" && butir.kodeBaris && (
        <div className="mt-3 overflow-hidden rounded-xl bg-[#164435] p-2">
          <p className="px-2 pb-1.5 text-[11px] font-semibold text-[#CBEAD5]">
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
                  className={`flex w-full items-start gap-3 rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                    aktif
                      ? "bg-[#F6D34B] font-bold text-[#11241E]"
                      : "text-[#F6F3EB] hover:bg-[#1E5945]"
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
          className={`mt-3 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            umpanBalik.benar
              ? "border-[#164435]/30 bg-[#CBEAD5] text-[#11241E]"
              : "border-[#B93815]/30 bg-[#B93815]/10 text-[#8C280C]"
          }`}
        >
          <div className="flex items-start gap-2">
            {umpanBalik.benar ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#164435]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B93815]" aria-hidden="true" />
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
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={kirimJawaban}
            disabled={!siapKirim || sedangPeriksa}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#164435] px-5 text-xs font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1E5945] disabled:opacity-45"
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
