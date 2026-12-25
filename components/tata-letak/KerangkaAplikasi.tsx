"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  FolderTree,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Sun,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  bacaPengaturanTema,
  DAFTAR_SKEMA_WARNA,
  PENGATURAN_BAWAAN,
  terapkanPengaturanTema,
  type KepadatanTampilan,
  type PengaturanTema,
  type SkemaWarna,
} from "@/lib/tema/pengelola-tema";
import {
  kunciPenyimpananPanduan,
  PanduanPemula,
  type TargetSorotanPanduan,
} from "@/components/panduan/PanduanPemula";

interface PropsKerangkaAplikasi {
  peran: "mahasiswa" | "admin";
  namaPengguna: string;
  subLabelPengguna: string;
  persenProgres?: number;
  ringkasProgresTeks?: string;
  children: React.ReactNode;
}

/** Logo geometris 4-keping gaya Tangram untuk identitas Metacodeon */
export function LogoMetacodeon() {
  return (
    <svg
      viewBox="0 0 512 512"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="124" fill="var(--tg-primary)" />
      <path
        fill="#F5F1E8"
        d="M148.18 122.73A18 18 0 0 1 160.91 92L351.09 92A18 18 0 0 1 363.82 122.73L268.73 217.82A18 18 0 0 1 243.27 217.82Z"
      />
      <path
        fill="#F6D75E"
        d="M92 160.91A18 18 0 0 1 122.73 148.18L217.82 243.27A18 18 0 0 1 217.82 268.73L122.73 363.82A18 18 0 0 1 92 351.09Z"
      />
      <path
        fill="#C6E9D0"
        d="M389.27 148.18A18 18 0 0 1 420 160.91L420 241.09A18 18 0 0 1 414.73 253.82L253.82 414.73A18 18 0 0 1 241.09 420L160.91 420A18 18 0 0 1 148.18 389.27Z"
      />
      <path
        fill="#F26A4B"
        d="M389.27 330.18A18 18 0 0 1 420 342.91L420 402A18 18 0 0 1 402 420L342.91 420A18 18 0 0 1 330.18 389.27Z"
      />
    </svg>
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
  const [panelTemaTerbuka, setPanelTemaTerbuka] = useState(false);
  const [panduanTerbuka, setPanduanTerbuka] = useState(false);
  const [targetSorotanPanduan, setTargetSorotanPanduan] =
    useState<TargetSorotanPanduan | null>(null);
  const [sedangKeluar, setSedangKeluar] = useState(false);
  const [pengaturan, setPengaturan] = useState<PengaturanTema>(PENGATURAN_BAWAAN);
  const tombolMenuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const tersimpan = bacaPengaturanTema();
    setPengaturan(tersimpan);
    terapkanPengaturanTema(tersimpan);
  }, []);

  const ambilPengenalAkun = (): string => {
    const subBersih = subLabelPengguna.trim();
    const namaBersih = namaPengguna.trim();
    if (
      !subBersih ||
      !namaBersih ||
      namaBersih === "Pelajar" ||
      namaBersih.toLowerCase().startsWith("memuat")
    ) {
      return "";
    }
    return subBersih.split("·")[0].trim().toLowerCase();
  };

  // Buka panduan pemula otomatis hanya setelah identitas akun asli termuat penuh
  useEffect(() => {
    if (peran !== "mahasiswa") return;
    const pengenal = ambilPengenalAkun();
    if (!pengenal) return;
    try {
      const kunci = kunciPenyimpananPanduan(pengenal);
      const sudahPernah = window.localStorage.getItem(kunci);
      if (!sudahPernah) {
        setPanduanTerbuka(true);
      }
    } catch {
      // Abaikan bila localStorage tidak tersedia
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peran, subLabelPengguna, namaPengguna]);

  const tutupPanduan = (tandaiSelesai: boolean) => {
    setPanduanTerbuka(false);
    setTargetSorotanPanduan(null);
    if (tandaiSelesai && peran === "mahasiswa") {
      const pengenal = ambilPengenalAkun();
      if (pengenal) {
        try {
          window.localStorage.setItem(kunciPenyimpananPanduan(pengenal), "1");
        } catch {
          // Abaikan
        }
      }
    }
  };

  useEffect(() => {
    if (!menuTerbuka && !panelTemaTerbuka) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuTerbuka, panelTemaTerbuka]);

  useEffect(() => {
    const tanganiEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (panelTemaTerbuka) setPanelTemaTerbuka(false);
        if (menuTerbuka) {
          setMenuTerbuka(false);
          tombolMenuRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", tanganiEscape);
    return () => window.removeEventListener("keydown", tanganiEscape);
  }, [menuTerbuka, panelTemaTerbuka]);

  const perbaruiTema = (bagian: Partial<PengaturanTema>) => {
    const baru = { ...pengaturan, ...bagian };
    setPengaturan(baru);
    terapkanPengaturanTema(baru);
  };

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
          { href: "/admin", label: "Dasbor & Nilai", ikon: LayoutDashboard },
          { href: "/admin/akun", label: "Akun Pelajar", ikon: Users },
          { href: "/admin/konten", label: "Pohon Konten", ikon: FolderTree },
          { href: "/admin/level", label: "Aturan Latihan", ikon: SlidersHorizontal },
        ]
      : [
          { href: "/materi", label: "Daftar Materi", ikon: BookOpen },
          { href: "/pemanasan", label: "Pemanasan Pointer", ikon: Compass },
          { href: "/evaluasi", label: "Bank 40 Soal", ikon: ClipboardCheck },
          { href: "/progres", label: "Progres & Rapor", ikon: TrendingUp },
        ];

  const inisial = namaPengguna
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0]?.toUpperCase())
    .join("");

  const modeRail = pengaturan.bilahSamping === "rail";

  const isiPulau = (adalahMobile: boolean) => {
    const ringkas = modeRail && !adalahMobile;

    return (
      <div className="flex h-full w-full flex-col gap-3">
        {/* Baris Merek & Tombol Ringkas/Tutup */}
        {ringkas ? (
          <div className="flex flex-col items-center gap-2.5">
            <Link
              href={peran === "admin" ? "/admin" : "/materi"}
              aria-label="Beranda Metacodeon"
              title="Metacodeon"
              className="inline-flex items-center justify-center rounded-2xl p-0.5 transition-opacity hover:opacity-90"
            >
              <LogoMetacodeon />
            </Link>
            <button
              type="button"
              onClick={() => perbaruiTema({ bilahSamping: "expanded" })}
              aria-label="Lebarkan menu samping"
              aria-expanded={false}
              title="Lebarkan menu samping"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 px-1">
            <Link
              href={peran === "admin" ? "/admin" : "/materi"}
              className="tg-brand"
              onClick={() => setMenuTerbuka(false)}
            >
              <LogoMetacodeon />
              <b>Metacodeon</b>
            </Link>
            {adalahMobile ? (
              <button
                type="button"
                onClick={() => {
                  setMenuTerbuka(false);
                  tombolMenuRef.current?.focus();
                }}
                aria-label="Tutup menu navigasi"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => perbaruiTema({ bilahSamping: "rail" })}
                aria-label="Ringkas menu samping"
                aria-expanded={true}
                title="Ringkas menu samping"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink-2)] transition-colors hover:bg-[var(--tg-inset)] hover:text-[var(--tg-ink)]"
              >
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Daftar Navigasi Pil */}
        <nav
          aria-label="Navigasi utama"
          className={`tg-nav ${
            !adalahMobile && targetSorotanPanduan === "nav-semua"
              ? "rounded-[20px] p-1 ring-4 ring-[var(--tg-accent)]"
              : ""
          }`}
        >
          {!ringkas && (
            <p className="tg-nav__sec">
              {peran === "admin" ? "Panel Pengelola" : "Jalur Belajar"}
            </p>
          )}
          {tautanNavigasi.map((item) => {
            const aktif =
              item.href === "/admin"
                ? jalurSekarang === "/admin"
                : item.href === "/materi"
                  ? jalurSekarang === "/materi" ||
                    jalurSekarang.startsWith("/topik/") ||
                    jalurSekarang.startsWith("/uji-akhir/")
                  : jalurSekarang === item.href ||
                    jalurSekarang.startsWith(`${item.href}/`);
            const Ikon = item.ikon;
            const disorotPanduan =
              !adalahMobile &&
              targetSorotanPanduan === "nav-materi" &&
              item.href === "/materi";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
                aria-current={aktif ? "page" : undefined}
                aria-label={ringkas ? item.label : undefined}
                title={ringkas ? item.label : undefined}
                className={`tg-nav__item ${aktif ? "is-active" : ""} ${
                  disorotPanduan ? "ring-4 ring-[var(--tg-accent)]" : ""
                }`}
              >
                <Ikon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                {!ringkas && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bagian Bawah Pulau: Progres + Kontrol Tema + Profil */}
        {ringkas ? (
          <div className="mt-auto flex flex-col items-center gap-2 border-t border-[var(--tg-line-2)] pt-3">
            {peran === "mahasiswa" && typeof persenProgres === "number" && (
              <Link
                href="/progres"
                aria-label={`Progres belajar ${persenProgres}%`}
                title={`Progres belajar ${persenProgres}%`}
                className="inline-flex h-10 w-12 items-center justify-center rounded-full bg-[var(--tg-good)] font-display text-xs font-extrabold text-[#12241E] transition-opacity hover:opacity-90"
              >
                {persenProgres}%
              </Link>
            )}

            <button
              type="button"
              onClick={() =>
                perbaruiTema({
                  tema: pengaturan.tema === "dark" ? "light" : "dark",
                })
              }
              aria-label={
                pengaturan.tema === "dark"
                  ? "Ubah ke mode terang"
                  : "Ubah ke mode gelap"
              }
              title={pengaturan.tema === "dark" ? "Mode Terang" : "Mode Gelap"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
            >
              {pengaturan.tema === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setPanelTemaTerbuka(true)}
              aria-label="Atur skema warna dan kepadatan"
              title="Skema Warna"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
            >
              <Palette className="h-4 w-4" aria-hidden="true" />
            </button>

            {peran === "mahasiswa" && (
              <button
                type="button"
                onClick={() => setPanduanTerbuka(true)}
                aria-label="Buka panduan pengenalan panel"
                title="Panduan Panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-accent)] text-[#12241E] transition-opacity hover:opacity-90"
              >
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-accent)] font-display text-xs font-extrabold text-[#12241E]"
              title={`${namaPengguna}${subLabelPengguna ? ` (${subLabelPengguna})` : ""}`}
              aria-label={`Akun ${namaPengguna}`}
            >
              {inisial || "MC"}
            </span>

            <button
              type="button"
              onClick={jalankanKeluar}
              disabled={sedangKeluar}
              aria-label="Keluar akun"
              title="Keluar Akun"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div
            className={`mt-auto space-y-2.5 pt-2 ${
              !adalahMobile && targetSorotanPanduan === "bawah-pulau"
                ? "rounded-[20px] p-1.5 ring-4 ring-[var(--tg-accent)]"
                : ""
            }`}
          >
            {peran === "mahasiswa" && typeof persenProgres === "number" && (
              <div className="tg-plan">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Progres Belajarmu</span>
                    <span className="tg-num text-sm">{persenProgres}%</span>
                  </div>
                  {ringkasProgresTeks && (
                    <p className="text-xs text-[var(--tg-ink-2)]">
                      {ringkasProgresTeks}
                    </p>
                  )}
                  <div className="tg-track tg-track--thin mt-1">
                    <span
                      className="tg-track__fill tg-track__fill--ink"
                      style={{
                        width: `${Math.min(100, Math.max(0, persenProgres))}%`,
                      }}
                    />
                  </div>
                  <Link
                    href="/progres"
                    onClick={() => setMenuTerbuka(false)}
                    className="inline-block pt-0.5 text-xs font-bold underline-offset-2 hover:underline"
                  >
                    Lihat rapor lengkap
                  </Link>
                </div>
              </div>
            )}

            {peran === "mahasiswa" && (
              <button
                type="button"
                onClick={() => {
                  setMenuTerbuka(false);
                  setPanduanTerbuka(true);
                }}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--tg-accent-soft)] px-3 text-xs font-extrabold text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-accent)] hover:text-[#12241E]"
              >
                <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Panduan Panel &amp; Alur</span>
              </button>
            )}

            {/* Baris Cepat Tema & Tampilan */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  perbaruiTema({
                    tema: pengaturan.tema === "dark" ? "light" : "dark",
                  })
                }
                aria-label={
                  pengaturan.tema === "dark"
                    ? "Ubah ke mode terang"
                    : "Ubah ke mode gelap"
                }
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--tg-surface-2)] px-3 text-xs font-bold text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
              >
                {pengaturan.tema === "dark" ? (
                  <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{pengaturan.tema === "dark" ? "Terang" : "Gelap"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuTerbuka(false);
                  setPanelTemaTerbuka(true);
                }}
                aria-label="Atur skema warna dan kepadatan"
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--tg-surface-2)] px-3 text-xs font-bold text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
              >
                <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Skema</span>
              </button>
            </div>

            {/* Kartu Profil & Keluar */}
            <div className="tg-inset p-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tg-accent)] font-display text-xs font-extrabold text-[#12241E]"
                  aria-hidden="true"
                >
                  {inisial || "MC"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[var(--tg-ink)]">
                    {namaPengguna}
                  </p>
                  <p className="truncate text-xs text-[var(--tg-ink-3)]">
                    {subLabelPengguna}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={jalankanKeluar}
                disabled={sedangKeluar}
                className="mt-2.5 flex min-h-[38px] w-full items-center justify-center gap-2 rounded-full bg-[var(--tg-surface)] px-3 text-xs font-bold text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{sedangKeluar ? "Keluar..." : "Keluar Akun"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <a href="#konten-utama" className="tg-skip">
        Lompat ke konten utama
      </a>

      {/* Bilah Samping Pulau Mengambang Desktop (diangkat saat panduan menyorotnya) */}
      <div className="tg-app">
        <aside
          className={`tg-island hidden lg:flex ${
            panduanTerbuka &&
            (targetSorotanPanduan === "nav-semua" ||
              targetSorotanPanduan === "nav-materi" ||
              targetSorotanPanduan === "bawah-pulau")
              ? "relative z-[65]"
              : ""
          }`}
        >
          {isiPulau(false)}
        </aside>

        {/* Laci Mobile */}
        {menuTerbuka && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div
              className="fixed inset-0 bg-[var(--tg-scrim)]"
              onClick={() => {
                setMenuTerbuka(false);
                tombolMenuRef.current?.focus();
              }}
            />
            <div className="relative z-10 m-3 flex h-[calc(100vh-24px)] w-72 max-w-[85vw] flex-col overflow-hidden rounded-[28px] bg-[var(--tg-surface)] p-4 text-[var(--tg-ink)]">
              {isiPulau(true)}
            </div>
          </div>
        )}

        {/* Area Utama */}
        <div className="tg-main">
          {/* Baris Navigasi Mobile di atas kanvas */}
          <div className="flex items-center justify-between rounded-full bg-[var(--tg-surface)] px-3 py-2 text-[var(--tg-ink)] lg:hidden">
            <Link
              href={peran === "admin" ? "/admin" : "/materi"}
              className="flex items-center gap-2 pl-1"
            >
              <LogoMetacodeon />
              <span className="font-display text-lg font-extrabold tracking-tight">
                Metacodeon
              </span>
            </Link>
            <div className="flex items-center gap-1.5">
              {peran === "mahasiswa" && (
                <button
                  type="button"
                  onClick={() => setPanduanTerbuka(true)}
                  aria-label="Buka panduan pengenalan panel"
                  title="Panduan Panel"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-accent)] text-[#12241E]"
                >
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  perbaruiTema({
                    tema: pengaturan.tema === "dark" ? "light" : "dark",
                  })
                }
                aria-label="Ganti mode terang atau gelap"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)]"
              >
                {pengaturan.tema === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                ref={tombolMenuRef}
                type="button"
                onClick={() => setMenuTerbuka(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={menuTerbuka}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-primary)] text-[var(--tg-primary-ink)]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <main
            id="konten-utama"
            tabIndex={-1}
            className="min-w-0 flex-1 focus:outline-none"
          >
            {children}
          </main>
        </div>
      </div>

      {/* Laci Pengaturan Tampilan Tangram */}
      {panelTemaTerbuka && (
        <div
          className="fixed inset-0 z-50 flex justify-end p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pengaturan Tampilan"
        >
          <div
            className="fixed inset-0 bg-[var(--tg-scrim)]"
            onClick={() => setPanelTemaTerbuka(false)}
          />
          <div className="tg-drawer relative z-10 flex w-full max-w-sm flex-col gap-5 overflow-y-auto rounded-[28px] bg-[var(--tg-surface)] p-6 text-[var(--tg-ink)]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">
                Tampilan &amp; Tema
              </h2>
              <button
                type="button"
                onClick={() => setPanelTemaTerbuka(false)}
                aria-label="Tutup pengaturan tampilan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tg-surface-2)] text-[var(--tg-ink)] hover:bg-[var(--tg-inset)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Mode Terang / Gelap */}
            <div className="space-y-2">
              <p className="tg-caps">Mode Warna</p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "light", label: "Terang" },
                    { id: "dark", label: "Gelap" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => perbaruiTema({ tema: m.id })}
                    className={`tg-btn tg-btn--sm ${
                      pengaturan.tema === m.id ? "tg-btn--primary" : "tg-btn--soft"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5 Skema Warna */}
            <div className="space-y-2">
              <p className="tg-caps">Pilihan Palet Warna</p>
              <div className="flex flex-wrap gap-2">
                {DAFTAR_SKEMA_WARNA.map((sk) => {
                  const aktif = pengaturan.skema === sk.id;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => perbaruiTema({ skema: sk.id as SkemaWarna })}
                      className={`inline-flex h-10 items-center gap-2 rounded-full bg-[var(--tg-surface-2)] pl-2 pr-3.5 text-xs font-bold text-[var(--tg-ink)] transition-colors ${
                        aktif ? "ring-2 ring-[var(--tg-ink)]" : "hover:bg-[var(--tg-inset)]"
                      }`}
                    >
                      <span
                        className="relative inline-block h-5 w-5 overflow-hidden rounded-full"
                        style={{ backgroundColor: sk.kanvas }}
                        aria-hidden="true"
                      >
                        <span
                          className="absolute inset-y-0 right-0 w-1/2"
                          style={{ backgroundColor: sk.aksen }}
                        />
                      </span>
                      <span>{sk.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kepadatan */}
            <div className="space-y-2">
              <p className="tg-caps">Kepadatan Tata Letak</p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "comfortable", label: "Nyaman" },
                    { id: "compact", label: "Ringkas" },
                  ] as const
                ).map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() =>
                      perbaruiTema({ kepadatan: k.id as KepadatanTampilan })
                    }
                    className={`tg-btn tg-btn--sm ${
                      pengaturan.kepadatan === k.id
                        ? "tg-btn--primary"
                        : "tg-btn--soft"
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tg-inset mt-auto p-3.5 text-xs text-[var(--tg-ink-2)]">
              Pengaturan tema tersimpan otomatis di browser dan langsung diterapkan ke seluruh halaman tanpa muat ulang.
            </div>
          </div>
        </div>
      )}
      {/* Tur Panduan Pengenalan Panel untuk Pelajar Pemula */}
      {peran === "mahasiswa" && (
        <PanduanPemula
          terbuka={panduanTerbuka}
          namaPengguna={namaPengguna}
          saatTutup={tutupPanduan}
          saatUbahTarget={setTargetSorotanPanduan}
        />
      )}
    </>
  );
}
