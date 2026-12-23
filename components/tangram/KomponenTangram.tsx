"use client";

import type { ReactNode } from "react";
import Link from "next/link";

export type NadaUbin = "bone" | "butter" | "mint" | "coral" | "green" | "inset";

interface PropsUbinBento {
  nada?: NadaUbin;
  judul?: ReactNode;
  aksi?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Ubin bento Tangram: radius 28px, padding 22px, flat tanpa border & tanpa shadow */
export function UbinBento({
  nada = "bone",
  judul,
  aksi,
  className = "",
  children,
}: PropsUbinBento) {
  const kelasNada = nada !== "bone" ? `tg-tile--${nada}` : "";
  return (
    <section className={`tg-tile ${kelasNada} ${className}`.trim()}>
      {(judul || aksi) && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {judul && (
            <h2 className="font-display text-base font-bold tracking-tight text-[var(--tg-ink)]">
              {judul}
            </h2>
          )}
          {aksi}
        </div>
      )}
      {children}
    </section>
  );
}

interface PropsKepalaHalaman {
  judul: string;
  subjudul?: string;
  aksi?: ReactNode;
}

/** Header halaman langsung di atas kanvas Tangram dengan font Bricolage Grotesque */
export function KepalaHalaman({ judul, subjudul, aksi }: PropsKepalaHalaman) {
  return (
    <header className="tg-head">
      <div className="min-w-0">
        <h1 className="tg-head__title">{judul}</h1>
        {subjudul && <p className="tg-head__sub">{subjudul}</p>}
      </div>
      {aksi && <div className="flex flex-wrap items-center gap-2.5">{aksi}</div>}
    </header>
  );
}

export type VarianPil =
  | "surface"
  | "primary"
  | "accent"
  | "ink"
  | "soft"
  | "line"
  | "ghost"
  | "danger";

interface PropsTombolPil {
  varian?: VarianPil;
  ukuran?: "sm" | "md";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
  children: ReactNode;
}

/** Tombol pil penuh (border-radius 999px) sesuai standar kontrol Tangram */
export function TombolPil({
  varian = "primary",
  ukuran = "md",
  href,
  onClick,
  disabled,
  type = "button",
  className = "",
  children,
}: PropsTombolPil) {
  const kelas = `tg-btn tg-btn--${varian} ${ukuran === "sm" ? "tg-btn--sm" : ""} ${className}`.trim();
  if (href) {
    return (
      <Link href={href} className={kelas}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={kelas}>
      {children}
    </button>
  );
}

export type NadaKeping = "default" | "good" | "warn" | "bad" | "primary" | "ink";

export function KepingStatus({
  nada = "default",
  className = "",
  children,
}: {
  nada?: NadaKeping;
  className?: string;
  children: ReactNode;
}) {
  const kelasNada = nada !== "default" ? `tg-chip--${nada}` : "";
  return (
    <span className={`tg-chip ${kelasNada} ${className}`.trim()}>
      {children}
    </span>
  );
}

export function JalurProgres({
  persen,
  nada = "primary",
  tipis = false,
  label,
}: {
  persen: number;
  nada?: "primary" | "ink" | "good";
  tipis?: boolean;
  label?: string;
}) {
  const nilai = Math.min(100, Math.max(0, Math.round(persen)));
  const kelasIsi =
    nada === "ink"
      ? "tg-track__fill--ink"
      : nada === "good"
        ? "tg-track__fill--good"
        : "";
  return (
    <div
      className={`tg-track ${tipis ? "tg-track--thin" : ""}`}
      role="progressbar"
      aria-valuenow={nilai}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `Progres ${nilai}%`}
    >
      <span
        className={`tg-track__fill ${kelasIsi}`}
        style={{ width: `${nilai}%` }}
      />
    </div>
  );
}
