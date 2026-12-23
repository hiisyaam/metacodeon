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
    <div className="flex min-h-screen items-center justify-center bg-[#164435] px-4 py-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[28px] bg-[#F6F3EB] lg:grid-cols-12">
        {/* Panel kiri: Penjelasan ringkas */}
        <section className="flex flex-col justify-between bg-[#CBEAD5] p-7 sm:p-9 lg:col-span-5">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <LogoMetacodeon />
              <span className="text-lg font-extrabold text-[#11241E]">
                Metacodeon
              </span>
            </Link>
            <h1 className="mt-7 text-2xl font-extrabold leading-snug text-[#11241E]">
              Masuk dulu untuk lanjut latihan struktur data.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#244136]">
              Progres pemanasan pointer, riwayat ronde, streak, dan rapor
              kemampuanmu tersimpan otomatis di akun masing-masing.
            </p>
          </div>

          <div className="mt-8 rounded-2xl bg-[#F6F3EB] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#164435]">
              Akun Demo Siap Pakai
            </p>
            <p className="mt-1 text-xs text-[#42544D]">
              Klik salah satu tombol di bawah untuk mengisi formulir otomatis.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => isiAkunCoba("uji01", "password123")}
                className="min-h-[40px] rounded-xl bg-[#F6D34B] px-3.5 text-xs font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435]"
              >
                Pelajar (uji01)
              </button>
              <button
                type="button"
                onClick={() => isiAkunCoba("admin", "admin123")}
                className="min-h-[40px] rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-3.5 text-xs font-bold text-[#11241E] transition-colors hover:bg-[#E5DFCF]"
              >
                Admin (admin)
              </button>
            </div>
          </div>
        </section>

        {/* Panel kanan: Form masuk */}
        <main className="p-7 sm:p-10 lg:col-span-7">
          <h2 className="text-2xl font-extrabold text-[#11241E]">
            Masuk ke Akun
          </h2>
          <p className="mt-1 text-sm text-[#42544D]">
            Gunakan username atau NIM yang sudah didaftarkan oleh pengelola.
          </p>

          <form onSubmit={kirimMasuk} className="mt-6 space-y-5">
            {pesanGalat && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-[#B93815]/30 bg-[#B93815]/10 px-4 py-3 text-sm font-medium text-[#8C280C]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{pesanGalat}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="input-username"
                className="block text-sm font-bold text-[#11241E]"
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
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B6] bg-white px-4 text-sm text-[#11241E] placeholder:text-[#6B7A74] focus:border-[#164435] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-sandi"
                className="block text-sm font-bold text-[#11241E]"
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
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B6] bg-white px-4 text-sm text-[#11241E] placeholder:text-[#6B7A74] focus:border-[#164435] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={sedangMemuat}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#164435] px-5 text-sm font-extrabold text-[#F6F3EB] transition-colors hover:bg-[#1E5945] disabled:opacity-60"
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

          <p className="mt-6 text-xs leading-relaxed text-[#42544D]">
            Belum punya akun? Akun pelajar dibuatkan langsung oleh pengelola
            kelas atau admin.
          </p>
        </main>
      </div>
    </div>
  );
}
