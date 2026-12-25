"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import {
  PemutarVisualTerpadu,
  VisualStrukturTerpadu,
} from "@/components/visual/VisualStrukturTerpadu";
import { BlokKodeVSCode } from "@/components/kode/TampilanKodeVSCode";
import { TeksKode } from "@/components/kode/TeksKode";
import type {
  BingkaiVisualTerpadu,
  KeadaanVisualTerpadu,
} from "@/lib/konten/jalur-topik-tipe";
import type { HasilEksekusiUjiAkhir } from "@/lib/pelaksana-java/pelaksana-uji-topik";
import type { HasilRaporKomponen } from "@/lib/asesmen/mesin-asesmen";

interface SoalPgPublik {
  id: string;
  indikator: {
    id: string;
    komponen: string;
    namaKomponen: string;
    namaAspek: string;
    teks: string;
  };
  pertanyaan: string;
  petunjuk: string;
  opsi: { id: string; teks: string }[];
}

interface SoalBarisPublik {
  id: string;
  indikator: { id: string; teks: string };
  pertanyaan: string;
  kodeBaris: string[];
  petunjuk: string;
}

interface DataUjiAkhirKlien {
  topik: { kode: string; nama: string; kelompokNama: string };
  semuaGrindingSelesai: boolean;
  ujiAkhir: {
    judulTantangan: string;
    konteksKasus: string;
    narasiKasus: string;
    ringkasanKonsep: string;
    bingkaiVisual: BingkaiVisualTerpadu[];
    keadaanAwal: KeadaanVisualTerpadu;
    keadaanAkhir: KeadaanVisualTerpadu;
    soalTahap1: SoalPgPublik;
    soalTahap2: SoalPgPublik;
    soalTahap3I1: SoalPgPublik;
    soalTahap3I2: SoalPgPublik;
    tahap4: {
      jumlahTarget: number;
      bank: { id: string; teks: string }[];
      petunjuk: string;
      selesai: boolean;
    };
    tahap5: {
      jumlahTarget: number;
      bank: { id: string; teks: string }[];
      petunjuk: string;
      selesai: boolean;
      soalEvaluasi: SoalPgPublik;
    };
    tahap6: {
      soalVariabel: SoalPgPublik;
      namaBerkasJava: string;
      kelasPendukung: { nama: string; isi: string }[];
      modeKode: "isian" | "editor";
      templateKodeJava: string;
      petunjukIsian: Record<string, string>;
      lulusKode: boolean;
      isianTerakhir: Record<string, string>;
      soalI8: SoalPgPublik;
      soalI9: SoalBarisPublik;
      soalI10: SoalBarisPublik;
    };
  };
  state: {
    tahapanSekarang: number;
    selesaiPenuh: boolean;
    butir: Record<
      string,
      { selesai: boolean; percobaan: number; skor: number; dipilih?: string | number }
    >;
    skorK1: number | null;
    skorK2: number | null;
    skorAkhir: number | null;
    durasiDetik: number | null;
    rapor: HasilRaporKomponen;
  };
  topikBerikut: { kode: string; nama: string } | null;
}

const NAMA_TAHAP = [
  { nomor: 1, label: "Konsep" },
  { nomor: 2, label: "Visualisasi" },
  { nomor: 3, label: "Studi Kasus" },
  { nomor: 4, label: "Identifikasi" },
  { nomor: 5, label: "Pseudocode" },
  { nomor: 6, label: "Kode Java" },
];

