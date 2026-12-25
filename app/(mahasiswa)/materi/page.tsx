"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Loader2,
  Play,
  Search,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import { TeksKode } from "@/components/kode/TeksKode";

interface TopikItem {
  kode: string;
  nama: string;
  deskripsi: string;
  jumlahOperasi: number;
  jumlahSiapMain: number;
  operasiTuntas: number;
  ujiAkhirLulus: boolean;
  ujiAkhirSedangJalan: boolean;
  skorUjiAkhir: number | null;
  skorK1: number | null;
  skorK2: number | null;
  rataSkorGrinding: number | null;
  sedangBerjalan: boolean;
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
  topikAktifTerakhir: {
    topikKode: string;
    topikNama: string;
    kelompokNama: string;
    operasiTuntas: number;
    jumlahOperasi: number;
    ujiAkhirLulus: boolean;
    tujuanHref: string;
    labelLangkah: string;
  } | null;
  ringkasan: {
    persenKeseluruhan: number;
    totalLangkahSelesai: number;
    totalLangkahSemua: number;
    totalTopikTuntas: number;
    totalOperasiTuntas: number;
    totalOperasiTersedia: number;
    jumlahKelompok: number;
    jumlahTopik: number;
  };
  kelompok: KelompokItem[];
}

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
            t.deskripsi.toLowerCase().includes(q),
        ),
      }))
      .filter((k) => k.topik.length > 0);
  }, [data, filterKelompok, kataCari]);

  if (memuat) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna="Memuat..."
        subLabelPengguna=""
      >
        <div className="tg-tile flex min-h-[60vh] flex-col items-center justify-center p-8">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-2)]">
            Mengambil katalog 17 topik struktur data dan progres belajarmu...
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

  const aktifTerakhir = data.topikAktifTerakhir;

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
      ringkasProgresTeks={`${data.ringkasan.totalTopikTuntas} dari ${data.ringkasan.jumlahTopik} topik tuntas · ${data.ringkasan.totalOperasiTuntas} operasi inti`}
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Daftar Materi"
          subjudul={`Alur belajar terarah: latih 3 sampai 4 operasi inti secara berurutan di tiap topik, lalu tutup dengan Uji Akhir 6 Tahapan (${data.ringkasan.jumlahTopik} topik siap dipelajari).`}
          aksi={
            <>
              <Link href="/evaluasi" className="tg-btn tg-btn--ghost">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Bank 40 Soal</span>
              </Link>
              {aktifTerakhir ? (
                <Link
                  href={aktifTerakhir.tujuanHref}
                  className="tg-btn tg-btn--accent"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Lanjutkan {aktifTerakhir.topikNama}</span>
                </Link>
              ) : (
                <Link
                  href={
                    data.pemanasanPointer?.lulus ? "/topik/TP-SLL" : "/pemanasan"
                  }
                  className="tg-btn tg-btn--accent"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {data.pemanasanPointer?.lulus
                      ? "Mulai Singly Linked List"
                      : "Mulai Pemanasan Pointer"}
                  </span>
                </Link>
              )}
            </>
          }
        />

        {/* Baris Bento Atas Asimetris 5 - 4 - 3 */}
        <div className="tg-bento">
          <UbinBento
            nada="butter"
            className="col-span-12 justify-between lg:col-span-5"
          >
            {aktifTerakhir ? (
              <>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tg-caps">Aktivitas Terakhir</span>
                    <KepingStatus nada="ink">
                      {aktifTerakhir.kelompokNama}
                    </KepingStatus>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#12241E]">
                    {aktifTerakhir.topikNama}
                  </h2>
                  <p className="text-sm font-semibold text-[#2D443C]">
                    {aktifTerakhir.labelLangkah}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
                  <span className="rounded-full bg-black/10 px-3 py-1 font-mono text-xs font-bold text-[#12241E]">
                    Operasi {aktifTerakhir.operasiTuntas}/{aktifTerakhir.jumlahOperasi}
                  </span>
                  <Link
                    href={aktifTerakhir.tujuanHref}
                    className="tg-btn tg-btn--ink tg-btn--sm"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lanjutkan Sekarang</span>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tg-caps">Langkah Pertama</span>
                    <KepingStatus nada="ink">
                      {data.pemanasanPointer?.lulus ? "Siap Mulai" : "4 Menit"}
                    </KepingStatus>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#12241E]">
                    {data.pemanasanPointer?.lulus
                      ? "Pemanasan Pointer beres! Langsung buka materi pertama."
                      : "Cek paham pointer dulu sebelum masuk Linked List."}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#2D443C]">
                    {data.pemanasanPointer?.lulus ? (
                      `Skor pemanasanmu ${data.pemanasanPointer.skor}%. Buka Singly Linked List untuk melatih 4 operasi intinya lalu selesaikan Uji Akhir 6 Tahapan.`
                    ) : (
                      <TeksKode teks="Pemanasan singkat ini membantu memahami referensi objek, head, tail, dan null di Java sebelum mulai latihan." />
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    href="/pemanasan"
                    className="tg-btn tg-btn--ink tg-btn--sm"
                  >
                    {data.pemanasanPointer?.lulus
                      ? "Ulangi Pemanasan"
                      : "Mulai Pemanasan Pointer"}
                  </Link>
                  <Link
                    href="/topik/TP-SLL"
                    className="tg-btn tg-btn--surface tg-btn--sm"
                  >
                    Buka Singly Linked List
                  </Link>
                </div>
              </>
            )}
          </UbinBento>

          {/* Ubin Bone Tengah: Ringkasan Progres */}
          <UbinBento className="col-span-12 justify-between lg:col-span-4">
            <div>
              <span className="tg-caps">Progres Belajarmu</span>
              <p className="tg-num mt-2 text-6xl text-[var(--tg-ink)]">
                {data.ringkasan.persenKeseluruhan}%
              </p>
              <p className="mt-2 text-xs text-[var(--tg-ink-2)]">
                {data.ringkasan.totalTopikTuntas} dari{" "}
                {data.ringkasan.jumlahTopik} topik tuntas penuh ·{" "}
                {data.ringkasan.totalOperasiTuntas} dari{" "}
                {data.ringkasan.totalOperasiTersedia} operasi inti selesai.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="tg-inset flex items-center justify-between px-4 py-2.5 text-xs">
                <span className="font-semibold text-[var(--tg-ink-2)]">
                  Pemanasan Pointer
                </span>
                {data.pemanasanPointer?.lulus ? (
                  <span className="inline-flex items-center gap-1 font-extrabold text-[var(--tg-link-accent)]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lulus ({data.pemanasanPointer.skor}%)</span>
                  </span>
                ) : (
                  <Link
                    href="/pemanasan"
                    className="font-extrabold text-[var(--tg-link-accent)] underline"
                  >
                    Belum dicoba
                  </Link>
                )}
              </div>
              <Link href="/progres" className="tg-btn tg-btn--soft w-full">
                Buka Rapor Kemampuan
              </Link>
            </div>
          </UbinBento>

          {/* Ubin Mint Kanan: Ringkasan 5 Kelompok */}
          <UbinBento
            nada="mint"
            className="col-span-12 justify-between lg:col-span-3"
          >
            <div>
              <span className="tg-caps">Ringkasan 5 Kelompok</span>
              <ul className="mt-4 space-y-2.5">
                {data.kelompok.map((k) => (
                  <li
                    key={k.kode}
                    className="flex items-center gap-2.5 text-xs"
                  >
                    <span className="w-20 shrink-0 font-bold text-[#12241E]">
                      {k.nama}
                    </span>
                    <div className="flex-1">
                      <JalurProgres
                        persen={k.persenTuntas}
                        nada="ink"
                        tipis
                        label={`Progres ${k.nama} ${k.persenTuntas}%`}
                      />
                    </div>
                    <span className="w-9 text-right font-mono font-bold text-[#12241E]">
                      {k.persenTuntas}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[11px] font-medium leading-relaxed text-[#2D443C]">
              Seluruh 17 topik sudah siap dipelajari langsung tanpa memilih
              level atau matriks operasi.
            </p>
          </UbinBento>
        </div>

        {/* Bilah Filter Pil & Input Pencarian */}
        <div className="tg-tile flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter kelompok materi"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterKelompok === "SEMUA"}
              onClick={() => setFilterKelompok("SEMUA")}
              className={`tg-btn tg-btn--sm ${
                filterKelompok === "SEMUA" ? "tg-btn--ink" : "tg-btn--soft"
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
                className={`tg-btn tg-btn--sm ${
                  filterKelompok === k.kode ? "tg-btn--ink" : "tg-btn--soft"
                }`}
              >
                {k.nama}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--tg-ink-3)]"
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
              placeholder="Cari topik (mis. Singly, Heap, BFS)"
              className="tg-input-pill pl-10 text-xs"
            />
          </div>
        </div>

        {/* Grid Katalog 5 Kelompok & 17 Topik Siap Penuh */}
        {kelompokTersaring.length === 0 ? (
          <UbinBento className="items-center py-10 text-center">
            <p className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
              Tidak ada topik yang cocok dengan &quot;{kataCari}&quot;.
            </p>
            <p className="text-sm text-[var(--tg-ink-2)]">
              Hapus kata pencarian atau klik tab &quot;Semua&quot; untuk melihat
              seluruh 17 topik.
            </p>
            <button
              type="button"
              onClick={() => {
                setKataCari("");
                setFilterKelompok("SEMUA");
              }}
              className="tg-btn tg-btn--primary"
            >
              Tampilkan Semua Topik
            </button>
          </UbinBento>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {kelompokTersaring.map((kelompok) => (
              <UbinBento
                key={kelompok.kode}
                judul={`0${kelompok.urutan} · ${kelompok.nama}`}
                aksi={
                  <KepingStatus nada="warn">
                    <span className="font-mono">{kelompok.persenTuntas}%</span>
                  </KepingStatus>
                }
              >
                <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                  <TeksKode teks={kelompok.deskripsi} />
                </p>

                <div className="space-y-2.5">
                  {kelompok.topik.map((topik) => (
                    <div key={topik.kode} className="tg-inset space-y-3 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {topik.ujiAkhirLulus ? (
                              <KepingStatus nada="good">
                                Tuntas · Nilai {topik.skorUjiAkhir ?? 100}
                              </KepingStatus>
                            ) : topik.sedangBerjalan ? (
                              <KepingStatus nada="warn">
                                Berjalan · {topik.operasiTuntas}/{topik.jumlahOperasi} operasi
                              </KepingStatus>
                            ) : (
                              <KepingStatus nada="good">
                                {topik.jumlahOperasi} operasi inti + Uji Akhir 6 tahap
                              </KepingStatus>
                            )}
                          </div>
                          <h3 className="mt-2 font-display text-base font-extrabold text-[var(--tg-ink)]">
                            {topik.nama}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--tg-ink-2)]">
                            <TeksKode teks={topik.deskripsi} />
                          </p>
                          {topik.prasyaratDisarankan.length > 0 && (
                            <p className="mt-2 text-[11px] font-medium text-[var(--tg-ink-3)]">
                              Disarankan setelah memahami{" "}
                              <strong className="font-semibold text-[var(--tg-ink-2)]">
                                {topik.prasyaratDisarankan.join(", ")}
                              </strong>
                            </p>
                          )}
                        </div>

                        <Link
                          href={`/topik/${topik.kode}`}
                          className="tg-btn tg-btn--primary tg-btn--sm"
                        >
                          {topik.ujiAkhirLulus
                            ? "Tinjau Materi"
                            : topik.sedangBerjalan
                              ? "Lanjutkan"
                              : "Mulai Materi"}
                        </Link>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="flex-1">
                          <JalurProgres
                            persen={topik.persenTuntas}
                            tipis
                            label={`Progres ${topik.nama} ${topik.persenTuntas}%`}
                          />
                        </div>
                        <span className="font-mono text-[11px] font-bold text-[var(--tg-ink)]">
                          {topik.persenTuntas}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </UbinBento>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
