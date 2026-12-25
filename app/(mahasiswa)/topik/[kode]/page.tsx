"use client";

import { use, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  Loader2,
  Lock,
  Play,
  Sparkles,
  XCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import { PemutarVisualTerpadu } from "@/components/visual/VisualStrukturTerpadu";
import { BlokKodeVSCode } from "@/components/kode/TampilanKodeVSCode";
import { TeksKode } from "@/components/kode/TeksKode";
import type { BingkaiVisualTerpadu } from "@/lib/konten/jalur-topik-tipe";
import type {
  PengantarKelompokMateri,
  PengantarTopikMateri,
} from "@/lib/konten/pengantar-materi";

interface SoalGrindingPublik {
  id: string;
  indikator: string;
  pertanyaan: string;
  petunjuk: string;
  opsi: { id: string; teks: string }[];
}

interface OperasiLinearPublik {
  kode: string;
  urutan: number;
  indeks: number;
  nama: string;
  signature: string;
  ringkasan: string;
  penjelasanKonsep: string;
  poinPenting: string[];
  contohKodeJava: string;
  bingkaiVisual: BingkaiVisualTerpadu[];
  soalGrinding: SoalGrindingPublik[];
  progres: {
    selesai: boolean;
    skor: number | null;
    percobaan: number;
    jawabanTersimpan: Record<string, string>;
  };
}

interface DataTopikLinear {
  topik: {
    kode: string;
    nama: string;
    deskripsi: string;
    kelompokKode: string;
    kelompokNama: string;
    jenisVisual: string;
    kerangkaKelasJava: string;
    pengantarMateri: string;
    pengantarLengkap?: {
      kelompok: PengantarKelompokMateri;
      topik: PengantarTopikMateri | null;
    };
    persenTuntas: number;
    jumlahOpSelesai: number;
    totalOperasi: number;
  };
  operasiInti: OperasiLinearPublik[];
  indeksOperasiAktif: number;
  semuaOperasiTuntas: boolean;
  ujiAkhir: {
    judulTantangan: string;
    konteksKasus: string;
    narasiKasus: string;
    terbuka: boolean;
    lulus: boolean;
    skor: number | null;
    skorK1: number | null;
    skorK2: number | null;
    tahapanSekarang: number;
  };
  topikKelompokSama: { kode: string; nama: string }[];
  topikBerikut: { kode: string; nama: string } | null;
}

interface HasilPerSoalGrinding {
  id: string;
  indikator: string;
  dipilih: string;
  benar: boolean;
  alasan: string;
}

type ModeTampilan = "pengantar" | "operasi";
type FaseOperasi = "materi" | "latihan";

export default function HalamanJalurTopikLinear({
  params,
}: {
  params: Promise<{ kode: string }>;
}) {
  const { kode } = use(params);

  const [data, setData] = useState<DataTopikLinear | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  const [modeTampilan, setModeTampilan] = useState<ModeTampilan>("pengantar");
  const [indeksTampil, setIndeksTampil] = useState(0);
  const [faseOperasi, setFaseOperasi] = useState<FaseOperasi>("materi");

  const [jawaban, setJawaban] = useState<Record<string, string>>({});
  const [petunjukTerbuka, setPetunjukTerbuka] = useState<Record<string, boolean>>({});
  const [hasilCek, setHasilCek] = useState<{
    skor: number;
    lulus: boolean;
    hasilPerSoal: HasilPerSoalGrinding[];
  } | null>(null);
  const [sedangKirim, setSedangKirim] = useState(false);
  const [galatKirim, setGalatKirim] = useState<string | null>(null);

  const kotakFokusRef = useRef<HTMLDivElement | null>(null);

  const gulirKeKotakFokus = () => {
    if (kotakFokusRef.current) {
      kotakFokusRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const muatTopik = useCallback(
    async (opsi?: { tetapDiIndeks?: number; tetapDiFase?: FaseOperasi; tetapDiMode?: ModeTampilan }) => {
      try {
        const [resTopik, resSaya] = await Promise.all([
          fetch(`/api/topik/${kode}`),
          fetch("/api/auth/saya"),
        ]);
        if (!resTopik.ok) {
          setGalat("Topik tidak ditemukan atau gagal dimuat.");
          return;
        }
        const json: DataTopikLinear = await resTopik.json();
        setData(json);

        if (opsi?.tetapDiMode) {
          setModeTampilan(opsi.tetapDiMode);
        } else if (typeof opsi?.tetapDiIndeks === "number") {
          setModeTampilan("operasi");
        } else {
          // Mahasiswa yang baru mulai topik ini otomatis masuk ke Langkah 0: Pengantar Materi dulu
          setModeTampilan(json.topik.jumlahOpSelesai === 0 ? "pengantar" : "operasi");
        }

        const idxTujuan =
          typeof opsi?.tetapDiIndeks === "number"
            ? Math.min(opsi.tetapDiIndeks, json.operasiInti.length - 1)
            : json.indeksOperasiAktif;
        setIndeksTampil(idxTujuan);

        if (opsi?.tetapDiFase) {
          setFaseOperasi(opsi.tetapDiFase);
        } else {
          setFaseOperasi("materi");
        }

        const opTujuan = json.operasiInti[idxTujuan];
        setJawaban(opTujuan?.progres.jawabanTersimpan || {});

        if (resSaya.ok) {
          const jSaya = await resSaya.json();
          setNamaUser(jSaya.user?.nama || "Pelajar");
          setSubLabel(jSaya.user?.nim || jSaya.user?.username || "");
        }
      } catch {
        setGalat("Gagal menghubungi server saat membuka materi.");
      } finally {
        setMemuat(false);
      }
    },
    [kode],
  );

  useEffect(() => {
    setMemuat(true);
    setHasilCek(null);
    setPetunjukTerbuka({});
    void muatTopik();
  }, [muatTopik]);

  const bukaPengantarMateri = () => {
    setModeTampilan("pengantar");
    setGalatKirim(null);
    gulirKeKotakFokus();
  };

  const pilihLangkahOperasi = (idx: number, faseAwal: FaseOperasi = "materi") => {
    if (!data) return;
    if (idx > data.indeksOperasiAktif && !data.semuaOperasiTuntas) return;
    setModeTampilan("operasi");
    setIndeksTampil(idx);
    setFaseOperasi(faseAwal);
    setJawaban(data.operasiInti[idx]?.progres.jawabanTersimpan || {});
    setHasilCek(null);
    setPetunjukTerbuka({});
    setGalatKirim(null);
    gulirKeKotakFokus();
  };

  const gantiFaseOperasi = (faseBaru: FaseOperasi) => {
    setFaseOperasi(faseBaru);
    setGalatKirim(null);
    gulirKeKotakFokus();
  };

  const kirimJawabanGrinding = async () => {
    if (!data) return;
    const opAktif = data.operasiInti[indeksTampil];
    if (!opAktif) return;

    const belumTerjawab = opAktif.soalGrinding.some((s) => !jawaban[s.id]);
    if (belumTerjawab) {
      setGalatKirim("Pilih jawaban untuk ketiga pertanyaan latihan dulu ya.");
      return;
    }

    setSedangKirim(true);
    setGalatKirim(null);
    try {
      const res = await fetch(`/api/topik/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          operasiKode: opAktif.kode,
          jawaban,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setGalatKirim(json.galat?.pesan || "Gagal memeriksa jawaban.");
        return;
      }
      setHasilCek({
        skor: json.skor,
        lulus: json.lulus,
        hasilPerSoal: json.hasilPerSoal,
      });
      await muatTopik({
        tetapDiIndeks: indeksTampil,
        tetapDiFase: "latihan",
        tetapDiMode: "operasi",
      });
    } catch {
      setGalatKirim("Koneksi terputus saat menyimpan hasil latihan.");
    } finally {
      setSedangKirim(false);
    }
  };

  if (memuat) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="flex min-h-[60vh] flex-col items-center justify-center p-8">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-muted)]">
            Menyiapkan pengantar materi dan visualisasi interaktif...
          </p>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="p-8">
          <h1 className="font-display text-xl font-extrabold text-[var(--tg-ink)]">
            Topik belum bisa dibuka
          </h1>
          <p className="mt-2 text-sm text-[var(--tg-ink-muted)]">{galat}</p>
          <div className="mt-5">
            <Link href="/materi" className="tg-btn tg-btn--primary">
              Kembali ke Daftar Materi
            </Link>
          </div>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const opAktif = data.operasiInti[indeksTampil] || data.operasiInti[0];
  const adaOperasiBerikut = indeksTampil < data.operasiInti.length - 1;
  const namaBerkas = `${data.topik.nama.replace(/[^A-Za-z0-9]/g, "")}.java`;
  const pengantarKelompok = data.topik.pengantarLengkap?.kelompok;
  const pengantarTopik = data.topik.pengantarLengkap?.topik;

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
      persenProgres={data.topik.persenTuntas}
      ringkasProgresTeks={`${data.topik.jumlahOpSelesai}/${data.topik.totalOperasi} operasi inti selesai`}
    >
      <div className="space-y-5">
        <KepalaHalaman
          judul={data.topik.nama}
          subjudul={`${data.topik.kelompokNama} · Pahami pengantar konsep terlebih dulu, pelajari ${data.topik.totalOperasi} operasi inti secara bertahap, lalu tuntaskan Uji Akhir 6 Tahapan.`}
          aksi={
            <>
              <Link href="/materi" className="tg-btn tg-btn--surface tg-btn--sm">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Daftar Materi</span>
              </Link>
              {data.topikKelompokSama.map((t) => (
                <Link
                  key={t.kode}
                  href={`/topik/${t.kode}`}
                  className={`tg-btn tg-btn--sm ${
                    t.kode === data.topik.kode ? "tg-btn--ink" : "tg-btn--surface"
                  }`}
                >
                  {t.nama}
                </Link>
              ))}
            </>
          }
        />

        {/* Stepper Jalur Linear Topik: Pengantar -> Operasi 1..N -> Uji Akhir 6 Tahapan */}
        <UbinBento>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="tg-caps">Alur Belajar Topik Ini</span>
              <p className="mt-1 text-sm tg-prosa text-[var(--tg-ink-2)]">
                <TeksKode teks={data.topik.pengantarMateri} />
              </p>
            </div>
            <KepingStatus nada={data.ujiAkhir.lulus ? "good" : "warn"}>
              Progres Topik {data.topik.persenTuntas}%
            </KepingStatus>
          </div>

          <JalurProgres
            persen={data.topik.persenTuntas}
            tipis
            label={`Progres topik ${data.topik.nama} ${data.topik.persenTuntas}%`}
          />

          <div
            className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6"
            role="list"
            aria-label="Langkah belajar berurutan"
          >
            {/* Langkah 0: Pengantar Materi */}
            <button
              type="button"
              role="listitem"
              onClick={bukaPengantarMateri}
              className={`flex items-center gap-2.5 rounded-[18px] px-3.5 py-3 text-left transition-colors ${
                modeTampilan === "pengantar"
                  ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                  : "bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
              }`}
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/15">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-xs font-extrabold">
                  Pengantar Materi
                </p>
                <p className="text-[10px] opacity-80">
                  {modeTampilan === "pengantar"
                    ? "Sedang dibaca"
                    : "Konsep dasar"}
                </p>
              </div>
            </button>

            {/* Langkah 1..N: Operasi Inti */}
            {data.operasiInti.map((op, idx) => {
              const sedangDibuka =
                modeTampilan === "operasi" && idx === indeksTampil;
              const terbuka =
                idx <= data.indeksOperasiAktif || data.semuaOperasiTuntas;
              return (
                <button
                  key={op.kode}
                  type="button"
                  role="listitem"
                  disabled={!terbuka}
                  onClick={() => pilihLangkahOperasi(idx, "materi")}
                  className={`flex items-center gap-2.5 rounded-[18px] px-3.5 py-3 text-left transition-colors ${
                    sedangDibuka
                      ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                      : op.progres.selesai
                        ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                        : terbuka
                          ? "bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
                          : "cursor-not-allowed bg-[var(--tg-inset)] text-[var(--tg-ink-3)] opacity-60"
                  }`}
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/15 font-mono text-xs font-extrabold">
                    {op.progres.selesai ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : !terbuka ? (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-xs font-extrabold">
                      {op.nama}
                    </p>
                    <p className="text-[10px] opacity-80">
                      {op.progres.selesai
                        ? `Tuntas (${op.progres.skor ?? 100}%)`
                        : sedangDibuka
                          ? faseOperasi === "materi"
                            ? "Baca materi"
                            : "Latihan soal"
                          : terbuka
                            ? "Siap dipelajari"
                            : "Selesaikan sebelumnya"}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Langkah Terakhir: Uji Akhir 6 Tahapan */}
            {data.ujiAkhir.terbuka ? (
              <Link
                href={`/uji-akhir/${data.topik.kode}`}
                className={`flex items-center gap-2.5 rounded-[18px] px-3.5 py-3 text-left transition-transform hover:scale-[1.01] ${
                  data.ujiAkhir.lulus
                    ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                    : "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                }`}
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/15">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-xs font-extrabold">
                    Uji Akhir 6 Tahap
                  </p>
                  <p className="text-[10px] font-semibold opacity-90">
                    {data.ujiAkhir.lulus
                      ? `Lulus · Nilai ${data.ujiAkhir.skor ?? 100}`
                      : "Terbuka! Mulai sekarang"}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-2.5 rounded-[18px] bg-[var(--tg-inset)] px-3.5 py-3 text-left text-[var(--tg-ink-3)] opacity-70">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/10">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-xs font-extrabold">
                    Uji Akhir 6 Tahap
                  </p>
                  <p className="text-[10px]">
                    Setelah {data.topik.totalOperasi} operasi tuntas
                  </p>
                </div>
              </div>
            )}
          </div>
        </UbinBento>

        {/* Anchor fokus utama */}
        <div ref={kotakFokusRef} className="scroll-mt-4" />

        {/* ================================================================ */}
        {/* MODE 1: LANGKAH 0 - PENGANTAR MATERI (TANPA SOAL / TEKANAN)     */}
        {/* ================================================================ */}
        {modeTampilan === "pengantar" && (
          <UbinBento className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tg-line-2)] pb-4">
              <div>
                <span className="tg-chip tg-chip--primary">
                  Langkah 0 · Pengantar Materi
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]">
                  Kenalan dulu dengan {data.topik.kelompokNama} &amp; {data.topik.nama}
                </h2>
              </div>
              <span className="text-xs font-semibold text-[var(--tg-ink-muted)]">
                Baca santai dulu, belum ada soal di tahap ini
              </span>
            </div>

            <div className="space-y-6 pt-2">
              {/* Bagian A: Apa itu Kelompok (mis. Apa itu Linked List?) */}
              {pengantarKelompok && (
                <section className="space-y-3.5">
                  <h3 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                    1. {pengantarKelompok.judul}
                  </h3>
                  <div className="space-y-3.5 text-[15px] tg-prosa text-[var(--tg-ink)]">
                    {pengantarKelompok.paragraf.map((p, i) => (
                      <p key={i}>
                        <TeksKode teks={p} />
                      </p>
                    ))}
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="tg-inset space-y-1.5 p-4">
                      <span className="tg-caps">Contoh Penerapan Komputasi</span>
                      <p className="text-sm tg-prosa text-[var(--tg-ink)]">
                        <TeksKode teks={pengantarKelompok.analogiSingkat} />
                      </p>
                    </div>
                    <div className="tg-inset space-y-1.5 p-4">
                      <span className="tg-caps">Perbandingan Mekanisme</span>
                      <p className="text-sm tg-prosa text-[var(--tg-ink)]">
                        <TeksKode teks={pengantarKelompok.perbandinganSingkat} />
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Bagian B: Apa itu Topik Ini (mis. Apa itu Singly Linked List?) */}
              {pengantarTopik && (
                <section className="space-y-4 border-t border-[var(--tg-line-2)] pt-6">
                  <h3 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                    2. {pengantarTopik.judul}
                  </h3>
                  <div className="space-y-3.5 text-[15px] tg-prosa text-[var(--tg-ink)]">
                    {pengantarTopik.paragraf.map((p, i) => (
                      <p key={i}>
                        <TeksKode teks={p} />
                      </p>
                    ))}
                  </div>

                  <div className="rounded-[20px] bg-[var(--tg-good-soft)] p-4 text-[var(--tg-ink)]">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--tg-good-mark)]" aria-hidden="true" />
                      <span className="tg-caps">Penerapan pada Sistem Nyata</span>
                    </div>
                    <p className="mt-1.5 text-sm tg-prosa">
                      <TeksKode teks={pengantarTopik.analogiNyata} />
                    </p>
                  </div>

                  {/* Komponen pembentuk utama */}
                  <div className="space-y-2.5">
                    <h4 className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Bagian Utama yang Akan Sering Kamu Temui
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {pengantarTopik.komponenUtama.map((komp, idx) => (
                        <div key={idx} className="tg-inset space-y-1.5 p-4">
                          <p className="font-mono text-xs font-extrabold text-[var(--tg-primary)]">
                            {komp.nama}
                          </p>
                          <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                            <TeksKode teks={komp.peran} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Kapan digunakan */}
                  <div className="tg-inset space-y-2 p-4">
                    <span className="tg-caps">Kapan {data.topik.nama} Dipakai?</span>
                    <ul className="space-y-2 text-sm tg-prosa text-[var(--tg-ink)]">
                      {pengantarTopik.kapanDipakai.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] font-mono text-[10px] font-bold text-[var(--tg-on-primary)]">
                            {i + 1}
                          </span>
                          <span>
                            <TeksKode teks={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {/* Bagian C: Kerangka Kelas Java */}
              <section className="space-y-2.5 border-t border-[var(--tg-line-2)] pt-6">
                <h3 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
                  3. Bentuk Kelas Java untuk {data.topik.nama}
                </h3>
                <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                  Inilah kerangka kelas dasar yang akan kita gunakan di setiap operasi pada topik ini. Cukup kenali nama atribut dan strukturnya dulu sebelum mulai ke operasi pertama.
                </p>
                <BlokKodeVSCode
                  kode={data.topik.kerangkaKelasJava}
                  namaBerkas={`Kerangka${namaBerkas}`}
                  bahasa="java"
                  rapikanOtomatis
                />
              </section>

              {/* Navigasi Bawah Pengantar */}
              <div className="flex flex-col gap-3 border-t border-[var(--tg-line-2)] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <Link href="/materi" className="tg-btn tg-btn--soft w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kembali ke Daftar Materi</span>
                </Link>
                {data.operasiInti[0] && (
                  <button
                    type="button"
                    onClick={() => pilihLangkahOperasi(0, "materi")}
                    className="tg-btn tg-btn--primary w-full sm:w-auto"
                  >
                    <span>
                      Saya Paham, Mulai Operasi 1: {data.operasiInti[0].nama}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </UbinBento>
        )}

        {/* ================================================================ */}
        {/* MODE 2: KOTAK SATU OPERASI DENGAN 2 TAHAPAN TERPISAH (NEXT/BACK) */}
        {/* ================================================================ */}
        {modeTampilan === "operasi" && opAktif && (
          <UbinBento className="p-6 sm:p-8">
            {/* Header Operasi + Switcher Internal 2 Tahap */}
            <div className="space-y-4 border-b border-[var(--tg-line-2)] pb-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="tg-caps">
                    Operasi {opAktif.urutan} dari {data.topik.totalOperasi}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]">
                    {opAktif.nama}
                  </h2>
                  <p className="mt-1 text-sm tg-prosa text-[var(--tg-ink-2)]">
                    <TeksKode teks={opAktif.ringkasan} />
                  </p>
                </div>
                <KepingStatus nada={opAktif.progres.selesai ? "good" : "primary"}>
                  {opAktif.progres.selesai
                    ? `Tuntas (${opAktif.progres.skor ?? 100}%)`
                    : faseOperasi === "materi"
                      ? "Tahap 1/2 · Pahami Materi"
                      : "Tahap 2/2 · Latihan"}
                </KepingStatus>
              </div>

              {/* Indikator 2 Tahap Terpisah di Dalam Kotak Satu Operasi */}
              <div
                className="grid gap-2.5 sm:grid-cols-2"
                role="tablist"
                aria-label={`Tahapan belajar operasi ${opAktif.nama}`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={faseOperasi === "materi"}
                  onClick={() => gantiFaseOperasi("materi")}
                  className={`flex items-center gap-3 rounded-[18px] px-4 py-3 text-left transition-colors ${
                    faseOperasi === "materi"
                      ? "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]"
                      : "bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
                  }`}
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/15">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold">
                      1. Pahami Materi &amp; Visualisasi
                    </p>
                    <p className="text-xs opacity-85">
                      Fokus baca konsep, simulasi, dan contoh kode dulu
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={faseOperasi === "latihan"}
                  onClick={() => gantiFaseOperasi("latihan")}
                  className={`flex items-center gap-3 rounded-[18px] px-4 py-3 text-left transition-colors ${
                    faseOperasi === "latihan"
                      ? "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                      : "bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
                  }`}
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/15">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold">
                      2. Latihan Penguatan ({opAktif.soalGrinding.length} Soal)
                    </p>
                    <p className="text-xs opacity-85">
                      {opAktif.progres.selesai
                        ? `Sudah tuntas dengan nilai ${opAktif.progres.skor ?? 100}%`
                        : "Uji pemahamanmu setelah selesai membaca materi"}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* -------------------------------------------------------------- */}
            {/* SUB-TAHAP 1: HANYA MATERI, SIMULASI, & KODE (ZERO SOAL!)       */}
            {/* -------------------------------------------------------------- */}
            {faseOperasi === "materi" && (
              <div className="space-y-6 pt-3">
                {/* Penjelasan Konsep */}
                <section className="space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[var(--tg-ink)]">
                    Cara Kerja {opAktif.nama}
                  </h3>
                  <p className="text-[15px] tg-prosa text-[var(--tg-ink)]">
                    <TeksKode teks={opAktif.penjelasanKonsep} />
                  </p>
                </section>

                {/* Poin Penting */}
                <section className="tg-inset space-y-2.5 p-5">
                  <span className="tg-caps">Poin Penting yang Wajib Diingat</span>
                  <ul className="space-y-2.5 text-sm tg-prosa text-[var(--tg-ink)]">
                    {opAktif.poinPenting.map((poin, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] font-mono text-[10px] font-bold text-[var(--tg-on-primary)]">
                          {i + 1}
                        </span>
                        <span>
                          <TeksKode teks={poin} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Pemutar Visualisasi Interaktif 2D (Lebar Penuh) */}
                <section className="space-y-2.5">
                  <h3 className="font-display text-base font-extrabold text-[var(--tg-ink)]">
                    Simulasi Langkah Demi Langkah
                  </h3>
                  <PemutarVisualTerpadu
                    frames={opAktif.bingkaiVisual}
                    judul={`SIMULASI ${opAktif.nama.toUpperCase()}`}
                  />
                </section>

                {/* Contoh Implementasi Kode Java */}
                <section className="space-y-2.5">
                  <h3 className="font-display text-base font-extrabold text-[var(--tg-ink)]">
                    Contoh Implementasi Java
                  </h3>
                  <BlokKodeVSCode
                    kode={opAktif.contohKodeJava}
                    namaBerkas={namaBerkas}
                    bahasa="java"
                  />
                </section>

                {/* Navigasi Next/Back Tahap Materi -> Tahap Latihan */}
                <div className="flex flex-col gap-3 border-t border-[var(--tg-line-2)] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  {indeksTampil === 0 ? (
                    <button
                      type="button"
                      onClick={bukaPengantarMateri}
                      className="tg-btn tg-btn--soft w-full sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Kembali ke Pengantar Materi</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => pilihLangkahOperasi(indeksTampil - 1, "materi")}
                      className="tg-btn tg-btn--soft w-full sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Operasi Sebelumnya ({data.operasiInti[indeksTampil - 1]?.nama})
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => gantiFaseOperasi("latihan")}
                    className="tg-btn tg-btn--accent w-full sm:w-auto"
                  >
                    <span>Sudah Paham, Lanjut ke Latihan Operasi Ini</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* -------------------------------------------------------------- */}
            {/* SUB-TAHAP 2: HANYA LATIHAN PENGUATAN (FOKUS MENJAWAB SOAL)     */}
            {/* -------------------------------------------------------------- */}
            {faseOperasi === "latihan" && (
              <div className="space-y-5 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-[var(--tg-accent-soft)] px-5 py-4 text-[var(--tg-ink)]">
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-extrabold">
                      Latihan Penguatan · {opAktif.nama}
                    </h3>
                    <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                      Jawab seluruh {opAktif.soalGrinding.length} pertanyaan di bawah ini dengan tepat untuk menuntaskan operasi ini. Kalau masih ragu, kamu bisa kembali membaca materi kapan saja.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => gantiFaseOperasi("materi")}
                    className="tg-btn tg-btn--surface tg-btn--sm"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Ulang Materi</span>
                  </button>
                </div>

                {/* Daftar 3 Soal Penguatan */}
                <div className="space-y-4">
                  {opAktif.soalGrinding.map((soal, idxSoal) => {
                    const hasilSoal = hasilCek?.hasilPerSoal.find(
                      (h) => h.id === soal.id,
                    );
                    return (
                      <div
                        key={soal.id}
                        className="tg-inset space-y-3.5 p-5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="tg-chip tg-chip--ink font-mono text-[11px]">
                            Soal {idxSoal + 1} · {soal.indikator}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setPetunjukTerbuka((p) => ({
                                ...p,
                                [soal.id]: !p[soal.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tg-surface)] px-3 py-1.5 text-xs font-bold text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                          >
                            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Petunjuk</span>
                          </button>
                        </div>

                        <p className="text-[15px] font-bold tg-prosa text-[var(--tg-ink)]">
                          <TeksKode teks={soal.pertanyaan} />
                        </p>

                        {petunjukTerbuka[soal.id] && (
                          <div className="rounded-[14px] bg-[var(--tg-accent-soft)] px-4 py-3 text-sm font-medium tg-prosa text-[var(--tg-ink)]">
                            <strong>Petunjuk:</strong>{" "}
                            <TeksKode teks={soal.petunjuk} />
                          </div>
                        )}

                        <div
                          className="space-y-2.5"
                          role="radiogroup"
                          aria-label={soal.pertanyaan}
                        >
                          {soal.opsi.map((op) => {
                            const dipilih = jawaban[soal.id] === op.id;
                            return (
                              <button
                                key={op.id}
                                type="button"
                                role="radio"
                                aria-checked={dipilih}
                                onClick={() => {
                                  setJawaban((prev) => ({
                                    ...prev,
                                    [soal.id]: op.id,
                                  }));
                                  setGalatKirim(null);
                                }}
                                className={`flex min-h-[48px] w-full items-start gap-3 rounded-[16px] px-4 py-3 text-left text-sm font-semibold transition-colors ${
                                  dipilih
                                    ? "bg-[#12241E] text-[#F5F1E8]"
                                    : "bg-[var(--tg-surface)] text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                                }`}
                              >
                                <span
                                  className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold uppercase ${
                                    dipilih
                                      ? "bg-[#F6D75E] text-[#12241E]"
                                      : "bg-[var(--tg-inset)] text-[var(--tg-ink)]"
                                  }`}
                                >
                                  {op.id}
                                </span>
                                <span className="tg-prosa">
                                  <TeksKode teks={op.teks} />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {hasilSoal && (
                          <div
                            className={`flex items-start gap-2.5 rounded-[14px] px-4 py-3 text-sm font-bold tg-prosa ${
                              hasilSoal.benar
                                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
                            }`}
                          >
                            {hasilSoal.benar ? (
                              <CheckCircle2
                                className="mt-1 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="mt-1 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              <TeksKode teks={hasilSoal.alasan} />
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {galatKirim && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-[16px] bg-[var(--tg-bad)] px-4 py-3 text-sm font-bold text-[var(--tg-on-accent)]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{galatKirim}</span>
                  </div>
                )}

                {/* Navigasi & Tombol Periksa Jawaban */}
                <div className="flex flex-col gap-3 border-t border-[var(--tg-line-2)] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => gantiFaseOperasi("materi")}
                    className="tg-btn tg-btn--soft w-full sm:w-auto"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Kembali ke Materi Operasi Ini</span>
                  </button>

                  <button
                    type="button"
                    onClick={kirimJawabanGrinding}
                    disabled={sedangKirim}
                    className="tg-btn tg-btn--ink w-full sm:w-auto"
                  >
                    {sedangKirim ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Memeriksa jawaban...</span>
                      </>
                    ) : (
                      <span>Periksa Jawaban Operasi</span>
                    )}
                  </button>
                </div>

                {/* Panel Lanjut Setelah Operasi Tuntas */}
                {opAktif.progres.selesai && (
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--tg-good)] p-5 text-[var(--tg-on-accent)]">
                    <div className="space-y-1">
                      <p className="font-display text-base font-extrabold">
                        Mantap! Operasi {opAktif.nama} sudah tuntas.
                      </p>
                      <p className="text-sm font-medium opacity-90">
                        {adaOperasiBerikut
                          ? `Langkah berikutnya: pahami materi ${data.operasiInti[indeksTampil + 1]?.nama}.`
                          : "Seluruh operasi inti topik ini sudah tuntas. Kamu siap masuk ke Uji Akhir 6 Tahapan!"}
                      </p>
                    </div>
                    {adaOperasiBerikut ? (
                      <button
                        type="button"
                        onClick={() => pilihLangkahOperasi(indeksTampil + 1, "materi")}
                        className="tg-btn tg-btn--ink"
                      >
                        <span>
                          Lanjut ke Materi {data.operasiInti[indeksTampil + 1]?.nama}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <Link
                        href={`/uji-akhir/${data.topik.kode}`}
                        className="tg-btn tg-btn--ink"
                      >
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Mulai Uji Akhir 6 Tahapan</span>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}
          </UbinBento>
        )}

        {/* Kartu Ringkasan Uji Akhir (Hanya tampil tenang di bawah bila seluruh operasi sudah tuntas) */}
        {data.ujiAkhir.terbuka && (
          <UbinBento
            nada="mint"
            judul="Tahap Akhir Terbuka: Uji Pemecahan Masalah (6 Tahapan)"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-sm font-extrabold text-[#12241E]">
                  {data.ujiAkhir.judulTantangan}
                </p>
                <p className="text-sm tg-prosa text-[#2D443C]">
                  <TeksKode teks={data.ujiAkhir.narasiKasus} />
                </p>
              </div>
              <Link
                href={`/uji-akhir/${data.topik.kode}`}
                className="tg-btn tg-btn--ink"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>
                  {data.ujiAkhir.lulus
                    ? `Lihat / Ulangi Uji Akhir (Nilai ${data.ujiAkhir.skor ?? 100})`
                    : "Kerjakan Uji Akhir 6 Tahapan"}
                </span>
              </Link>
            </div>
          </UbinBento>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
