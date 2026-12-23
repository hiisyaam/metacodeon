"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle } from "lucide-react";
import { LogoMetacodeon } from "@/components/tata-letak/KerangkaAplikasi";

export default function HalamanMasuk() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [sedangMemuat, setSedangMemuat] = useState(false);
  const [pesanGalat, setPesanGalat] = useState<string | null>(null);

  const kirimMasuk = async (e: React.FormEvent) => {
    e.preventDefault();
    setSedangMemuat(true);
    setPesanGalat(null);

    try {
      const respons = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password: kataSandi }),
      });

      const data = await respons.json();
      if (!respons.ok) {
        setPesanGalat(data.galat?.pesan || "Gagal masuk. Coba cek akun kamu.");
        setSedangMemuat(false);
        return;
      }

      if (data.user?.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/materi");
      }
      router.refresh();
    } catch {
      setPesanGalat("Koneksi terputus. Coba ulangi beberapa detik lagi.");
      setSedangMemuat(false);
    }
  };

  const isiAkunCoba = (namaAkun: string, sandi: string) => {
    setUsername(namaAkun);
    setKataSandi(sandi);
    setPesanGalat(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--tg-bg)] px-4 py-8">
      <div className="grid w-full max-w-4xl gap-4 lg:grid-cols-12">
        {/* Ubin kiri: Mint Tangram */}
        <section className="tg-tile tg-tile--mint justify-between p-7 sm:p-9 lg:col-span-5">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <LogoMetacodeon />
              <span className="font-display text-xl font-extrabold text-[#12241E]">
                Metacodeon
              </span>
            </Link>
            <h1 className="mt-7 font-display text-3xl font-extrabold leading-[1.08] text-[#12241E]">
              Masuk dulu untuk lanjut latihan struktur data.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#2D443C]">
              Progres pemanasan pointer, riwayat ronde, bank 40 soal, dan rapor
              kemampuanmu tersimpan otomatis di akun masing-masing.
            </p>
          </div>

          <div className="mt-6 rounded-[20px] bg-[#F5F1E8] p-4 text-[#12241E]">
            <p className="tg-caps text-[#0E4A3A]">Akun Demo Siap Pakai</p>
            <p className="mt-1 text-xs text-[#4B6057]">
              Klik salah satu pil di bawah untuk mengisi formulir otomatis.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => isiAkunCoba("uji01", "password123")}
                className="tg-btn tg-btn--accent tg-btn--sm"
              >
                Pelajar (uji01)
              </button>
              <button
                type="button"
                onClick={() => isiAkunCoba("admin", "admin123")}
                className="tg-btn tg-btn--soft tg-btn--sm"
              >
                Admin (admin)
              </button>
            </div>
          </div>
        </section>

        {/* Ubin kanan: Bone Tangram */}
        <main className="tg-tile justify-center p-7 sm:p-10 lg:col-span-7">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-[var(--tg-ink)]">
              Masuk ke Akun
            </h2>
            <p className="mt-1 text-sm text-[var(--tg-ink-2)]">
              Gunakan username atau NIM yang sudah didaftarkan oleh pengelola.
            </p>
          </div>

          <form onSubmit={kirimMasuk} className="mt-4 space-y-5">
            {pesanGalat && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[18px] bg-[var(--tg-bad)] px-4 py-3 text-sm font-bold text-[#12241E]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{pesanGalat}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="input-username"
                className="block pl-2 text-xs font-bold uppercase tracking-wider text-[var(--tg-ink-2)]"
              >
                Username atau NIM
              </label>
              <input
                id="input-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: uji01"
                disabled={sedangMemuat}
                required
                autoComplete="username"
                className="tg-input-pill mt-1.5"
              />
            </div>

            <div>
              <label
                htmlFor="input-sandi"
                className="block pl-2 text-xs font-bold uppercase tracking-wider text-[var(--tg-ink-2)]"
              >
                Kata Sandi
              </label>
              <input
                id="input-sandi"
                type="password"
                value={kataSandi}
                onChange={(e) => setKataSandi(e.target.value)}
                placeholder="Masukkan kata sandi"
                disabled={sedangMemuat}
                required
                autoComplete="current-password"
                className="tg-input-pill mt-1.5"
              />
            </div>

            <button
              type="submit"
              disabled={sedangMemuat}
              className="tg-btn tg-btn--primary w-full"
            >
              {sedangMemuat ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Memeriksa akun...</span>
                </>
              ) : (
                <span>Masuk Sekarang</span>
              )}
            </button>
          </form>

          <p className="mt-2 text-xs leading-relaxed text-[var(--tg-ink-3)]">
            Belum punya akun? Akun pelajar dibuatkan langsung oleh pengelola
            kelas atau admin.
          </p>
        </main>
      </div>
    </div>
  );
}
