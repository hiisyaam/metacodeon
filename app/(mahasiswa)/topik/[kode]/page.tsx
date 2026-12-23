"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Circle,
  Flame,
  Loader2,
  Lock,
  Play,
  AlertCircle,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";

interface SelLevel {
  nomor: number;
  status: "terkunci" | "terbuka" | "berjalan" | "dikuasai";
  alasanKunci?: string;
  progres: {
    rondeSelesai: number;
    rondeBersih: number;
    streak: number;
    targetRondeBersih: number;
    targetStreak: number;
    kasusTerpenuhi: string[];
    kasusWajib: string[];
  };
}

interface BarisOperasi {
  id: string;
  kode: string;
  nama: string;
  signature: string;
  ringkasan: string;
  wajib: boolean;
  siapMain: boolean;
  prasyaratNama: string | null;
  jumlahDikuasai: number;
  level: SelLevel[];
}

interface InfoLevel {
  id: number;
  kode: string;
  nama: string;
  julukan: string;
  deskripsi: string;
  aturan: Record<string, string | number>;
}

interface DataTopik {
  topik: {
    kode: string;
    nama: string;
    deskripsi: string;
    renderer: string;
    kerangkaKelas: string;
    modeLevel: string;
    levelBukaOperasiBerikut: number;
    kelompokNama: string;
    unitDikuasai: number;
    totalUnit: number;
    persenUnit: number;
  };
  daftarLevel: InfoLevel[];
  topikCepat: { kode: string; nama: string }[];
  operasi: BarisOperasi[];
}

