"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Loader2,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import {
  BreadcrumbMateri,
  PetaPohonSubMateri,
  type KodeKelompokMateri,
  type SimpulPetaSubMateri,
} from "@/components/materi/NavigasiMateri";
import type { PeranPedagogisTopik } from "@/lib/konten/pedagogi-topik";

interface PrasyaratBelumItem {
  tipe: "fundamental" | "topik";
  kode: string;
  nama: string;
  href: string;
  alasan: string;
}

interface TopikItem {
  kode: string;
  nomorUrut: string;
  nama: string;
  deskripsi: string;
  peranPedagogis: PeranPedagogisTopik;
  kompetensiRingkas: string;
  estimasiMenit: number;
  jumlahOperasi: number;
  operasiTuntas: number;
  ujiAkhirLulus: boolean;
  skorUjiAkhir: number | null;
  statusPembelajaran: "belum" | "berjalan" | "siap_uji" | "tuntas";
  persenTuntas: number;
  prasyaratBelumTerpenuhi: PrasyaratBelumItem[];
}

interface KelompokItem {
  kode: KodeKelompokMateri;
  nama: string;
  deskripsi: string;
  urutan: number;
  jumlahOperasi: number;
  jumlahTopikTuntas: number;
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
  kelompok: KelompokItem[];
}

