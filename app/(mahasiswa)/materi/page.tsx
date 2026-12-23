"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Compass,
  Flame,
  Loader2,
  Play,
  Search,
  AlertCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";

interface TopikItem {
  kode: string;
  nama: string;
  deskripsi: string;
  jumlahOperasi: number;
  jumlahSiapMain: number;
  operasiTuntas: number;
  sedangBerjalan: boolean;
  levelTertinggi: number | null;
  persenTuntas: number;
  prasyaratDisarankan: string[];
}

interface KelompokItem {
  kode: string;
  nama: string;
  deskripsi: string;
  urutan: number;
  jumlahOperasi: number;
  persenTuntas: number;
  topik: TopikItem[];
}

interface DataDaftarMateri {
  pengguna: {
    nama: string;
    username: string;
    nim?: string;
    kelas?: string | null;
    peran: "mahasiswa" | "admin";
  };
  pemanasanPointer: { lulus: boolean; skor: number } | null;
  rondeBerjalanTerakhir: {
    id: string;
    operasiKode: string;
    operasiNama: string;
    topikKode: string;
    topikNama: string;
    level: number;
    tahapanSekarang: number;
    rondeBersih: number;
    targetRondeBersih: number;
    streak: number;
    targetStreak: number;
    kasusTerpenuhi: string[];
    kasusWajib: string[];
  } | null;
  ringkasan: {
    persenKeseluruhan: number;
    totalUnitDikuasai: number;
    totalUnitSemua: number;
    totalOperasiTuntas: number;
    totalOperasiTersedia: number;
    jumlahKelompok: number;
    jumlahTopik: number;
  };
  kelompok: KelompokItem[];
}

const NAMA_TAHAP = [
  "",
  "Konsep",
  "Visualisasi",
  "Studi Kasus",
  "Identifikasi Masalah",
  "Pseudocode",
  "Kode Java",
];