export default function HalamanMatriksTopik({
  params,
}: {
  params: Promise<{ kode: string }>;
}) {
  const { kode } = use(params);
  const router = useRouter();

  const [data, setData] = useState<DataTopik | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState<string | null>(null);

  const [kodeOpTerpilih, setKodeOpTerpilih] = useState<string>("");
  const [levelTerpilih, setLevelTerpilih] = useState<number>(0);
  const [sedangMulai, setSedangMulai] = useState(false);
  const [galatMulai, setGalatMulai] = useState<string | null>(null);

  useEffect(() => {
    const muat = async () => {
      setMemuat(true);
      setGalat(null);
      try {
        const [resTopik, resSaya] = await Promise.all([
          fetch(`/api/topik/${kode}`),
          fetch("/api/auth/saya"),
        ]);
        if (!resTopik.ok) {
          setGalat("Topik tidak ditemukan atau gagal dimuat.");
          return;
        }
        const json: DataTopik = await resTopik.json();
        setData(json);

        // Pilih otomatis operasi & level pertama yang terbuka/berjalan
        let opAwal = json.operasi[0]?.kode || "";
        let lvlAwal = 0;
        for (const op of json.operasi) {
          const aktif = op.level.find(
            (l) => l.status === "berjalan" || l.status === "terbuka",
          );
          if (aktif) {
            opAwal = op.kode;
            lvlAwal = aktif.nomor;
            break;
          }
        }
        setKodeOpTerpilih(opAwal);
        setLevelTerpilih(lvlAwal);

        if (resSaya.ok) {
          const jsonSaya = await resSaya.json();
          setNamaUser(jsonSaya.user?.nama || "Pelajar");
          setSubLabel(jsonSaya.user?.nim || jsonSaya.user?.username || "");
        }
      } catch {
        setGalat("Gagal menghubungi server saat membuka topik.");
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, [kode]);

  const mulaiAtauLanjutkanRonde = async () => {
    if (!kodeOpTerpilih) return;
    setSedangMulai(true);
    setGalatMulai(null);
    try {
      const res = await fetch("/api/ronde", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          operasiKode: kodeOpTerpilih,
          level: levelTerpilih,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setGalatMulai(json.galat?.pesan || "Gagal memulai ronde latihan.");
        setSedangMulai(false);
        return;
      }
      router.push(`/ronde/${json.rondeId}`);
    } catch {
      setGalatMulai("Koneksi terputus saat memulai ronde.");
      setSedangMulai(false);
    }
  };

  if (memuat) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-[28px] bg-[#F6F3EB] p-8">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#42544D]">
            Menyiapkan matriks operasi dan tingkat kesulitan...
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
            Topik tidak tersedia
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

  const opTerpilih = data.operasi.find((o) => o.kode === kodeOpTerpilih);
  const selTerpilih = opTerpilih?.level.find((l) => l.nomor === levelTerpilih);
  const infoLevelTerpilih = data.daftarLevel.find((l) => l.id === levelTerpilih);

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        {/* Kepala halaman */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
              {data.topik.nama}
            </h1>
            <p className="mt-0.5 text-sm text-[#CBEAD5]">
              {data.topik.kelompokNama} · {data.topik.kode} · Progres unit{" "}
              {data.topik.persenUnit}% ({data.topik.unitDikuasai} /{" "}
              {data.topik.totalUnit} unit dikuasai)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/materi"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CBEAD5]/40 px-4 text-xs font-bold text-[#F6F3EB] hover:bg-[#1E5945]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Daftar Materi</span>
            </Link>
            {data.topikCepat.map((t) => (
              <Link
                key={t.kode}
                href={`/topik/${t.kode}`}
                className={`inline-flex min-h-[44px] items-center rounded-xl px-4 text-xs font-bold transition-colors ${
                  t.kode === data.topik.kode
                    ? "bg-[#11241E] text-[#F6F3EB]"
                    : "bg-[#F6F3EB] text-[#11241E] hover:bg-[#EFECE3]"
                }`}
              >
                {t.nama}
              </Link>
            ))}
          </div>
        </div>

        {/* Layout 2 kolom: Matriks kiri + Panel Pilih Level kanan */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Kolom kiri: Matriks Operasi x Level */}
          <section className="rounded-[24px] bg-[#F6F3EB] p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#11241E]">
                Matriks Operasi x 6 Tingkat Kesulitan (L0 sampai L5)
              </h2>
              <span className="rounded-lg bg-[#164435] px-3 py-1 text-xs font-bold text-[#F6F3EB]">
                Buka operasi berikut: L{data.topik.levelBukaOperasiBerikut}
              </span>
            </div>

            {/* Legenda status */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#CBEAD5] px-2.5 py-1 font-bold text-[#11241E]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" /> Dikuasai
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6D34B] px-2.5 py-1 font-bold text-[#11241E]">
                <Circle className="h-3 w-3 fill-current" aria-hidden="true" /> Berjalan
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFC8B6] bg-white px-2.5 py-1 font-bold text-[#11241E]">
                <Circle className="h-3 w-3" aria-hidden="true" /> Terbuka
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E7E2D4] px-2.5 py-1 font-semibold text-[#42544D]">
                <Lock className="h-3 w-3" aria-hidden="true" /> Terkunci
              </span>
            </div>

            {data.operasi.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-[#EFECE3] p-6 text-center">
                <p className="text-sm font-bold text-[#11241E]">
                  Daftar operasi untuk topik {data.topik.nama} sedang disiapkan.
                </p>
                <p className="mt-1 text-xs text-[#42544D]">
                  Sementara itu, kamu bisa latihan di topik Singly Linked List atau
                  Stack menggunakan Array.
                </p>
                <Link
                  href="/topik/TP-SLL"
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#164435] px-5 text-xs font-bold text-[#F6F3EB]"
                >
                  Ke Singly Linked List
                </Link>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-separate border-spacing-y-2">
                  <thead>
                    <tr className="text-left text-[11px] font-bold uppercase tracking-wider text-[#42544D]">
                      <th className="pb-1 pl-3">Operasi</th>
                      {[0, 1, 2, 3, 4, 5].map((l) => (
                        <th key={l} className="pb-1 text-center">
                          L{l}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.operasi.map((op) => {
                      const barisDipilih = op.kode === kodeOpTerpilih;
                      return (
                        <tr
                          key={op.kode}
                          className={`rounded-2xl transition-colors ${
                            barisDipilih ? "bg-[#E7E2D4]" : "bg-[#EFECE3]/70"
                          }`}
                        >
                          <td className="rounded-l-2xl py-3 pl-3.5 pr-3">
                            <p className="font-mono text-sm font-extrabold text-[#11241E]">
                              {op.nama}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#42544D]">
                              {op.jumlahDikuasai}/6 level dikuasai
                              {op.prasyaratNama
                                ? ` · Setelah ${op.prasyaratNama}`
                                : " · Operasi pembuka"}
                            </p>
                          </td>
                          {op.level.map((sel) => {
                            const aktif =
                              barisDipilih && sel.nomor === levelTerpilih;
                            const gayaStatus =
                              sel.status === "dikuasai"
                                ? "bg-[#CBEAD5] text-[#11241E]"
                                : sel.status === "berjalan"
                                  ? "bg-[#F6D34B] text-[#11241E]"
                                  : sel.status === "terbuka"
                                    ? "border border-[#11241E]/30 bg-white text-[#11241E]"
                                    : "bg-[#E2DDD0] text-[#5B6863]";

                            return (
                              <td
                                key={sel.nomor}
                                className="py-2 text-center last:rounded-r-2xl"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setKodeOpTerpilih(op.kode);
                                    setLevelTerpilih(sel.nomor);
                                    setGalatMulai(null);
                                  }}
                                  aria-label={`${op.nama} Level ${sel.nomor}, status ${sel.status}`}
                                  aria-pressed={aktif}
                                  className={`mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-105 ${gayaStatus} ${
                                    aktif
                                      ? "ring-2 ring-[#11241E] ring-offset-2 ring-offset-[#F6F3EB]"
                                      : ""
                                  }`}
                                >
                                  {sel.status === "dikuasai" && (
                                    <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                                  )}
                                  {sel.status === "berjalan" && (
                                    <Circle className="h-3 w-3 fill-current" aria-hidden="true" />
                                  )}
                                  {sel.status === "terbuka" && (
                                    <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  {sel.status === "terkunci" && (
                                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Kerangka Kelas Java */}
            {data.topik.kerangkaKelas && (
              <div className="mt-5 rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#42544D]">
                  <span>Kerangka Kelas Java ({data.topik.kode})</span>
                  <span className="font-mono">renderer: {data.topik.renderer}</span>
                </div>
                <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed text-[#11241E]">
                  <code>{data.topik.kerangkaKelas}</code>
                </pre>
              </div>
            )}
          </section>

          {/* Kolom kanan: Panel Pilih Level (Mustard Gold) */}
          <aside className="flex flex-col justify-between rounded-[24px] bg-[#F6D34B] p-6 text-[#11241E] lg:col-span-4">
            {opTerpilih && selTerpilih ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">Panel Pilih Level</span>
                    <span className="rounded-lg bg-[#11241E] px-2.5 py-1 text-xs font-bold capitalize text-[#F6F3EB]">
                      L{selTerpilih.nomor} · {selTerpilih.status}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-[11px] font-bold text-[#11241E]/75">
                    {opTerpilih.kode}
                  </p>
                  <h2 className="mt-0.5 font-mono text-2xl font-extrabold text-[#11241E]">
                    {opTerpilih.nama}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#11241E]/85">
                    {opTerpilih.ringkasan || opTerpilih.signature}
                  </p>

                  {/* Progres unit */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#11241E]/10 p-3">
                      <span className="text-[11px] font-bold uppercase text-[#11241E]/75">
                        Ronde Bersih
                      </span>
                      <p className="mt-1 text-xl font-extrabold">
                        {selTerpilih.progres.rondeBersih} /{" "}
                        {selTerpilih.progres.targetRondeBersih}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241E]/10 p-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#11241E]/75">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                        <span>Streak</span>
                      </span>
                      <p className="mt-1 text-xl font-extrabold">
                        {selTerpilih.progres.streak} /{" "}
                        {selTerpilih.progres.targetStreak}
                      </p>
                    </div>
                  </div>

                  {/* Kasus wajib */}
                  <div className="mt-3 rounded-xl bg-[#11241E]/10 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#11241E]/75">
                      Kasus Wajib Level {selTerpilih.nomor}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selTerpilih.progres.kasusWajib.map((tag) => {
                        const terpenuhi =
                          selTerpilih.progres.kasusTerpenuhi.includes(tag);
                        return (
                          <span
                            key={tag}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                              terpenuhi
                                ? "bg-[#11241E] text-[#F6F3EB]"
                                : "border border-[#11241E]/40 text-[#11241E]"
                            }`}
                          >
                            {terpenuhi ? "v " : ""}
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Gradasi bantuan level */}
                  {infoLevelTerpilih && (
                    <div className="mt-3 rounded-xl bg-[#F6F3EB]/75 p-4 text-xs leading-relaxed text-[#11241E]">
                      <p className="font-extrabold uppercase tracking-wide text-[#164435]">
                        {infoLevelTerpilih.kode} · {infoLevelTerpilih.julukan}
                      </p>
                      <p className="mt-1 text-[#244136]">
                        {infoLevelTerpilih.deskripsi}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-[11px] text-[#2B433A]">
                        {infoLevelTerpilih.aturan?.visualisasi && (
                          <li>
                            <strong>Visualisasi:</strong>{" "}
                            {String(infoLevelTerpilih.aturan.visualisasi)}
                          </li>
                        )}
                        {infoLevelTerpilih.aturan?.kodeJava && (
                          <li>
                            <strong>Kode Java:</strong>{" "}
                            {String(infoLevelTerpilih.aturan.kodeJava)}
                          </li>
                        )}
                        {infoLevelTerpilih.aturan?.petunjuk && (
                          <li>
                            <strong>Petunjuk:</strong>{" "}
                            {String(infoLevelTerpilih.aturan.petunjuk)}
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  {galatMulai && (
                    <div
                      role="alert"
                      className="mb-3 flex items-start gap-2 rounded-xl bg-[#B93815] px-3.5 py-2.5 text-xs font-bold text-[#F6F3EB]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{galatMulai}</span>
                    </div>
                  )}

                  {selTerpilih.status === "terkunci" ? (
                    <div className="rounded-xl bg-[#11241E]/15 p-3.5 text-xs font-bold text-[#11241E]">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Level masih terkunci</span>
                      </div>
                      <p className="mt-1 font-medium text-[#11241E]/85">
                        {selTerpilih.alasanKunci}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={mulaiAtauLanjutkanRonde}
                      disabled={sedangMulai}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#11241E] px-5 text-sm font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1E352D] disabled:opacity-60"
                    >
                      {sedangMulai ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Menyiapkan ronde...</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {selTerpilih.status === "berjalan"
                              ? "Lanjutkan Ronde"
                              : selTerpilih.status === "dikuasai"
                                ? "Latih Ulang Level Ini"
                                : "Mulai Ronde Baru"}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p className="text-sm font-semibold">
                Klik salah satu sel di matriks untuk melihat rincian level dan
                memulai ronde.
              </p>
            )}
          </aside>
        </div>
      </div>
    </KerangkaAplikasi>
  );
}
