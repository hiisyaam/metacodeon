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
  PemutarVisualisasi,
  VisualStrukturData,
} from "@/components/visual/VisualStrukturData";
import { KartuButir, type DataButirKlien } from "@/components/asesmen/KartuButir";
import {
  SusunKartu,
  type KartuBankKlien,
  type SlotSusunKlien,
} from "@/components/dnd/SusunKartu";
import { EditorKodeJava } from "@/components/editor/EditorKodeJava";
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
          setGalat("Ronde latihan tidak ditemukan atau kamu belum punya akses.");
          return;
        }
        const json: DataRondeKlien = await res.json();
        setData(json);
      } catch {
        setGalat("Koneksi terputus saat memuat ruang ronde.");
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
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="flex min-h-[65vh] flex-col items-center justify-center rounded-[28px] bg-[#F6F3EB] p-8">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#42544D]">
            Membuka ruang kerja ronde latihan...
          </p>
        </div>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="rounded-[28px] bg-[#F6F3EB] p-8">
          <h1 className="text-xl font-extrabold text-[#11241E]">
            Ruang ronde belum bisa dibuka
          </h1>
          <p className="mt-2 text-sm text-[#42544D]">{galat}</p>
          <Link
            href="/materi"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-sm font-bold text-[#F6F3EB]"
          >
            Kembali ke Daftar Materi
          </Link>
        </div>
      </KerangkaAplikasi>
    );
  }

  const tahap = data.tahapan;
  const gagalTahapAktif = data.rondeInfo.percobaanPerTahap[data.tahapanSekarang] ?? 0;
  const batasTahapAktif = data.rondeInfo.batasPercobaanTahap[data.tahapanSekarang] ?? 3;
  const proyeksiBersih =
    !data.rondeInfo.solusiDibuka &&
    data.rondeInfo.hintDibuka <= data.rondeInfo.maksHintBersih &&
    gagalTahapAktif <= batasTahapAktif;

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        {/* Bar atas ronde */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h1 className="text-xl font-extrabold text-[#F6F3EB] sm:text-2xl">
              {data.topik.nama} /{" "}
              <span className="font-mono text-[#F6D34B]">{data.operasi.nama}</span>{" "}
              · Level {data.level}
            </h1>
            <p className="text-xs text-[#CBEAD5]">
              Konteks kasus: {data.konteks} ({data.tagKasus}) · {data.levelNama}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/topik/${data.topik.kode}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#CBEAD5]/40 px-3.5 text-xs font-bold text-[#F6F3EB] hover:bg-[#1E5945]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Matriks</span>
            </Link>
            <span className="rounded-xl bg-[#F6D34B] px-3 py-2 text-xs font-extrabold text-[#11241E]">
              Ronde ke-{data.rondeKe} · {data.tagKasus}
            </span>
            <button
              type="button"
              onClick={() => setLaciKonsepTerbuka(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F6F3EB] px-3.5 text-xs font-extrabold text-[#11241E] hover:bg-[#EFECE3]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Konsep</span>
            </button>
          </div>
        </div>

        {/* Layout 2 kolom: Area tahapan aktif (kiri) + Panel Progres (kanan) */}
        <div className="grid gap-4 lg:grid-cols-12">
          <section className="flex flex-col justify-between rounded-[24px] bg-[#F6F3EB] p-5 sm:p-6 lg:col-span-9">
            <div>
              {/* Stepper 6 tahapan */}
              <ol
                aria-label="Tahapan ronde pembelajaran"
                className="flex flex-wrap items-center gap-1.5 border-b border-[#DDD7C7] pb-4"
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
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors ${
                          aktif
                            ? "bg-[#11241E] text-[#F6F3EB]"
                            : selesai
                              ? "bg-[#CBEAD5] text-[#11241E] hover:bg-[#B8E1C5]"
                              : "bg-[#EFECE3] text-[#5B6863]"
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                            aktif
                              ? "bg-[#F6D34B] text-[#11241E]"
                              : selesai
                                ? "bg-[#164435] text-[#F6F3EB]"
                                : "bg-[#DDD7C7] text-[#42544D]"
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
              <div className="mt-5 space-y-5">
                {data.tahapanTampil === 1 && (
                  <>
                    <div>
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 1 dari 6 · Pahami Konsep Inti
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
                        Cara Kerja {data.operasi.nama}
                      </h2>
                    </div>

                    {String(tahap.md || "") ? (
                      <div className="space-y-3 rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-5 text-sm leading-relaxed text-[#11241E]">
                        {String(tahap.md)
                          .split("\n\n")
                          .map((paragraf, i) => (
                            <p key={i} className="whitespace-pre-line">
                              {paragraf.replace(/^###\s*/, "")}
                            </p>
                          ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-[#CFC8B6] bg-[#EFECE3] p-5 text-sm text-[#42544D]">
                        Di Level 5 ringkasan konsep disembunyikan supaya kamu
                        mengingat konsepnya sendiri. Kalau perlu menyegarkan
                        ingatan, klik tombol <strong>Konsep</strong> di kanan atas.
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
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 2 dari 6 · Visualisasi 2D ({data.konteks})
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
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
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 3 dari 6 · Analisis Studi Kasus ({data.konteks})
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
                        Pahami Data Awal, Hasil Akhir, dan Kondisi Batas
                      </h2>
                    </div>

                    <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-5">
                      <p className="text-sm font-medium leading-relaxed text-[#11241E]">
                        {String(tahap.narasi || "")}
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
                              judul="KEADAAN AKHIR (CONTOH LEVEL 0-1)"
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
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 4 dari 6 · Identifikasi Masalah
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
                        Susun Urutan Langkah Penyelesaian {data.operasi.nama}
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
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 5 dari 6 · Rangkai Pseudocode
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
                        Susun Blok Pseudocode {data.operasi.nama}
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
                      <span className="font-mono text-xs font-bold uppercase text-[#164435]">
                        Tahap 6 dari 6 · Implementasi &amp; Uji Kode Java
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold text-[#11241E]">
                        Tulis dan Uji Method {data.operasi.nama}
                      </h2>
                    </div>

                    {/* 6a: Cek variabel & tipe (I6) */}
                    {((tahap.butir6a as DataButirKlien[]) || []).map((b) => (
                      <KartuButir
                        key={b.butirRondeId}
                        rondeId={data.id}
                        butir={b}
                        saatSelesai={() => void muatRonde(lihatTahap)}
                      />
                    ))}

                    {/* 6b & 6c: Editor Java + Panel Hasil Uji */}
                    <EditorKodeJava
                      rondeId={data.id}
                      mode={(tahap.mode as "isian" | "editor") || "isian"}
                      namaBerkas={String(tahap.namaBerkas || "SinglyLinkedList.java")}
                      template={String(tahap.template || "")}
                      petunjukIsian={
                        (tahap.petunjukIsian as Record<string, string>) || {}
                      }
                      berkasHanyaBaca={
                        (tahap.berkasHanyaBaca as { nama: string; isi: string }[]) ||
                        []
                      }
                      sudahLulus={Boolean(tahap.lulusUjiKode)}
                      saatLulusUji={() => void muatRonde(lihatTahap)}
                    />

                    {/* 6d: Satu butir uji program (I8 / I9 / I10) setelah kode lulus */}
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
                  <div className="rounded-2xl border border-[#164435]/25 bg-[#F6D34B]/35 p-4 text-xs leading-relaxed text-[#11241E]">
                    <p className="font-extrabold">Petunjuk:</p>
                    <p className="mt-1">{hintTampil}</p>
                  </div>
                )}

                {solusiTampil && (
                  <div className="rounded-2xl border border-[#B93815]/30 bg-[#164435] p-4 text-xs text-[#F6F3EB]">
                    <p className="font-bold text-[#F6D34B]">
                      Solusi referensi (ronde ini otomatis tercatat berstatus Dibantu):
                    </p>
                    <pre className="mt-2 overflow-x-auto font-mono leading-relaxed">
                      <code>{solusiTampil}</code>
                    </pre>
                  </div>
                )}

                {pesanAksi && (
                  <p role="alert" className="text-xs font-bold text-[#B93815]">
                    {pesanAksi}
                  </p>
                )}
              </div>
            </div>

            {/* Bilah aksi bawah */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD7C7] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {data.rondeInfo.hintTersedia > 0 && (
                  <button
                    type="button"
                    onClick={() => void mintaHint(false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-4 text-xs font-bold text-[#11241E] hover:bg-[#E5DFCF]"
                  >
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Petunjuk ({data.rondeInfo.hintDibuka}/
                      {data.rondeInfo.maksHintBersih >= 50
                        ? "bebas"
                        : `${data.rondeInfo.maksHintBersih} bersih`}
                      )
                    </span>
                  </button>
                )}

                {data.rondeInfo.solusiTersedia && data.tahapanTampil >= 4 && (
                  <button
                    type="button"
                    onClick={bukaSolusi}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-4 text-xs font-bold text-[#42544D] hover:bg-[#E5DFCF]"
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
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F6D34B] px-5 text-xs font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435] disabled:opacity-45"
                >
                  {sedangProses ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : data.tahapanSekarang === 6 ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Selesaikan Ronde</span>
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
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB]"
                >
                  <span>Kembali ke Tahap Aktif ({data.tahapanSekarang})</span>
                </button>
              )}
            </div>
          </section>

          {/* Panel kanan: Progres Level Ini */}
          <aside className="space-y-3 rounded-[24px] bg-[#F6F3EB] p-5 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#11241E]">
                Progres Level Ini
              </h2>
              <span className="rounded-lg bg-[#F6D34B] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#11241E]">
                L{data.level}
              </span>
            </div>

            <div className="rounded-2xl bg-[#EFECE3] p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#11241E]">
                <span>Ronde bersih</span>
                <span className="font-mono">
                  {data.progresUnit.rondeBersih} /{" "}
                  {data.progresUnit.targetRondeBersih}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#164435]/15">
                <div
                  className="h-full rounded-full bg-[#164435]"
                  style={{
                    width: `${Math.min(
                      100,
                      (data.progresUnit.rondeBersih /
                        Math.max(1, data.progresUnit.targetRondeBersih)) *
                        100,
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFECE3] p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#11241E]">
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-[#B93815]" aria-hidden="true" />
                  <span>Streak bersih</span>
                </span>
                <span className="font-mono">
                  {data.progresUnit.streak} / {data.progresUnit.targetStreak}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#164435]/15">
                <div
                  className="h-full rounded-full bg-[#F6D34B]"
                  style={{
                    width: `${Math.min(
                      100,
                      (data.progresUnit.streak /
                        Math.max(1, data.progresUnit.targetStreak)) *
                        100,
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFECE3] p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#42544D]">
                Kasus Wajib Level {data.level}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {data.progresUnit.kasusWajib.map((tag) => {
                  const ok = data.progresUnit.kasusTerpenuhi.includes(tag);
                  return (
                    <span
                      key={tag}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                        ok
                          ? "bg-[#CBEAD5] text-[#11241E]"
                          : "border border-[#CFC8B6] bg-[#F6F3EB] text-[#42544D]"
                      }`}
                    >
                      {ok ? "v " : ""}
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFECE3] p-3.5 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#42544D]">
                Ronde ke-{data.rondeKe} (Aktif)
              </p>
              <dl className="mt-2.5 space-y-1.5">
                <div className="flex justify-between">
                  <dt className="text-[#42544D]">Gagal tahap ini</dt>
                  <dd className="font-mono font-bold text-[#11241E]">
                    {gagalTahapAktif} / {batasTahapAktif}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#42544D]">Hint dipakai</dt>
                  <dd className="font-mono font-bold text-[#11241E]">
                    {data.rondeInfo.hintDibuka} /{" "}
                    {data.rondeInfo.maksHintBersih >= 50
                      ? "bebas"
                      : data.rondeInfo.maksHintBersih}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-[#42544D]">Status proyeksi</dt>
                  <dd
                    className={`rounded-md px-2 py-0.5 font-bold ${
                      proyeksiBersih
                        ? "bg-[#CBEAD5] text-[#11241E]"
                        : "bg-[#F6D34B] text-[#11241E]"
                    }`}
                  >
                    {proyeksiBersih ? "Bersih" : "Dibantu"}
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
          className="fixed inset-0 z-50 flex justify-end bg-[#11241E]/60"
        >
          <div className="flex h-full w-full max-w-md flex-col bg-[#F6F3EB] p-6">
            <div className="flex items-center justify-between border-b border-[#DDD7C7] pb-3">
              <h2 className="text-base font-extrabold text-[#11241E]">
                Catatan Konsep · {data.operasi.nama}
              </h2>
              <button
                type="button"
                onClick={() => setLaciKonsepTerbuka(false)}
                aria-label="Tutup laci konsep"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-[#E7E2D4]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto text-sm leading-relaxed text-[#11241E]">
              {data.konsepLaci.penuh.split("\n\n").map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p.replace(/^###\s*/, "")}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hint Melebihi Batas Bersih */}
      {konfirmasiHintTerbuka && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi buka petunjuk"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11241E]/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#F6F3EB] p-6">
            <h2 className="text-lg font-extrabold text-[#11241E]">
              Buka petunjuk tambahan?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#42544D]">
              Kamu sudah memakai {data.rondeInfo.hintDibuka} petunjuk. Membuka
              petunjuk ini akan membuat ronde dihitung sebagai{" "}
              <strong>Dibantu</strong> (bukan ronde bersih). Tetap buka?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setKonfirmasiHintTerbuka(false)}
                className="min-h-[44px] rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-4 text-xs font-bold text-[#11241E]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void mintaHint(true)}
                className="min-h-[44px] rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB]"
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
