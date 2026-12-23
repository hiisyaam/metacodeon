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
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";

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
        <UbinBento className="flex min-h-[60vh] flex-col items-center justify-center p-8">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[var(--tg-ink-muted)]">
            Menyiapkan matriks operasi dan tingkat kesulitan...
          </p>
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  if (galat || !data) {
    return (
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <UbinBento className="p-8">
          <h1 className="font-display text-xl font-extrabold text-[var(--tg-ink)]">
            Topik tidak tersedia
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

  const opTerpilih = data.operasi.find((o) => o.kode === kodeOpTerpilih);
  const selTerpilih = opTerpilih?.level.find((l) => l.nomor === levelTerpilih);
  const infoLevelTerpilih = data.daftarLevel.find((l) => l.id === levelTerpilih);

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="space-y-4">
        <KepalaHalaman
          judul={data.topik.nama}
          subjudul={`${data.topik.kelompokNama} · ${data.topik.kode} · Progres ${data.topik.persenUnit}% (${data.topik.unitDikuasai}/${data.topik.totalUnit} unit dikuasai)`}
          aksi={
            <>
              <Link href="/materi" className="tg-btn tg-btn--surface tg-btn--sm">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Daftar Materi</span>
              </Link>
              {data.topikCepat.map((t) => (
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

        {/* Layout 2 kolom: Matriks kiri + Panel Pilih Level kanan */}
        <div className="tg-bento">
          {/* Kolom kiri: Matriks Operasi x Level */}
          <UbinBento
            className="lg:col-span-8"
            judul="Matriks Operasi x 6 Tingkat Kesulitan (L0 sampai L5)"
            aksi={
              <KepingStatus nada="primary">
                Buka operasi berikut: L{data.topik.levelBukaOperasiBerikut}
              </KepingStatus>
            }
          >
            {/* Legenda status */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <KepingStatus nada="good">
                <Check className="h-3.5 w-3.5" aria-hidden="true" /> Dikuasai
              </KepingStatus>
              <KepingStatus nada="warn">
                <Circle className="h-3 w-3 fill-current" aria-hidden="true" /> Berjalan
              </KepingStatus>
              <KepingStatus>
                <Circle className="h-3 w-3" aria-hidden="true" /> Terbuka
              </KepingStatus>
              <KepingStatus className="opacity-70">
                <Lock className="h-3 w-3" aria-hidden="true" /> Terkunci
              </KepingStatus>
            </div>

            {data.operasi.length === 0 ? (
              <div className="tg-inset p-6 text-center">
                <p className="font-display text-sm font-bold text-[var(--tg-ink)]">
                  Daftar operasi untuk topik {data.topik.nama} sedang disiapkan.
                </p>
                <p className="mt-1 text-xs text-[var(--tg-ink-muted)]">
                  Sementara itu, kamu bisa latihan di topik Singly Linked List atau
                  Stack menggunakan Array.
                </p>
                <div className="mt-4">
                  <Link href="/topik/TP-SLL" className="tg-btn tg-btn--primary tg-btn--sm">
                    Ke Singly Linked List
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-separate border-spacing-y-2">
                  <thead>
                    <tr className="text-left text-[11px] font-bold uppercase tracking-wider text-[var(--tg-ink-muted)]">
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
                          className={`transition-colors ${
                            barisDipilih
                              ? "bg-[var(--tg-surface-2)]"
                              : "bg-[var(--tg-inset)]"
                          }`}
                        >
                          <td className="rounded-l-[18px] py-3 pl-4 pr-3">
                            <p className="font-mono text-sm font-extrabold text-[var(--tg-ink)]">
                              {op.nama}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--tg-ink-muted)]">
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
                                ? "bg-[var(--tg-good)] text-[var(--tg-on-accent)]"
                                : sel.status === "berjalan"
                                  ? "bg-[var(--tg-accent)] text-[var(--tg-on-accent)]"
                                  : sel.status === "terbuka"
                                    ? "bg-[var(--tg-surface)] text-[var(--tg-ink)]"
                                    : "bg-black/10 text-[var(--tg-ink-muted)]";

                            return (
                              <td
                                key={sel.nomor}
                                className="py-2 text-center last:rounded-r-[18px]"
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
                                      ? "outline outline-2 outline-offset-2 outline-[var(--tg-ink)]"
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
              <div className="tg-inset p-4">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--tg-ink-muted)]">
                  <span>Kerangka Kelas Java ({data.topik.kode})</span>
                  <span className="font-mono">renderer: {data.topik.renderer}</span>
                </div>
                <pre className="mt-2 overflow-x-auto rounded-[14px] bg-[#0F241D] p-3.5 font-mono text-xs leading-relaxed text-[#F5F1E8]">
                  <code>{data.topik.kerangkaKelas}</code>
                </pre>
              </div>
            )}
          </UbinBento>

          {/* Kolom kanan: Panel Pilih Level (Hero Butter Tangram) */}
          <aside className="tg-tile tg-tile--butter justify-between lg:col-span-4">
            {opTerpilih && selTerpilih ? (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tg-caps text-[var(--tg-ink-fixed)]">
                      Panel Pilih Level
                    </span>
                    <span className="rounded-full bg-[var(--tg-ink-fixed)] px-3 py-1 text-xs font-bold capitalize text-[#F5F1E8]">
                      L{selTerpilih.nomor} · {selTerpilih.status}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] font-bold opacity-75">
                      {opTerpilih.kode}
                    </p>
                    <h2 className="mt-0.5 font-mono text-2xl font-extrabold">
                      {opTerpilih.nama}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-85">
                      {opTerpilih.ringkasan || opTerpilih.signature}
                    </p>
                  </div>

                  {/* Progres unit */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[18px] bg-black/10 p-3.5">
                      <span className="tg-caps text-[var(--tg-ink-fixed)]">
                        Ronde Bersih
                      </span>
                      <p className="tg-num tg-num--md mt-1">
                        {selTerpilih.progres.rondeBersih}/
                        {selTerpilih.progres.targetRondeBersih}
                      </p>
                    </div>
                    <div className="rounded-[18px] bg-black/10 p-3.5">
                      <span className="tg-caps inline-flex items-center gap-1 text-[var(--tg-ink-fixed)]">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                        <span>Streak</span>
                      </span>
                      <p className="tg-num tg-num--md mt-1">
                        {selTerpilih.progres.streak}/
                        {selTerpilih.progres.targetStreak}
                      </p>
                    </div>
                  </div>

                  {/* Kasus wajib */}
                  <div className="rounded-[18px] bg-black/10 p-3.5">
                    <p className="tg-caps text-[var(--tg-ink-fixed)]">
                      Kasus Wajib Level {selTerpilih.nomor}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selTerpilih.progres.kasusWajib.map((tag) => {
                        const terpenuhi =
                          selTerpilih.progres.kasusTerpenuhi.includes(tag);
                        return (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              terpenuhi
                                ? "bg-[var(--tg-ink-fixed)] text-[#F5F1E8]"
                                : "bg-white/60 text-[var(--tg-ink-fixed)]"
                            }`}
                          >
                            {terpenuhi ? "✓ " : ""}
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Gradasi bantuan level */}
                  {infoLevelTerpilih && (
                    <div className="rounded-[18px] bg-white/75 p-4 text-xs leading-relaxed text-[var(--tg-ink-fixed)]">
                      <p className="font-extrabold uppercase tracking-wide">
                        {infoLevelTerpilih.kode} · {infoLevelTerpilih.julukan}
                      </p>
                      <p className="mt-1 opacity-85">
                        {infoLevelTerpilih.deskripsi}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-[11px] opacity-90">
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

                <div className="mt-2 space-y-3">
                  {galatMulai && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-[16px] bg-[var(--tg-bad)] px-3.5 py-2.5 text-xs font-bold text-[var(--tg-on-accent)]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{galatMulai}</span>
                    </div>
                  )}

                  {selTerpilih.status === "terkunci" ? (
                    <div className="rounded-[18px] bg-black/15 p-4 text-xs font-bold">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Level masih terkunci</span>
                      </div>
                      <p className="mt-1 font-medium opacity-85">
                        {selTerpilih.alasanKunci}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={mulaiAtauLanjutkanRonde}
                      disabled={sedangMulai}
                      className="tg-btn tg-btn--ink w-full"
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

