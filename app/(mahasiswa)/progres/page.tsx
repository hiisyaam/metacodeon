"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, TrendingUp } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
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
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-[28px] bg-[#F6F3EB]">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#42544D]">
            Menghitung rapor keterampilan pemecahan masalah...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
              Progres &amp; Rapor Pemecahan Masalah
            </h1>
            <p className="mt-0.5 text-sm text-[#CBEAD5]">
              Skor dipecah menjadi dua komponen utama agar kamu tahu pasti bagian
              mana yang perlu dilatih lagi.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="filter-cakupan" className="text-xs font-bold text-[#CBEAD5]">
              Cakupan:
            </label>
            <select
              id="filter-cakupan"
              value={filterTopik}
              onChange={(e) => setFilterTopik(e.target.value)}
              className="h-11 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-3.5 py-2 text-xs font-bold text-[#11241E]"
            >
              <option value="">Semua Materi</option>
              {data.daftarTopik.map((t) => (
                <option key={t.kode} value={t.kode}>
                  {t.nama}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Catatan otomatis mentor */}
        <section className="rounded-[24px] bg-[#F6D34B] p-5 text-[#11241E]">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>Catatan Evaluasi Otomatis</span>
          </div>
          <p className="mt-1.5 text-sm font-bold leading-relaxed">
            {data.rapor.catatan}
          </p>
        </section>

        {/* Dua Komponen Rapor (K1 dan K2 terpisah, tanpa satu nilai total) */}
        <div className="grid gap-4 lg:grid-cols-2">
          {data.rapor.komponen.map((komp) => (
            <section
              key={komp.id}
              className="rounded-[24px] bg-[#F6F3EB] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-[#164435]">
                    KOMPONEN {komp.id === "K1" ? "1" : "2"}
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[#11241E]">
                    {komp.nama}
                  </h2>
                </div>
                <span className="rounded-xl bg-[#CBEAD5] px-3.5 py-1.5 font-mono text-lg font-extrabold text-[#11241E]">
                  {komp.skor !== null ? komp.skor : "Belum dinilai"}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {komp.aspek.map((aspek) => (
                  <div
                    key={aspek.id}
                    className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold text-[#11241E]">
                      <span>
                        {aspek.id} · {aspek.nama}
                      </span>
                      <span className="font-mono">
                        {aspek.skor !== null ? `${aspek.skor} / 100` : "Belum dinilai"}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {aspek.indikator.map((ind) => (
                        <li
                          key={ind.id}
                          className="rounded-xl bg-[#F6F3EB] px-3 py-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[#11241E]">
                              <span className="font-mono text-[#164435]">
                                {ind.id}
                              </span>{" "}
                              · {ind.teks}
                            </span>
                            <span className="shrink-0 font-mono font-extrabold text-[#11241E]">
                              {ind.skor !== null ? ind.skor : "belum dinilai"}
                            </span>
                          </div>
                          {ind.skor !== null && (
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#164435]/15">
                              <div
                                className="h-full rounded-full bg-[#164435]"
                                style={{ width: `${ind.skor}%` }}
                              />
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Riwayat Ronde Terbaru */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-6">
          <h2 className="text-lg font-extrabold text-[#11241E]">
            Riwayat Ronde Terbaru
          </h2>
          {data.riwayatRonde.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-[#EFECE3] p-6 text-center">
              <p className="text-sm font-bold text-[#11241E]">
                Belum ada riwayat ronde latihan.
              </p>
              <p className="mt-1 text-xs text-[#42544D]">
                Mulai ronde pertamamu dari Daftar Materi supaya riwayat dan rapor
                mulai terisi.
              </p>
              <Link
                href="/materi"
                className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-xs font-extrabold text-[#F6F3EB]"
              >
                Pilih Materi Sekarang
              </Link>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDD7C7] text-[11px] uppercase text-[#42544D]">
                    <th className="py-2 pr-3">Operasi</th>
                    <th className="py-2 pr-3">Level</th>
                    <th className="py-2 pr-3">Konteks Kasus</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {data.riwayatRonde.map((r) => (
                    <tr key={r.id} className="border-b border-[#EFECE3]">
                      <td className="py-3 pr-3 font-mono font-bold text-[#11241E]">
                        {r.operasiNama}
                      </td>
                      <td className="py-3 pr-3 font-mono">L{r.level}</td>
                      <td className="py-3 pr-3 text-[#42544D]">
                        {r.konteks} ({r.tagKasus})
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`rounded-md px-2 py-0.5 font-bold capitalize ${
                            r.status === "bersih"
                              ? "bg-[#CBEAD5] text-[#11241E]"
                              : r.status === "berjalan"
                                ? "bg-[#F6D34B] text-[#11241E]"
                                : "bg-[#E7E2D4] text-[#42544D]"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          href={
                            r.status === "berjalan" || r.status === "ditinggalkan"
                              ? `/ronde/${r.id}`
                              : `/ronde/${r.id}/ringkasan`
                          }
                          className="font-bold text-[#164435] underline"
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
        </section>
      </div>
    </KerangkaAplikasi>
  );
}
