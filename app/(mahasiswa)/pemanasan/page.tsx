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
import {
  KepalaHalaman,
  KepingStatus,
  TombolPil,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import { BlokKodeVSCode } from "@/components/kode/TampilanKodeVSCode";
import { TeksKode } from "@/components/kode/TeksKode";
import {
  BreadcrumbMateri,
  PetaMiniSubMateri,
  type ItemPetaMini,
} from "@/components/materi/NavigasiMateri";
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
  topikLinkedList?: { kode: string; nama: string; selesai: boolean }[];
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
          setGalat(
            "Gagal memuat modul pemanasan. Pastikan kamu sudah masuk akun.",
          );
          return;
        }
        const jsonPem = await resPem.json();
        setData(jsonPem);
        if (resSaya.ok) {
          const jsonSaya = await resSaya.json();
          setNamaUser(jsonSaya.user?.nama || "Pelajar");
          setSubLabel(
            jsonSaya.user?.nim || jsonSaya.user?.username || "Pelajar",
          );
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
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-center">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-muted)]">
            Menyiapkan simulasi pemanasan pointer...
          </p>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="p-8">
          <h1 className="font-display text-xl font-extrabold text-[var(--tg-ink)]">
            Gagal memuat halaman pemanasan
          </h1>
          <p className="mt-2 text-sm text-[var(--tg-ink-muted)]">{galat}</p>
          <div className="mt-5">
            <TombolPil href="/materi" varian="primary">
              Kembali ke Daftar Materi
            </TombolPil>
          </div>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const simAktif = data.modul.simulasiMini[indeksSim];
  const semuaTerjawab = data.modul.daftarSoal.every((s) =>
    Boolean(jawaban[s.id]),
  );

  const daftarPetaLinkedList: ItemPetaMini[] = [
    {
      kode: "PEMANASAN",
      nama: "Pemanasan Pointer",
      href: "/pemanasan",
      selesai: Boolean(data.progres?.lulus),
      adalahPemanasan: true,
    },
    ...(data.topikLinkedList || [
      { kode: "TP-SLL", nama: "Singly Linked List", selesai: false },
      { kode: "TP-DLL", nama: "Doubly Linked List", selesai: false },
      { kode: "TP-CLL", nama: "Circular Linked List", selesai: false },
    ]).map((t) => ({
      kode: t.kode,
      nama: t.nama,
      href: `/topik/${t.kode}`,
      selesai: Boolean(t.selesai),
    })),
  ];

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <BreadcrumbMateri
            item={[
              { label: "Daftar Materi", href: "/materi" },
              { label: "Linked List", href: "/materi/LL" },
              { label: "Pemanasan Pointer" },
            ]}
          />

          <KepalaHalaman
            judul={data.modul.judul}
            subjudul={data.modul.ringkasan}
            aksi={
              <>
                <Link
                  href="/materi/LL"
                  className="tg-btn tg-btn--surface tg-btn--sm"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Linked List</span>
                </Link>
                {data.progres?.lulus && (
                  <KepingStatus nada="good">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lulus Pemanasan ({data.progres.skor}%)</span>
                  </KepingStatus>
                )}
              </>
            }
          />
        </div>

        <PetaMiniSubMateri
          kelompokNama="Linked List"
          kelompokHref="/materi/LL"
          kodeAktif="PEMANASAN"
          daftar={daftarPetaLinkedList}
        />

        {/* Bagian 1: Simulasi Interaktif Pointer */}
        <UbinBento
          judul={
            <span className="inline-flex items-center gap-2">
              <Compass
                className="h-5 w-5 text-[var(--tg-link-accent)]"
                aria-hidden="true"
              />
              <span>Bagian 1 · Intip Cara Kerja Pointer di Memori</span>
            </span>
          }
          aksi={
            <KepingStatus className="font-mono">
              Slide {indeksSim + 1} / {data.modul.simulasiMini.length}
            </KepingStatus>
          }
        >
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Kanvas visual */}
            <div className="tg-inset flex flex-col justify-between p-5 lg:col-span-7">
              <div>
                <p className="font-display text-base font-extrabold text-[var(--tg-ink)]">
                  <TeksKode teks={simAktif.judul} />
                </p>

                <div className="mt-4 flex min-h-[148px] flex-wrap items-center justify-center gap-4 rounded-[18px] bg-[var(--tg-surface)] p-5">
                  {simAktif.node.length === 0 ? (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="flex flex-wrap justify-center gap-2">
                        {simAktif.penunjuk.map((p) => (
                          <span
                            key={p.nama}
                            className="rounded-full bg-[var(--tg-primary)] px-3 py-1 font-mono text-xs font-bold text-[var(--tg-on-primary)]"
                          >
                            {p.nama} -&gt; null
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[var(--tg-ink-muted)]">
                        <TeksKode teks="Belum ada node di memori. Semua pointer mengarah ke null." />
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
                                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                                    p.warna === "aksen"
                                      ? "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                                      : p.warna === "utama"
                                        ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                                        : "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]"
                                  }`}
                                >
                                  {p.nama}
                                </span>
                              ))}
                            </div>
                            <div
                              className={`min-w-[104px] rounded-[18px] px-4 py-3 text-center transition-colors ${
                                node.sorot
                                  ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                  : "bg-[var(--tg-inset)] text-[var(--tg-ink)]"
                              }`}
                            >
                              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                                NODE
                              </div>
                              <div className="mt-0.5 font-display text-sm font-extrabold">
                                {node.label}
                              </div>
                              <div className="mt-1 pt-1 font-mono text-[10px] opacity-75">
                                next {panahNode?.ke ? "->" : "= null"}
                              </div>
                            </div>
                          </div>
                          {idx < simAktif.node.length - 1 ? (
                            <span
                              className="mt-6 font-mono text-base font-bold text-[var(--tg-ink)]"
                              aria-hidden="true"
                            >
                              -&gt;
                            </span>
                          ) : (
                            <span className="mt-6 rounded-full bg-[var(--tg-inset)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--tg-ink-muted)]">
                              -&gt; null
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIndeksSim((i) => Math.max(0, i - 1))}
                  disabled={indeksSim === 0}
                  className="tg-btn tg-btn--surface tg-btn--sm"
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
                  className="tg-btn tg-btn--accent tg-btn--sm"
                >
                  <span>Lanjut Contoh</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Kode bergaya VS Code & penjelasan */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-3">
                <BlokKodeVSCode
                  kode={simAktif.barisKode}
                  namaBerkas="ContohPointer.java"
                  bahasa="java"
                  rapikanOtomatis
                />
                <div className="tg-inset p-4">
                  <p className="text-sm leading-relaxed text-[var(--tg-ink)]">
                    <TeksKode teks={simAktif.penjelasanSingkat} />
                  </p>
                </div>
              </div>
              <p className="px-1 text-xs font-medium text-[var(--tg-ink-2)]">
                Ikuti contoh sampai slide ke-4 terlebih dahulu sebelum mencoba
                kuis pemanasan di bawah.
              </p>
            </div>
          </div>
        </UbinBento>

        {/* Bagian 2: Uji Pemahaman Cepat */}
        <UbinBento
          judul="Bagian 2 · Uji Pemahaman Cepat (4 Soal)"
          aksi={<KepingStatus nada="warn">Lulus minimal 3/4 benar</KepingStatus>}
        >
          <p className="text-sm text-[var(--tg-ink-muted)]">
            Jawab minimal 3 dari 4 soal dengan benar supaya kamu makin yakin
            sebelum mulai operasi Linked List.
          </p>

          <div className="space-y-4">
            {data.modul.daftarSoal.map((soal, idx) => {
              const hasilSoal = hasil?.rincian.find(
                (r) => r.soalId === soal.id,
              );
              return (
                <fieldset key={soal.id} className="tg-inset space-y-3 p-5">
                  <legend className="sr-only">
                    Soal {idx + 1} · {soal.judul}
                  </legend>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold uppercase text-[var(--tg-ink)]">
                      SOAL {idx + 1} · {soal.judul}
                    </span>
                    {hasilSoal && (
                      <KepingStatus nada={hasilSoal.benar ? "good" : "bad"}>
                        {hasilSoal.benar ? (
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>{hasilSoal.benar ? "Benar" : "Belum pas"}</span>
                      </KepingStatus>
                    )}
                  </div>

                  <p className="text-sm text-[var(--tg-ink-muted)]">
                    <TeksKode teks={soal.konteks} />
                  </p>

                  <BlokKodeVSCode
                    kode={soal.potonganKode}
                    namaBerkas={`Soal${idx + 1}.java`}
                    bahasa="java"
                    rapikanOtomatis
                  />

                  <p className="text-sm font-extrabold text-[var(--tg-ink)]">
                    <TeksKode teks={soal.pertanyaan} />
                  </p>

                  <div className="space-y-2">
                    {soal.opsi.map((o) => {
                      const dipilih = jawaban[soal.id] === o.id;
                      return (
                        <label
                          key={o.id}
                          className={`flex min-h-[46px] cursor-pointer items-start gap-3 rounded-[16px] px-4 py-3 text-sm transition-colors ${
                            dipilih
                              ? "bg-[var(--tg-good)] font-semibold text-[var(--tg-on-accent)]"
                              : "bg-[var(--tg-surface)] text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`soal-${soal.id}`}
                            value={o.id}
                            checked={dipilih}
                            onChange={() => {
                              setJawaban((prev) => ({
                                ...prev,
                                [soal.id]: o.id,
                              }));
                              setHasil(null);
                            }}
                            className="mt-1 h-4 w-4 accent-[var(--tg-primary)]"
                          />
                          <span>
                            <TeksKode teks={o.teks} />
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {hasilSoal && (
                    <div
                      className={`rounded-[16px] px-4 py-3 text-xs leading-relaxed ${
                        hasilSoal.benar
                          ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                          : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
                      }`}
                    >
                      <p className="font-extrabold">
                        <TeksKode teks={hasilSoal.alasan} />
                      </p>
                      <p className="mt-1 opacity-90">
                        <TeksKode teks={hasilSoal.tipsBelajar} />
                      </p>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>

          {hasil && (
            <div
              className={`rounded-[22px] p-5 ${
                hasil.lulus
                  ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                  : "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
              }`}
            >
              <p className="font-display text-lg font-extrabold">
                Skor Pemanasan {hasil.skor}% ({hasil.jumlahBenar} dari{" "}
                {hasil.totalSoal} benar)
              </p>
              <p className="mt-1 text-sm">{hasil.pesanRingkas}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={kirimJawaban}
              disabled={!semuaTerjawab || sedangKirim}
              className="tg-btn tg-btn--primary"
            >
              {sedangKirim ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Memeriksa jawaban...</span>
                </>
              ) : (
                <span>Periksa Jawaban Pemanasan</span>
              )}
            </button>

            <TombolPil href="/topik/TP-SLL" varian="accent">
              Lanjut ke Singly Linked List
            </TombolPil>
          </div>
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
