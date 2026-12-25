"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, TrendingUp } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import { TeksKode } from "@/components/kode/TeksKode";
import type { HasilRaporKomponen } from "@/lib/asesmen/mesin-asesmen";

interface RiwayatTopikItem {
  topikKode: string;
  topikNama: string;
  kelompokNama: string;
  operasiSelesai: number;
  totalOperasi: number;
  rataGrinding: number | null;
  ujiAkhirLulus: boolean;
  skorK1: number | null;
  skorK2: number | null;
  skorAkhir: number | null;
}

interface DataProgres {
  ringkasanKelompok: {
    kode: string;
    nama: string;
    unitDikuasai: number;
    totalUnit: number;
    persen: number;
  }[];
  daftarTopik: { kode: string; nama: string }[];
  riwayatTopik: RiwayatTopikItem[];
  rapor: HasilRaporKomponen;
}

export default function HalamanProgresDanRapor() {
  const [data, setData] = useState<DataProgres | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [filterTopik, setFilterTopik] = useState("");
  const [memuat, setMemuat] = useState(true);

  useEffect(() => {
    const muat = async () => {
      setMemuat(true);
      try {
        const query = filterTopik
          ? `?cakupan=topik&kode=${encodeURIComponent(filterTopik)}`
          : "?cakupan=semua";
        const [resP, resS] = await Promise.all([
          fetch(`/api/progres${query}`),
          fetch("/api/auth/saya"),
        ]);
        if (resP.ok) setData(await resP.json());
        if (resS.ok) {
          const j = await resS.json();
          setNamaUser(j.user?.nama || "Pelajar");
          setSubLabel(j.user?.nim || j.user?.username || "");
        }
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, [filterTopik]);

  if (memuat || !data) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <div className="tg-tile flex min-h-[60vh] flex-col items-center justify-center">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-2)]">
            Menghitung rapor keterampilan pemecahan masalah...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Progres & Rapor Pemecahan Masalah"
          subjudul="Skor dihitung otomatis dari latihan grinding operasi inti dan Uji Akhir 6 Tahapan, dipisah menjadi dua bidang utama."
          aksi={
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="filter-cakupan"
                className="text-xs font-bold text-[var(--tg-on-bg-2)]"
              >
                Cakupan materi
              </label>
              <select
                id="filter-cakupan"
                value={filterTopik}
                onChange={(e) => setFilterTopik(e.target.value)}
                className="min-h-[40px] rounded-full bg-[var(--tg-surface)] px-4 py-2 text-xs font-bold leading-tight text-[var(--tg-ink)]"
              >
                <option value="">Semua 17 Materi</option>
                {data.daftarTopik.map((t) => (
                  <option key={t.kode} value={t.kode}>
                    {t.nama}
                  </option>
                ))}
              </select>
            </div>
          }
        />

        {/* Ubin Hero Butter: Catatan Evaluasi Otomatis */}
        <UbinBento nada="butter">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#12241E]">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>Catatan Evaluasi Otomatis</span>
          </div>
          <p className="text-base font-bold leading-relaxed text-[#12241E]">
            <TeksKode teks={data.rapor.catatan} />
          </p>
        </UbinBento>

        {/* Dua Komponen Rapor Terpisah */}
        <div className="grid gap-4 lg:grid-cols-2">
          {data.rapor.komponen.map((komp, idxKomp) => (
            <UbinBento key={komp.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="tg-caps">Bidang {idxKomp + 1}</span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[var(--tg-ink)]">
                    {komp.nama}
                  </h2>
                </div>
                {komp.skor !== null ? (
                  <div className="inline-flex shrink-0 items-baseline gap-1 rounded-[18px] bg-[var(--tg-good)] px-4 py-2 text-[#12241E]">
                    <span className="tg-num text-2xl">{komp.skor}</span>
                    <span className="font-mono text-xs font-bold opacity-75">
                      / 100
                    </span>
                  </div>
                ) : (
                  <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[var(--tg-surface-2)] px-3.5 py-2 text-xs font-bold text-[var(--tg-ink-2)]">
                    Belum dinilai
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {komp.aspek.map((aspek) => (
                  <div key={aspek.id} className="tg-inset space-y-2.5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[var(--tg-ink)]">
                      <span>{aspek.nama}</span>
                      {aspek.skor !== null ? (
                        <span className="shrink-0 font-mono text-[var(--tg-ink)]">
                          {aspek.skor} / 100
                        </span>
                      ) : (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--tg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--tg-ink-3)]">
                          Belum dinilai
                        </span>
                      )}
                    </div>

                    <ul className="space-y-2">
                      {aspek.indikator.map((ind) => (
                        <li
                          key={ind.id}
                          className="rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold leading-snug text-[var(--tg-ink)]">
                              <strong className="font-mono">{ind.id}</strong> ·{" "}
                              <TeksKode teks={ind.teks} />
                            </span>
                            {ind.skor !== null ? (
                              <span className="shrink-0 font-mono font-extrabold text-[var(--tg-ink)]">
                                {ind.skor} / 100
                              </span>
                            ) : (
                              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--tg-surface-2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--tg-ink-3)]">
                                Belum dinilai
                              </span>
                            )}
                          </div>
                          {ind.skor !== null && (
                            <div className="mt-2">
                              <JalurProgres
                                persen={ind.skor}
                                tipis
                                label={`Skor ${ind.teks} ${ind.skor}%`}
                              />
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </UbinBento>
          ))}
        </div>

        {/* Riwayat Kemajuan per Topik */}
        <UbinBento judul="Rekap Capaian per Topik">
          {data.riwayatTopik.length === 0 ? (
            <div className="tg-inset p-6 text-center">
              <p className="font-display text-base font-bold text-[var(--tg-ink)]">
                Belum ada riwayat latihan topik.
              </p>
              <p className="mt-1 text-xs text-[var(--tg-ink-2)]">
                Buka salah satu topik di Daftar Materi, selesaikan operasi
                intinya, lalu kerjakan Uji Akhir 6 Tahapan.
              </p>
              <Link href="/materi" className="tg-btn tg-btn--primary mt-4">
                Buka Daftar Materi
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tg-table min-w-[640px]">
                <thead>
                  <tr>
                    <th>Topik</th>
                    <th>Operasi Inti</th>
                    <th>Rata Grinding</th>
                    <th>Uji Akhir (K1 / K2)</th>
                    <th>Status</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {data.riwayatTopik.map((r) => (
                    <tr key={r.topikKode}>
                      <td>
                        <p className="font-bold text-[var(--tg-ink)]">{r.topikNama}</p>
                        <p className="text-xs text-[var(--tg-ink-3)]">{r.kelompokNama}</p>
                      </td>
                      <td className="font-mono font-bold text-[var(--tg-ink)]">
                        {r.operasiSelesai} / {r.totalOperasi}
                      </td>
                      <td className="font-mono font-bold text-[var(--tg-ink)]">
                        {r.rataGrinding !== null ? `${r.rataGrinding}%` : "-"}
                      </td>
                      <td className="font-mono text-xs font-bold text-[var(--tg-ink)]">
                        {r.skorK1 !== null || r.skorK2 !== null
                          ? `K1: ${r.skorK1 ?? "-"} · K2: ${r.skorK2 ?? "-"}`
                          : "Belum dikerjakan"}
                      </td>
                      <td>
                        <KepingStatus nada={r.ujiAkhirLulus ? "good" : "warn"}>
                          {r.ujiAkhirLulus
                            ? `Tuntas (${r.skorAkhir ?? 100})`
                            : "Berjalan"}
                        </KepingStatus>
                      </td>
                      <td className="text-right">
                        <Link
                          href={
                            r.operasiSelesai >= r.totalOperasi
                              ? `/uji-akhir/${r.topikKode}`
                              : `/topik/${r.topikKode}`
                          }
                          className="tg-btn tg-btn--soft tg-btn--sm"
                        >
                          {r.ujiAkhirLulus ? "Tinjau" : "Lanjutkan"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