export default function HalamanUjiAkhirEnamTahapan({
  params,
}: {
  params: Promise<{ kode: string }>;
}) {
  const { kode } = use(params);

  const [data, setData] = useState<DataUjiAkhirKlien | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  const [tahapAktif, setTahapAktif] = useState(1);
  const [pilihanPg, setPilihanPg] = useState<Record<string, string>>({});
  const [pilihanBaris, setPilihanBaris] = useState<Record<string, number>>({});
  const [umpanBalikButir, setUmpanBalikButir] = useState<
    Record<string, { benar: boolean; pesan: string; indikator?: string }>
  >({});
  const [petunjukTerbuka, setPetunjukTerbuka] = useState<Record<string, boolean>>({});

  const [urutanT4, setUrutanT4] = useState<string[]>([]);
  const [feedbackT4, setFeedbackT4] = useState<{ benar: boolean; pesan: string } | null>(null);
  const [urutanT5, setUrutanT5] = useState<string[]>([]);
  const [feedbackT5, setFeedbackT5] = useState<{ benar: boolean; pesan: string } | null>(null);

  const [isianKode, setIsianKode] = useState<Record<string, string>>({});
  const [hasilJava, setHasilJava] = useState<HasilEksekusiUjiAkhir | null>(null);

  const [sedangProses, setSedangProses] = useState(false);
  const [pesanAksi, setPesanAksi] = useState<string | null>(null);

  const muatData = useCallback(async () => {
    try {
      const [resUji, resSaya] = await Promise.all([
        fetch(`/api/uji-akhir/${kode}`),
        fetch("/api/auth/saya"),
      ]);
      if (!resUji.ok) {
        setGalat("Halaman Uji Akhir tidak ditemukan.");
        return;
      }
      const json: DataUjiAkhirKlien = await resUji.json();
      setData(json);
      setTahapAktif(json.state.tahapanSekarang);
      setIsianKode(json.ujiAkhir.tahap6.isianTerakhir || {});

      if (resSaya.ok) {
        const jSaya = await resSaya.json();
        setNamaUser(jSaya.user?.nama || "Pelajar");
        setSubLabel(jSaya.user?.nim || jSaya.user?.username || "");
      }
    } catch {
      setGalat("Koneksi terputus saat membuka Uji Akhir.");
    } finally {
      setMemuat(false);
    }
  }, [kode]);

  useEffect(() => {
    setMemuat(true);
    void muatData();
  }, [muatData]);

  const kirimButir = async (butirId: string, nilaiJawaban: string | number) => {
    setSedangProses(true);
    setPesanAksi(null);
    try {
      const res = await fetch(`/api/uji-akhir/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aksi: "jawab_butir",
          butirId,
          jawaban: nilaiJawaban,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanAksi(json.galat?.pesan || "Gagal memeriksa jawaban.");
        return;
      }
      setUmpanBalikButir((prev) => ({
        ...prev,
        [butirId]: {
          benar: json.benar,
          pesan: json.penjelasan,
          indikator: json.indikatorLabel,
        },
      }));
      setData((prev) => (prev ? { ...prev, state: json.state } : prev));
    } finally {
      setSedangProses(false);
    }
  };

  const kirimSusun = async (tahap: 4 | 5) => {
    const urutan = tahap === 4 ? urutanT4 : urutanT5;
    if (urutan.length === 0) {
      setPesanAksi("Pilih dan susun kartu langkah terlebih dulu.");
      return;
    }
    setSedangProses(true);
    setPesanAksi(null);
    try {
      const res = await fetch(`/api/uji-akhir/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aksi: "periksa_susun", tahap, urutan }),
      });
      const json = await res.json();
      if (tahap === 4) {
        setFeedbackT4({ benar: json.benar, pesan: json.pesan });
        if (json.benar) {
          setData((prev) =>
            prev
              ? {
                  ...prev,
                  state: json.state,
                  ujiAkhir: {
                    ...prev.ujiAkhir,
                    tahap4: { ...prev.ujiAkhir.tahap4, selesai: true },
                  },
                }
              : prev,
          );
        }
      } else {
        setFeedbackT5({ benar: json.benar, pesan: json.pesan });
        if (json.benar) {
          setData((prev) =>
            prev
              ? {
                  ...prev,
                  state: json.state,
                  ujiAkhir: {
                    ...prev.ujiAkhir,
                    tahap5: { ...prev.ujiAkhir.tahap5, selesai: true },
                  },
                }
              : prev,
          );
        }
      }
    } finally {
      setSedangProses(false);
    }
  };

  const jalankanKode = async () => {
    setSedangProses(true);
    setPesanAksi(null);
    try {
      const res = await fetch(`/api/uji-akhir/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aksi: "jalankan_kode", isian: isianKode }),
      });
      const json = await res.json();
      setHasilJava(json.hasil);
      setData((prev) =>
        prev
          ? {
              ...prev,
              state: json.state,
              ujiAkhir: {
                ...prev.ujiAkhir,
                tahap6: {
                  ...prev.ujiAkhir.tahap6,
                  lulusKode: prev.ujiAkhir.tahap6.lulusKode || Boolean(json.hasil?.lulus),
                },
              },
            }
          : prev,
      );
    } finally {
      setSedangProses(false);
    }
  };

  const lanjutTahap = async () => {
    setSedangProses(true);
    setPesanAksi(null);
    try {
      const res = await fetch(`/api/uji-akhir/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aksi: "lanjut_tahap", tahap: tahapAktif }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanAksi(json.galat?.pesan || "Selesaikan dulu tahap ini sebelum lanjut.");
        return;
      }
      setData((prev) => (prev ? { ...prev, state: json.state } : prev));
      if (json.tahapanSekarang) {
        setTahapAktif(json.tahapanSekarang);
      }
    } finally {
      setSedangProses(false);
    }
  };

  const ulangiUjiAkhir = async () => {
    setSedangProses(true);
    try {
      const res = await fetch(`/api/uji-akhir/${kode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aksi: "ulang_uji" }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setData(json.data);
        setTahapAktif(1);
        setPilihanPg({});
        setPilihanBaris({});
        setUmpanBalikButir({});
        setUrutanT4([]);
        setUrutanT5([]);
        setFeedbackT4(null);
        setFeedbackT5(null);
        setIsianKode({});
        setHasilJava(null);
        setPesanAksi(null);
      }
    } finally {
      setSedangProses(false);
    }
  };

  if (memuat) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <UbinBento className="flex min-h-[60vh] flex-col items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-2)]">
            Menyiapkan Uji Akhir 6 Tahapan...
          </p>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <UbinBento>
          <h1 className="font-display text-xl font-extrabold text-[var(--tg-ink)]">
            Uji Akhir tidak dapat dibuka
          </h1>
          <p className="text-sm text-[var(--tg-ink-2)]">{galat}</p>
          <Link href="/materi" className="tg-btn tg-btn--primary mt-3 w-fit">
            Kembali ke Daftar Materi
          </Link>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const ua = data.ujiAkhir;

  const renderKartuSoalPg = (soal: SoalPgPublik) => {
    const status = data.state.butir[soal.id];
    const terpilih = pilihanPg[soal.id] ?? (status?.dipilih ? String(status.dipilih) : "");
    const fb = umpanBalikButir[soal.id];

    return (
      <div key={soal.id} className="tg-inset space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <KepingStatus nada={status?.selesai ? "good" : "primary"}>
            {soal.indikator.id} · {soal.indikator.teks}
          </KepingStatus>
          <button
            type="button"
            onClick={() =>
              setPetunjukTerbuka((p) => ({ ...p, [soal.id]: !p[soal.id] }))
            }
            className="inline-flex items-center gap-1 rounded-full bg-[var(--tg-surface)] px-3 py-1 text-xs font-bold text-[var(--tg-ink-2)] hover:text-[var(--tg-ink)]"
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Petunjuk</span>
          </button>
        </div>

        <p className="text-sm font-bold leading-relaxed text-[var(--tg-ink)]">
          <TeksKode teks={soal.pertanyaan} />
        </p>

        {petunjukTerbuka[soal.id] && (
          <div className="rounded-[14px] bg-[#FFF4C2] px-3.5 py-2.5 text-xs font-semibold text-[#12241E]">
            Petunjuk: <TeksKode teks={soal.petunjuk} />
          </div>
        )}

        <div className="space-y-2" role="radiogroup" aria-label={soal.pertanyaan}>
          {soal.opsi.map((op) => {
            const aktif = terpilih === op.id;
            return (
              <button
                key={op.id}
                type="button"
                role="radio"
                aria-checked={aktif}
                onClick={() => setPilihanPg((p) => ({ ...p, [soal.id]: op.id }))}
                className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-[14px] px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  aktif
                    ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                    : "bg-[var(--tg-surface)] text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-extrabold uppercase ${
                    aktif
                      ? "bg-[#F6D75E] text-[#12241E]"
                      : "bg-[var(--tg-inset)] text-[var(--tg-ink)]"
                  }`}
                >
                  {op.id}
                </span>
                <span>
                  <TeksKode teks={op.teks} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!terpilih || sedangProses}
            onClick={() => void kirimButir(soal.id, terpilih)}
            className="tg-btn tg-btn--primary tg-btn--sm disabled:opacity-50"
          >
            {status?.selesai ? "Sudah Benar ✓" : "Periksa Jawaban"}
          </button>
        </div>

        {fb && (
          <div
            className={`flex items-start gap-2 rounded-[14px] px-3.5 py-2.5 text-xs font-bold ${
              fb.benar
                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
            }`}
          >
            {fb.benar ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <div className="space-y-0.5">
              {fb.indikator && <p className="text-[11px] opacity-85">{fb.indikator}</p>}
              <p>
                <TeksKode teks={fb.pesan} />
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSoalBaris = (soal: SoalBarisPublik) => {
    const status = data.state.butir[soal.id];
    const dipilih = pilihanBaris[soal.id] ?? (status?.dipilih ? Number(status.dipilih) : 0);
    const fb = umpanBalikButir[soal.id];

    return (
      <div key={soal.id} className="tg-inset space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <KepingStatus nada={status?.selesai ? "good" : "warn"}>
            {soal.indikator.id} · {soal.indikator.teks}
          </KepingStatus>
          <button
            type="button"
            onClick={() =>
              setPetunjukTerbuka((p) => ({ ...p, [soal.id]: !p[soal.id] }))
            }
            className="inline-flex items-center gap-1 rounded-full bg-[var(--tg-surface)] px-3 py-1 text-xs font-bold text-[var(--tg-ink-2)]"
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Petunjuk</span>
          </button>
        </div>

        <p className="text-sm font-bold text-[var(--tg-ink)]">{soal.pertanyaan}</p>

        {petunjukTerbuka[soal.id] && (
          <div className="rounded-[14px] bg-[#FFF4C2] px-3.5 py-2.5 text-xs font-semibold text-[#12241E]">
            Petunjuk: {soal.petunjuk}
          </div>
        )}

        <div className="overflow-hidden rounded-[16px] bg-[#1E1E1E] p-3 font-mono text-xs text-[#D4D4D4]">
          {soal.kodeBaris.map((baris, idx) => {
            const no = idx + 1;
            const aktif = dipilih === no;
            return (
              <button
                key={no}
                type="button"
                onClick={() => setPilihanBaris((p) => ({ ...p, [soal.id]: no }))}
                className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                  aktif
                    ? "bg-[#F6D75E] font-bold text-[#12241E]"
                    : "hover:bg-white/10"
                }`}
              >
                <span className="w-6 shrink-0 text-right opacity-65">{no}</span>
                <span className="whitespace-pre">{baris}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!dipilih || sedangProses}
          onClick={() => void kirimButir(soal.id, dipilih)}
          className="tg-btn tg-btn--primary tg-btn--sm disabled:opacity-50"
        >
          {status?.selesai ? "Baris Ditemukan ✓" : `Periksa Baris ${dipilih || "..."}`}
        </button>

        {fb && (
          <div
            className={`flex items-start gap-2 rounded-[14px] px-3.5 py-2.5 text-xs font-bold ${
              fb.benar
                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
            }`}
          >
            {fb.benar ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{fb.pesan}</span>
          </div>
        )}
      </div>
    );
  };

  const renderPanelSusun = (
    tahap: 4 | 5,
    bank: { id: string; teks: string }[],
    jumlahTarget: number,
    petunjuk: string,
    selesai: boolean,
    urutan: string[],
    setUrutan: React.Dispatch<React.SetStateAction<string[]>>,
    feedback: { benar: boolean; pesan: string } | null,
  ) => {
    const petaKartu = new Map(bank.map((k) => [k.id, k.teks]));
    const tersedia = bank.filter((k) => !urutan.includes(k.id));

    const pindah = (idx: number, arah: -1 | 1) => {
      const target = idx + arah;
      if (target < 0 || target >= urutan.length) return;
      const baru = [...urutan];
      const tmp = baru[idx];
      baru[idx] = baru[target];
      baru[target] = tmp;
      setUrutan(baru);
    };

    return (
      <div className="space-y-4">
        <div className="rounded-[16px] bg-[#FFF4C2] px-4 py-3 text-xs font-semibold text-[#12241E]">
          Susun tepat <strong>{jumlahTarget}</strong> langkah yang benar dari bank
          kartu di bawah (abaikan kartu pengecoh). Petunjuk: {petunjuk}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Bank Kartu */}
          <div className="tg-inset space-y-2 p-4">
            <span className="tg-caps">Bank Kartu Tersedia</span>
            {tersedia.length === 0 ? (
              <p className="text-xs text-[var(--tg-ink-3)]">
                Semua kartu sudah dipindahkan ke area urutan.
              </p>
            ) : (
              <div className="space-y-2">
                {tersedia.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setUrutan((u) => [...u, k.id])}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--tg-ink)] hover:bg-[var(--tg-surface-2)]"
                  >
                    <span className={tahap === 5 ? "font-mono" : ""}>
                      <TeksKode teks={k.teks} />
                    </span>
                    <span className="shrink-0 rounded-full bg-[var(--tg-primary)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--tg-on-primary)]">
                      + Pilih
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Area Susunan */}
          <div className="tg-inset space-y-2 p-4">
            <div className="flex items-center justify-between">
              <span className="tg-caps">
                Urutan Jawabanmu ({urutan.length}/{jumlahTarget})
              </span>
              {urutan.length > 0 && (
                <button
                  type="button"
                  onClick={() => setUrutan([])}
                  className="text-xs font-bold text-[var(--tg-ink-3)] hover:text-[var(--tg-ink)]"
                >
                  Kosongkan
                </button>
              )}
            </div>

            {urutan.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-[var(--tg-line)] p-6 text-center text-xs text-[var(--tg-ink-3)]">
                Klik kartu di sebelah kiri untuk mulai menyusun langkah secara
                berurutan.
              </div>
            ) : (
              <div className="space-y-2">
                {urutan.map((idKartu, idx) => (
                  <div
                    key={idKartu}
                    className="flex items-center justify-between gap-2 rounded-[14px] bg-[var(--tg-surface)] px-3 py-2.5 text-xs font-semibold text-[var(--tg-ink)]"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--tg-ink-fixed)] font-mono text-[10px] font-bold text-[#F5F1E8]">
                      {idx + 1}
                    </span>
                    <span className={`flex-1 ${tahap === 5 ? "font-mono" : ""}`}>
                      <TeksKode teks={petaKartu.get(idKartu) || ""} />
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label="Naikkan urutan"
                        disabled={idx === 0}
                        onClick={() => pindah(idx, -1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tg-inset)] disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Turunkan urutan"
                        disabled={idx === urutan.length - 1}
                        onClick={() => pindah(idx, 1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tg-inset)] disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Hapus kartu dari urutan"
                        onClick={() =>
                          setUrutan((u) => u.filter((x) => x !== idKartu))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tg-inset)] text-[var(--tg-bad-text)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={sedangProses || urutan.length === 0}
            onClick={() => void kirimSusun(tahap)}
            className="tg-btn tg-btn--primary tg-btn--sm disabled:opacity-50"
          >
            {selesai ? "Susunan Benar ✓" : "Periksa Susunan"}
          </button>
        </div>

        {feedback && (
          <div
            className={`flex items-start gap-2 rounded-[14px] px-3.5 py-2.5 text-xs font-bold ${
              feedback.benar
                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
            }`}
          >
            {feedback.benar ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.pesan}</span>
          </div>
        )}
      </div>
    );
  };

  // Halaman Ringkasan Akhir ketika 6 tahapan sudah selesai penuh
  if (data.state.selesaiPenuh) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="space-y-4">
          <KepalaHalaman
            judul={`Uji Akhir Tuntas · ${data.topik.nama}`}
            subjudul={`${data.topik.kelompokNama} · Seluruh 6 tahapan dan 10 indikator keterampilan pemecahan masalah telah dinilai otomatis.`}
            aksi={
              <Link href={`/topik/${data.topik.kode}`} className="tg-btn tg-btn--surface tg-btn--sm">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kembali ke Topik</span>
              </Link>
            }
          />

          <div className="tg-bento">
            <UbinBento nada="butter" className="col-span-12 lg:col-span-4">
              <span className="tg-caps">Nilai Akhir Topik</span>
              <p className="tg-num text-6xl text-[#12241E]">
                {data.state.skorAkhir ?? 100}
              </p>
              <p className="text-xs font-semibold text-[#2D443C]">
                Tersimpan otomatis di rapor dan rekap pengelola.
              </p>
            </UbinBento>

            <UbinBento className="col-span-12 sm:col-span-6 lg:col-span-4">
              <span className="tg-caps">Komponen 1 · Analisis &amp; Algoritma</span>
              <p className="tg-num text-5xl text-[var(--tg-ink)]">
                {data.state.skorK1 ?? "-"}
              </p>
              <p className="text-xs text-[var(--tg-ink-2)]">
                Mencakup indikator I1 sampai I5 (Konsep, Visualisasi, Studi Kasus, Identifikasi, Pseudocode).
              </p>
            </UbinBento>

            <UbinBento nada="mint" className="col-span-12 sm:col-span-6 lg:col-span-4">
              <span className="tg-caps">Komponen 2 · Implementasi &amp; Debugging</span>
              <p className="tg-num text-5xl text-[#12241E]">
                {data.state.skorK2 ?? "-"}
              </p>
              <p className="text-xs font-semibold text-[#2D443C]">
                Mencakup indikator I6 sampai I10 (Variabel, Kode Java, Trace Output, Sintaks, Logika).
              </p>
            </UbinBento>
          </div>

          <UbinBento judul="Rincian Capaian 10 Indikator Topik Ini">
            <p className="text-sm text-[var(--tg-ink-2)]">{data.state.rapor.catatan}</p>
            <div className="grid gap-3 md:grid-cols-2">
              {data.state.rapor.komponen.map((komp) => (
                <div key={komp.id} className="tg-inset space-y-2 p-4">
                  <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                    {komp.id} · {komp.nama}
                  </p>
                  {komp.aspek.flatMap((a) => a.indikator).map((ind) => (
                    <div
                      key={ind.id}
                      className="flex items-center justify-between gap-2 rounded-[12px] bg-[var(--tg-surface)] px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[var(--tg-ink)]">
                        <strong className="font-mono">{ind.id}</strong> · {ind.teks}
                      </span>
                      <span className="shrink-0 font-mono font-extrabold text-[var(--tg-ink)]">
                        {ind.skor !== null ? `${ind.skor}/100` : "-"}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {data.topikBerikut && (
                <Link
                  href={`/topik/${data.topikBerikut.kode}`}
                  className="tg-btn tg-btn--primary"
                >
                  <span>Lanjut ke {data.topikBerikut.nama}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              <Link href="/progres" className="tg-btn tg-btn--accent">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Rapor Lengkap</span>
              </Link>
              <button
                type="button"
                onClick={ulangiUjiAkhir}
                disabled={sedangProses}
                className="tg-btn tg-btn--soft"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Ulangi Uji Akhir</span>
              </button>
            </div>
          </UbinBento>
        </div>
      </KerangkaAplikasi>
    );
  }

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        <KepalaHalaman
          judul={ua.judulTantangan}
          subjudul={`${data.topik.nama} · ${ua.konteksKasus} · Selesaikan seluruh 6 tahapan secara berurutan.`}
          aksi={
            <Link
              href={`/topik/${data.topik.kode}`}
              className="tg-btn tg-btn--surface tg-btn--sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kembali ke Materi</span>
            </Link>
          }
        />

        {/* Stepper 6 Tahapan */}
        <UbinBento>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="tg-caps">Tahap {tahapAktif} dari 6</span>
            <div className="flex flex-wrap gap-1.5">
              <KepingStatus nada="primary">
                K1 Analisis: {data.state.skorK1 ?? "-"}
              </KepingStatus>
              <KepingStatus nada="good">
                K2 Implementasi: {data.state.skorK2 ?? "-"}
              </KepingStatus>
            </div>
          </div>

          <JalurProgres
            persen={Math.round((tahapAktif / 6) * 100)}
            tipis
            label={`Tahap ${tahapAktif} dari 6`}
          />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {NAMA_TAHAP.map((t) => {
              const bisaBuka = t.nomor <= data.state.tahapanSekarang;
              const aktif = t.nomor === tahapAktif;
              const lewat = t.nomor < data.state.tahapanSekarang;
              return (
                <button
                  key={t.nomor}
                  type="button"
                  disabled={!bisaBuka}
                  onClick={() => setTahapAktif(t.nomor)}
                  className={`flex items-center gap-2 rounded-[14px] px-3 py-2.5 text-left text-xs font-bold transition-colors ${
                    aktif
                      ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                      : lewat
                        ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                        : "cursor-not-allowed bg-[var(--tg-inset)] text-[var(--tg-ink-3)] opacity-60"
                  }`}
                >
                  <span className="font-mono">{t.nomor}.</span>
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </div>
        </UbinBento>

        {/* Konten Tahap Aktif */}
        <UbinBento
          judul={`Tahap ${tahapAktif} · ${NAMA_TAHAP[tahapAktif - 1]?.label}`}
        >
          {tahapAktif === 1 && (
            <div className="space-y-4">
              <div className="rounded-[18px] bg-[var(--tg-surface-2)] p-4 text-sm leading-relaxed text-[var(--tg-ink)]">
                <TeksKode teks={ua.ringkasanKonsep} />
              </div>
              {renderKartuSoalPg(ua.soalTahap1)}
            </div>
          )}

          {tahapAktif === 2 && (
            <div className="space-y-4">
              <PemutarVisualTerpadu
                frames={ua.bingkaiVisual}
                judul={`VISUALISASI ${data.topik.nama.toUpperCase()}`}
              />
              {renderKartuSoalPg(ua.soalTahap2)}
            </div>
          )}

          {tahapAktif === 3 && (
            <div className="space-y-4">
              <div className="rounded-[18px] bg-[var(--tg-surface-2)] p-4">
                <p className="tg-caps">{ua.konteksKasus}</p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-[var(--tg-ink)]">
                  <TeksKode teks={ua.narasiKasus} />
                </p>
              </div>
              <div className="grid gap-3 lg:grid-cols-2">
                <VisualStrukturTerpadu
                  state={ua.keadaanAwal}
                  judul="KEADAAN AWAL (INPUT)"
                  kompak
                />
                <VisualStrukturTerpadu
                  state={ua.keadaanAkhir}
                  judul="TARGET AKHIR (OUTPUT)"
                  kompak
                />
              </div>
              {renderKartuSoalPg(ua.soalTahap3I1)}
              {renderKartuSoalPg(ua.soalTahap3I2)}
            </div>
          )}

          {tahapAktif === 4 &&
            renderPanelSusun(
              4,
              ua.tahap4.bank,
              ua.tahap4.jumlahTarget,
              ua.tahap4.petunjuk,
              ua.tahap4.selesai,
              urutanT4,
              setUrutanT4,
              feedbackT4,
            )}

          {tahapAktif === 5 && (
            <div className="space-y-5">
              {renderPanelSusun(
                5,
                ua.tahap5.bank,
                ua.tahap5.jumlahTarget,
                ua.tahap5.petunjuk,
                ua.tahap5.selesai,
                urutanT5,
                setUrutanT5,
                feedbackT5,
              )}
              {renderKartuSoalPg(ua.tahap5.soalEvaluasi)}
            </div>
          )}

          {tahapAktif === 6 && (
            <div className="space-y-5">
              {/* 6a. Cek Variabel & Tipe Data (I6) */}
              {renderKartuSoalPg(ua.tahap6.soalVariabel)}

              {/* 6b. Lengkapi & Jalankan Kode Java Nyata (I7) */}
              <div className="tg-inset space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <KepingStatus nada={ua.tahap6.lulusKode ? "good" : "primary"}>
                    I7 · Lengkapi &amp; Jalankan Kode Java ({ua.tahap6.namaBerkasJava})
                  </KepingStatus>
                </div>

                {ua.tahap6.kelasPendukung.map((k) => (
                  <BlokKodeVSCode
                    key={k.nama}
                    kode={k.isi}
                    namaBerkas={k.nama}
                    bahasa="java"
                  />
                ))}

                {/* Template Kode dengan Isian Interaktif */}
                <div className="overflow-x-auto rounded-[18px] bg-[#1E1E1E] p-4 font-mono text-xs leading-7 text-[#D4D4D4]">
                  {ua.tahap6.templateKodeJava.split("\n").map((baris, idx) => {
                    const potongan = baris.split(/(\{\{b:\d+\}\})/g);
                    return (
                      <div key={idx} className="flex items-center gap-3">
                        <span className="w-6 shrink-0 select-none text-right text-[#6A737D]">
                          {idx + 1}
                        </span>
                        <div className="whitespace-pre">
                          {potongan.map((bagian, j) => {
                            const cocok = bagian.match(/^\{\{b:(\d+)\}\}$/);
                            if (!cocok) return <span key={j}>{bagian}</span>;
                            const nomor = cocok[1];
                            return (
                              <input
                                key={j}
                                type="text"
                                aria-label={`Isian kode nomor ${nomor}: ${ua.tahap6.petunjukIsian[nomor] || ""}`}
                                value={isianKode[nomor] || ""}
                                onChange={(e) =>
                                  setIsianKode((prev) => ({
                                    ...prev,
                                    [nomor]: e.target.value,
                                  }))
                                }
                                placeholder={`isian #${nomor}`}
                                className="mx-1 inline-block w-44 rounded-md border border-[#F6D75E] bg-[#2B2B2B] px-2 py-0.5 font-mono text-xs font-bold text-[#F6D75E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F6D75E]"
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Petunjuk setiap slot isian */}
                <div className="grid gap-2 sm:grid-cols-3">
                  {Object.entries(ua.tahap6.petunjukIsian).map(([no, teks]) => (
                    <div
                      key={no}
                      className="rounded-[12px] bg-[var(--tg-surface)] px-3 py-2 text-xs text-[var(--tg-ink-2)]"
                    >
                      <strong className="font-mono text-[var(--tg-ink)]">
                        Isian #{no}:
                      </strong>{" "}
                      {teks}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={sedangProses}
                  onClick={jalankanKode}
                  className="tg-btn tg-btn--primary"
                >
                  {sedangProses ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Menjalankan pengujian...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Jalankan &amp; Uji Kode Java</span>
                    </>
                  )}
                </button>

                {hasilJava && (
                  <div className="space-y-2.5">
                    {hasilJava.galatKompilasi.length > 0 && (
                      <div className="rounded-[14px] bg-[var(--tg-bad)] p-3.5 text-xs font-bold text-[var(--tg-on-accent)]">
                        <p>Kesalahan Sintaks Java (I9):</p>
                        <ul className="mt-1 list-disc pl-4">
                          {hasilJava.galatKompilasi.map((g, i) => (
                            <li key={i}>
                              Baris {g.baris}: {g.pesan}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {hasilJava.uji.length > 0 && (
                      <div className="space-y-1.5">
                        {hasilJava.uji.map((u) => (
                          <div
                            key={u.nama}
                            className={`rounded-[14px] px-3.5 py-2.5 text-xs font-bold ${
                              u.status === "lulus"
                                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                : "bg-[var(--tg-bad)] text-[var(--tg-on-accent)]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span>
                                {u.status === "lulus" ? "✓ Lulus" : "✗ Gagal"} · Uji{" "}
                                {u.nama} ({u.ringkasanInput})
                              </span>
                            </div>
                            {u.beda && u.beda.length > 0 && (
                              <ul className="mt-1.5 space-y-0.5 font-mono text-[11px] font-normal">
                                {u.beda.map((b, i) => (
                                  <li key={i}>
                                    {b.field}: diharapkan {String(b.diharapkan)}, hasil{" "}
                                    {String(b.hasil)}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 6d. Uji Program: I8, I9, I10 */}
              {renderKartuSoalPg(ua.tahap6.soalI8)}
              {renderSoalBaris(ua.tahap6.soalI9)}
              {renderSoalBaris(ua.tahap6.soalI10)}
            </div>
          )}

          {pesanAksi && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-[14px] bg-[var(--tg-bad)] px-4 py-3 text-xs font-bold text-[var(--tg-on-accent)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pesanAksi}</span>
            </div>
          )}

          {/* Tombol Navigasi Bawah Tahapan */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tg-line-2)] pt-4">
            <button
              type="button"
              disabled={tahapAktif <= 1}
              onClick={() => setTahapAktif((t) => Math.max(1, t - 1))}
              className="tg-btn tg-btn--soft tg-btn--sm disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Tahap Sebelumnya</span>
            </button>

            <button
              type="button"
              disabled={sedangProses}
              onClick={lanjutTahap}
              className="tg-btn tg-btn--ink"
            >
              {sedangProses ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : tahapAktif === 6 ? (
                <>
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Selesaikan Uji Akhir &amp; Simpan Nilai</span>
                </>
              ) : (
                <>
                  <span>Lanjut ke Tahap {tahapAktif + 1}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
