"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Loader2,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import type {
  CatatanJawabanTersimpan,
  SoalEvaluasiPublik,
} from "@/lib/evaluasi/bank-soal-evaluasi";
import type {
  HasilPenilaianEvaluasi,
  KategoriSoalEvaluasi,
  KelompokMateriEvaluasi,
} from "@/lib/evaluasi/tipe-evaluasi";

interface RingkasanNilai {
  totalSoal: number;
  totalTerjawab: number;
  pilihanGanda: {
    total: number;
    terjawab: number;
    skorMentah: number;
    skorMaks: number;
    nilaiAkhir: number;
  };
  uraian: {
    total: number;
    terjawab: number;
    skorMentah: number;
    skorMaks: number;
    nilaiAkhir: number;
  };
  kinerja: {
    total: number;
    terjawab: number;
    skorMentah: number;
    skorMaks: number;
    nilaiAkhir: number;
  };
  perMateri: Record<
    KelompokMateriEvaluasi,
    { terjawab: number; total: number; skor: number; skorMaks: number }
  >;
}

const DAFTAR_MATERI: ("Semua" | KelompokMateriEvaluasi)[] = [
  "Semua",
  "Linked List",
  "Queue",
  "Stack",
  "Tree",
  "Graph",
];

function labelKategori(kat: KategoriSoalEvaluasi): string {
  if (kat === "pilihan_ganda") return "Pilihan Ganda";
  if (kat === "uraian") return "Uraian Interaktif";
  return "Praktik Kode Java";
}

