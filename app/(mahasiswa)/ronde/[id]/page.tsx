"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Flame,
  Lightbulb,
  Loader2,
  X,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  JalurProgres,
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import {
  PemutarVisualisasi,
  VisualStrukturData,
} from "@/components/visual/VisualStrukturData";
import {
  KartuButir,
  type DataButirKlien,
} from "@/components/asesmen/KartuButir";
import {
  SusunKartu,
  type KartuBankKlien,
  type SlotSusunKlien,
} from "@/components/dnd/SusunKartu";
import { EditorKodeJava } from "@/components/editor/EditorKodeJava";
import { BlokKodeVSCode } from "@/components/kode/TampilanKodeVSCode";
import { TeksKode } from "@/components/kode/TeksKode";
import {
  ambilInfoLevel,
  formatLabelLevel,
  labelTagKasus,
} from "@/lib/tampilan/label-mahasiswa";
import type {
  BingkaiVisual,
  KeadaanStrukturData,
} from "@/lib/simulator/mesin-simulator";

interface DataRondeKlien {
  id: string;
  topik: { kode: string; nama: string };
  operasi: { kode: string; nama: string; signature: string };
  level: number;
  levelNama: string;
  rondeKe: number;
  status: string;
  tahapanSekarang: number;
  tahapanTampil: number;
  bisaLanjut: boolean;
  konteks: string;
  tagKasus: string;
  konsepLaci: { penuh: string; ringkas: string; definisi: string };
  progresUnit: {
    status: string;
    rondeBersih: number;
    targetRondeBersih: number;
    streak: number;
    targetStreak: number;
    kasusWajib: string[];
    kasusTerpenuhi: string[];
  };
  rondeInfo: {
    percobaanPerTahap: Record<number, number>;
    batasPercobaanTahap: Record<number, number>;
    hintDibuka: number;
    maksHintBersih: number;
    hintTersedia: number;
    solusiTersedia: boolean;
    solusiDibuka: boolean;
    skorK1: number;
    skorK2: number;
  };
  tahapan: Record<string, unknown>;
}

const DAFTAR_TAHAP = [
  { nomor: 1, nama: "Konsep" },
  { nomor: 2, nama: "Visualisasi" },
  { nomor: 3, nama: "Studi Kasus" },
  { nomor: 4, nama: "Identifikasi" },
  { nomor: 5, nama: "Pseudocode" },
  { nomor: 6, nama: "Kode Java" },
];

