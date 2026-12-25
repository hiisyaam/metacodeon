"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Flame,
  Loader2,
  Play,
  Trophy,
} from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";
import { TeksKode } from "@/components/kode/TeksKode";
import {
  KAMUS_INDIKATOR,
  type KodeIndikator,
} from "@/lib/asesmen/mesin-asesmen";
import {
  formatLabelLevel,
  labelStatusSesi,
} from "@/lib/tampilan/label-mahasiswa";

interface DataRingkasan {
  id: string;
  topik: { kode: string; nama: string };
  operasi: { kode: string; nama: string };
  level: number;
  status: string;
  konteks: string;
  tagKasus: string;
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
    skorK1: number;
    skorK2: number;
    daftarSkorButir?: {
      indikatorId: string;
      skor: number;
      tahapan: number;
      kode: string;
    }[];
  };
}

export default function HalamanRingkasanRonde({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<DataRingkasan | null>(null);
  const [namaUser, setNamaUser] = useState("Pelajar");
  const [subLabel, setSubLabel] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [sedangMulai, setSedangMulai] = useState(false);

  useEffect(() => {
    const muat = async () => {
      try {
        const [resR, resS] = await Promise.all([
          fetch(`/api/ronde/${id}`),
          fetch("/api/auth/saya"),
        ]);
        if (resR.ok) setData(await resR.json());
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
  }, [id]);

  const mulaiRondeBaru = async (levelTujuan: number) => {
    if (!data) return;
    setSedangMulai(true);
    try {
      const res = await fetch("/api/ronde", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          operasiKode: data.operasi.kode,
          level: levelTujuan,
        }),
      });
      const json = await res.json();
      if (res.ok && json.rondeId) {
        router.push(`/ronde/${json.rondeId}`);
      }
    } finally {
      setSedangMulai(false);
    }
  };

  if (memuat || !data) {
    return (
      <KerangkaAplikasi
        peran="mahasiswa"
        namaPengguna={namaUser}
        subLabelPengguna={subLabel}
      >
        <UbinBento className="flex min-h-[60vh] items-center justify-center">
          <Loader2
            className="h-7 w-7 animate-spin text-[var(--tg-primary)]"
            aria-hidden="true"
          />
        </UbinBento>
      </KerangkaAplikasi>
    );
  }

  const dikuasai = data.progresUnit.status === "dikuasai";
  const levelBerikut = Math.min(5, data.level + 1);

  return (
    <KerangkaAplikasi
      peran="mahasiswa"
      namaPengguna={namaUser}
      subLabelPengguna={subLabel}
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul={`Ringkasan Latihan · ${data.operasi.nama}`}
          subjudul={`${data.topik.nama} · ${formatLabelLevel(data.level)} · ${data.konteks}`}
          aksi={
            <KepingStatus nada={data.status === "bersih" ? "good" : "warn"}>
              {labelStatusSesi(data.status)}
            </KepingStatus>
          }
        />

        <UbinBento className="p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)] sm:text-3xl">
            {dikuasai ? (
              <TeksKode
                teks={`Keren! Level ${data.level} untuk ${data.operasi.nama} sudah kamu kuasai.`}
              />
            ) : data.status === "bersih" ? (
              "Mantap, sesi mandiri bertambah!"
            ) : (
              "Sesi selesai! Coba lagi dengan kasus baru supaya makin lancar."
            )}
          </h2>

          {dikuasai && data.level < 5 && (
            <div className="flex items-center gap-3 rounded-[20px] bg-[var(--tg-good)] p-4 text-sm font-bold text-[var(--tg-on-accent)]">
              <Trophy className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {formatLabelLevel(levelBerikut)} sekarang sudah terbuka. Kamu
                bisa langsung naik level atau ulangi Level {data.level} kapan
                saja.
              </span>
            </div>
          )}

          {/* Kartu progres & skor 2 bidang */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="tg-inset p-4">
              <span className="tg-caps">Sesi Mandiri</span>
              <p className="tg-num tg-num--md mt-1 text-[var(--tg-ink)]">
                {data.progresUnit.rondeBersih} /{" "}
                {data.progresUnit.targetRondeBersih}
              </p>
            </div>
            <div className="tg-inset p-4">
              <span className="tg-caps inline-flex items-center gap-1">
                <Flame
                  className="h-3.5 w-3.5 text-[#C94D34]"
                  aria-hidden="true"
                />
                <span>Beruntun</span>
              </span>
              <p className="tg-num tg-num--md mt-1 text-[var(--tg-ink)]">
                {data.progresUnit.streak} / {data.progresUnit.targetStreak}
              </p>
            </div>
            <div className="rounded-[20px] bg-[var(--tg-good)] p-4 text-[var(--tg-on-accent)]">
              <span className="tg-caps text-[var(--tg-ink-fixed)]">
                Analisis &amp; Algoritma
              </span>
              <p className="tg-num tg-num--md mt-1">{data.rondeInfo.skorK1}</p>
            </div>
            <div className="rounded-[20px] bg-[var(--tg-accent)] p-4 text-[var(--tg-on-accent)]">
              <span className="tg-caps text-[var(--tg-ink-fixed)]">
                Implementasi &amp; Debugging
              </span>
              <p className="tg-num tg-num--md mt-1">{data.rondeInfo.skorK2}</p>
            </div>
          </div>

          {/* Rincian keterampilan yang dinilai */}
          {data.rondeInfo.daftarSkorButir &&
            data.rondeInfo.daftarSkorButir.length > 0 && (
              <div className="tg-inset p-4">
                <h3 className="tg-caps">
                  Rincian Penilaian Keterampilan di Sesi Ini
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {data.rondeInfo.daftarSkorButir.map((b, i) => {
                    const meta =
                      KAMUS_INDIKATOR[b.indikatorId as KodeIndikator];
                    return (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-3 rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-semibold text-[var(--tg-ink)]">
                          Tahap {b.tahapan} ·{" "}
                          {meta ? meta.teks : "Pemecahan masalah"}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono font-extrabold text-[var(--tg-ink)]">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[var(--tg-link-accent)]"
                            aria-hidden="true"
                          />
                          <span>{Math.round(b.skor * 100)}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {dikuasai && data.level < 5 ? (
              <button
                type="button"
                disabled={sedangMulai}
                onClick={() => void mulaiRondeBaru(levelBerikut)}
                className="tg-btn tg-btn--accent"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Lanjut ke Level {levelBerikut}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={sedangMulai}
                onClick={() => void mulaiRondeBaru(data.level)}
                className="tg-btn tg-btn--accent"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Latihan Berikutnya (Kasus Baru)</span>
              </button>
            )}

            <Link
              href={`/topik/${data.topik.kode}`}
              className="tg-btn tg-btn--primary"
            >
              Kembali ke Matriks Topik
            </Link>
            <Link href="/progres" className="tg-btn tg-btn--soft">
              Lihat Rapor Lengkap
            </Link>
          </div>
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