export default function HalamanDaftarMateri() {
  const [data, setData] = useState<DataDaftarMateri | null>(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);
  const [filterKelompok, setFilterKelompok] = useState<string>("SEMUA");
  const [kataCari, setKataCari] = useState("");

  useEffect(() => {
    const muatMateri = async () => {
      try {
        const res = await fetch("/api/materi");
        if (!res.ok) {
          setGalat("Gagal memuat daftar materi. Coba muat ulang halaman.");
          return;
        }
        const json = await res.json();
        setData(json);
      } catch {
        setGalat("Koneksi terputus saat mengambil daftar materi.");
      } finally {
        setMemuat(false);
      }
    };
    void muatMateri();
  }, []);

  const kelompokTersaring = useMemo(() => {
    if (!data) return [];
    const q = kataCari.trim().toLowerCase();
    return data.kelompok
      .filter((k) => filterKelompok === "SEMUA" || k.kode === filterKelompok)
      .map((k) => ({
        ...k,
        topik: k.topik.filter(
          (t) =>
            !q ||
            t.nama.toLowerCase().includes(q) ||
            t.kode.toLowerCase().includes(q) ||
            t.deskripsi.toLowerCase().includes(q),
        ),
      }))
      .filter((k) => k.topik.length > 0);
  }, [data, filterKelompok, kataCari]);

  if (memuat) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna="Memuat..." subLabelPengguna="">
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-[28px] bg-[#F6F3EB] p-8">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#42544D]">
            Mengambil katalog struktur data dan progres belajarmu...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna="Pelajar" subLabelPengguna="">
        <div className="rounded-[28px] bg-[#F6F3EB] p-8">
          <div className="flex items-center gap-2 text-[#B93815]">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
            <h1 className="text-lg font-extrabold">Daftar materi belum bisa dibuka</h1>
          </div>
          <p className="mt-2 text-sm text-[#42544D]">{galat}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-sm font-bold text-[#F6F3EB]"
          >
            Coba Muat Ulang
          </button>
        </div>
      </KerangkaAplikasi>
    );
  }

  const rondeAktif = data.rondeBerjalanTerakhir;

  return (
    <KerangkaAplikasi
      peran={data.pengguna.peran}
      namaPengguna={data.pengguna.nama}
      subLabelPengguna={
        data.pengguna.nim
          ? `${data.pengguna.nim}${data.pengguna.kelas ? ` · ${data.pengguna.kelas}` : ""}`
          : data.pengguna.username
      }
      persenProgres={data.ringkasan.persenKeseluruhan}
      ringkasProgresTeks={`${data.ringkasan.totalUnitDikuasai} dari ${data.ringkasan.totalUnitSemua} unit level dikuasai`}
    >
      <div className="space-y-4">
        {/* Kepala halaman */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#F6F3EB] sm:text-3xl">
              Daftar Materi
            </h1>
            <p className="mt-0.5 text-sm text-[#CBEAD5]">
              Jalur Struktur Data &amp; Pemrograman Java · {data.ringkasan.jumlahKelompok}{" "}
              kelompok materi, {data.ringkasan.jumlahTopik} topik bertahap.
            </p>
          </div>
          {rondeAktif ? (
            <Link
              href={`/ronde/${rondeAktif.id}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F6D34B] px-5 text-sm font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Lanjutkan Ronde</span>
            </Link>
          ) : (
            <Link
              href={data.pemanasanPointer?.lulus ? "/topik/TP-SLL" : "/pemanasan"}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F6D34B] px-5 text-sm font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>
                {data.pemanasanPointer?.lulus
                  ? "Mulai Latihan SLL"
                  : "Coba Pemanasan Pointer"}
              </span>
            </Link>
          )}
        </div>

        {/* Baris atas 3 kartu (asimetris sesuai rancangan 01_daftar_materi.png) */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Kartu Aksen Kuning: Ronde Berjalan Terakhir ATAU Pemanasan Pointer */}
          <section className="flex flex-col justify-between rounded-[24px] bg-[#F6D34B] p-6 text-[#11241E] lg:col-span-5">
            {rondeAktif ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#11241E]/80">
                      Ronde Berjalan Terakhir
                    </span>
                    <span className="rounded-lg bg-[#11241E] px-2.5 py-1 text-xs font-bold text-[#F6F3EB]">
                      Level {rondeAktif.level}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#11241E]/75">
                    {rondeAktif.topikNama}
                  </p>
                  <h2 className="mt-0.5 font-mono text-2xl font-extrabold text-[#11241E]">
                    {rondeAktif.operasiNama}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#11241E]/80">
                    Berhenti di Tahap {rondeAktif.tahapanSekarang} dari 6 ·{" "}
                    {NAMA_TAHAP[rondeAktif.tahapanSekarang]}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#11241E]/10 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#11241E]/75">
                        Ronde Bersih
                      </span>
                      <p className="mt-1 text-xl font-extrabold">
                        {rondeAktif.rondeBersih} / {rondeAktif.targetRondeBersih}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241E]/10 p-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-[#11241E]/75">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                        <span>Streak</span>
                      </span>
                      <p className="mt-1 text-xl font-extrabold">
                        {rondeAktif.streak} / {rondeAktif.targetStreak}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {rondeAktif.kasusWajib.map((tag) => {
                      const ok = rondeAktif.kasusTerpenuhi.includes(tag);
                      return (
                        <span
                          key={tag}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                            ok
                              ? "bg-[#11241E] text-[#F6F3EB]"
                              : "border border-[#11241E]/35 text-[#11241E]"
                          }`}
                        >
                          {ok ? "v " : ""}
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                  <Link
                    href={`/ronde/${rondeAktif.id}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#11241E] px-5 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E352D]"
                  >
                    Lanjutkan
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#11241E]/80">
                      Langkah Pertama
                    </span>
                    <span className="rounded-lg bg-[#11241E] px-2.5 py-1 text-xs font-bold text-[#F6F3EB]">
                      {data.pemanasanPointer?.lulus ? "Siap Lanjut" : "4 Menit"}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-2xl font-extrabold leading-tight text-[#11241E]">
                    {data.pemanasanPointer?.lulus
                      ? "Pemanasan Pointer beres! Saatnya latihan operasi."
                      : "Cek paham pointer dulu sebelum ngoding Linked List."}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#11241E]/85">
                    {data.pemanasanPointer?.lulus
                      ? `Skor pemanasanmu ${data.pemanasanPointer.skor}%. Mulai dari Singly Linked List Level 0 dan naik bertahap.`
                      : "Banyak yang kaget sama referensi objek dan null di Java. Pemanasan singkat ini bantu kamu kebayang alurnya dulu."}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href="/pemanasan"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#11241E] px-5 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E352D]"
                  >
                    {data.pemanasanPointer?.lulus
                      ? "Ulangi Pemanasan"
                      : "Mulai Pemanasan Pointer"}
                  </Link>
                  <Link
                    href="/topik/TP-SLL"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#11241E]/35 bg-[#F6F3EB]/60 px-4 text-xs font-bold text-[#11241E] hover:bg-[#F6F3EB]"
                  >
                    Buka Singly Linked List
                  </Link>
                </div>
              </>
            )}
          </section>

          {/* Kartu Tengah: Progres Belajarmu */}
          <section className="flex flex-col justify-between rounded-[24px] bg-[#F6F3EB] p-6 lg:col-span-4">
            <div>
              <p className="text-sm font-bold text-[#11241E]">Progres Belajarmu</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#11241E]">
                {data.ringkasan.persenKeseluruhan}%
              </p>
              <p className="mt-1 text-xs text-[#42544D]">
                {data.ringkasan.totalUnitDikuasai} dari{" "}
                {data.ringkasan.totalUnitSemua} unit level dikuasai ·{" "}
                {data.ringkasan.totalOperasiTuntas} operasi tuntas penuh.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl bg-[#EFECE3] px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[#42544D]">
                  Pemanasan Pointer
                </span>
                {data.pemanasanPointer?.lulus ? (
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#164435]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lulus ({data.pemanasanPointer.skor}%)</span>
                  </span>
                ) : (
                  <Link
                    href="/pemanasan"
                    className="font-extrabold text-[#164435] underline"
                  >
                    Belum dicoba
                  </Link>
                )}
              </div>
              <Link
                href="/progres"
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#CFC8B6] bg-[#EFECE3] text-xs font-bold text-[#11241E] hover:bg-[#E5DFCF]"
              >
                Buka Rapor Kemampuan
              </Link>
            </div>
          </section>

          {/* Kartu Kanan Mint: Ringkasan 5 Kelompok */}
          <section className="flex flex-col justify-between rounded-[24px] bg-[#CBEAD5] p-6 lg:col-span-3">
            <div>
              <p className="text-sm font-extrabold text-[#11241E]">
                Ringkasan 5 Kelompok
              </p>
              <ul className="mt-4 space-y-2.5">
                {data.kelompok.map((k) => (
                  <li key={k.kode} className="flex items-center gap-2.5 text-xs">
                    <span className="w-20 shrink-0 font-bold text-[#11241E]">
                      {k.nama}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#164435]/15">
                      <div
                        className="h-full rounded-full bg-[#164435]"
                        style={{ width: `${k.persenTuntas}%` }}
                      />
                    </div>
                    <span className="w-9 text-right font-mono font-bold text-[#11241E]">
                      {k.persenTuntas}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-[#244136]">
              Semua kelompok terbuka untuk dijelajahi. Urutan di bawah adalah
              jalur paling nyaman buat pemula.
            </p>
          </section>
        </div>

        {/* Bilah filter kelompok & pencarian */}
        <div className="flex flex-col gap-3 rounded-2xl bg-[#F6F3EB] p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter kelompok materi">
            <button
              type="button"
              role="tab"
              aria-selected={filterKelompok === "SEMUA"}
              onClick={() => setFilterKelompok("SEMUA")}
              className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold transition-colors ${
                filterKelompok === "SEMUA"
                  ? "bg-[#11241E] text-[#F6F3EB]"
                  : "bg-[#EFECE3] text-[#11241E] hover:bg-[#E5DFCF]"
              }`}
            >
              Semua ({data.kelompok.length})
            </button>
            {data.kelompok.map((k) => (
              <button
                key={k.kode}
                type="button"
                role="tab"
                aria-selected={filterKelompok === k.kode}
                onClick={() => setFilterKelompok(k.kode)}
                className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold transition-colors ${
                  filterKelompok === k.kode
                    ? "bg-[#11241E] text-[#F6F3EB]"
                    : "bg-[#EFECE3] text-[#11241E] hover:bg-[#E5DFCF]"
                }`}
              >
                {k.nama}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42544D]"
              aria-hidden="true"
            />
            <label htmlFor="cari-topik" className="sr-only">
              Cari topik struktur data
            </label>
            <input
              id="cari-topik"
              type="search"
              value={kataCari}
              onChange={(e) => setKataCari(e.target.value)}
              placeholder="Cari topik (mis. Singly, Stack)"
              className="min-h-[40px] w-full rounded-xl border border-[#CFC8B6] bg-[#EFECE3] pl-9 pr-3 text-xs text-[#11241E] placeholder:text-[#42544D] focus:border-[#164435] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Grid Katalog Kelompok & Topik */}
        {kelompokTersaring.length === 0 ? (
          <div className="rounded-[24px] bg-[#F6F3EB] p-8 text-center">
            <p className="text-base font-extrabold text-[#11241E]">
              Tidak ada topik yang cocok dengan &quot;{kataCari}&quot;.
            </p>
            <p className="mt-1 text-sm text-[#42544D]">
              Coba hapus kata kunci pencarian atau pilih tab &quot;Semua&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setKataCari("");
                setFilterKelompok("SEMUA");
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-xs font-bold text-[#F6F3EB]"
            >
              Tampilkan Semua Topik
            </button>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {kelompokTersaring.map((kelompok) => (
              <section
                key={kelompok.kode}
                className="rounded-[24px] bg-[#F6F3EB] p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#11241E]">
                      0{kelompok.urutan} · {kelompok.nama}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#42544D]">
                      {kelompok.deskripsi}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#F6D34B] px-2.5 py-1 font-mono text-xs font-extrabold text-[#11241E]">
                    {kelompok.persenTuntas}%
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {kelompok.topik.map((topik) => (
                    <div
                      key={topik.kode}
                      className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4 transition-colors hover:border-[#164435]/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#42544D]">
                              {topik.kode}
                            </span>
                            {topik.jumlahSiapMain > 0 ? (
                              <span className="rounded-md bg-[#CBEAD5] px-2 py-0.5 text-[11px] font-bold text-[#11241E]">
                                {topik.jumlahSiapMain} operasi siap dilatih
                              </span>
                            ) : (
                              <span className="rounded-md bg-[#E2DDD0] px-2 py-0.5 text-[11px] font-semibold text-[#42544D]">
                                Segera hadir
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-base font-extrabold text-[#11241E]">
                            {topik.nama}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#42544D]">
                            {topik.deskripsi}
                          </p>
                          {topik.prasyaratDisarankan.length > 0 && (
                            <p className="mt-1.5 text-[11px] font-medium text-[#42544D]">
                              Disarankan setelah:{" "}
                              {topik.prasyaratDisarankan.join(", ")}
                            </p>
                          )}
                        </div>

                        <Link
                          href={`/topik/${topik.kode}`}
                          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1E5945]"
                        >
                          {topik.sedangBerjalan ? "Lanjutkan" : "Buka Topik"}
                        </Link>
                      </div>

                      <div className="mt-3 flex items-center gap-2.5">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#164435]/15">
                          <div
                            className="h-full rounded-full bg-[#164435]"
                            style={{ width: `${topik.persenTuntas}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] font-bold text-[#11241E]">
                          {topik.persenTuntas}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