export default function HalamanRuangRonde({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [data, setData] = useState<DataRondeKlien | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);
  const [lihatTahap, setLihatTahap] = useState<number | null>(null);

  const [laciKonsepTerbuka, setLaciKonsepTerbuka] = useState(false);
  const [hintTampil, setHintTampil] = useState<string | null>(null);
  const [tingkatHint, setTingkatHint] = useState(1);
  const [konfirmasiHintTerbuka, setKonfirmasiHintTerbuka] = useState(false);
  const [solusiTampil, setSolusiTampil] = useState<string | null>(null);
  const [sedangProses, setSedangProses] = useState(false);
  const [pesanAksi, setPesanAksi] = useState<string | null>(null);

  const muatRonde = useCallback(
    async (tahapKustom?: number | null) => {
      try {
        const query = tahapKustom ? `?lihatTahap=${tahapKustom}` : "";
        const res = await fetch(`/api/ronde/${id}${query}`);
        if (!res.ok) {
          setGalat("Sesi latihan tidak ditemukan atau kamu belum punya akses.");
          return;
        }
        const json: DataRondeKlien = await res.json();
        setData(json);
      } catch {
        setGalat("Koneksi terputus saat memuat ruang latihan.");
      } finally {
        setMemuat(false);
      }
    },
    [id],
  );

  useEffect(() => {
    void muatRonde(lihatTahap);
  }, [muatRonde, lihatTahap]);

  useEffect(() => {
    const muatSaya = async () => {
      const res = await fetch("/api/auth/saya");
      if (res.ok) {
        const j = await res.json();
        setNamaUser(j.user?.nama || "Pelajar");
        setSubLabel(j.user?.nim || j.user?.username || "");
      }
    };
    void muatSaya();
  }, []);

  useEffect(() => {
    const saatEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLaciKonsepTerbuka(false);
        setKonfirmasiHintTerbuka(false);
      }
    };
    window.addEventListener("keydown", saatEscape);
    return () => window.removeEventListener("keydown", saatEscape);
  }, []);

  const lanjutTahapBerikutnya = async () => {
    if (!data) return;
    setSedangProses(true);
    setPesanAksi(null);
    try {
      if (data.tahapanSekarang === 6) {
        const res = await fetch(`/api/ronde/${id}/selesai`, { method: "POST" });
        const json = await res.json();
        if (!res.ok) {
          setPesanAksi(json.galat?.pesan || "Tahap 6 belum selesai.");
          return;
        }
        router.push(`/ronde/${id}/ringkasan`);
        return;
      }

      const res = await fetch(
        `/api/ronde/${id}/tahapan/${data.tahapanSekarang}/lanjut`,
        { method: "POST" },
      );
      const json = await res.json();
      if (!res.ok) {
        setPesanAksi(json.galat?.pesan || "Selesaikan soal tahap ini dulu ya.");
        return;
      }
      setHintTampil(null);
      setSolusiTampil(null);
      setTingkatHint(1);
      setLihatTahap(null);
      await muatRonde(null);
    } finally {
      setSedangProses(false);
    }
  };

  const mintaHint = async (sudahKonfirmasi = false) => {
    if (!data) return;
    const akanMelewatiBatas =
      data.rondeInfo.hintDibuka + 1 > data.rondeInfo.maksHintBersih;

    if (akanMelewatiBatas && !sudahKonfirmasi) {
      setKonfirmasiHintTerbuka(true);
      return;
    }

    setKonfirmasiHintTerbuka(false);
    const res = await fetch(`/api/ronde/${id}/hint`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tahapan: data.tahapanTampil,
        tingkat: tingkatHint,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setHintTampil(json.isi);
      setTingkatHint((t) => Math.min(data.rondeInfo.hintTersedia || 3, t + 1));
      await muatRonde(lihatTahap);
    } else {
      setPesanAksi(json.galat?.pesan || "Petunjuk tidak tersedia di level ini.");
    }
  };

  const bukaSolusi = async () => {
    if (!data) return;
    const res = await fetch(`/api/ronde/${id}/solusi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tahapan: data.tahapanTampil }),
    });
    const json = await res.json();
    if (res.ok) {
      if (json.solusiKode) {
        setSolusiTampil(json.solusiKode);
      } else if (Array.isArray(json.solusi)) {
        setSolusiTampil(json.solusi.join("\n"));
      }
      await muatRonde(lihatTahap);
    } else {
      setPesanAksi(json.galat?.pesan || "Solusi tidak tersedia di level ini.");
    }
  };

  if (memuat) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="flex min-h-[65vh] flex-col items-center justify-center p-8">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-muted)]">
            Membuka ruang latihan...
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
            Ruang latihan belum bisa dibuka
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

  const tahap = data.tahapan;
  const infoLevel = ambilInfoLevel(data.level);
  const gagalTahapAktif =
    data.rondeInfo.percobaanPerTahap[data.tahapanSekarang] ?? 0;
  const batasTahapAktif =
    data.rondeInfo.batasPercobaanTahap[data.tahapanSekarang] ?? 3;
  const proyeksiMandiri =
    !data.rondeInfo.solusiDibuka &&
    data.rondeInfo.hintDibuka <= data.rondeInfo.maksHintBersih &&
    gagalTahapAktif <= batasTahapAktif;

  const persenSesiMandiri =
    (data.progresUnit.rondeBersih /
      Math.max(1, data.progresUnit.targetRondeBersih)) *
    100;
  const persenStreak =
    (data.progresUnit.streak / Math.max(1, data.progresUnit.targetStreak)) *
    100;

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul={`${data.topik.nama} · ${data.operasi.nama}`}
          subjudul={`${formatLabelLevel(data.level)} · ${data.konteks} (${labelTagKasus(data.tagKasus)})`}
          aksi={
            <>
              <Link
                href={`/topik/${data.topik.kode}`}
                className="tg-btn tg-btn--surface tg-btn--sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Matriks</span>
              </Link>
              <KepingStatus nada="warn">
                Sesi ke-{data.rondeKe} · {labelTagKasus(data.tagKasus)}
              </KepingStatus>
              <button
                type="button"
                onClick={() => setLaciKonsepTerbuka(true)}
                className="tg-btn tg-btn--surface tg-btn--sm"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Konsep</span>
              </button>
            </>
          }
        />

        {/* Layout 2 kolom: Area tahapan aktif (kiri) + Panel Progres (kanan) */}
        <div className="tg-bento">
          <section className="tg-tile col-span-12 justify-between lg:col-span-9">
            <div className="space-y-5">
              {/* Stepper 6 tahapan */}
              <ol
                aria-label="Tahapan sesi pembelajaran"
                className="flex flex-wrap items-center gap-1.5"
              >
                {DAFTAR_TAHAP.map((t) => {
                  const selesai = t.nomor < data.tahapanSekarang;
                  const aktif = t.nomor === data.tahapanTampil;
                  const bisaKlik = t.nomor <= data.tahapanSekarang;
                  return (
                    <li key={t.nomor}>
                      <button
                        type="button"
                        disabled={!bisaKlik}
                        onClick={() =>
                          setLihatTahap(
                            t.nomor === data.tahapanSekarang ? null : t.nomor,
                          )
                        }
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors disabled:opacity-50 ${
                          aktif
                            ? "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]"
                            : selesai
                              ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                              : "bg-[var(--tg-inset)] text-[var(--tg-ink-muted)]"
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                            aktif
                              ? "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                              : selesai
                                ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                                : "bg-[var(--tg-surface)] text-[var(--tg-ink-muted)]"
                          }`}
                        >
                          {t.nomor}
                        </span>
                        <span>{t.nama}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Konten Tahap Aktif */}
              <div className="space-y-5">
                {data.tahapanTampil === 1 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 1 dari 6 · Pahami Konsep Inti
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Cara Kerja <TeksKode teks={data.operasi.nama} />
                      </h2>
                    </div>

                    {String(tahap.md || "") ? (
                      <div className="tg-inset space-y-3 p-5 text-sm leading-relaxed text-[var(--tg-ink)]">
                        {String(tahap.md)
                          .split("\n\n")
                          .map((paragraf, i) => (
                            <p key={i} className="whitespace-pre-line">
                              <TeksKode
                                teks={paragraf.replace(/^###\s*/, "")}
                              />
                            </p>
                          ))}
                      </div>
                    ) : (
                      <div className="tg-inset p-5 text-sm text-[var(--tg-ink-muted)]">
                        Di Level 5 (Tantangan Mandiri) ringkasan konsep
                        disembunyikan supaya kamu mengingat alurnya sendiri.
                        Kalau perlu menyegarkan ingatan, buka tombol{" "}
                        <strong>Konsep</strong> di kanan atas.
                      </div>
                    )}

                    {((tahap.butir as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}
                  </>
                )}

                {data.tahapanTampil === 2 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 2 dari 6 · Visualisasi 2D ({data.konteks})
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Amati Pergerakan Pointer &amp; Node
                      </h2>
                    </div>

                    <PemutarVisualisasi
                      frames={(tahap.frames as BingkaiVisual[]) || []}
                      modeVisualisasi={
                        (tahap.modeVisualisasi as
                          | "animasi_narasi"
                          | "animasi_singkat"
                          | "manual"
                          | "awal_akhir"
                          | "awal") || "animasi_narasi"
                      }
                    />

                    {((tahap.butir as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}
                  </>
                )}

                {data.tahapanTampil === 3 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 3 dari 6 · Analisis Studi Kasus ({data.konteks})
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Pahami Data Awal, Hasil Akhir, dan Kondisi Batas
                      </h2>
                    </div>

                    <div className="tg-inset p-5">
                      <p className="text-sm font-medium leading-relaxed text-[var(--tg-ink)]">
                        <TeksKode teks={String(tahap.narasi || "")} />
                      </p>
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <VisualStrukturData
                          state={tahap.keadaanAwal as KeadaanStrukturData}
                          judul="KEADAAN AWAL"
                          kompak
                        />
                        {Boolean(tahap.tampilkanEksplisit) &&
                          Boolean(tahap.keadaanAkhirEksplisit) && (
                            <VisualStrukturData
                              state={
                                tahap.keadaanAkhirEksplisit as KeadaanStrukturData
                              }
                              judul="CONTOH HASIL AKHIR"
                              kompak
                            />
                          )}
                      </div>
                    </div>

                    {((tahap.butir as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}
                  </>
                )}

                {data.tahapanTampil === 4 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 4 dari 6 · Identifikasi Masalah
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Susun Urutan Langkah{" "}
                        <TeksKode teks={data.operasi.nama} />
                      </h2>
                    </div>

                    <SusunKartu
                      key={`susun-4-${data.id}`}
                      rondeId={data.id}
                      tahapan={4}
                      slotAwal={(tahap.slot as SlotSusunKlien[]) || []}
                      bankAwal={(tahap.bank as KartuBankKlien[]) || []}
                      nomorPosisi={Boolean(tahap.nomorPosisi)}
                      denganIndentasi={false}
                      sudahSelesai={Boolean(tahap.selesaiSusun)}
                      saatSelesai={() => void muatRonde(lihatTahap)}
                    />
                  </>
                )}

                {data.tahapanTampil === 5 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 5 dari 6 · Rangkai Pseudocode
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Susun Blok Pseudocode{" "}
                        <TeksKode teks={data.operasi.nama} />
                      </h2>
                    </div>

                    <SusunKartu
                      key={`susun-5-${data.id}`}
                      rondeId={data.id}
                      tahapan={5}
                      slotAwal={(tahap.slot as SlotSusunKlien[]) || []}
                      bankAwal={(tahap.bank as KartuBankKlien[]) || []}
                      nomorPosisi={true}
                      denganIndentasi={Boolean(tahap.denganIndentasi)}
                      sudahSelesai={Boolean(tahap.selesaiSusun)}
                      saatSelesai={() => void muatRonde(lihatTahap)}
                    />

                    {((tahap.butir as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}
                  </>
                )}

                {data.tahapanTampil === 6 && (
                  <>
                    <div>
                      <span className="tg-caps font-mono">
                        Tahap 6 dari 6 · Implementasi &amp; Uji Kode Java
                      </span>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                        Tulis dan Uji Method{" "}
                        <TeksKode teks={data.operasi.nama} />
                      </h2>
                    </div>

                    {((tahap.butir6a as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}

                    <EditorKodeJava
                      rondeId={data.id}
                      mode={(tahap.mode as "isian" | "editor") || "isian"}
                      namaBerkas={String(
                        tahap.namaBerkas || "SinglyLinkedList.java",
                      )}
                      template={String(tahap.template || "")}
                      petunjukIsian={
                        (tahap.petunjukIsian as Record<string, string>) || {}
                      }
                      berkasHanyaBaca={
                        (tahap.berkasHanyaBaca as {
                          nama: string;
                          isi: string;
                        }[]) || []
                      }
                      sudahLulus={Boolean(tahap.lulusUjiKode)}
                      saatLulusUji={() => void muatRonde(lihatTahap)}
                    />

                    {Boolean(tahap.lulusUjiKode) &&
                      ((tahap.butir6d as DataButirKlien[]) || []).map((b) => (
                        <KartuButir
                          key={b.butirRondeId}
                          rondeId={data.id}
                          butir={b}
                          saatSelesai={() => void muatRonde(lihatTahap)}
                        />
                      ))}
                  </>
                )}

                {/* Tampilan Hint & Solusi jika dibuka */}
                {hintTampil && (
                  <div className="rounded-[18px] bg-[var(--tg-accent)] p-4 text-xs leading-relaxed text-[var(--tg-on-accent)]">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                      Petunjuk Belajar
                    </p>
                    <p className="mt-1 font-medium">
                      <TeksKode teks={hintTampil} />
                    </p>
                  </div>
                )}

                {solusiTampil && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[var(--tg-ink-2)]">
                      Solusi referensi ditampilkan (sesi ini tercatat berstatus{" "}
                      <strong>Dengan Bantuan</strong>)
                    </p>
                    <BlokKodeVSCode
                      kode={solusiTampil}
                      namaBerkas={
                        data.tahapanTampil === 6
                          ? "SolusiReferensi.java"
                          : "SolusiReferensi"
                      }
                      bahasa={data.tahapanTampil === 6 ? "java" : "pseudocode"}
                      rapikanOtomatis={data.tahapanTampil === 6}
                    />
                  </div>
                )}

                {pesanAksi && (
                  <p
                    role="alert"
                    className="rounded-[16px] bg-[var(--tg-bad)] px-4 py-2.5 text-xs font-bold text-[var(--tg-on-accent)]"
                  >
                    {pesanAksi}
                  </p>
                )}
              </div>
            </div>

            {/* Bilah aksi bawah */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                {data.rondeInfo.hintTersedia > 0 && (
                  <button
                    type="button"
                    onClick={() => void mintaHint(false)}
                    className="tg-btn tg-btn--soft tg-btn--sm"
                  >
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Petunjuk ({data.rondeInfo.hintDibuka}/
                      {data.rondeInfo.maksHintBersih >= 50
                        ? "bebas"
                        : `${data.rondeInfo.maksHintBersih} mandiri`}
                      )
                    </span>
                  </button>
                )}

                {data.rondeInfo.solusiTersedia && data.tahapanTampil >= 4 && (
                  <button
                    type="button"
                    onClick={bukaSolusi}
                    className="tg-btn tg-btn--soft tg-btn--sm"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lihat Solusi</span>
                  </button>
                )}
              </div>

              {data.tahapanTampil === data.tahapanSekarang ? (
                <button
                  type="button"
                  onClick={lanjutTahapBerikutnya}
                  disabled={!data.bisaLanjut || sedangProses}
                  className="tg-btn tg-btn--accent"
                >
                  {sedangProses ? (
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : data.tahapanSekarang === 6 ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Selesaikan Sesi</span>
                    </>
                  ) : (
                    <>
                      <span>
                        Lanjut ke {DAFTAR_TAHAP[data.tahapanSekarang]?.nama}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setLihatTahap(null)}
                  className="tg-btn tg-btn--primary tg-btn--sm"
                >
                  <span>Kembali ke Tahap Aktif ({data.tahapanSekarang})</span>
                </button>
              )}
            </div>
          </section>

          {/* Panel kanan: Progres Level Ini */}
          <aside className="tg-tile col-span-12 lg:col-span-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                  Progres Level Ini
                </h2>
                <KepingStatus nada="warn">Level {data.level}</KepingStatus>
              </div>
              <p className="mt-1 text-xs font-medium text-[var(--tg-ink-2)]">
                {infoLevel.julukan}
              </p>
            </div>

            <div className="tg-inset space-y-2 p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--tg-ink)]">
                <span>Sesi Mandiri</span>
                <span className="font-mono">
                  {data.progresUnit.rondeBersih} /{" "}
                  {data.progresUnit.targetRondeBersih}
                </span>
              </div>
              <JalurProgres persen={persenSesiMandiri} tipis />
            </div>

            <div className="tg-inset space-y-2 p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--tg-ink)]">
                <span className="inline-flex items-center gap-1">
                  <Flame
                    className="h-3.5 w-3.5 text-[#C94D34]"
                    aria-hidden="true"
                  />
                  <span>Beruntun</span>
                </span>
                <span className="font-mono">
                  {data.progresUnit.streak} / {data.progresUnit.targetStreak}
                </span>
              </div>
              <JalurProgres persen={persenStreak} nada="good" tipis />
            </div>

            <div className="tg-inset p-3.5">
              <p className="tg-caps">Skenario Uji Level {data.level}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {data.progresUnit.kasusWajib.map((tag) => {
                  const ok = data.progresUnit.kasusTerpenuhi.includes(tag);
                  return (
                    <KepingStatus key={tag} nada={ok ? "good" : "default"}>
                      {ok ? "✓ " : ""}
                      {labelTagKasus(tag)}
                    </KepingStatus>
                  );
                })}
              </div>
            </div>

            <div className="tg-inset p-3.5 text-xs">
              <p className="tg-caps">Sesi ke-{data.rondeKe} (Aktif)</p>
              <dl className="mt-2.5 space-y-1.5">
                <div className="flex justify-between">
                  <dt className="text-[var(--tg-ink-muted)]">
                    Gagal tahap ini
                  </dt>
                  <dd className="font-mono font-bold text-[var(--tg-ink)]">
                    {gagalTahapAktif} / {batasTahapAktif}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--tg-ink-muted)]">
                    Petunjuk dipakai
                  </dt>
                  <dd className="font-mono font-bold text-[var(--tg-ink)]">
                    {data.rondeInfo.hintDibuka} /{" "}
                    {data.rondeInfo.maksHintBersih >= 50
                      ? "bebas"
                      : data.rondeInfo.maksHintBersih}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-[var(--tg-ink-muted)]">Status sesi</dt>
                  <dd>
                    <KepingStatus nada={proyeksiMandiri ? "good" : "warn"}>
                      {proyeksiMandiri ? "Mandiri" : "Dengan Bantuan"}
                    </KepingStatus>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      {/* Laci Konsep */}
      {laciKonsepTerbuka && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ringkasan konsep operasi"
          className="fixed inset-0 z-50 flex justify-end bg-black/55 p-3"
        >
          <div className="tg-tile flex h-full w-full max-w-md flex-col">
            <div className="flex items-center justify-between pb-2">
              <h2 className="font-display text-base font-extrabold text-[var(--tg-ink)]">
                Catatan Konsep · <TeksKode teks={data.operasi.nama} />
              </h2>
              <button
                type="button"
                onClick={() => setLaciKonsepTerbuka(false)}
                aria-label="Tutup laci konsep"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-inset)] text-[var(--tg-ink)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto text-sm leading-relaxed text-[var(--tg-ink)]">
              {data.konsepLaci.penuh.split("\n\n").map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  <TeksKode teks={p.replace(/^###\s*/, "")} />
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hint Melebihi Batas Mandiri */}
      {konfirmasiHintTerbuka && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi buka petunjuk"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div className="tg-tile w-full max-w-md">
            <h2 className="font-display text-lg font-extrabold text-[var(--tg-ink)]">
              Buka petunjuk tambahan?
            </h2>
            <p className="text-sm leading-relaxed text-[var(--tg-ink-muted)]">
              Kamu sudah memakai {data.rondeInfo.hintDibuka} petunjuk. Membuka
              petunjuk ini akan mencatat sesi sebagai{" "}
              <strong className="text-[var(--tg-ink)]">Dengan Bantuan</strong>{" "}
              (bukan Sesi Mandiri). Tetap buka?
            </p>
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setKonfirmasiHintTerbuka(false)}
                className="tg-btn tg-btn--soft tg-btn--sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void mintaHint(true)}
                className="tg-btn tg-btn--primary tg-btn--sm"
              >
                Ya, Buka Petunjuk
              </button>
            </div>
          </div>
        </div>
      )}
    </KerangkaAplikasi>
  );
}
