"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  FolderTree,
  Loader2,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import type { HasilRaporKomponen } from "@/lib/asesmen/mesin-asesmen";

interface RekapMahasiswaItem {
  id: string;
  nim: string;
  nama: string;
  kelas: string;
  aktif: boolean;
  pemanasanLulus: boolean;
  pemanasanSkor: number | null;
  operasiTuntas: number;
  rataSkorGrinding: number | null;
  topikTuntas: number;
  nilaiRataUjiAkhir: number | null;
  skorK1: number | null;
  skorK2: number | null;
  indikator: Record<string, number | null>;
  evaluasiTerjawab: number;
  nilaiEvaluasiProporsional: number | null;
}

interface DataRingkasanAdmin {
  filterTopik: string;
  daftarTopik: { kode: string; nama: string }[];
  daftarIndikator: string[];
  statistik: {
    totalMahasiswa: number;
    mahasiswaAktif: number;
    lulusPemanasan: number;
    totalGrindingSelesai: number;
    totalUjiAkhirSelesai: number;
    totalTopikSiap: number;
    operasiSiapMain: number;
  };
  raporKelas: HasilRaporKomponen;
  rekapMahasiswa: RekapMahasiswaItem[];
}

export default function HalamanDasborAdmin() {
  const [data, setData] = useState<DataRingkasanAdmin | null>(null);
  const [filterTopik, setFilterTopik] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  useEffect(() => {
    const muat = async () => {
      setMemuat(true);
      try {
        const query = filterTopik
          ? `?topik=${encodeURIComponent(filterTopik)}`
          : "";
        const res = await fetch(`/api/admin/ringkasan${query}`);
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
  }, [filterTopik]);

  const unduhCsvRekapNilai = () => {
    if (!data) return;
    const kolom = [
      "NIM",
      "Nama",
      "Kelas",
      "Pemanasan_Pointer",
      "Operasi_Inti_Tuntas",
      "Rata_Skor_Grinding",
      "Topik_Tuntas",
      "Nilai_Uji_Akhir",
      "K1_Analisis_Algoritma",
      "K2_Implementasi_Debugging",
      "I1",
      "I2",
      "I3",
      "I4",
      "I5",
      "I6",
      "I7",
      "I8",
      "I9",
      "I10",
      "Bank_Soal_Terjawab",
      "Nilai_Bank_Soal_Proporsional",
    ];

    const escapeCsv = (val: string | number | null | undefined) => {
      const teks = val === null || val === undefined ? "" : String(val);
      return `"${teks.replace(/"/g, '""')}"`;
    };

    const baris = data.rekapMahasiswa.map((m) =>
      [
        m.nim,
        m.nama,
        m.kelas,
        m.pemanasanSkor ?? "",
        m.operasiTuntas,
        m.rataSkorGrinding ?? "",
        m.topikTuntas,
        m.nilaiRataUjiAkhir ?? "",
        m.skorK1 ?? "",
        m.skorK2 ?? "",
        m.indikator.I1 ?? "",
        m.indikator.I2 ?? "",
        m.indikator.I3 ?? "",
        m.indikator.I4 ?? "",
        m.indikator.I5 ?? "",
        m.indikator.I6 ?? "",
        m.indikator.I7 ?? "",
        m.indikator.I8 ?? "",
        m.indikator.I9 ?? "",
        m.indikator.I10 ?? "",
        m.evaluasiTerjawab,
        m.nilaiEvaluasiProporsional ?? "",
      ]
        .map(escapeCsv)
        .join(","),
    );

    const isiCsv = "\uFEFF" + [kolom.join(","), ...baris].join("\n");
    const blob = new Blob([isiCsv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const tautan = document.createElement("a");
    tautan.href = url;
    tautan.download = `rekap-nilai-metacodeon-${filterTopik || "semua-materi"}.csv`;
    document.body.appendChild(tautan);
    tautan.click();
    document.body.removeChild(tautan);
    URL.revokeObjectURL(url);
  };

  if (memuat && !data) {
    return (
      <KerangkaAplikasi
        peran="admin"
        namaPengguna="Admin Metacodeon"
        subLabelPengguna="Pengelola Sistem"
      >
        <div className="tg-tile flex min-h-[60vh] items-center justify-center">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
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
          judul="Dasbor & Rekap Nilai Uji Coba"
          subjudul="Pantau aktivitas grinding operasi inti, nilai Uji Akhir 6 Tahapan, indikator I1 sampai I10, dan ekspor CSV siap olah."
          aksi={
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={unduhCsvRekapNilai}
                className="tg-btn tg-btn--accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh Rekap Nilai (CSV)</span>
              </button>
              <Link href="/admin/konten" className="tg-btn tg-btn--ghost">
                <FolderTree className="h-4 w-4" aria-hidden="true" />
                <span>Bank 40 Soal</span>
              </Link>
            </div>
          }
        />

        {/* Grid Bento Tangram */}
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
            <span className="tg-caps">Aktivitas Tuntas</span>
            <p className="tg-num text-5xl text-[var(--tg-ink)]">
              {s.totalUjiAkhirSelesai}
            </p>
            <p className="mt-auto text-xs font-medium text-[var(--tg-ink-2)]">
              Uji Akhir 6 Tahap lulus · {s.totalGrindingSelesai} operasi inti tuntas
            </p>
          </UbinBento>

          <UbinBento nada="mint" className="col-span-12 sm:col-span-6 lg:col-span-3">
            <span className="tg-caps">Kesiapan Materi</span>
            <p className="tg-num text-5xl">
              {s.totalTopikSiap}
              <span className="text-2xl opacity-70"> / 17</span>
            </p>
            <p className="mt-auto text-xs font-semibold text-[#2D443C]">
              {s.operasiSiapMain} operasi inti + 17 Uji Akhir + 40 soal evaluasi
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
                  <span>Aturan</span>
                </Link>
              </div>
            </div>
          </UbinBento>
        </div>

        {/* Tabel Rekap Nilai Peserta (Khusus Pengambilan Data Uji Coba Terbatas) */}
        <UbinBento
          judul="Rekap Nilai Peserta Uji Coba"
          aksi={
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="filter-topik-admin"
                className="text-xs font-bold text-[var(--tg-ink-2)]"
              >
                Filter Topik
              </label>
              <select
                id="filter-topik-admin"
                value={filterTopik}
                onChange={(e) => setFilterTopik(e.target.value)}
                className="min-h-[38px] rounded-full bg-[var(--tg-surface-2)] px-3.5 py-1.5 text-xs font-bold text-[var(--tg-ink)]"
              >
                <option value="">Semua 17 Topik</option>
                {data.daftarTopik.map((t) => (
                  <option key={t.kode} value={t.kode}>
                    {t.nama}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={unduhCsvRekapNilai}
                className="tg-btn tg-btn--primary tg-btn--sm"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ekspor CSV</span>
              </button>
            </div>
          }
        >
          <p className="text-xs text-[var(--tg-ink-2)]">
            Gunakan filter topik di kanan atas untuk mengambil nilai peserta
            khusus pada materi sampel uji coba terbatas (misalnya Singly Linked
            List saja), lalu klik <strong>Ekspor CSV</strong> untuk langsung
            diolah di Excel atau SPSS.
          </p>

          <div className="overflow-x-auto">
            <table className="tg-table min-w-[820px]">
              <thead>
                <tr>
                  <th>NIM &amp; Nama</th>
                  <th>Kelas</th>
                  <th>Pemanasan</th>
                  <th>Grinding Operasi</th>
                  <th>Uji Akhir</th>
                  <th>K1 Analisis</th>
                  <th>K2 Implementasi</th>
                  <th>Bank Soal</th>
                </tr>
              </thead>
              <tbody>
                {data.rekapMahasiswa.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <p className="font-bold text-[var(--tg-ink)]">{m.nama}</p>
                      <p className="font-mono text-xs text-[var(--tg-ink-3)]">
                        {m.nim}
                      </p>
                    </td>
                    <td>{m.kelas}</td>
                    <td className="font-mono text-xs font-bold">
                      {m.pemanasanSkor !== null ? `${m.pemanasanSkor}%` : "-"}
                    </td>
                    <td className="font-mono text-xs">
                      <strong>{m.operasiTuntas}</strong> tuntas
                      {m.rataSkorGrinding !== null
                        ? ` (rata ${m.rataSkorGrinding})`
                        : ""}
                    </td>
                    <td className="font-mono text-xs font-bold">
                      {m.nilaiRataUjiAkhir !== null
                        ? `${m.nilaiRataUjiAkhir} (${m.topikTuntas} topik)`
                        : "-"}
                    </td>
                    <td>
                      <KepingStatus nada={m.skorK1 !== null ? "primary" : "default"}>
                        <span className="font-mono">
                          {m.skorK1 !== null ? m.skorK1 : "-"}
                        </span>
                      </KepingStatus>
                    </td>
                    <td>
                      <KepingStatus nada={m.skorK2 !== null ? "good" : "default"}>
                        <span className="font-mono">
                          {m.skorK2 !== null ? m.skorK2 : "-"}
                        </span>
                      </KepingStatus>
                    </td>
                    <td className="font-mono text-xs">
                      {m.evaluasiTerjawab > 0
                        ? `${m.nilaiEvaluasiProporsional ?? 0} (${m.evaluasiTerjawab} soal)`
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </UbinBento>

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