export default function HalamanBankSoalEvaluasi() {
  const [memuat, setMemuat] = useState(true);
  const [pengguna, setPengguna] = useState({
    nama: "Pelajar",
    nim: "",
    kelas: "",
    peran: "mahasiswa" as "mahasiswa" | "admin",
  });
  const [daftarSoal, setDaftarSoal] = useState<SoalEvaluasiPublik[]>([]);
  const [petaJawaban, setPetaJawaban] = useState<
    Record<string, CatatanJawabanTersimpan>
  >({});
  const [ringkasan, setRingkasan] = useState<RingkasanNilai | null>(null);

  const [filterKategori, setFilterKategori] = useState<
    "semua" | KategoriSoalEvaluasi
  >("semua");
  const [filterMateri, setFilterMateri] = useState<
    "Semua" | KelompokMateriEvaluasi
  >("Semua");
  const [kodeAktif, setKodeAktif] = useState<string>("PG-01");

  // State input interaktif untuk soal aktif
  const [pilihanPg, setPilihanPg] = useState<string>("");
  const [urutanKartu, setUrutanKartu] = useState<string[]>([]);
  const [pengecohDipilih, setPengecohDipilih] = useState<string[]>([]);
  const [isianKode, setIsianKode] = useState<Record<string, string>>({});
  const [pasienDipanggil, setPasienDipanggil] = useState("");
  const [urutanAkhirUgd, setUrutanAkhirUgd] = useState("");
  const [catatanIO, setCatatanIO] = useState("");
  const [hasilPostfix, setHasilPostfix] = useState("");
  const [setelahKurungTutup, setSetelahKurungTutup] = useState("");
  const [saatKetemuMinus, setSaatKetemuMinus] = useState("");
  const [stackSebelumAkhir, setStackSebelumAkhir] = useState("");
  const [barisSintaks, setBarisSintaks] = useState("");
  const [perbaikanSintaks, setPerbaikanSintaks] = useState("");
  const [perbaikanLogika, setPerbaikanLogika] = useState("");
  const [penjelasanDampak, setPenjelasanDampak] = useState("");
  const [kodeJava, setKodeJava] = useState("");

  const [sedangKirim, setSedangKirim] = useState(false);
  const [hasilTerbaru, setHasilTerbaru] =
    useState<HasilPenilaianEvaluasi | null>(null);
  const [galatKirim, setGalatKirim] = useState<string | null>(null);

  useEffect(() => {
    const muatData = async () => {
      try {
        const res = await fetch("/api/evaluasi");
        if (!res.ok) return;
        const j = await res.json();
        setPengguna(j.pengguna);
        const listSoal = (j.daftarSoal || []) as SoalEvaluasiPublik[];
        setDaftarSoal(listSoal);
        const peta: Record<string, CatatanJawabanTersimpan> = {};
        for (const item of (j.daftarJawaban || []) as CatatanJawabanTersimpan[]) {
          peta[item.soal_kode] = item;
        }
        setPetaJawaban(peta);
        setRingkasan(j.ringkasan || null);
        if (listSoal.length > 0) {
          setKodeAktif(listSoal[0].kode);
        }
      } finally {
        setMemuat(false);
      }
    };
    void muatData();
  }, []);

  const soalTersaring = useMemo(() => {
    return daftarSoal.filter((s) => {
      const cocokKat =
        filterKategori === "semua" || s.kategori === filterKategori;
      const cocokMat =
        filterMateri === "Semua" || s.kelompokMateri === filterMateri;
      return cocokKat && cocokMat;
    });
  }, [daftarSoal, filterKategori, filterMateri]);

  const soalAktif = useMemo(() => {
    const cocok = soalTersaring.find((s) => s.kode === kodeAktif);
    return cocok || soalTersaring[0] || null;
  }, [soalTersaring, kodeAktif]);

  // Sinkronkan formulir setiap kali pindah soal aktif
  useEffect(() => {
    if (!soalAktif) return;
    setGalatKirim(null);

    const tersimpan = petaJawaban[soalAktif.kode];
    const jawabLama = (tersimpan?.jawaban || {}) as Record<string, unknown>;
    const umpanLama = (tersimpan?.umpan_balik || null) as HasilPenilaianEvaluasi | null;
    setHasilTerbaru(umpanLama);

    setPilihanPg(String(jawabLama.pilihan || ""));
    setUrutanKartu(
      Array.isArray(jawabLama.urutan)
        ? jawabLama.urutan.map((x) => String(x))
        : [],
    );
    setPengecohDipilih(
      Array.isArray(jawabLama.pengecohDipilih)
        ? jawabLama.pengecohDipilih.map((x) => String(x))
        : [],
    );
    setIsianKode((jawabLama.isian as Record<string, string>) || {});
    setPasienDipanggil(String(jawabLama.pasienDipanggil || ""));
    setUrutanAkhirUgd(String(jawabLama.urutanAkhir || ""));
    setCatatanIO(String(jawabLama.catatanIO || ""));
    setHasilPostfix(String(jawabLama.hasilPostfix || ""));
    setSetelahKurungTutup(String(jawabLama.setelahKurungTutup || ""));
    setSaatKetemuMinus(String(jawabLama.saatKetemuMinus || ""));
    setStackSebelumAkhir(String(jawabLama.stackSebelumAkhir || ""));
    setBarisSintaks(String(jawabLama.barisSintaks || ""));
    setPerbaikanSintaks(String(jawabLama.perbaikanSintaks || ""));
    setPerbaikanLogika(String(jawabLama.perbaikanLogika || ""));
    setPenjelasanDampak(String(jawabLama.penjelasanDampak || ""));
    setKodeJava(
      typeof jawabLama.kodeJava === "string" && jawabLama.kodeJava.trim().length > 0
        ? jawabLama.kodeJava
        : soalAktif.kodeAwal || "",
    );
  }, [soalAktif, petaJawaban]);

  const indeksAktif = soalAktif
    ? soalTersaring.findIndex((s) => s.kode === soalAktif.kode)
    : -1;

  const tambahKartuKeUrutan = (id: string) => {
    if (urutanKartu.includes(id)) return;
    setUrutanKartu((prev) => [...prev, id]);
    setPengecohDipilih((prev) => prev.filter((x) => x !== id));
  };

  const hapusKartuDariUrutan = (id: string) => {
    setUrutanKartu((prev) => prev.filter((x) => x !== id));
  };

  const geserKartu = (indeks: number, arah: -1 | 1) => {
    const target = indeks + arah;
    if (target < 0 || target >= urutanKartu.length) return;
    setUrutanKartu((prev) => {
      const salin = [...prev];
      const sementara = salin[indeks];
      salin[indeks] = salin[target];
      salin[target] = sementara;
      return salin;
    });
  };

  const ubahTandaPengecoh = (id: string) => {
    setPengecohDipilih((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    setUrutanKartu((prev) => prev.filter((x) => x !== id));
  };

  const kirimJawaban = async () => {
    if (!soalAktif) return;
    setSedangKirim(true);
    setGalatKirim(null);

    let payload: Record<string, unknown> = {};
    if (soalAktif.kategori === "pilihan_ganda") {
      if (!pilihanPg) {
        setGalatKirim("Pilih salah satu jawaban A sampai E dulu ya.");
        setSedangKirim(false);
        return;
      }
      payload = { pilihan: pilihanPg };
    } else if (soalAktif.kategori === "uraian") {
      if (
        soalAktif.bentukInteraksi === "susun_langkah" ||
        soalAktif.bentukInteraksi === "susun_pseudocode"
      ) {
        payload = { urutan: urutanKartu, pengecohDipilih };
      } else if (soalAktif.bentukInteraksi === "isian_kode") {
        payload = { isian: isianKode };
      } else if (soalAktif.bentukInteraksi === "prediksi_io") {
        payload = {
          pasienDipanggil,
          urutanAkhir: urutanAkhirUgd,
          catatanIO,
        };
      } else if (soalAktif.bentukInteraksi === "jejak_output") {
        payload = {
          hasilPostfix,
          setelahKurungTutup,
          saatKetemuMinus,
          stackSebelumAkhir,
        };
      } else {
        payload = {
          barisSintaks,
          perbaikanSintaks,
          perbaikanLogika,
          penjelasanDampak,
        };
      }
    } else {
      payload = { kodeJava };
    }

    try {
      const res = await fetch(`/api/evaluasi/${soalAktif.kode}/jawab`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      if (!res.ok) {
        setGalatKirim(j.galat?.pesan || "Gagal memeriksa jawaban.");
        return;
      }

      const hasil = j.hasil as HasilPenilaianEvaluasi;
      setHasilTerbaru(hasil);
      if (j.ringkasan) setRingkasan(j.ringkasan);
      setPetaJawaban((prev) => ({
        ...prev,
        [soalAktif.kode]: {
          soal_kode: soalAktif.kode,
          skor: hasil.skor,
          lulus: hasil.lulus,
          jumlah_coba: (prev[soalAktif.kode]?.jumlah_coba || 0) + 1,
          jawaban: payload,
          umpan_balik: hasil,
        },
      }));
    } catch {
      setGalatKirim("Koneksi terganggu. Coba kirim ulang sebentar lagi.");
    } finally {
      setSedangKirim(false);
    }
  };

  const persenSelesai = ringkasan
    ? Math.round((ringkasan.totalTerjawab / Math.max(1, ringkasan.totalSoal)) * 100)
    : 0;

  return (
    <KerangkaAplikasi
      peran={pengguna.peran}
      namaPengguna={pengguna.nama}
      subLabelPengguna={pengguna.kelas ? `${pengguna.nim} · ${pengguna.kelas}` : pengguna.nim}
      persenProgres={persenSelesai}
      ringkasProgresTeks={
        ringkasan
          ? `${ringkasan.totalTerjawab} / ${ringkasan.totalSoal} soal evaluasi dicoba`
          : undefined
      }
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="px-1">
          <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
            Bank 40 Soal Latihan & Uji Pemahaman
          </h1>
          <p className="mt-1 text-sm text-[#CBEAD5]">
            Latihan bertahap mencakup 20 Pilihan Ganda, 10 Uraian Interaktif, dan 10 Praktik Kode Java di semua 5 kelompok struktur data.
          </p>
        </div>

        {/* Kartu Ringkasan Skor */}
        {ringkasan && (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[20px] bg-[#F6F3EB] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#42544D]">
                Pilihan Ganda ({ringkasan.pilihanGanda.terjawab}/{ringkasan.pilihanGanda.total})
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-[#11241E]">
                  {ringkasan.pilihanGanda.nilaiAkhir}
                </span>
                <span className="font-mono text-xs font-semibold text-[#42544D]">
                  {ringkasan.pilihanGanda.skorMentah} / {ringkasan.pilihanGanda.skorMaks} poin
                </span>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F6F3EB] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#42544D]">
                Uraian Interaktif ({ringkasan.uraian.terjawab}/{ringkasan.uraian.total})
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-[#11241E]">
                  {ringkasan.uraian.nilaiAkhir}
                </span>
                <span className="font-mono text-xs font-semibold text-[#42544D]">
                  {ringkasan.uraian.skorMentah} / {ringkasan.uraian.skorMaks} poin
                </span>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F6D34B] p-4 text-[#11241E]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2B433A]">
                Praktik Kode Java ({ringkasan.kinerja.terjawab}/{ringkasan.kinerja.total})
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-3xl font-extrabold">
                  {ringkasan.kinerja.nilaiAkhir}
                </span>
                <span className="font-mono text-xs font-semibold text-[#2B433A]">
                  {ringkasan.kinerja.skorMentah} / {ringkasan.kinerja.skorMaks} poin
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Filter Kategori & Materi */}
        <div className="rounded-[22px] bg-[#F6F3EB] p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "semua", label: "Semua (40)" },
                { id: "pilihan_ganda", label: "Pilihan Ganda (20)" },
                { id: "uraian", label: "Uraian Interaktif (10)" },
                { id: "kinerja", label: "Praktik Java (10)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterKategori(tab.id)}
                className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold transition-colors ${
                  filterKategori === tab.id
                    ? "bg-[#164435] text-[#F6F3EB]"
                    : "bg-[#EFECE3] text-[#11241E] hover:bg-[#E5DFCF]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-[#42544D]">Materi:</span>
            {DAFTAR_MATERI.map((mat) => (
              <button
                key={mat}
                type="button"
                onClick={() => setFilterMateri(mat)}
                className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                  filterMateri === mat
                    ? "bg-[#CBEAD5] text-[#11241E] ring-1 ring-[#164435]/30"
                    : "bg-[#EFECE3] text-[#42544D] hover:bg-[#E5DFCF]"
                }`}
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        {memuat ? (
          <div className="flex min-h-[45vh] items-center justify-center rounded-[24px] bg-[#F6F3EB]">
            <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          </div>
        ) : !soalAktif ? (
          <div className="rounded-[24px] bg-[#F6F3EB] p-8 text-center text-sm text-[#42544D]">
            Tidak ada soal yang cocok dengan filter ini.
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Daftar Soal Kiri */}
            <aside className="rounded-[24px] bg-[#F6F3EB] p-4 lg:col-span-4 lg:max-h-[78vh] lg:overflow-y-auto">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#42544D]">
                Daftar Soal ({soalTersaring.length})
              </p>
              <ul className="space-y-1.5">
                {soalTersaring.map((s) => {
                  const aktif = s.kode === soalAktif.kode;
                  const catatan = petaJawaban[s.kode];
                  return (
                    <li key={s.kode}>
                      <button
                        type="button"
                        onClick={() => setKodeAktif(s.kode)}
                        className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          aktif
                            ? "bg-[#164435] text-[#F6F3EB]"
                            : "bg-[#EFECE3] text-[#11241E] hover:bg-[#E5DFCF]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-extrabold">
                              {s.kode}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                aktif
                                  ? "bg-[#F6F3EB]/15 text-[#F6F3EB]"
                                  : "bg-[#F6F3EB] text-[#42544D]"
                              }`}
                            >
                              {s.kelompokMateri}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                                aktif
                                  ? "bg-[#F6D34B] text-[#11241E]"
                                  : "bg-[#CBEAD5] text-[#11241E]"
                              }`}
                            >
                              {s.indikator.join(",")}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug">
                            {s.judul}
                          </p>
                        </div>

                        {catatan ? (
                          <span
                            className={`shrink-0 rounded-lg px-2 py-1 font-mono text-[11px] font-extrabold ${
                              catatan.lulus
                                ? "bg-[#CBEAD5] text-[#11241E]"
                                : "bg-[#F6D34B] text-[#11241E]"
                            }`}
                          >
                            {catatan.skor}/{s.skorMaks}
                          </span>
                        ) : (
                          <span
                            className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-semibold ${
                              aktif ? "text-[#CBEAD5]" : "text-[#42544D]"
                            }`}
                          >
                            Baru
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Area Pengerjaan Soal Kanan */}
            <section className="rounded-[24px] bg-[#F6F3EB] p-5 sm:p-6 lg:col-span-8 space-y-5">
              {/* Identitas Soal */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DDD7C7] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-[#164435] px-2.5 py-1 font-mono text-xs font-extrabold text-[#F6F3EB]">
                      {soalAktif.kode}
                    </span>
                    <span className="rounded-lg bg-[#EFECE3] px-2.5 py-1 text-xs font-bold text-[#11241E]">
                      {labelKategori(soalAktif.kategori)}
                    </span>
                    <span className="rounded-lg bg-[#CBEAD5] px-2.5 py-1 text-xs font-bold text-[#11241E]">
                      {soalAktif.kelompokMateri} · {soalAktif.topik}
                    </span>
                    <span className="rounded-lg bg-[#F6D34B] px-2 py-1 font-mono text-xs font-extrabold text-[#11241E]">
                      {soalAktif.indikator.join(" & ")} · {soalAktif.levelTaksonomi}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-extrabold text-[#11241E] sm:text-xl">
                    {soalAktif.judul}
                  </h2>
                </div>
                <span className="rounded-xl bg-[#EFECE3] px-3 py-1.5 font-mono text-xs font-bold text-[#11241E]">
                  Maks {soalAktif.skorMaks} poin
                </span>
              </div>

              {/* Narasi Pertanyaan */}
              <p className="text-sm leading-relaxed text-[#11241E]">
                {soalAktif.narasi}
              </p>

              {/* Kotak Kode / Visual Pendukung */}
              {soalAktif.pendukung && (
                <pre className="overflow-x-auto rounded-2xl bg-[#11241E] p-4 font-mono text-xs leading-relaxed text-[#F6F3EB]">
                  <code>{soalAktif.pendukung}</code>
                </pre>
              )}

              {/* ===================== 1. INTERAKSI PILIHAN GANDA ===================== */}
              {soalAktif.kategori === "pilihan_ganda" && soalAktif.opsi && (
                <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
                  {soalAktif.opsi.map((o) => {
                    const terpilih = pilihanPg === o.huruf;
                    return (
                      <button
                        key={o.huruf}
                        type="button"
                        role="radio"
                        aria-checked={terpilih}
                        onClick={() => setPilihanPg(o.huruf)}
                        className={`flex min-h-[48px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                          terpilih
                            ? "border-[#164435] bg-[#CBEAD5]/60 text-[#11241E]"
                            : "border-[#DDD7C7] bg-[#EFECE3] text-[#11241E] hover:bg-[#E7E2D4]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                            terpilih
                              ? "bg-[#164435] text-[#F6F3EB]"
                              : "bg-[#F6F3EB] text-[#11241E]"
                          }`}
                        >
                          {o.huruf}
                        </span>
                        <span className="text-sm leading-snug">{o.teks}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* ===================== 2A. URAIAN SUSUN LANGKAH / PSEUDOCODE ===================== */}
              {soalAktif.kategori === "uraian" &&
                (soalAktif.bentukInteraksi === "susun_langkah" ||
                  soalAktif.bentukInteraksi === "susun_pseudocode") &&
                soalAktif.daftarKartu && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#164435]">
                        Urutan Jawabanmu ({urutanKartu.length} / {soalAktif.jumlahLangkahBenar || 0} kartu)
                      </p>
                      {urutanKartu.length === 0 ? (
                        <p className="mt-2 text-xs text-[#42544D]">
                          Klik tombol &quot;Pilih&quot; pada kartu di bawah untuk menyusun langkah dari pertama sampai terakhir.
                        </p>
                      ) : (
                        <ol className="mt-3 space-y-2">
                          {urutanKartu.map((id, idx) => {
                            const kartu = soalAktif.daftarKartu?.find((k) => k.id === id);
                            return (
                              <li
                                key={id}
                                className="flex items-center justify-between gap-2 rounded-xl bg-[#F6F3EB] px-3 py-2 text-xs"
                              >
                                <div className="flex items-start gap-2 min-w-0">
                                  <span className="rounded bg-[#164435] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#F6F3EB]">
                                    {idx + 1}
                                  </span>
                                  <span className="font-mono font-bold text-[#164435]">
                                    [{id}]
                                  </span>
                                  <span className="font-mono text-[#11241E]">
                                    {kartu?.teks}
                                  </span>
                                </div>
                                <div className="flex shrink-0 items-center gap-1">
                                  <button
                                    type="button"
                                    aria-label={`Naikkan ${id}`}
                                    onClick={() => geserKartu(idx, -1)}
                                    disabled={idx === 0}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFECE3] text-[#11241E] disabled:opacity-40"
                                  >
                                    <ArrowUp className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Turunkan ${id}`}
                                    onClick={() => geserKartu(idx, 1)}
                                    disabled={idx === urutanKartu.length - 1}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFECE3] text-[#11241E] disabled:opacity-40"
                                  >
                                    <ArrowDown className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Hapus ${id}`}
                                    onClick={() => hapusKartuDariUrutan(id)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBE9E7] text-[#8E2A1E]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </li>
                            );
                          })}
                        </ol>
                      )}
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#42544D]">
                        Bank Kartu Acak (Pilih untuk urutan atau tandai {soalAktif.jumlahPengecoh || 2} pengecoh)
                      </p>
                      <div className="space-y-2">
                        {soalAktif.daftarKartu.map((k) => {
                          const diUrutan = urutanKartu.includes(k.id);
                          const jadiPengecoh = pengecohDipilih.includes(k.id);
                          return (
                            <div
                              key={k.id}
                              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                                diUrutan
                                  ? "border-[#164435] bg-[#CBEAD5]/40"
                                  : jadiPengecoh
                                    ? "border-[#C4533C] bg-[#FBE9E7]/70"
                                    : "border-[#DDD7C7] bg-[#EFECE3]"
                              }`}
                            >
                              <div className="flex items-start gap-2 min-w-0 flex-1">
                                <span className="font-mono font-extrabold text-[#164435]">
                                  [{k.id}]
                                </span>
                                <span className="font-mono text-[#11241E]">{k.teks}</span>
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    diUrutan
                                      ? hapusKartuDariUrutan(k.id)
                                      : tambahKartuKeUrutan(k.id)
                                  }
                                  className={`min-h-[34px] rounded-lg px-2.5 text-[11px] font-bold ${
                                    diUrutan
                                      ? "bg-[#164435] text-[#F6F3EB]"
                                      : "bg-[#F6F3EB] text-[#11241E] hover:bg-[#CBEAD5]"
                                  }`}
                                >
                                  {diUrutan ? "Dipilih" : "+ Susun"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => ubahTandaPengecoh(k.id)}
                                  className={`min-h-[34px] rounded-lg px-2.5 text-[11px] font-bold ${
                                    jadiPengecoh
                                      ? "bg-[#8E2A1E] text-[#F6F3EB]"
                                      : "bg-[#F6F3EB] text-[#42544D] hover:bg-[#FBE9E7]"
                                  }`}
                                >
                                  {jadiPengecoh ? "Pengecoh ✓" : "Tandai Pengecoh"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

              {/* ===================== 2B. URAIAN FILL-IN-THE-BLANK KODE ===================== */}
              {soalAktif.kategori === "uraian" &&
                soalAktif.bentukInteraksi === "isian_kode" &&
                soalAktif.daftarSlot && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {soalAktif.daftarSlot.map((sl) => (
                      <label key={sl.nomor} className="block space-y-1.5">
                        <span className="text-xs font-bold text-[#11241E]">
                          {sl.label}
                        </span>
                        <input
                          type="text"
                          value={isianKode[String(sl.nomor)] || ""}
                          onChange={(e) =>
                            setIsianKode((prev) => ({
                              ...prev,
                              [String(sl.nomor)]: e.target.value,
                            }))
                          }
                          placeholder={`Ketik ekspresi Java untuk [${sl.nomor}]`}
                          className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E] focus:border-[#164435] focus:outline-none"
                        />
                      </label>
                    ))}
                  </div>
                )}

              {/* ===================== 2C. URAIAN PREDIKSI I/O (UR-04) ===================== */}
              {soalAktif.kategori === "uraian" &&
                soalAktif.bentukInteraksi === "prediksi_io" && (
                  <div className="space-y-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Siapa pasien yang dipanggil pada langkah ke-3 (dequeue)?
                      </span>
                      <input
                        type="text"
                        value={pasienDipanggil}
                        onChange={(e) => setPasienDipanggil(e.target.value)}
                        placeholder="Contoh: Budi"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Urutan lengkap sisa pasien dari depan ke belakang (pisahkan koma):
                      </span>
                      <input
                        type="text"
                        value={urutanAkhirUgd}
                        onChange={(e) => setUrutanAkhirUgd(e.target.value)}
                        placeholder="Contoh: Nama1, Nama2, Nama3, Nama4"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Ringkasan komponen Input dan Output masalah ini:
                      </span>
                      <textarea
                        rows={2}
                        value={catatanIO}
                        onChange={(e) => setCatatanIO(e.target.value)}
                        placeholder="Sebutkan apa input (antrean awal + operasi) dan output yang diharapkan..."
                        className="w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] p-3 text-sm text-[#11241E]"
                      />
                    </label>
                  </div>
                )}

              {/* ===================== 2D. URAIAN JEJAK INFIX-POSTFIX (UR-06) ===================== */}
              {soalAktif.kategori === "uraian" &&
                soalAktif.bentukInteraksi === "jejak_output" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Output sementara tepat setelah membaca &apos;)&apos;:
                      </span>
                      <input
                        type="text"
                        value={setelahKurungTutup}
                        onChange={(e) => setSetelahKurungTutup(e.target.value)}
                        placeholder="Contoh: AB+"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Output sementara saat ketemu operator &apos;-&apos;:
                      </span>
                      <input
                        type="text"
                        value={saatKetemuMinus}
                        onChange={(e) => setSaatKetemuMinus(e.target.value)}
                        placeholder="Contoh: AB+C*"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Isi stack tepat setelah membaca &apos;/&apos; (bawah ke atas):
                      </span>
                      <input
                        type="text"
                        value={stackSebelumAkhir}
                        onChange={(e) => setStackSebelumAkhir(e.target.value)}
                        placeholder="Contoh: -/"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Hasil akhir ekspresi Postfix lengkap:
                      </span>
                      <input
                        type="text"
                        value={hasilPostfix}
                        onChange={(e) => setHasilPostfix(e.target.value)}
                        placeholder="Contoh: A B + C * D E / -"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                      />
                    </label>
                  </div>
                )}

              {/* ===================== 2E. URAIAN CARI & PERBAIKI ERROR (UR-10) ===================== */}
              {soalAktif.kategori === "uraian" &&
                soalAktif.bentukInteraksi === "perbaiki_error" && (
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-[#11241E]">
                          Nomor baris error sintaks:
                        </span>
                        <input
                          type="text"
                          value={barisSintaks}
                          onChange={(e) => setBarisSintaks(e.target.value)}
                          placeholder="Contoh: 8"
                          className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-[#11241E]">
                          Perbaikan baris sintaks tersebut:
                        </span>
                        <input
                          type="text"
                          value={perbaikanSintaks}
                          onChange={(e) => setPerbaikanSintaks(e.target.value)}
                          placeholder="Contoh: deg++;"
                          className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                        />
                      </label>
                    </div>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Baris tambahan untuk memperbaiki bug logika di addEdge():
                      </span>
                      <input
                        type="text"
                        value={perbaikanLogika}
                        onChange={(e) => setPerbaikanLogika(e.target.value)}
                        placeholder="Contoh: adj[v][u] = 1;"
                        className="min-h-[44px] w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] px-3.5 font-mono text-sm text-[#11241E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-[#11241E]">
                        Jelaskan singkat dampak bug logika itu pada getDegree(v):
                      </span>
                      <textarea
                        rows={2}
                        value={penjelasanDampak}
                        onChange={(e) => setPenjelasanDampak(e.target.value)}
                        placeholder="Apa yang terjadi kalau sisi balik tidak ikut diisi?"
                        className="w-full rounded-xl border border-[#CFC8B6] bg-[#FFFFFF] p-3 text-sm text-[#11241E]"
                      />
                    </label>
                  </div>
                )}

              {/* ===================== 3. PRAKTIK KODE JAVA (PK-01 .. PK-10) ===================== */}
              {soalAktif.kategori === "kinerja" && (
                <div className="space-y-4">
                  {soalAktif.daftarKasusUji && (
                    <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#164435]">
                        Skenario Uji Otomatis ({soalAktif.daftarKasusUji.length} kasus)
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#11241E]">
                        {soalAktif.daftarKasusUji.map((u) => (
                          <li key={u.nama} className="font-mono">
                            <span className="font-bold text-[#164435]">{u.nama}:</span>{" "}
                            {u.ringkasan}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="editor-evaluasi-java"
                        className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#11241E]"
                      >
                        <Code2 className="h-4 w-4 text-[#164435]" aria-hidden="true" />
                        Editor Kode Java
                      </label>
                      <button
                        type="button"
                        onClick={() => setKodeJava(soalAktif.kodeAwal || "")}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#EFECE3] px-2.5 text-xs font-bold text-[#42544D] hover:bg-[#E5DFCF]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset Kerangka
                      </button>
                    </div>
                    <textarea
                      id="editor-evaluasi-java"
                      rows={13}
                      spellCheck={false}
                      value={kodeJava}
                      onChange={(e) => setKodeJava(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Tab") {
                          e.preventDefault();
                          const target = e.currentTarget;
                          const start = target.selectionStart;
                          const end = target.selectionEnd;
                          const baru =
                            kodeJava.slice(0, start) + "    " + kodeJava.slice(end);
                          setKodeJava(baru);
                          requestAnimationFrame(() => {
                            target.selectionStart = target.selectionEnd = start + 4;
                          });
                        }
                      }}
                      className="w-full rounded-2xl border border-[#164435]/30 bg-[#11241E] p-4 font-mono text-xs leading-relaxed text-[#F6F3EB] focus:border-[#F6D34B] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {galatKirim && (
                <div className="rounded-xl border border-[#C4533C] bg-[#FBE9E7] px-4 py-3 text-xs font-semibold text-[#8E2A1E]">
                  {galatKirim}
                </div>
              )}

              {/* Baris Aksi */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={indeksAktif <= 0}
                    onClick={() =>
                      indeksAktif > 0 &&
                      setKodeAktif(soalTersaring[indeksAktif - 1].kode)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-3.5 text-xs font-bold text-[#11241E] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={
                      indeksAktif === -1 || indeksAktif >= soalTersaring.length - 1
                    }
                    onClick={() =>
                      indeksAktif < soalTersaring.length - 1 &&
                      setKodeAktif(soalTersaring[indeksAktif + 1].kode)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-3.5 text-xs font-bold text-[#11241E] disabled:opacity-40"
                  >
                    Berikutnya
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={kirimJawaban}
                  disabled={sedangKirim}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#164435] px-5 text-sm font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1D5643] disabled:opacity-60"
                >
                  {sedangKirim ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {soalAktif.kategori === "kinerja"
                      ? "Jalankan & Uji Kode Java"
                      : "Periksa Jawaban"}
                  </span>
                </button>
              </div>

              {/* Panel Hasil & Umpan Balik Otomatis */}
              {hasilTerbaru && (
                <div
                  className={`rounded-2xl border p-4 space-y-3 ${
                    hasilTerbaru.lulus
                      ? "border-[#164435]/40 bg-[#CBEAD5]/50"
                      : "border-[#C4533C]/40 bg-[#FBE9E7]/70"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {hasilTerbaru.lulus ? (
                        <CheckCircle2 className="h-5 w-5 text-[#164435]" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-5 w-5 text-[#8E2A1E]" aria-hidden="true" />
                      )}
                      <p className="text-sm font-extrabold text-[#11241E]">
                        {hasilTerbaru.pesanUtama}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#11241E] px-2.5 py-1 font-mono text-xs font-extrabold text-[#F6D34B]">
                      Skor {hasilTerbaru.skor} / {hasilTerbaru.skorMaks}
                    </span>
                  </div>

                  {/* Error Sintaks Java */}
                  {hasilTerbaru.galatSintaks && hasilTerbaru.galatSintaks.length > 0 && (
                    <ul className="space-y-1 rounded-xl bg-[#11241E] p-3 font-mono text-xs text-[#F6D34B]">
                      {hasilTerbaru.galatSintaks.map((g, idx) => (
                        <li key={idx}>
                          Baris {g.baris}: {g.pesan}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Hasil Kasus Uji Java */}
                  {hasilTerbaru.hasilUji && hasilTerbaru.hasilUji.length > 0 && (
                    <div className="space-y-2">
                      {hasilTerbaru.hasilUji.map((u) => (
                        <div
                          key={u.nama}
                          className="rounded-xl bg-[#F6F3EB] p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[#11241E]">{u.nama}</span>
                            <span
                              className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                                u.lulus
                                  ? "bg-[#CBEAD5] text-[#11241E]"
                                  : "bg-[#FBE9E7] text-[#8E2A1E]"
                              }`}
                            >
                              {u.lulus ? "LULUS" : "GAGAL"}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-[11px] text-[#42544D]">
                            Harapan: {u.harapan}
                          </p>
                          <p className="font-mono text-[11px] text-[#11241E]">
                            Aktual: {u.aktual}
                          </p>
                          {!u.lulus && (
                            <p className="mt-1 text-[11px] font-semibold text-[#8E2A1E]">
                              {u.pesan}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Detail Poin Benar & Perbaikan (Uraian) */}
                  {hasilTerbaru.detailBenar && hasilTerbaru.detailBenar.length > 0 && (
                    <ul className="list-disc pl-5 text-xs text-[#11241E] space-y-0.5">
                      {hasilTerbaru.detailBenar.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  )}
                  {hasilTerbaru.detailPerbaikan &&
                    hasilTerbaru.detailPerbaikan.length > 0 && (
                      <ul className="list-disc pl-5 text-xs font-semibold text-[#8E2A1E] space-y-0.5">
                        {hasilTerbaru.detailPerbaikan.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    )}

                  {/* Pembahasan */}
                  <div className="rounded-xl bg-[#F6F3EB] p-3.5 text-xs leading-relaxed text-[#11241E]">
                    <span className="font-extrabold text-[#164435]">Pembahasan: </span>
                    {hasilTerbaru.pembahasan}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
