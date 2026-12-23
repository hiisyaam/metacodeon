"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Users, FolderTree, SlidersHorizontal } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import type { HasilRaporKomponen } from "@/lib/asesmen/mesin-asesmen";

interface DataRingkasanAdmin {
  statistik: {
    totalMahasiswa: number;
    mahasiswaAktif: number;
    lulusPemanasan: number;
    totalRonde: number;
    rondeBersih: number;
    operasiTerbit: number;
    operasiSiapMain: number;
  };
  raporKelas: HasilRaporKomponen;
}

export default function HalamanDasborAdmin() {
  const [data, setData] = useState<DataRingkasanAdmin | null>(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  useEffect(() => {
    const muat = async () => {
      try {
        const res = await fetch("/api/admin/ringkasan");
        if (!res.ok) {
          setGalat("Akses ditolak atau gagal memuat data dasbor admin.");
          return;
        }
        setData(await res.json());
      } catch {
        setGalat("Gagal menghubungi server.");
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, []);

  if (memuat) {
    return (
      <KerangkaAplikasi
        peran="admin"
        namaPengguna="Admin Metacodeon"
        subLabelPengguna="Pengelola Sistem"
      >
        <div className="tg-tile flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi
        peran="admin"
        namaPengguna="Admin Metacodeon"
        subLabelPengguna="Pengelola Sistem"
      >
        <UbinBento judul="Dasbor tidak dapat dibuka">
          <p className="text-sm text-[var(--tg-ink-2)]">{galat}</p>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const s = data.statistik;

  return (
    <KerangkaAplikasi
      peran="admin"
      namaPengguna="Admin Metacodeon"
      subLabelPengguna="Pengelola Sistem"
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Dasbor Pengelola"
          subjudul="Pantau akun pelajar, progres latihan, bank 40 soal, dan capaian indikator kelas secara langsung."
          aksi={
            <Link href="/admin/konten" className="tg-btn tg-btn--accent">
              <FolderTree className="h-4 w-4" aria-hidden="true" />
              <span>Buka Bank 40 Soal</span>
            </Link>
          }
        />

        {/* Grid Bento Tangram: 1 ubin hero butter + ubin bone + ubin mint */}
        <div className="tg-bento">
          <UbinBento nada="butter" className="col-span-12 sm:col-span-6 lg:col-span-3">
            <span className="tg-caps">Pelajar Aktif</span>
            <p className="tg-num text-5xl">
              {s.mahasiswaAktif}
              <span className="text-2xl opacity-70"> / {s.totalMahasiswa}</span>
            </p>
            <p className="mt-auto text-xs font-semibold text-[#2D443C]">
              {s.lulusPemanasan} sudah lulus pemanasan pointer
            </p>
          </UbinBento>

          <UbinBento className="col-span-12 sm:col-span-6 lg:col-span-3">
            <span className="tg-caps">Total Ronde Latihan</span>
            <p className="tg-num text-5xl text-[var(--tg-ink)]">{s.totalRonde}</p>
            <p className="mt-auto text-xs font-medium text-[var(--tg-ink-2)]">
              {s.rondeBersih} ronde berstatus bersih
            </p>
          </UbinBento>

          <UbinBento nada="mint" className="col-span-12 sm:col-span-6 lg:col-span-3">
            <span className="tg-caps">Operasi Siap Latih</span>
            <p className="tg-num text-5xl">
              {s.operasiSiapMain}
              <span className="text-2xl opacity-70"> / {s.operasiTerbit}</span>
            </p>
            <p className="mt-auto text-xs font-semibold text-[#2D443C]">
              Ditambah 40 butir soal evaluasi aktif
            </p>
          </UbinBento>

          <UbinBento className="col-span-12 justify-between sm:col-span-6 lg:col-span-3">
            <span className="tg-caps">Pintasan Pengelolaan</span>
            <div className="flex flex-col gap-2">
              <Link href="/admin/akun" className="tg-btn tg-btn--primary tg-btn--sm w-full">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Kelola Akun Pelajar</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/admin/konten" className="tg-btn tg-btn--soft tg-btn--sm">
                  <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Konten</span>
                </Link>
                <Link href="/admin/level" className="tg-btn tg-btn--soft tg-btn--sm">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Level</span>
                </Link>
              </div>
            </div>
          </UbinBento>
        </div>

        {/* Rekap Rata-rata Indikator Kelas */}
        <UbinBento judul="Rekap Rata-rata Indikator Kelas (I1 sampai I10)">
          <p className="text-sm text-[var(--tg-ink-2)]">{data.raporKelas.catatan}</p>

          <div className="grid gap-4 lg:grid-cols-2">
            {data.raporKelas.komponen.map((komp) => (
              <div key={komp.id} className="tg-inset space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-[var(--tg-ink)]">
                    {komp.id} · {komp.nama}
                  </span>
                  <KepingStatus nada={komp.skor !== null ? "good" : "default"}>
                    <span className="font-mono">
                      {komp.skor !== null ? komp.skor : "Belum ada data"}
                    </span>
                  </KepingStatus>
                </div>
                <div className="space-y-2">
                  {komp.aspek.flatMap((a) => a.indikator).map((ind) => (
                    <div
                      key={ind.id}
                      className="flex items-center justify-between gap-3 rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-[var(--tg-ink)]">
                        <span className="font-mono font-bold text-[var(--tg-primary)]">
                          {ind.id}
                        </span>{" "}
                        · {ind.teks}
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-mono font-extrabold text-[var(--tg-ink)]">
                        {ind.skor !== null
                          ? `${ind.skor} (${ind.jumlahBukti})`
                          : "belum dinilai"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