export default function HalamanDetailKelompokMateri({
  params,
}: {
  params: Promise<{ kode: string }>;
}) {
  const { kode } = use(params);
  const kodeNormal = kode.toUpperCase();

  const [data, setData] = useState<DataDaftarMateri | null>(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  useEffect(() => {
    const muatData = async () => {
      try {
        const res = await fetch("/api/materi");
        if (!res.ok) {
          setGalat("Gagal memuat detail materi. Coba muat ulang halaman.");
          return;
        }
        const json = await res.json();
        setData(json);
      } catch {
        setGalat("Koneksi terputus saat mengambil detail materi.");
      } finally {
        setMemuat(false);
      }
    };
    void muatData();
  }, [kodeNormal]);

  if (memuat) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna="Memuat..."
        subLabelPengguna=""
      >
        <div className="tg-tile flex min-h-[60vh] flex-col items-center justify-center p-8">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-link-accent)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-2)]">
            Menyiapkan peta sub-materi...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna="Pelajar"
        subLabelPengguna=""
      >
        <UbinBento>
          <div className="flex items-center gap-2 text-[var(--tg-bad-text)]">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
            <h1 className="font-display text-xl font-extrabold">
              Halaman materi belum bisa dibuka
            </h1>
          </div>
          <p className="text-sm text-[var(--tg-ink-2)]">{galat}</p>
          <div>
            <Link href="/materi" className="tg-btn tg-btn--primary">
              Kembali ke Daftar Materi
            </Link>
          </div>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const kelompok = data.kelompok.find((k) => k.kode === kodeNormal);
  const subLabel = data.pengguna.nim
    ? `${data.pengguna.nim}${data.pengguna.kelas ? ` · ${data.pengguna.kelas}` : ""}`
    : data.pengguna.username;

  if (!kelompok) {
    return (
      <KerangkaAplikasi
        peran={data.pengguna.peran}
        namaPengguna={data.pengguna.nama}
        subLabelPengguna={subLabel}
      >
        <div className="space-y-4">
          <BreadcrumbMateri
            item={[
              { label: "Daftar Materi", href: "/materi" },
              { label: "Materi tidak ditemukan" },
            ]}
          />
          <UbinBento className="p-8">
            <h1 className="font-display text-xl font-extrabold text-[var(--tg-ink)]">
              Kelompok materi tidak ditemukan
            </h1>
            <p className="text-sm text-[var(--tg-ink-2)]">
              Pilih salah satu dari 5 kelompok materi utama dari halaman Daftar Materi.
            </p>
            <div>
              <Link href="/materi" className="tg-btn tg-btn--primary">
                Kembali ke Daftar Materi
              </Link>
            </div>
          </UbinBento>
        </div>
      </KerangkaAplikasi>
    );
  }

  const adalahLinkedList = kelompok.kode === "LL";
  const pemanasanLulus = Boolean(data.pemanasanPointer?.lulus);

  const simpulPeta: SimpulPetaSubMateri[] = [
    ...(adalahLinkedList
      ? [
          {
            kode: "PEMANASAN",
            nomor: "00",
            nama: "Pemanasan Pointer",
            subinfo: pemanasanLulus
              ? `Skor ${data.pemanasanPointer?.skor ?? 100}% · 4 soal`
              : "Fondasi · ~4 mnt",
            href: "/pemanasan",
            status: pemanasanLulus ? ("tuntas" as const) : ("belum" as const),
            adalahPemanasan: true,
          },
        ]
      : []),
    ...kelompok.topik.map((t) => ({
      kode: t.kode,
      nomor: t.nomorUrut,
      nama: t.nama,
      subinfo:
        t.statusPembelajaran === "tuntas"
          ? `Nilai ${t.skorUjiAkhir ?? 100}`
          : `${t.operasiTuntas}/${t.jumlahOperasi} operasi`,
      href:
        t.statusPembelajaran === "siap_uji"
          ? `/uji-akhir/${t.kode}`
          : `/topik/${t.kode}`,
      status: t.statusPembelajaran,
    })),
  ];

  const subjudulKelompok = adalahLinkedList
    ? `Pemanasan Pointer + ${kelompok.topik.length} sub-materi · ${kelompok.jumlahTopikTuntas}/${kelompok.topik.length} topik tuntas`
    : `${kelompok.topik.length} sub-materi · ${kelompok.jumlahTopikTuntas}/${kelompok.topik.length} topik tuntas`;

  return (
    <KerangkaAplikasi
      peran={data.pengguna.peran}
      namaPengguna={data.pengguna.nama}
      subLabelPengguna={subLabel}
    >
      <div className="space-y-5">
        <div className="space-y-2">
          <BreadcrumbMateri
            item={[
              { label: "Daftar Materi", href: "/materi" },
              { label: kelompok.nama },
            ]}
          />

          <KepalaHalaman
            judul={kelompok.nama}
            subjudul={subjudulKelompok}
            aksi={
              <Link href="/materi" className="tg-btn tg-btn--surface tg-btn--sm">
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Daftar Materi</span>
              </Link>
            }
          />
        </div>

        {/* 1. Peta Tree / Graph Interaktif untuk Akses Cepat Sub-Materi */}
        <PetaPohonSubMateri
          kelompokKode={kelompok.kode}
          kelompokNama={kelompok.nama}
          simpul={simpulPeta}
        />

        {/* 2. Daftar Sub-Materi Lengkap dalam Kelompok Ini */}
        <UbinBento className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tg-line-2)] pb-3.5">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                Sub-Materi {kelompok.nama}
              </h2>
              <p className="text-xs text-[var(--tg-ink-2)]">
                {kelompok.deskripsi}
              </p>
            </div>
            <KepingStatus
              nada={
                kelompok.jumlahTopikTuntas === kelompok.topik.length
                  ? "good"
                  : "default"
              }
            >
              <span className="font-mono">
                {kelompok.jumlahTopikTuntas}/{kelompok.topik.length} tuntas
              </span>
            </KepingStatus>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {/* Pemanasan Pointer ditempatkan khusus di dalam materi Linked List */}
            {adalahLinkedList && (
              <article className="tg-inset flex flex-col justify-between gap-3.5 p-4 sm:p-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[var(--tg-ink)]">
                        <Compass className="h-3 w-3" aria-hidden="true" />
                        <span>00</span>
                      </span>
                      <span className="rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--tg-ink-2)]">
                        Fondasi Pointer
                      </span>
                      {pemanasanLulus ? (
                        <KepingStatus nada="good">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Lulus · {data.pemanasanPointer?.skor ?? 100}%</span>
                        </KepingStatus>
                      ) : (
                        <KepingStatus nada="warn">Disarankan dulu</KepingStatus>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--tg-ink-3)]">
                      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>~4 mnt</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                      Pemanasan Pointer &amp; Node
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Simulasi visual singkat tentang cara kerja referensi objek, alamat memori, head, tail, next, dan null di Java sebelum memanipulasi rantai node.
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-[14px] bg-[var(--tg-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--tg-ink)]">
                    <BookOpen
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tg-link-accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold">Fokus:</strong> Membedakan penyalinan alamat referensi dan pengecekan null melalui 4 simulasi dan 4 soal cepat.
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tg-line-2)] pt-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--tg-ink-2)]">
                      <span>Pemanasan: 4 soal cepat</span>
                      <span className="font-mono font-bold text-[var(--tg-ink)]">
                        {pemanasanLulus ? "100%" : "0%"}
                      </span>
                    </div>
                    <JalurProgres
                      persen={pemanasanLulus ? 100 : 0}
                      nada={pemanasanLulus ? "good" : "primary"}
                      tipis
                      label={`Progres Pemanasan Pointer ${pemanasanLulus ? 100 : 0}%`}
                    />
                  </div>

                  <Link
                    href="/pemanasan"
                    className={`tg-btn tg-btn--sm shrink-0 ${
                      pemanasanLulus ? "tg-btn--soft" : "tg-btn--primary"
                    }`}
                  >
                    <span>
                      {pemanasanLulus ? "Tinjau Pemanasan" : "Mulai Pemanasan"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )}

            {/* Kartu Sub-Materi Topik Sesuai Kurikulum */}
            {kelompok.topik.map((topik) => {
              const tujuanUtamaHref =
                topik.statusPembelajaran === "siap_uji"
                  ? `/uji-akhir/${topik.kode}`
                  : `/topik/${topik.kode}`;

              const labelTombol =
                topik.statusPembelajaran === "tuntas"
                  ? "Tinjau Materi"
                  : topik.statusPembelajaran === "siap_uji"
                    ? "Uji Akhir 6 Tahap"
                    : topik.statusPembelajaran === "berjalan"
                      ? "Lanjutkan"
                      : "Mulai Materi";

              return (
                <article
                  key={topik.kode}
                  className="tg-inset flex flex-col justify-between gap-3.5 p-4 sm:p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[var(--tg-ink)]">
                          {topik.nomorUrut}
                        </span>
                        <span className="rounded-full bg-[var(--tg-surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--tg-ink-2)]">
                          {topik.peranPedagogis}
                        </span>
                        {topik.statusPembelajaran === "tuntas" ? (
                          <KepingStatus nada="good">
                            Tuntas · Nilai {topik.skorUjiAkhir ?? 100}
                          </KepingStatus>
                        ) : topik.statusPembelajaran === "siap_uji" ? (
                          <KepingStatus nada="primary">
                            Siap Uji Akhir
                          </KepingStatus>
                        ) : topik.statusPembelajaran === "berjalan" ? (
                          <KepingStatus nada="warn">
                            Berjalan · {topik.operasiTuntas}/{topik.jumlahOperasi}
                          </KepingStatus>
                        ) : (
                          <KepingStatus nada="default">Belum mulai</KepingStatus>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--tg-ink-3)]">
                        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>~{topik.estimasiMenit} mnt</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                        {topik.nama}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--tg-ink-2)]">
                        {topik.deskripsi}
                      </p>
                    </div>

                    <div className="flex items-start gap-2 rounded-[14px] bg-[var(--tg-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--tg-ink)]">
                      <BookOpen
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tg-link-accent)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-bold">Kompetensi:</strong>{" "}
                        {topik.kompetensiRingkas}
                      </span>
                    </div>

                    {topik.prasyaratBelumTerpenuhi.length > 0 && (
                      <div className="flex items-start gap-2 rounded-[14px] bg-[var(--tg-accent-soft)] px-3 py-2 text-[11px] leading-relaxed text-[var(--tg-ink)]">
                        <Info
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tg-accent-mark)]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="font-bold">
                            Disarankan lebih dulu:{" "}
                          </span>
                          {topik.prasyaratBelumTerpenuhi.map((p, idx) => (
                            <span key={p.kode}>
                              {idx > 0 && ", "}
                              <Link
                                href={p.href}
                                className="font-extrabold underline underline-offset-2"
                              >
                                {p.nama}
                              </Link>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tg-line-2)] pt-3">
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--tg-ink-2)]">
                        <span>
                          Latihan: {topik.operasiTuntas}/{topik.jumlahOperasi}{" "}
                          operasi
                        </span>
                        <span className="font-mono font-bold text-[var(--tg-ink)]">
                          {topik.persenTuntas}%
                        </span>
                      </div>
                      <JalurProgres
                        persen={topik.persenTuntas}
                        nada={
                          topik.statusPembelajaran === "tuntas"
                            ? "good"
                            : "primary"
                        }
                        tipis
                        label={`Progres ${topik.nama} ${topik.persenTuntas}%`}
                      />
                    </div>

                    <Link
                      href={tujuanUtamaHref}
                      className={`tg-btn tg-btn--sm shrink-0 ${
                        topik.statusPembelajaran === "siap_uji"
                          ? "tg-btn--accent"
                          : topik.statusPembelajaran === "tuntas"
                            ? "tg-btn--soft"
                            : "tg-btn--primary"
                      }`}
                    >
                      <span>{labelTombol}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
