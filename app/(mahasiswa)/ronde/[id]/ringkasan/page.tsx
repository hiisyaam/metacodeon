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
      <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
        <div className="flex min-h-[60vh] items-center justify-center rounded-[28px] bg-[#F6F3EB]">
          <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
        </div>
      </KerangkaAplikasi>
    );
  }

  const dikuasai = data.progresUnit.status === "dikuasai";
  const levelBerikut = Math.min(5, data.level + 1);

  return (
    <KerangkaAplikasi peran="mahasiswa" namaPengguna={namaUser} subLabelPengguna={subLabel}>
      <div className="mx-auto max-w-4xl space-y-4">
        <section className="rounded-[28px] bg-[#F6F3EB] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[#164435]">
              RINGKASAN RONDE · {data.topik.nama} · {data.operasi.nama}
            </span>
            <span
              className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                data.status === "bersih"
                  ? "bg-[#CBEAD5] text-[#11241E]"
                  : "bg-[#F6D34B] text-[#11241E]"
              }`}
            >
              Status Ronde: {data.status === "bersih" ? "Bersih" : "Dibantu"}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-[#11241E] sm:text-3xl">
            {dikuasai
              ? `Keren! Level ${data.level} ${data.operasi.nama} sudah kamu kuasai.`
              : data.status === "bersih"
                ? "Mantap, ronde bersih bertambah!"
                : "Ronde selesai! Coba lagi dengan varian baru supaya makin lancar."}
          </h1>

          {dikuasai && data.level < 5 && (
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#CBEAD5] p-4 text-sm font-bold text-[#11241E]">
              <Trophy className="h-5 w-5 shrink-0 text-[#164435]" aria-hidden="true" />
              <span>
                Level {levelBerikut} sekarang sudah terbuka. Kamu bisa langsung
                naik level atau ulangi Level {data.level} kapan saja.
              </span>
            </div>
          )}

          {/* Kartu progres & skor 2 komponen (tanpa satu nilai total!) */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-[#EFECE3] p-4">
              <span className="text-xs font-bold text-[#42544D]">Ronde Bersih</span>
              <p className="mt-1 text-2xl font-extrabold text-[#11241E]">
                {data.progresUnit.rondeBersih} / {data.progresUnit.targetRondeBersih}
              </p>
            </div>
            <div className="rounded-2xl bg-[#EFECE3] p-4">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#42544D]">
                <Flame className="h-3.5 w-3.5 text-[#B93815]" aria-hidden="true" />
                <span>Streak</span>
              </span>
              <p className="mt-1 text-2xl font-extrabold text-[#11241E]">
                {data.progresUnit.streak} / {data.progresUnit.targetStreak}
              </p>
            </div>
            <div className="rounded-2xl bg-[#CBEAD5] p-4">
              <span className="text-xs font-bold text-[#244136]">
                K1 · Analisis &amp; Algoritma
              </span>
              <p className="mt-1 text-2xl font-extrabold text-[#11241E]">
                {data.rondeInfo.skorK1}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F6D34B]/60 p-4">
              <span className="text-xs font-bold text-[#11241E]/80">
                K2 · Implementasi &amp; Debug
              </span>
              <p className="mt-1 text-2xl font-extrabold text-[#11241E]">
                {data.rondeInfo.skorK2}
              </p>
            </div>
          </div>

          {/* Rincian butir dinilai */}
          {data.rondeInfo.daftarSkorButir &&
            data.rondeInfo.daftarSkorButir.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#42544D]">
                  Rincian Penilaian Indikator di Ronde Ini
                </h2>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {data.rondeInfo.daftarSkorButir.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl bg-[#F6F3EB] px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-[#11241E]">
                        Tahap {b.tahapan} ·{" "}
                        <span className="font-mono font-bold text-[#164435]">
                          {b.indikatorId}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono font-extrabold text-[#11241E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#164435]" aria-hidden="true" />
                        <span>{Math.round(b.skor * 100)}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {dikuasai && data.level < 5 ? (
              <button
                type="button"
                disabled={sedangMulai}
                onClick={() => void mulaiRondeBaru(levelBerikut)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F6D34B] px-6 text-sm font-extrabold text-[#11241E] hover:bg-[#EBC435]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Lanjut ke Level {levelBerikut}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={sedangMulai}
                onClick={() => void mulaiRondeBaru(data.level)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F6D34B] px-6 text-sm font-extrabold text-[#11241E] hover:bg-[#EBC435]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Ronde Berikutnya (Varian Baru)</span>
              </button>
            )}

            <Link
              href={`/topik/${data.topik.kode}`}
              className="inline-flex min-h-[48px] items-center rounded-xl bg-[#164435] px-5 text-sm font-bold text-[#F6F3EB] hover:bg-[#1E5945]"
            >
              Kembali ke Matriks Topik
            </Link>
            <Link
              href="/progres"
              className="inline-flex min-h-[48px] items-center rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-5 text-sm font-bold text-[#11241E] hover:bg-[#E5DFCF]"
            >
              Lihat Rapor Lengkap
            </Link>
          </div>
        </section>
      </div>
    </KerangkaAplikasi>
  );
}
