"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Lock,
  Play,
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

  const [indeksTampil, setIndeksTampil] = useState(0);
  const [jawaban, setJawaban] = useState<Record<string, string>>({});
  const [petunjukTerbuka, setPetunjukTerbuka] = useState<Record<string, boolean>>({});
  const [hasilCek, setHasilCek] = useState<{
    skor: number;
    lulus: boolean;
    hasilPerSoal: HasilPerSoalGrinding[];
  } | null>(null);
  const [sedangKirim, setSedangKirim] = useState(false);
  const [galatKirim, setGalatKirim] = useState<string | null>(null);

  const muatTopik = useCallback(
    async (tetapDiIndeks?: number) => {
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

        const idxTujuan =
          typeof tetapDiIndeks === "number"
            ? Math.min(tetapDiIndeks, json.operasiInti.length - 1)
            : json.indeksOperasiAktif;
        setIndeksTampil(idxTujuan);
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

  const pilihLangkahOperasi = (idx: number) => {
    if (!data) return;
    // Izinkan membuka operasi yang sudah selesai atau operasi aktif saat ini
    if (idx > data.indeksOperasiAktif && !data.semuaOperasiTuntas) return;
    setIndeksTampil(idx);
    setJawaban(data.operasiInti[idx]?.progres.jawabanTersimpan || {});
    setHasilCek(null);
    setPetunjukTerbuka({});
    setGalatKirim(null);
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
      // Segarkan data progres dari server sambil tetap melihat umpan balik di operasi ini
      await muatTopik(indeksTampil);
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
            Menyiapkan alur materi dan visualisasi interaktif...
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

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
      persenProgres={data.topik.persenTuntas}
      ringkasProgresTeks={`${data.topik.jumlahOpSelesai}/${data.topik.totalOperasi} operasi inti selesai`}
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul={data.topik.nama}
          subjudul={`${data.topik.kelompokNama} · Selesaikan ${data.topik.totalOperasi} operasi inti secara berurutan, lalu tuntaskan Uji Akhir 6 Tahapan.`}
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

        {/* Stepper Jalur Linear Topik (Tanpa Menu Level & Tanpa Matriks Operasi) */}
        <UbinBento>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="tg-caps">Alur Belajar Topik Ini</span>
              <p className="mt-0.5 text-xs text-[var(--tg-ink-2)]">
                {data.topik.pengantarMateri}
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
            className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5"
            role="list"
            aria-label="Langkah belajar berurutan"
          >
            {data.operasiInti.map((op, idx) => {
              const sedangDibuka = idx === indeksTampil;
              const terbuka = idx <= data.indeksOperasiAktif || data.semuaOperasiTuntas;
              return (
                <button
                  key={op.kode}
                  type="button"
                  role="listitem"
                  disabled={!terbuka}
                  onClick={() => pilihLangkahOperasi(idx)}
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
                          ? "Sedang dipelajari"
                          : terbuka
                            ? "Siap dipelajari"
                            : "Selesaikan langkah sebelumnya"}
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
                    Terbuka setelah {data.topik.totalOperasi} operasi tuntas
                  </p>
                </div>
              </div>
            )}
          </div>
        </UbinBento>

        {/* Konten Operasi Inti Aktif: 2 Kolom Bento (Materi & Visual kiri, Grinding kanan) */}
        {opAktif && (
          <div className="tg-bento">
            {/* Kolom Kiri: Konsep + Visualisasi + Kode Referensi */}
            <div className="col-span-12 space-y-4 lg:col-span-7">
              <UbinBento
                judul={`Operasi ${opAktif.urutan} dari ${data.topik.totalOperasi} · ${opAktif.nama}`}
                aksi={
                  <KepingStatus nada={opAktif.progres.selesai ? "good" : "primary"}>
                    {opAktif.progres.selesai
                      ? `Tuntas (${opAktif.progres.skor ?? 100}%)`
                      : "Aktif Dipelajari"}
                  </KepingStatus>
                }
              >
                <p className="text-sm leading-relaxed text-[var(--tg-ink)]">
                  <TeksKode teks={opAktif.penjelasanKonsep} />
                </p>

                <div className="tg-inset space-y-1.5 p-4">
                  <span className="tg-caps">Poin Penting yang Wajib Diingat</span>
                  <ul className="mt-1 space-y-1.5 text-xs leading-relaxed text-[var(--tg-ink-2)]">
                    {opAktif.poinPenting.map((poin, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] font-mono text-[10px] font-bold text-[var(--tg-on-primary)]">
                          {i + 1}
                        </span>
                        <span>
                          <TeksKode teks={poin} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pemutar Visualisasi Interaktif */}
                <PemutarVisualTerpadu
                  frames={opAktif.bingkaiVisual}
                  judul={`SIMULASI ${opAktif.nama.toUpperCase()}`}
                />

                {/* Contoh Kode Java bergaya VS Code */}
                <div className="space-y-2 pt-1">
                  <h3 className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                    Contoh Implementasi Java
                  </h3>
                  <BlokKodeVSCode
                    kode={opAktif.contohKodeJava}
                    namaBerkas={namaBerkas}
                    bahasa="java"
                  />
                </div>
              </UbinBento>

              {/* Kerangka Kelas Referensi */}
              <UbinBento judul={`Kerangka Kelas · ${data.topik.nama}`}>
                <BlokKodeVSCode
                  kode={data.topik.kerangkaKelasJava}
                  namaBerkas={`Kerangka${namaBerkas}`}
                  bahasa="java"
                  rapikanOtomatis
                />
              </UbinBento>
            </div>

            {/* Kolom Kanan: Latihan Grinding Operasi */}
            <div className="col-span-12 space-y-4 lg:col-span-5">
              <UbinBento
                nada="butter"
                judul="Latihan Grinding Operasi Ini"
                aksi={
                  <KepingStatus nada="ink">
                    {opAktif.soalGrinding.length} Soal Cek
                  </KepingStatus>
                }
              >
                <p className="text-xs font-medium leading-relaxed text-[#2D443C]">
                  Jawab seluruh pertanyaan singkat di bawah ini dengan tepat
                  untuk menuntaskan operasi{" "}
                  <strong className="font-extrabold text-[#12241E]">
                    {opAktif.nama}
                  </strong>{" "}
                  dan membuka langkah berikutnya.
                </p>

                <div className="space-y-3">
                  {opAktif.soalGrinding.map((soal, idxSoal) => {
                    const hasilSoal = hasilCek?.hasilPerSoal.find(
                      (h) => h.id === soal.id,
                    );
                    return (
                      <div
                        key={soal.id}
                        className="space-y-2.5 rounded-[20px] bg-white/90 p-4 text-[#12241E]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-full bg-[#12241E] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F5F1E8]">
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
                            className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-1 text-[11px] font-bold text-[#2D443C] hover:bg-black/10"
                          >
                            <Lightbulb className="h-3 w-3" aria-hidden="true" />
                            <span>Petunjuk</span>
                          </button>
                        </div>

                        <p className="text-xs font-bold leading-relaxed text-[#12241E]">
                          <TeksKode teks={soal.pertanyaan} />
                        </p>

                        {petunjukTerbuka[soal.id] && (
                          <div className="rounded-[12px] bg-[#FFF4C2] px-3 py-2 text-[11px] font-semibold text-[#12241E]">
                            Petunjuk: <TeksKode teks={soal.petunjuk} />
                          </div>
                        )}

                        <div className="space-y-1.5" role="radiogroup" aria-label={soal.pertanyaan}>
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
                                className={`flex min-h-[42px] w-full items-start gap-2.5 rounded-[14px] px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                                  dipilih
                                    ? "bg-[#12241E] text-[#F5F1E8]"
                                    : "bg-black/[0.05] text-[#12241E] hover:bg-black/[0.1]"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-extrabold uppercase ${
                                    dipilih
                                      ? "bg-[#F6D75E] text-[#12241E]"
                                      : "bg-white text-[#12241E]"
                                  }`}
                                >
                                  {op.id}
                                </span>
                                <span className="leading-snug">
                                  <TeksKode teks={op.teks} />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {hasilSoal && (
                          <div
                            className={`flex items-start gap-2 rounded-[14px] px-3 py-2.5 text-xs font-bold ${
                              hasilSoal.benar
                                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
                            }`}
                          >
                            {hasilSoal.benar ? (
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="mt-0.5 h-4 w-4 shrink-0"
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
                    className="flex items-start gap-2 rounded-[16px] bg-[var(--tg-bad)] px-3.5 py-2.5 text-xs font-bold text-[var(--tg-on-accent)]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{galatKirim}</span>
                  </div>
                )}

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={kirimJawabanGrinding}
                    disabled={sedangKirim}
                    className="tg-btn tg-btn--ink w-full"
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

                  {opAktif.progres.selesai && (
                    <div className="rounded-[18px] bg-white/90 p-3.5 text-[#12241E]">
                      <p className="text-xs font-extrabold">
                        Operasi {opAktif.nama} tuntas!
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {adaOperasiBerikut ? (
                          <button
                            type="button"
                            onClick={() => pilihLangkahOperasi(indeksTampil + 1)}
                            className="tg-btn tg-btn--primary tg-btn--sm w-full"
                          >
                            <span>
                              Lanjut ke {data.operasiInti[indeksTampil + 1]?.nama}
                            </span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ) : (
                          <Link
                            href={`/uji-akhir/${data.topik.kode}`}
                            className="tg-btn tg-btn--primary tg-btn--sm w-full"
                          >
                            <Play className="h-4 w-4" aria-hidden="true" />
                            <span>Mulai Uji Akhir 6 Tahapan</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </UbinBento>

              {/* Kartu Ringkasan Uji Akhir Topik */}
              <UbinBento
                nada="mint"
                judul="Tahap Akhir: Uji Pemecahan Masalah (6 Tahapan)"
              >
                <p className="text-xs font-semibold leading-relaxed text-[#12241E]">
                  {data.ujiAkhir.judulTantangan}
                </p>
                <p className="text-xs leading-relaxed text-[#2D443C]">
                  {data.ujiAkhir.narasiKasus}
                </p>
                {data.ujiAkhir.terbuka ? (
                  <Link
                    href={`/uji-akhir/${data.topik.kode}`}
                    className="tg-btn tg-btn--ink w-full"
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {data.ujiAkhir.lulus
                        ? `Lihat / Ulangi Uji Akhir (Nilai ${data.ujiAkhir.skor ?? 100})`
                        : "Kerjakan Uji Akhir 6 Tahapan"}
                    </span>
                  </Link>
                ) : (
                  <p className="rounded-[14px] bg-black/10 px-3.5 py-2.5 text-xs font-bold text-[#12241E]">
                    Selesaikan {data.topik.totalOperasi - data.topik.jumlahOpSelesai}{" "}
                    operasi inti lagi untuk membuka Uji Akhir 6 Tahapan.
                  </p>
                )}
              </UbinBento>
            </div>
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
