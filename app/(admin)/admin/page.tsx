"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Users, FolderTree, SlidersHorizontal } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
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
      <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
        <div className="flex min-h-[60vh] items-center justify-center rounded-[28px] bg-[#F6F3EB]">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
        <div className="rounded-[28px] bg-[#F6F3EB] p-8">
          <h1 className="text-xl font-extrabold text-[#11241E]">Dasbor tidak dapat dibuka</h1>
          <p className="mt-2 text-sm text-[#42544D]">{galat}</p>
        </div>
      </KerangkaAplikasi>
    );
  }

  const s = data.statistik;

  return (
    <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
      <div className="space-y-4">
        <div className="px-1">
          <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
            Dasbor Pengelola
          </h1>
          <p className="mt-0.5 text-sm text-[#CBEAD5]">
            Pantau akun pelajar, progres latihan, dan capaian indikator kelas secara langsung.
          </p>
        </div>

        {/* Kartu ringkasan data nyata dari Supabase */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[24px] bg-[#F6D34B] p-5 text-[#11241E]">
            <p className="text-xs font-bold">Pelajar Aktif</p>
            <p className="mt-1 text-3xl font-extrabold">
              {s.mahasiswaAktif} / {s.totalMahasiswa}
            </p>
            <p className="mt-1 text-xs font-medium text-[#11241E]/80">
              {s.lulusPemanasan} sudah lulus pemanasan pointer
            </p>
          </div>
          <div className="rounded-[24px] bg-[#F6F3EB] p-5">
            <p className="text-xs font-bold text-[#42544D]">Total Ronde Latihan</p>
            <p className="mt-1 text-3xl font-extrabold text-[#11241E]">
              {s.totalRonde}
            </p>
            <p className="mt-1 text-xs text-[#42544D]">
              {s.rondeBersih} ronde berstatus bersih
            </p>
          </div>
          <div className="rounded-[24px] bg-[#CBEAD5] p-5">
            <p className="text-xs font-bold text-[#244136]">Operasi Siap Dilatih</p>
            <p className="mt-1 text-3xl font-extrabold text-[#11241E]">
              {s.operasiSiapMain} / {s.operasiTerbit}
            </p>
            <p className="mt-1 text-xs text-[#244136]">
              Gelombang 1 (SLL &amp; Stack Array) aktif
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-[24px] bg-[#F6F3EB] p-5">
            <p className="text-xs font-bold text-[#42544D]">Pintasan Pengelolaan</p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/admin/akun"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#164435] px-3.5 text-xs font-bold text-[#F6F3EB]"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kelola Akun Pelajar</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/admin/konten"
                  className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl bg-[#EFECE3] px-2 text-xs font-bold text-[#11241E]"
                >
                  <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Konten</span>
                </Link>
                <Link
                  href="/admin/level"
                  className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl bg-[#EFECE3] px-2 text-xs font-bold text-[#11241E]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Level</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Rekap Rata-rata Indikator Kelas */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-6">
          <h2 className="text-lg font-extrabold text-[#11241E]">
            Rekap Rata-rata Indikator Kelas (I1 sampai I10)
          </h2>
          <p className="mt-1 text-xs text-[#42544D]">{data.raporKelas.catatan}</p>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {data.raporKelas.komponen.map((komp) => (
              <div
                key={komp.id}
                className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-[#11241E]">
                    {komp.id} · {komp.nama}
                  </span>
                  <span className="rounded-lg bg-[#CBEAD5] px-2.5 py-1 font-mono text-xs font-extrabold text-[#11241E]">
                    {komp.skor !== null ? komp.skor : "Belum ada data"}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {komp.aspek.flatMap((a) => a.indikator).map((ind) => (
                    <div
                      key={ind.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#F6F3EB] px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[#11241E]">
                        <span className="font-mono font-bold text-[#164435]">
                          {ind.id}
                        </span>{" "}
                        · {ind.teks}
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-mono font-extrabold text-[#11241E]">
                        {ind.skor !== null ? `${ind.skor} (${ind.jumlahBukti})` : "belum dinilai"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </KerangkaAplikasi>
  );
}
