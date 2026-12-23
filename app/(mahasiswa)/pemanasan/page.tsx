"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  XCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import type { SimulasiPointerMini } from "@/lib/pemanasan/katalog-pemanasan";

interface SoalKlien {
  id: string;
  judul: string;
  konteks: string;
  potonganKode: string;
  pertanyaan: string;
  opsi: { id: string; teks: string }[];
}

interface DataPemanasan {
  modul: {
    kode: string;
    judul: string;
    ringkasan: string;
    targetKelompok: string;
    durasiMenit: number;
    simulasiMini: SimulasiPointerMini[];
    daftarSoal: SoalKlien[];
  };
  progres: {
    skor: number;
    lulus: boolean;
    percobaan: number;
    selesaiPada: string | null;
  } | null;
}

interface HasilPeriksa {
  jumlahBenar: number;
  totalSoal: number;
  skor: number;
  lulus: boolean;
  pesanRingkas: string;
  rincian: {
    soalId: string;
    benar: boolean;
    pilihanPengguna: string;
    alasan: string;
    tipsBelajar: string;
  }[];
}

export default function HalamanPemanasanPointer() {
  const [data, setData] = useState<DataPemanasan | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("Akun Pelajar");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  const [indeksSim, setIndeksSim] = useState(0);
  const [jawaban, setJawaban] = useState<Record<string, string>>({});
  const [sedangKirim, setSedangKirim] = useState(false);
  const [hasil, setHasil] = useState<HasilPeriksa | null>(null);

  useEffect(() => {
    const muatData = async () => {
      try {
        const [resPem, resSaya] = await Promise.all([
          fetch("/api/pemanasan"),
          fetch("/api/auth/saya"),
        ]);
        if (!resPem.ok) {
          setGalat("Gagal memuat modul pemanasan. Pastikan kamu sudah masuk akun.");
          return;
        }
        const jsonPem = await resPem.json();
        setData(jsonPem);
        if (resSaya.ok) {
          const jsonSaya = await resSaya.json();
          setNamaUser(jsonSaya.user?.nama || "Pelajar");
          setSubLabel(jsonSaya.user?.nim || jsonSaya.user?.username || "Pelajar");
        }
      } catch {
        setGalat("Tidak bisa terhubung ke server saat memuat pemanasan.");
      } finally {
        setMemuat(false);
      }
    };
    void muatData();
  }, []);

  const kirimJawaban = async () => {
    if (!data) return;
    setSedangKirim(true);
    setGalat(null);
    try {
      const res = await fetch("/api/pemanasan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modulKode: data.modul.kode, jawaban }),
      });
      const json = await res.json();
      if (!res.ok) {
        setGalat(json.galat?.pesan || "Gagal memeriksa jawaban.");
        return;
      }
      setHasil(json);
      setData((lama) =>
        lama
          ? {
              ...lama,
              progres: {
                skor: Math.max(lama.progres?.skor ?? 0, json.skor),
                lulus: Boolean(lama.progres?.lulus || json.lulus),
                percobaan: (lama.progres?.percobaan ?? 0) + 1,
                selesaiPada: json.lulus ? new Date().toISOString() : null,
              },
            }
          : lama,
      );
    } catch {
      setGalat("Koneksi bermasalah saat mengirim jawaban.");
    } finally {
      setSedangKirim(false);
    }
  };

  if (memuat) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-[28px] bg-[#F6F3EB] p-8 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#42544D]">
            Menyiapkan simulasi pemanasan pointer...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="rounded-[28px] bg-[#F6F3EB] p-8">
          <h1 className="text-xl font-extrabold text-[#11241E]">
            Gagal memuat halaman pemanasan
          </h1>
          <p className="mt-2 text-sm text-[#42544D]">{galat}</p>
          <Link
            href="/materi"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-sm font-bold text-[#F6F3EB]"
          >
            Kembali ke Daftar Materi
          </Link>
        </div>
      </KerangkaAplikasi>
    );
  }

  const simAktif = data.modul.simulasiMini[indeksSim];
  const semuaTerjawab = data.modul.daftarSoal.every((s) => Boolean(jawaban[s.id]));

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        {/* Header halaman */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <Link
              href="/materi"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#CBEAD5] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kembali ke Daftar Materi</span>
            </Link>
            <h1 className="mt-1 text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
              {data.modul.judul}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#CBEAD5]">
              {data.modul.ringkasan}
            </p>
          </div>
          {data.progres?.lulus && (
            <span className="inline-flex items-center gap-2 rounded-xl bg-[#CBEAD5] px-4 py-2 text-xs font-extrabold text-[#11241E]">
              <CheckCircle2 className="h-4 w-4 text-[#164435]" aria-hidden="true" />
              <span>Lulus Pemanasan (Skor {data.progres.skor}%)</span>
            </span>
          )}
        </div>

        {/* Bagian 1: Simulasi Interaktif Pointer */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#164435]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#11241E]">
                Bagian 1: Intip Cara Kerja Pointer di Memori
              </h2>
            </div>
            <span className="rounded-lg bg-[#EFECE3] px-3 py-1 font-mono text-xs font-semibold text-[#164435]">
              Slide {indeksSim + 1} / {data.modul.simulasiMini.length}
            </span>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* Kanvas visual */}
            <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-5 lg:col-span-7">
              <p className="text-sm font-extrabold text-[#11241E]">
                {simAktif.judul}
              </p>

              <div className="mt-5 flex min-h-[140px] flex-wrap items-center justify-center gap-4 rounded-xl bg-[#F6F3EB] p-5">
                {simAktif.node.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="flex gap-2">
                      {simAktif.penunjuk.map((p) => (
                        <span
                          key={p.nama}
                          className="rounded-md bg-[#164435] px-2.5 py-1 font-mono text-xs font-bold text-[#F6F3EB]"
                        >
                          {p.nama} -&gt; null
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#42544D]">
                      Belum ada node di memori. Semua pointer mengarah ke null.
                    </p>
                  </div>
                ) : (
                  simAktif.node.map((node, idx) => {
                    const penunjukNode = simAktif.penunjuk.filter(
                      (p) => p.target === node.id,
                    );
                    const panahNode = simAktif.panah.find(
                      (pn) => pn.dari === node.id,
                    );
                    return (
                      <div key={node.id} className="flex items-center gap-3">
                        <div className="flex flex-col items-center">
                          <div className="mb-2 flex min-h-[24px] flex-wrap justify-center gap-1">
                            {penunjukNode.map((p) => (
                              <span
                                key={p.nama}
                                className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                                  p.warna === "aksen"
                                    ? "bg-[#F6D34B] text-[#11241E]"
                                    : p.warna === "utama"
                                      ? "bg-[#11241E] text-[#F6F3EB]"
                                      : "bg-[#164435] text-[#F6F3EB]"
                                }`}
                              >
                                {p.nama}
                              </span>
                            ))}
                          </div>
                          <div
                            className={`min-w-[100px] rounded-xl border-2 px-4 py-3 text-center transition-colors ${
                              node.sorot
                                ? "border-[#11241E] bg-[#CBEAD5]"
                                : "border-[#CFC8B6] bg-[#EFECE3]"
                            }`}
                          >
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#42544D]">
                              NODE
                            </div>
                            <div className="mt-0.5 text-sm font-extrabold text-[#11241E]">
                              {node.label}
                            </div>
                            <div className="mt-1 border-t border-[#11241E]/10 pt-1 font-mono text-[10px] text-[#42544D]">
                              next: {panahNode?.ke ? "->" : "null"}
                            </div>
                          </div>
                        </div>
                        {idx < simAktif.node.length - 1 ? (
                          <span className="mt-6 font-mono text-base font-bold text-[#164435]" aria-hidden="true">
                            -&gt;
                          </span>
                        ) : (
                          <span className="mt-6 rounded-lg bg-[#EFECE3] px-2.5 py-1 font-mono text-xs font-semibold text-[#42544D]">
                            -&gt; null
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIndeksSim((i) => Math.max(0, i - 1))}
                  disabled={indeksSim === 0}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-4 text-xs font-bold text-[#11241E] hover:bg-[#E7E2D4] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setIndeksSim((i) =>
                      Math.min(data.modul.simulasiMini.length - 1, i + 1),
                    )
                  }
                  disabled={indeksSim === data.modul.simulasiMini.length - 1}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#F6D34B] px-4 text-xs font-extrabold text-[#11241E] hover:bg-[#EBC435] disabled:opacity-40"
                >
                  <span>Lanjut Contoh</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Kode & penjelasan santai */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#164435] p-5 text-[#F6F3EB] lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#CBEAD5]">
                  Potongan Kode Java
                </p>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0F3126] p-4 font-mono text-xs leading-relaxed text-[#F6D34B]">
                  <code>{simAktif.barisKode}</code>
                </pre>
                <p className="mt-4 text-sm leading-relaxed text-[#F6F3EB]">
                  {simAktif.penjelasanSingkat}
                </p>
              </div>
              <p className="mt-4 border-t border-[#F6F3EB]/15 pt-3 text-xs text-[#CBEAD5]">
                Tips: klik &quot;Lanjut Contoh&quot; sampai slide 4 dulu sebelum
                mencoba kuis pemanasan di bawah.
              </p>
            </div>
          </div>
        </section>

        {/* Bagian 2: Trial Cek Pemahaman (4 Soal Cepat) */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#11241E]">
                Bagian 2: Uji Pemahaman Cepat (4 Soal)
              </h2>
              <p className="mt-1 text-sm text-[#42544D]">
                Jawab minimal 3 dari 4 soal dengan benar supaya kamu makin yakin
                sebelum mulai operasi Linked List.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {data.modul.daftarSoal.map((soal, idx) => {
              const hasilSoal = hasil?.rincian.find((r) => r.soalId === soal.id);
              return (
                <fieldset
                  key={soal.id}
                  className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-5"
                >
                  <legend className="sr-only">
                    Soal {idx + 1}: {soal.judul}
                  </legend>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#164435]">
                      SOAL {idx + 1} · {soal.judul}
                    </span>
                    {hasilSoal && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                          hasilSoal.benar
                            ? "bg-[#CBEAD5] text-[#11241E]"
                            : "bg-[#B93815]/15 text-[#8C280C]"
                        }`}
                      >
                        {hasilSoal.benar ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{hasilSoal.benar ? "Benar" : "Belum pas"}</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-[#42544D]">{soal.konteks}</p>
                  <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[#164435] p-3.5 font-mono text-xs text-[#F6F3EB]">
                    <code>{soal.potonganKode}</code>
                  </pre>
                  <p className="mt-3 text-sm font-bold text-[#11241E]">
                    {soal.pertanyaan}
                  </p>

                  <div className="mt-3 space-y-2">
                    {soal.opsi.map((o) => {
                      const dipilih = jawaban[soal.id] === o.id;
                      return (
                        <label
                          key={o.id}
                          className={`flex min-h-[44px] items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                            dipilih
                              ? "border-[#164435] bg-[#CBEAD5]/70 font-semibold text-[#11241E]"
                              : "border-[#CFC8B6] bg-[#F6F3EB] text-[#11241E] hover:bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`soal-${soal.id}`}
                            value={o.id}
                            checked={dipilih}
                            onChange={() => {
                              setJawaban((prev) => ({ ...prev, [soal.id]: o.id }));
                              setHasil(null);
                            }}
                            className="mt-1 h-4 w-4 accent-[#164435]"
                          />
                          <span>{o.teks}</span>
                        </label>
                      );
                    })}
                  </div>

                  {hasilSoal && (
                    <div
                      className={`mt-3 rounded-xl px-4 py-3 text-xs leading-relaxed ${
                        hasilSoal.benar
                          ? "bg-[#CBEAD5] text-[#11241E]"
                          : "bg-[#B93815]/10 text-[#8C280C]"
                      }`}
                    >
                      <p className="font-bold">{hasilSoal.alasan}</p>
                      <p className="mt-1 opacity-90">{hasilSoal.tipsBelajar}</p>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>

          {hasil && (
            <div
              className={`mt-5 rounded-2xl p-5 ${
                hasil.lulus ? "bg-[#CBEAD5]" : "bg-[#F6D34B]/40"
              }`}
            >
              <p className="text-base font-extrabold text-[#11241E]">
                Skor Pemanasan: {hasil.skor}% ({hasil.jumlahBenar} dari{" "}
                {hasil.totalSoal} benar)
              </p>
              <p className="mt-1 text-sm text-[#11241E]">{hasil.pesanRingkas}</p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={kirimJawaban}
              disabled={!semuaTerjawab || sedangKirim}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#164435] px-6 text-sm font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1E5945] disabled:opacity-50"
            >
              {sedangKirim ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Memeriksa jawaban...</span>
                </>
              ) : (
                <span>Periksa Jawaban Pemanasan</span>
              )}
            </button>

            <Link
              href="/topik/TP-SLL"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#F6D34B] px-6 text-sm font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435]"
            >
              Lanjut ke Singly Linked List
            </Link>
          </div>
        </section>
      </div>
    </KerangkaAplikasi>
  );
}
