"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  HelpCircle,
  Layers,
  Palette,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";

export type TargetSorotanPanduan =
  | "ringkas"
  | "nav-semua"
  | "nav-materi"
  | "bawah-pulau"
  | "siap";

interface PropsPanduanPemula {
  terbuka: boolean;
  namaPengguna: string;
  saatTutup: (tandaiSelesai: boolean) => void;
  saatUbahTarget?: (target: TargetSorotanPanduan | null) => void;
}

const TOTAL_LANGKAH = 5;

export function kunciPenyimpananPanduan(pengenal: string): string {
  const bersih = (pengenal || "pelajar").trim().toLowerCase();
  return `metacodeon_panduan_pemula_v1::${bersih}`;
}

export function PanduanPemula({
  terbuka,
  namaPengguna,
  saatTutup,
  saatUbahTarget,
}: PropsPanduanPemula) {
  const router = useRouter();
  const [langkah, setLangkah] = useState(0);

  useEffect(() => {
    if (terbuka) {
      setLangkah(0);
    }
  }, [terbuka]);

  useEffect(() => {
    if (!saatUbahTarget) return;
    if (!terbuka) {
      saatUbahTarget(null);
      return;
    }
    const petaTarget: TargetSorotanPanduan[] = [
      "ringkas",
      "nav-semua",
      "nav-materi",
      "bawah-pulau",
      "siap",
    ];
    saatUbahTarget(petaTarget[langkah] ?? null);
  }, [terbuka, langkah, saatUbahTarget]);

  useEffect(() => {
    if (!terbuka) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tanganiTombol = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        saatTutup(true);
      } else if (e.key === "ArrowRight" && langkah < TOTAL_LANGKAH - 1) {
        setLangkah((l) => Math.min(TOTAL_LANGKAH - 1, l + 1));
      } else if (e.key === "ArrowLeft" && langkah > 0) {
        setLangkah((l) => Math.max(0, l - 1));
      }
    };
    window.addEventListener("keydown", tanganiTombol);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", tanganiTombol);
    };
  }, [terbuka, langkah, saatTutup]);

  if (!terbuka) return null;

  const namaSapa = namaPengguna.trim().split(/\s+/)[0] || "Pelajar";

  const pergiKe = (tujuan: string) => {
    saatTutup(true);
    router.push(tujuan);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="judul-panduan-pemula"
    >
      {/* Latar redup di belakang modal */}
      <div
        className="fixed inset-0 bg-[var(--tg-scrim)] backdrop-blur-[2px]"
        onClick={() => saatTutup(true)}
      />

      {/* Kotak Panduan Bergaya Tangram */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-[var(--tg-surface)] text-[var(--tg-ink)]">
        {/* Header Panduan */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--tg-line-2)] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-accent)] text-[#12241E]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="tg-caps">Panduan Pemula Metacodeon</p>
              <p className="text-xs font-bold text-[var(--tg-ink-2)]">
                Langkah {langkah + 1} dari {TOTAL_LANGKAH}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => saatTutup(true)}
            aria-label="Tutup panduan pemula"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bilah Indikator 5 Langkah */}
        <div className="flex gap-1.5 px-5 pt-4 sm:px-7" aria-hidden="true">
          {Array.from({ length: TOTAL_LANGKAH }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              tabIndex={-1}
              onClick={() => setLangkah(idx)}
              className={`h-2 flex-1 rounded-full transition-colors ${
                idx === langkah
                  ? "bg-[var(--tg-primary)]"
                  : idx < langkah
                    ? "bg-[var(--tg-good-mark)]"
                    : "bg-[var(--tg-inset)]"
              }`}
            />
          ))}
        </div>

        {/* Isi Langkah (dapat digulir rapi bila layar pendek) */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {/* LANGKAH 1: SELAMAT DATANG & ALUR SINGKAT */}
          {langkah === 0 && (
            <div className="space-y-4">
              <h2
                id="judul-panduan-pemula"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]"
              >
                Halo, {namaSapa}! Yuk kenalan dulu dengan Metacodeon
              </h2>
              <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                Sebelum mulai belajar, panduan singkat 1 menit ini akan mengenalkan setiap panel dan langkah belajar di Metacodeon supaya kamu tidak bingung dan bisa belajar dengan tenang.
              </p>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {[
                  {
                    no: "1",
                    judul: "Pemanasan Pointer",
                    isi: "Latihan ringan membiasakan cara baca node, head, tail, dan next.",
                    ikon: Compass,
                  },
                  {
                    no: "2",
                    judul: "Pengantar & Materi Operasi",
                    isi: "Baca konsep dasar, amati simulasi 2D, dan pelajari contoh kode Java tanpa terburu-buru.",
                    ikon: BookOpen,
                  },
                  {
                    no: "3",
                    judul: "Latihan Penguatan",
                    isi: "Setelah paham materinya, klik Lanjut untuk menjawab 3 soal cek pemahaman.",
                    ikon: Layers,
                  },
                  {
                    no: "4",
                    judul: "Uji Akhir 6 Tahap & Rapor",
                    isi: "Uji kemampuan pemecahan masalah sampai kode Java lulus tes otomatis dan nilai tercatat rapi.",
                    ikon: Award,
                  },
                ].map((kartu) => {
                  const Ikon = kartu.ikon;
                  return (
                    <div key={kartu.no} className="tg-inset space-y-1.5 p-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] font-mono text-xs font-extrabold text-[var(--tg-on-primary)]">
                          {kartu.no}
                        </span>
                        <Ikon className="h-4 w-4 text-[var(--tg-primary)]" aria-hidden="true" />
                        <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                          {kartu.judul}
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                        {kartu.isi}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LANGKAH 2: PENGENALAN 4 PANEL MENU NAVIGASI */}
          {langkah === 1 && (
            <div className="space-y-4">
              <h2
                id="judul-panduan-pemula"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]"
              >
                Kenali 4 Panel di Menu Navigasi
              </h2>
              <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                Di bilah samping kiri (atau tombol menu di pojok kanan atas pada layar HP), kamu akan menemukan empat panel utama:
              </p>

              <div className="space-y-2.5">
                {[
                  {
                    nama: "Daftar Materi",
                    badge: "Menu Utama",
                    isi: "Berisi 5 kelompok materi (Linked List, Queue, Stack, Tree, Graph) dengan 17 topik lengkap. Pilih topik yang sedang kamu pelajari dari sini.",
                    ikon: BookOpen,
                  },
                  {
                    nama: "Pemanasan Pointer",
                    badge: "Disarankan di Awal",
                    isi: "Latihan pemanasan singkat mengenai cara kerja referensi objek dan pointer di Java. Sangat membantu dikerjakan di awal agar kamu tidak keliru saat memanipulasi pointer pada operasi utama.",
                    ikon: Compass,
                  },
                  {
                    nama: "Bank 40 Soal",
                    badge: "Evaluasi Tambahan",
                    isi: "Kumpulan soal evaluasi per kelompok materi. Nilaimu dihitung proporsional berdasarkan materi yang kamu kerjakan.",
                    ikon: ClipboardCheck,
                  },
                  {
                    nama: "Progres & Rapor",
                    badge: "Pantau Nilai",
                    isi: "Menampilkan ringkasan nilai pemecahan masalah, capaian setiap indikator, dan daftar topik yang sudah tuntas.",
                    ikon: TrendingUp,
                  },
                ].map((panel) => {
                  const Ikon = panel.ikon;
                  return (
                    <div
                      key={panel.nama}
                      className="tg-inset flex items-start gap-3 p-4"
                    >
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] text-[var(--tg-on-primary)]">
                        <Ikon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                            {panel.nama}
                          </p>
                          <span className="tg-chip tg-chip--warn text-[10px]">
                            {panel.badge}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                          {panel.isi}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LANGKAH 3: CARA BELAJAR DI DALAM SETIAP TOPIK */}
          {langkah === 2 && (
            <div className="space-y-4">
              <h2
                id="judul-panduan-pemula"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]"
              >
                Cara Belajar Tenang di Dalam Setiap Topik
              </h2>
              <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                Saat kamu membuka satu topik (misalnya Singly Linked List), alurnya sudah disusun berurutan supaya kamu cukup fokus satu langkah pada satu waktu:
              </p>

              <ol className="space-y-3">
                <li className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] font-mono text-xs font-extrabold text-[var(--tg-on-primary)]">
                    0
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Langkah 0: Pengantar Materi
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Pahami dulu apa itu struktur datanya, analogi sehari-hari, komponen utama, dan bentuk kelas Java. Belum ada soal di tahap ini.
                    </p>
                  </div>
                </li>

                <li className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tg-accent)] font-mono text-xs font-extrabold text-[#12241E]">
                    1-4
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Operasi Inti (Dipisah: Materi dulu, baru Latihan)
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Di tiap operasi, baca penjelasan dan mainkan simulasi 2D dulu sampai paham. Setelah siap, klik tombol Lanjut ke Latihan untuk menjawab 3 soal. Kamu juga bisa klik Baca Ulang Materi kapan saja.
                    </p>
                  </div>
                </li>

                <li className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tg-good)] font-mono text-xs font-extrabold text-[#12241E]">
                    6
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Uji Akhir 6 Tahapan
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Setelah seluruh operasi inti tuntas, Uji Akhir terbuka otomatis: mulai dari cek konsep, visualisasi, studi kasus, susun langkah, pseudocode, sampai uji kode Java otomatis.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          )}

          {/* LANGKAH 4: PANEL PROGRES, TEMA, & BANTUAN */}
          {langkah === 3 && (
            <div className="space-y-4">
              <h2
                id="judul-panduan-pemula"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--tg-ink)]"
              >
                Panel Progres, Tema Nyaman, &amp; Tombol Bantuan
              </h2>
              <p className="text-sm tg-prosa text-[var(--tg-ink-2)]">
                Di bagian bawah menu samping, ada tiga kontrol berguna yang bisa kamu pakai kapan saja selama sesi belajar:
              </p>

              <div className="space-y-2.5">
                <div className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-good)] text-[#12241E]">
                    <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Kartu Progres Belajar
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Menunjukkan persentase ketuntasanmu secara real-time. Semua jawaban dan nilaimu otomatis tersimpan di akunmu.
                    </p>
                  </div>
                </div>

                <div className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-surface)] text-[var(--tg-ink)]">
                    <Palette className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Mode Terang/Gelap &amp; Pilihan Skema Warna
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Gunakan tombol Gelap/Terang atau Skema untuk mengatur warna tampilan yang paling nyaman di matamu.
                    </p>
                  </div>
                </div>

                <div className="tg-inset flex items-start gap-3 p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-accent)] text-[#12241E]">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-extrabold text-[var(--tg-ink)]">
                      Tombol Panduan Panel
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--tg-ink-2)]">
                      Jika suatu saat lupa letak menu atau alur belajarnya, klik tombol Panduan Panel (ikon tanda tanya) untuk membuka ulang panduan ini.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LANGKAH 5: SIAP MULAI */}
          {langkah === 4 && (
            <div className="space-y-5">
              <div className="rounded-[22px] bg-[var(--tg-good)] p-5 text-[#12241E]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="tg-caps text-[#0E4A3A]">Siap Memulai</span>
                </div>
                <h2
                  id="judul-panduan-pemula"
                  className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#12241E]"
                >
                  Kamu sudah siap mencoba Metacodeon!
                </h2>
                <p className="mt-2 text-sm tg-prosa text-[#2D443C]">
                  Saran terbaik untuk pertama kali: kerjakan Pemanasan Pointer sebentar, lalu buka Daftar Materi dan pilih topik yang ingin dipelajari (misalnya Singly Linked List).
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => pergiKe("/pemanasan")}
                  className="tg-btn tg-btn--primary w-full"
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Mulai dari Pemanasan Pointer</span>
                </button>
                <button
                  type="button"
                  onClick={() => pergiKe("/materi")}
                  className="tg-btn tg-btn--accent w-full"
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Langsung ke Daftar Materi</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigasi Panduan */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--tg-line-2)] px-5 py-4 sm:px-7">
          {langkah > 0 ? (
            <button
              type="button"
              onClick={() => setLangkah((l) => Math.max(0, l - 1))}
              className="tg-btn tg-btn--soft tg-btn--sm"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => saatTutup(true)}
              className="tg-btn tg-btn--soft tg-btn--sm"
            >
              <span>Lewati Panduan</span>
            </button>
          )}

          {langkah < TOTAL_LANGKAH - 1 ? (
            <button
              type="button"
              onClick={() => setLangkah((l) => Math.min(TOTAL_LANGKAH - 1, l + 1))}
              className="tg-btn tg-btn--primary tg-btn--sm"
            >
              <span>Lanjut ({langkah + 2}/{TOTAL_LANGKAH})</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => saatTutup(true)}
              className="tg-btn tg-btn--ink tg-btn--sm"
            >
              <span>Selesai &amp; Mulai Belajar</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
