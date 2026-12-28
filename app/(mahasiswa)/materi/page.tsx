"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import {
  IkonStrukturData,
  type KodeKelompokMateri,
} from "@/components/materi/NavigasiMateri";

interface TopikRingkas {
  kode: string;
  ujiAkhirLulus: boolean;
  sedangBerjalan: boolean;
  operasiTuntas: number;
}

interface KelompokItem {
  kode: KodeKelompokMateri;
  nama: string;
  deskripsi: string;
  urutan: number;
  jumlahOperasi: number;
  jumlahTopikTuntas: number;
  persenTuntas: number;
  topik: TopikRingkas[];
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

/** Ringkasan singkat tiap kelompok tanpa memuat daftar sub-materi di halaman utama */
const RINGKASAN_KOTAK_KELOMPOK: Record<KodeKelompokMateri, string> = {
  LL: "Struktur data linear berbasis node dan pointer untuk penyimpanan dinamis.",
  QUE: "Struktur antrean terurut dengan aturan masuk dari belakang dan keluar dari depan.",
  STK: "Struktur tumpukan satu ujung dengan aturan masuk terakhir keluar pertama.",
  TREE: "Struktur data hierarkis bercabang dari simpul akar hingga simpul daun.",
  GRAPH: "Struktur jaringan simpul dan sisi untuk memodelkan keterhubungan antardata.",
};

export default function HalamanDaftarMateri() {
  const [data, setData] = useState<DataDaftarMateri | null>(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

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
            Menyiapkan 5 kelompok materi struktur data...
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
              Daftar materi belum bisa dibuka
            </h1>
          </div>
          <p className="text-sm text-[var(--tg-ink-2)]">{galat}</p>
          <div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="tg-btn tg-btn--primary"
            >
              Coba Muat Ulang
            </button>
          </div>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const daftarKelompok = [...data.kelompok].sort((a, b) => a.urutan - b.urutan);

  return (
    <KerangkaAplikasi
      peran={data.pengguna.peran}
      namaPengguna={data.pengguna.nama}
      subLabelPengguna={
        data.pengguna.nim
          ? `${data.pengguna.nim}${data.pengguna.kelas ? ` · ${data.pengguna.kelas}` : ""}`
          : data.pengguna.username
      }
    >
      <div className="space-y-5">
        <KepalaHalaman judul="Daftar Materi" />

        {daftarKelompok.length === 0 ? (
          <UbinBento className="items-center py-12 text-center">
            <p className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
              Belum ada materi tersedia
            </p>
            <p className="text-sm text-[var(--tg-ink-2)]">
              Muat ulang halaman atau hubungi admin bila daftar materi belum tampil.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="tg-btn tg-btn--primary"
            >
              Muat Ulang
            </button>
          </UbinBento>
        ) : (
          <section
            aria-label="Lima kelompok materi struktur data"
            className="grid grid-cols-12 gap-4"
          >
            {daftarKelompok.map((kelompok, idx) => {
              const semuaTuntas =
                kelompok.topik.length > 0 &&
                kelompok.jumlahTopikTuntas === kelompok.topik.length;
              const adaAktivitas =
                kelompok.persenTuntas > 0 ||
                kelompok.topik.some((t) => t.sedangBerjalan || t.operasiTuntas > 0) ||
                (kelompok.kode === "LL" && Boolean(data.pemanasanPointer?.lulus));

              // Baris 1 (3 struktur linier): 4+4+4 kolom di desktop
              // Baris 2 (2 struktur nonlinier): 6+6 kolom di desktop
              const kelasKolom =
                idx < 3
                  ? "col-span-12 md:col-span-6 lg:col-span-4"
                  : idx === 3
                    ? "col-span-12 md:col-span-6 lg:col-span-6"
                    : "col-span-12 md:col-span-12 lg:col-span-6";

              const ringkasan =
                RINGKASAN_KOTAK_KELOMPOK[kelompok.kode] || kelompok.deskripsi;

              return (
                <Link
                  key={kelompok.kode}
                  href={`/materi/${kelompok.kode}`}
                  className={`${kelasKolom} tg-tile group justify-between gap-6 p-6 transition-colors hover:bg-[var(--tg-surface-2)]`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[var(--tg-surface-2)] text-[var(--tg-link-accent)] transition-colors group-hover:bg-[var(--tg-surface)]">
                        <IkonStrukturData
                          kode={kelompok.kode}
                          className="h-8 w-8"
                        />
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-extrabold text-[var(--tg-ink-3)]">
                          0{kelompok.urutan}
                        </span>
                        {semuaTuntas ? (
                          <KepingStatus nada="good">
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Tuntas</span>
                          </KepingStatus>
                        ) : adaAktivitas ? (
                          <KepingStatus nada="warn">Berjalan</KepingStatus>
                        ) : (
                          <KepingStatus>Belum mulai</KepingStatus>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]">
                        {kelompok.nama}
                      </h2>
                      <p className="text-sm leading-relaxed text-[var(--tg-ink-2)]">
                        {ringkasan}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[var(--tg-line-2)] pt-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--tg-ink-2)]">
                          Progres materi
                        </span>
                        <span className="font-mono font-bold text-[var(--tg-ink)]">
                          {kelompok.persenTuntas}%
                        </span>
                      </div>
                      <JalurProgres
                        persen={kelompok.persenTuntas}
                        nada={semuaTuntas ? "good" : "primary"}
                        tipis
                        label={`Progres ${kelompok.nama} ${kelompok.persenTuntas}%`}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs font-extrabold text-[var(--tg-link-accent)]">
                      <span>Buka {kelompok.nama}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
