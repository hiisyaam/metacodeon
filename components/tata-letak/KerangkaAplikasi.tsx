"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Grid2x2,
  LogOut,
  Menu,
  SlidersHorizontal,
  TrendingUp,
  Users,
  X,
  FolderTree,
  LayoutDashboard,
} from "lucide-react";

interface PropsKerangkaAplikasi {
  peran: "mahasiswa" | "admin";
  namaPengguna: string;
  subLabelPengguna: string;
  persenProgres?: number;
  ringkasProgresTeks?: string;
  children: React.ReactNode;
}

export function LogoMetacodeon() {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#164435] text-[#F6D34B] ring-1 ring-[#11241E]/10"
      aria-hidden="true"
    >
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none">
        <rect
          x="3"
          y="8"
          width="8"
          height="12"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <rect
          x="17"
          y="8"
          width="8"
          height="12"
          rx="2.5"
          fill="#CBEAD5"
          stroke="#CBEAD5"
          strokeWidth="1.5"
        />
        <path
          d="M11 14h6m-2.5-2.5L17 14l-2.5 2.5"
          stroke="#F6D34B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function KerangkaAplikasi({
  peran,
  namaPengguna,
  subLabelPengguna,
  persenProgres,
  ringkasProgresTeks,
  children,
}: PropsKerangkaAplikasi) {
  const jalurSekarang = usePathname();
  const router = useRouter();
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [sedangKeluar, setSedangKeluar] = useState(false);
  const tombolMenuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const tanganiTombolEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuTerbuka) {
        setMenuTerbuka(false);
        tombolMenuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", tanganiTombolEscape);
    return () => window.removeEventListener("keydown", tanganiTombolEscape);
  }, [menuTerbuka]);

  const jalankanKeluar = async () => {
    setSedangKeluar(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setSedangKeluar(false);
    }
  };

  const tautanNavigasi =
    peran === "admin"
      ? [
          { href: "/admin", label: "Dasbor", ikon: LayoutDashboard },
          { href: "/admin/akun", label: "Akun Pelajar", ikon: Users },
          { href: "/admin/konten", label: "Pohon Konten", ikon: FolderTree },
          { href: "/admin/level", label: "Aturan Level", ikon: SlidersHorizontal },
        ]
      : [
          { href: "/materi", label: "Daftar Materi", ikon: BookOpen },
          { href: "/pemanasan", label: "Pemanasan Pointer", ikon: Compass },
          { href: "/topik/TP-SLL", label: "Matriks Operasi", ikon: Grid2x2 },
          { href: "/evaluasi", label: "Bank 40 Soal", ikon: ClipboardCheck },
          { href: "/progres", label: "Progres & Rapor", ikon: TrendingUp },
        ];

  const inisial = namaPengguna
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0]?.toUpperCase())
    .join("");

  const isiSidebar = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-1 pb-5">
          <Link
            href={peran === "admin" ? "/admin" : "/materi"}
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none"
          >
            <LogoMetacodeon />
            <span className="text-lg font-extrabold tracking-tight text-[#11241E]">
              Metacodeon
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuTerbuka(false)}
            aria-label="Tutup menu navigasi"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#11241E] hover:bg-[#E7E2D4] lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-[#42544D]">
          {peran === "admin" ? "Panel Pengelola" : "Jalur Belajar"}
        </p>

        <nav aria-label="Navigasi utama" className="space-y-1">
          {tautanNavigasi.map((item) => {
            const aktif =
              item.href === "/admin"
                ? jalurSekarang === "/admin"
                : jalurSekarang === item.href ||
                  jalurSekarang.startsWith(`${item.href}/`);
            const Ikon = item.ikon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
                aria-current={aktif ? "page" : undefined}
                className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  aktif
                    ? "bg-[#164435] text-[#F6F3EB]"
                    : "text-[#11241E] hover:bg-[#E7E2D4]"
                }`}
              >
                <Ikon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4">
        {peran === "mahasiswa" && typeof persenProgres === "number" && (
          <div className="rounded-2xl bg-[#CBEAD5] p-3.5 text-[#11241E]">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Progres Belajarmu</span>
              <span>{persenProgres}%</span>
            </div>
            {ringkasProgresTeks && (
              <p className="mt-1 text-xs text-[#2B433A]">{ringkasProgresTeks}</p>
            )}
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#164435]/15">
              <div
                className="h-full rounded-full bg-[#164435] transition-all"
                style={{ width: `${Math.min(100, Math.max(0, persenProgres))}%` }}
              />
            </div>
            <Link
              href="/progres"
              className="mt-2.5 inline-block text-xs font-bold text-[#164435] underline-offset-2 hover:underline"
            >
              Lihat rapor lengkap
            </Link>
          </div>
        )}

        <div className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-3">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6D34B] text-xs font-extrabold text-[#11241E]"
              aria-hidden="true"
            >
              {inisial || "MC"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#11241E]">
                {namaPengguna}
              </p>
              <p className="truncate text-xs text-[#42544D]">
                {subLabelPengguna}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={jalankanKeluar}
            disabled={sedangKeluar}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#CFC8B6] bg-[#F6F3EB] px-3 text-xs font-bold text-[#11241E] transition-colors hover:bg-[#E7E2D4] active:bg-[#DDD7C7]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sedangKeluar ? "Sedang keluar..." : "Keluar Akun"}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#164435] p-2.5 sm:p-4">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1440px] gap-4">
        {/* Bilah samping desktop */}
        <aside className="hidden w-64 shrink-0 rounded-[24px] bg-[#F6F3EB] lg:block">
          {isiSidebar}
        </aside>

        {/* Drawer mobile */}
        {menuTerbuka && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div
              className="fixed inset-0 bg-[#11241E]/60"
              onClick={() => setMenuTerbuka(false)}
            />
            <div className="relative z-10 h-full w-72 max-w-[85vw] bg-[#F6F3EB]">
              {isiSidebar}
            </div>
          </div>
        )}

        {/* Area konten utama */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header mobile */}
          <header className="mb-3 flex items-center justify-between rounded-2xl bg-[#F6F3EB] px-3.5 py-2.5 lg:hidden">
            <Link
              href={peran === "admin" ? "/admin" : "/materi"}
              className="flex items-center gap-2"
            >
              <LogoMetacodeon />
              <span className="text-base font-extrabold text-[#11241E]">
                Metacodeon
              </span>
            </Link>
            <button
              ref={tombolMenuRef}
              type="button"
              onClick={() => setMenuTerbuka(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuTerbuka}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFECE3] text-[#11241E] hover:bg-[#E5DFCF]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
