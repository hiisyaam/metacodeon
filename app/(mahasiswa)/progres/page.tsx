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
import type { HasilRaporKomponen } from "@/lib/asesmen/mesin-asesmen";

interface DataProgres {
  ringkasanKelompok: {
    kode: string;
    nama: string;
    unitDikuasai: number;
    totalUnit: number;
    persen: number;
  }[];
  daftarTopik: { kode: string; nama: string }[];
  riwayatRonde: {
    id: string;
    operasiKode: string;
    operasiNama: string;
    level: number;
    status: string;
    konteks: string;
    tagKasus: string;
    mulaiPada: string;
    durasiDetik: number | null;
  }[];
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
          <Loader2 className="h-7 w-7 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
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
          subjudul="Skor dipecah menjadi dua komponen utama agar kamu tahu pasti bagian mana yang perlu dilatih lagi."
          aksi={
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-cakupan"
                className="text-xs font-bold text-[var(--tg-on-bg-2)]"
              >
                Cakupan:
              </label>
              <select
                id="filter-cakupan"
                value={filterTopik}
                onChange={(e) => setFilterTopik(e.target.value)}
                className="rounded-full bg-[var(--tg-surface)] px-4 py-2.5 text-xs font-bold leading-tight text-[var(--tg-ink)]"
              >
                <option value="">Semua Materi</option>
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
            {data.rapor.catatan}
          </p>
        </UbinBento>

        {/* Dua Komponen Rapor Terpisah (K1 dan K2) */}
        <div className="grid gap-4 lg:grid-cols-2">
          {data.rapor.komponen.map((komp) => (
            <UbinBento key={komp.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="tg-caps">
                    Komponen {komp.id === "K1" ? "1" : "2"}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[var(--tg-ink)]">
                    {komp.nama}
                  </h2>
                </div>
                <span className="tg-chip tg-chip--good px-4 py-2">
                  <span className="tg-num text-2xl">
                    {komp.skor !== null ? komp.skor : "Belum dinilai"}
                  </span>
                </span>
              </div>

              <div className="space-y-3">
                {komp.aspek.map((aspek) => (
                  <div key={aspek.id} className="tg-inset space-y-2.5 p-4">
                    <div className="flex items-center justify-between text-xs font-extrabold text-[var(--tg-ink)]">
                      <span>
                        {aspek.id} · {aspek.nama}
                      </span>
                      <span className="font-mono">
                        {aspek.skor !== null ? `${aspek.skor} / 100` : "Belum dinilai"}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {aspek.indikator.map((ind) => (
                        <li
                          key={ind.id}
                          className="rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[var(--tg-ink)]">
                              <span className="font-mono text-[var(--tg-primary)]">
                                {ind.id}
                              </span>{" "}
                              · {ind.teks}
                            </span>
                            <span className="shrink-0 font-mono font-extrabold text-[var(--tg-ink)]">
                              {ind.skor !== null ? ind.skor : "belum dinilai"}
                            </span>
                          </div>
                          {ind.skor !== null && (
                            <div className="mt-2">
                              <JalurProgres
                                persen={ind.skor}
                                tipis
                                label={`Skor ${ind.id} ${ind.skor}%`}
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

        {/* Riwayat Ronde Terbaru */}
        <UbinBento judul="Riwayat Ronde Terbaru">
          {data.riwayatRonde.length === 0 ? (
            <div className="tg-inset p-6 text-center">
              <p className="font-display text-base font-bold text-[var(--tg-ink)]">
                Belum ada riwayat ronde latihan.
              </p>
              <p className="mt-1 text-xs text-[var(--tg-ink-2)]">
                Mulai ronde pertamamu dari Daftar Materi supaya riwayat dan rapor
                mulai terisi.
              </p>
              <Link href="/materi" className="tg-btn tg-btn--primary mt-4">
                Pilih Materi Sekarang
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tg-table min-w-[560px]">
                <thead>
                  <tr>
                    <th>Operasi</th>
                    <th>Level</th>
                    <th>Konteks Kasus</th>
                    <th>Status</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {data.riwayatRonde.map((r) => (
                    <tr key={r.id}>
                      <td className="font-mono font-bold text-[var(--tg-ink)]">
                        {r.operasiNama}
                      </td>
                      <td className="font-mono">L{r.level}</td>
                      <td>
                        {r.konteks} ({r.tagKasus})
                      </td>
                      <td>
                        <KepingStatus
                          nada={
                            r.status === "bersih"
                              ? "good"
                              : r.status === "berjalan"
                                ? "warn"
                                : "default"
                          }
                        >
                          <span className="capitalize">{r.status}</span>
                        </KepingStatus>
                      </td>
                      <td className="text-right">
                        <Link
                          href={
                            r.status === "berjalan" || r.status === "ditinggalkan"
                              ? `/ronde/${r.id}`
                              : `/ronde/${r.id}/ringkasan`
                          }
                          className="tg-btn tg-btn--soft tg-btn--sm"
                        >
                          {r.status === "berjalan" || r.status === "ditinggalkan"
                            ? "Lanjutkan"
                            : "Ringkasan"}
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
