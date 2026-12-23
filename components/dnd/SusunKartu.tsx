"use client";

import { useState } from "react";
import {
  CheckCircle2,
  GripVertical,
  IndentDecrease,
  IndentIncrease,
  Loader2,
  Lock,
  RotateCcw,
  X,
  XCircle,
} from "lucide-react";

export interface SlotSusunKlien {
  posisi: number;
  indentTarget?: number;
  terisi: {
    kartuId: string;
    teks: string;
    terkunci: boolean;
    indent: number;
  } | null;
}

export interface KartuBankKlien {
  kartuId: string;
  teks: string;
}

interface PropsSusunKartu {
  rondeId: string;
  tahapan: 4 | 5;
  slotAwal: SlotSusunKlien[];
  bankAwal: KartuBankKlien[];
  nomorPosisi: boolean;
  denganIndentasi: boolean;
  sudahSelesai: boolean;
  saatSelesai: () => void;
}

export function SusunKartu({
  rondeId,
  tahapan,
  slotAwal,
  bankAwal,
  nomorPosisi,
  denganIndentasi,
  sudahSelesai,
  saatSelesai,
}: PropsSusunKartu) {
  const [slot, setSlot] = useState<SlotSusunKlien[]>(slotAwal);
  const [kartuDipilihId, setKartuDipilihId] = useState<string | null>(null);
  const [sedangPeriksa, setSedangPeriksa] = useState(false);
  const [statusBenar, setStatusBenar] = useState(sudahSelesai);
  const [slotBenarMap, setSlotBenarMap] = useState<boolean[] | null>(null);
  const [pesanUmpanBalik, setPesanUmpanBalik] = useState<{
    benar: boolean;
    judul: string;
    isi: string;
  } | null>(null);

  const idTerpakai = new Set(
    slot.map((s) => s.terisi?.kartuId).filter(Boolean) as string[],
  );
  const bankTersisa = bankAwal.filter((k) => !idTerpakai.has(k.kartuId));

  const taruhKartuKeSlot = (indeksSlot: number, kartuId: string) => {
    if (statusBenar) return;
    const target = slot[indeksSlot];
    if (!target || target.terisi?.terkunci) return;

    const kartu = bankAwal.find((k) => k.kartuId === kartuId);
    if (!kartu) return;

    setSlot((prev) =>
      prev.map((s, idx) =>
        idx === indeksSlot
          ? {
              ...s,
              terisi: {
                kartuId: kartu.kartuId,
                teks: kartu.teks,
                terkunci: false,
                indent: s.indentTarget ?? 0,
              },
            }
          : s,
      ),
    );
    setKartuDipilihId(null);
    setSlotBenarMap(null);
  };

  const lepasKartuDariSlot = (indeksSlot: number) => {
    if (statusBenar) return;
    if (slot[indeksSlot]?.terisi?.terkunci) return;
    setSlot((prev) =>
      prev.map((s, idx) => (idx === indeksSlot ? { ...s, terisi: null } : s)),
    );
    setSlotBenarMap(null);
  };

  const ubahIndentasi = (indeksSlot: number, delta: number) => {
    if (statusBenar) return;
    setSlot((prev) =>
      prev.map((s, idx) => {
        if (idx !== indeksSlot || !s.terisi) return s;
        const baru = Math.max(0, Math.min(2, (s.terisi.indent ?? 0) + delta));
        return { ...s, terisi: { ...s.terisi, indent: baru } };
      }),
    );
  };

  const aturUlangSlot = () => {
    if (statusBenar) return;
    setSlot(slotAwal);
    setKartuDipilihId(null);
    setSlotBenarMap(null);
    setPesanUmpanBalik(null);
  };

  const semuaTerisi = slot.every((s) => Boolean(s.terisi));

  const periksaSusunan = async () => {
    setSedangPeriksa(true);
    try {
      const payloadSlot = slot.map((s) => ({
        kartuId: s.terisi?.kartuId || "",
        indent: s.terisi?.indent ?? 0,
      }));
      const res = await fetch(`/api/ronde/${rondeId}/susun`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tahapan, slot: payloadSlot }),
      });
      const json = await res.json();
      setSlotBenarMap(json.slotBenar || null);
      if (json.benar) {
        setStatusBenar(true);
        setPesanUmpanBalik({
          benar: true,
          judul: "Susunan tepat!",
          isi: "Urutan logika kamu sudah runtut dan lolos pengecekan.",
        });
        saatSelesai();
      } else {
        setPesanUmpanBalik({
          benar: false,
          judul: json.umpanBalik?.indikator || "I3 · Menentukan algoritma",
          isi:
            json.pesanKesalahan ||
            json.umpanBalik?.kalimat ||
            "Susunan masih belum tepat. Coba cek kartu yang disorot.",
        });
      }
    } finally {
      setSedangPeriksa(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Bank Kartu (Kiri) */}
        <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4 lg:col-span-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#11241E]">
            <span>BANK KARTU ({bankTersisa.length} tersisa)</span>
            {kartuDipilihId && (
              <span className="rounded bg-[#F6D34B] px-2 py-0.5 text-[10px]">
                Klik slot tujuan
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[#42544D]">
            Seret kartu ke slot kosong di sebelah kanan, atau klik kartu lalu
            klik slot tujuan.
          </p>

          <div className="mt-3 space-y-2">
            {bankTersisa.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#CFC8B6] bg-[#F6F3EB] p-4 text-center text-xs font-semibold text-[#42544D]">
                Semua kartu yang dibutuhkan sudah masuk ke slot.
              </p>
            ) : (
              bankTersisa.map((kartu) => {
                const dipilih = kartuDipilihId === kartu.kartuId;
                return (
                  <button
                    key={kartu.kartuId}
                    type="button"
                    draggable={!statusBenar}
                    disabled={statusBenar}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", kartu.kartuId);
                      setKartuDipilihId(kartu.kartuId);
                    }}
                    onClick={() =>
                      setKartuDipilihId((prev) =>
                        prev === kartu.kartuId ? null : kartu.kartuId,
                      )
                    }
                    className={`flex min-h-[44px] w-full items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      dipilih
                        ? "border-[#11241E] bg-[#F6D34B] font-bold text-[#11241E]"
                        : "border-[#CFC8B6] bg-[#F6F3EB] text-[#11241E] hover:bg-white"
                    } ${tahapan === 5 ? "font-mono" : ""}`}
                  >
                    <GripVertical
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5B6863]"
                      aria-hidden="true"
                    />
                    <span>{kartu.teks}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Slot Urutan (Kanan) */}
        <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4 lg:col-span-7">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#11241E]">
            <span>
              {tahapan === 4
                ? `SLOT URUTAN LANGKAH (1 sampai ${slot.length})`
                : `BLOK PSEUDOCODE (1 sampai ${slot.length})`}
            </span>
            {statusBenar && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#CBEAD5] px-2.5 py-0.5 text-[11px] text-[#11241E]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#164435]" aria-hidden="true" />
                <span>Selesai</span>
              </span>
            )}
          </div>

          <div className="mt-3 space-y-2">
            {slot.map((s, idx) => {
              const statusSlot = slotBenarMap ? slotBenarMap[idx] : null;
              const indentPx = (s.terisi?.indent ?? s.indentTarget ?? 0) * 20;

              return (
                <div
                  key={s.posisi}
                  style={{ marginLeft: `${indentPx}px` }}
                  onDragOver={(e) => {
                    if (!s.terisi?.terkunci && !statusBenar) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = e.dataTransfer.getData("text/plain");
                    if (id) taruhKartuKeSlot(idx, id);
                  }}
                  className="flex items-center gap-2"
                >
                  {nomorPosisi && (
                    <span className="w-5 shrink-0 font-mono text-xs font-bold text-[#42544D]">
                      {s.posisi}.
                    </span>
                  )}

                  {s.terisi ? (
                    <div
                      className={`flex min-h-[44px] flex-1 items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs ${
                        s.terisi.terkunci
                          ? "border-[#CFC8B6] bg-[#E5DFCF] font-semibold text-[#2B433A]"
                          : statusSlot === false
                            ? "border-[#B93815] bg-[#B93815]/10 font-bold text-[#8C280C]"
                            : statusSlot === true || statusBenar
                              ? "border-[#164435] bg-[#CBEAD5] font-bold text-[#11241E]"
                              : "border-[#11241E] bg-[#F6F3EB] font-bold text-[#11241E]"
                      } ${tahapan === 5 ? "font-mono" : ""}`}
                    >
                      <span>{s.terisi.teks}</span>

                      <div className="flex shrink-0 items-center gap-1">
                        {denganIndentasi && !s.terisi.terkunci && !statusBenar && (
                          <>
                            <button
                              type="button"
                              onClick={() => ubahIndentasi(idx, -1)}
                              aria-label={`Kurangi indentasi baris ${s.posisi}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-[#11241E]/10"
                            >
                              <IndentDecrease className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => ubahIndentasi(idx, 1)}
                              aria-label={`Tambah indentasi baris ${s.posisi}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-[#11241E]/10"
                            >
                              <IndentIncrease className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </>
                        )}
                        {s.terisi.terkunci ? (
                          <Lock className="h-3.5 w-3.5 text-[#5B6863]" aria-label="Terkunci" />
                        ) : (
                          !statusBenar && (
                            <button
                              type="button"
                              onClick={() => lepasKartuDariSlot(idx)}
                              aria-label={`Keluarkan kartu dari slot ${s.posisi}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-[#11241E]/10"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={statusBenar}
                      onClick={() => {
                        if (kartuDipilihId) {
                          taruhKartuKeSlot(idx, kartuDipilihId);
                        }
                      }}
                      className={`flex min-h-[44px] flex-1 items-center rounded-xl border-2 border-dashed px-3.5 text-left text-xs font-semibold transition-colors ${
                        kartuDipilihId
                          ? "border-[#164435] bg-[#F6D34B]/25 text-[#11241E] hover:bg-[#F6D34B]/45"
                          : "border-[#CFC8B6] bg-[#F6F3EB]/60 text-[#5B6863]"
                      }`}
                    >
                      {kartuDipilihId
                        ? `Klik untuk taruh kartu di slot ${s.posisi}`
                        : `Lepas atau klik kartu untuk mengisi slot ${s.posisi}`}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {pesanUmpanBalik && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            pesanUmpanBalik.benar
              ? "border-[#164435]/30 bg-[#CBEAD5] text-[#11241E]"
              : "border-[#B93815]/30 bg-[#B93815]/10 text-[#8C280C]"
          }`}
        >
          {pesanUmpanBalik.benar ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#164435]" aria-hidden="true" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B93815]" aria-hidden="true" />
          )}
          <div>
            <p className="font-extrabold">{pesanUmpanBalik.judul}</p>
            <p className="mt-0.5">{pesanUmpanBalik.isi}</p>
          </div>
        </div>
      )}

      {!statusBenar && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={aturUlangSlot}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-4 text-xs font-bold text-[#11241E] hover:bg-[#E7E2D4]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Slot</span>
          </button>

          <button
            type="button"
            onClick={periksaSusunan}
            disabled={!semuaTerisi || sedangPeriksa}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#164435] px-5 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E5945] disabled:opacity-45"
          >
            {sedangPeriksa ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Memeriksa susunan...</span>
              </>
            ) : (
              <span>Periksa Susunan</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
