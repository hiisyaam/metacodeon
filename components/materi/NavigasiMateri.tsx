"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Circle,
  Compass,
  GitBranch,
  Play,
} from "lucide-react";

export type KodeKelompokMateri = "LL" | "QUE" | "STK" | "TREE" | "GRAPH";

export interface ItemBreadcrumb {
  label: string;
  href?: string;
}

export interface SimpulPetaSubMateri {
  kode: string;
  nomor: string;
  nama: string;
  subinfo: string;
  href: string;
  status: "belum" | "berjalan" | "siap_uji" | "tuntas";
  adalahPemanasan?: boolean;
}

/**
 * Ikon geometris khusus per struktur data (bukan ikon generik).
 * Setiap glif menggambarkan langsung mekanisme kelompok materinya.
 */
export function IkonStrukturData({
  kode,
  className = "h-10 w-10",
}: {
  kode: KodeKelompokMateri;
  className?: string;
}) {
  switch (kode) {
    case "LL":
      return (
        <svg
          viewBox="0 0 44 44"
          width={44}
          height={44}
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3"
            y="16"
            width="10"
            height="12"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="17"
            y="16"
            width="10"
            height="12"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="31"
            y="16"
            width="10"
            height="12"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M13 22H17M27 22H31"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="22" r="1.8" fill="currentColor" />
          <circle cx="22" cy="22" r="1.8" fill="currentColor" />
          <circle cx="36" cy="22" r="1.8" fill="currentColor" />
        </svg>
      );
    case "QUE":
      return (
        <svg
          viewBox="0 0 44 44"
          width={44}
          height={44}
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M6 13H38M6 31H38"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="10"
            y="17"
            width="6"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="19"
            y="17"
            width="6"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="28"
            y="17"
            width="6"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M10 8L6 11L10 14M34 30L38 33L34 36"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "STK":
      return (
        <svg
          viewBox="0 0 44 44"
          width={44}
          height={44}
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M10 10V35C10 36.1 10.9 37 12 37H32C33.1 37 34 36.1 34 35V10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="14"
            y="28"
            width="16"
            height="5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="14"
            y="20"
            width="16"
            height="5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="14"
            y="12"
            width="16"
            height="5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "TREE":
      return (
        <svg
          viewBox="0 0 44 44"
          width={44}
          height={44}
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M22 14L13 24M22 14L31 24M13 30L8 36M13 30L18 36M31 30L36 36"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle
            cx="22"
            cy="10"
            r="4"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="13"
            cy="26"
            r="4"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="31"
            cy="26"
            r="4"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle cx="8" cy="36" r="2.5" fill="currentColor" />
          <circle cx="18" cy="36" r="2.5" fill="currentColor" />
          <circle cx="36" cy="36" r="2.5" fill="currentColor" />
        </svg>
      );
    case "GRAPH":
      return (
        <svg
          viewBox="0 0 44 44"
          width={44}
          height={44}
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M13 13L31 11M13 13L11 31M31 11L33 30M11 31L33 30M13 13L33 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="13"
            cy="13"
            r="4"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="31"
            cy="11"
            r="4"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="11"
            cy="31"
            r="4"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="33"
            cy="30"
            r="4"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.1"
          />
        </svg>
      );
  }
}

/**
 * Breadcrumb navigasi hierarkis di atas kepala halaman:
 * Daftar Materi / <Kelompok> / <Sub-Materi>
 */
export function BreadcrumbMateri({ item }: { item: ItemBreadcrumb[] }) {
  if (item.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="px-1.5">
      <ol className="flex flex-wrap items-center gap-1 text-xs font-semibold text-[var(--tg-on-bg-2)]">
        {item.map((segmen, idx) => {
          const terakhir = idx === item.length - 1;
          return (
            <li key={`${segmen.label}-${idx}`} className="inline-flex items-center gap-1">
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 opacity-70"
                  aria-hidden="true"
                />
              )}
              {segmen.href && !terakhir ? (
                <Link
                  href={segmen.href}
                  className="inline-flex min-h-[32px] items-center rounded-full px-2.5 py-1 text-[var(--tg-on-bg-2)] transition-colors hover:bg-[var(--tg-on-bg-soft)] hover:text-[var(--tg-on-bg)] hover:underline underline-offset-2"
                >
                  {segmen.label}
                </Link>
              ) : (
                <span
                  aria-current={terakhir ? "page" : undefined}
                  className="inline-flex min-h-[32px] items-center rounded-full px-2.5 py-1 font-bold text-[var(--tg-on-bg)]"
                >
                  {segmen.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function labelStatusSimpul(simpul: SimpulPetaSubMateri): {
  teks: string;
  kelas: string;
  ikon: "tuntas" | "siap_uji" | "berjalan" | "belum";
} {
  if (simpul.status === "tuntas") {
    return {
      teks: simpul.adalahPemanasan ? "Lulus" : "Tuntas",
      kelas: "bg-[var(--tg-good)] text-[#12241E]",
      ikon: "tuntas",
    };
  }
  if (simpul.status === "siap_uji") {
    return {
      teks: "Siap Uji",
      kelas: "bg-[var(--tg-primary)] text-[var(--tg-on-primary)]",
      ikon: "siap_uji",
    };
  }
  if (simpul.status === "berjalan") {
    return {
      teks: "Berjalan",
      kelas: "bg-[var(--tg-accent)] text-[#12241E]",
      ikon: "berjalan",
    };
  }
  return {
    teks: simpul.adalahPemanasan ? "Fondasi" : "Belum mulai",
    kelas: "bg-[var(--tg-surface)] text-[var(--tg-ink-2)]",
    ikon: "belum",
  };
}

function KartuSimpulPeta({ simpul }: { simpul: SimpulPetaSubMateri }) {
  const meta = labelStatusSimpul(simpul);
  const gayaKotak =
    simpul.status === "tuntas"
      ? "bg-[var(--tg-good-soft)] hover:bg-[var(--tg-good)]/45"
      : simpul.adalahPemanasan
        ? "bg-[var(--tg-accent-soft)] hover:bg-[var(--tg-accent)]/60"
        : "bg-[var(--tg-surface-2)] hover:bg-[var(--tg-inset)]";

  return (
    <Link
      href={simpul.href}
      className={`group flex min-h-[76px] w-full flex-col justify-between gap-2 rounded-[18px] p-3.5 text-left transition-colors ${gayaKotak}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold text-[var(--tg-ink-2)]">
          {simpul.adalahPemanasan ? (
            <Compass className="h-3.5 w-3.5 text-[var(--tg-ink)]" aria-hidden="true" />
          ) : null}
          <span>{simpul.nomor}</span>
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${meta.kelas}`}
        >
          {meta.ikon === "tuntas" ? (
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          ) : meta.ikon === "siap_uji" ? (
            <Award className="h-3 w-3" aria-hidden="true" />
          ) : meta.ikon === "berjalan" ? (
            <Play className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Circle className="h-2.5 w-2.5" aria-hidden="true" />
          )}
          <span>{meta.teks}</span>
        </span>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold leading-snug text-[var(--tg-ink)]">
            {simpul.nama}
          </p>
          <p className="mt-0.5 text-[11px] font-semibold text-[var(--tg-ink-2)]">
            {simpul.subinfo}
          </p>
        </div>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-[var(--tg-ink-2)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--tg-ink)]"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

function PanahAlur({ vertikalSaja = false }: { vertikalSaja?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center text-[var(--tg-ink-3)] ${
        vertikalSaja ? "py-1" : "py-1 md:px-1 md:py-0"
      }`}
      aria-hidden="true"
    >
      <div
        className={`flex items-center justify-center ${
          vertikalSaja ? "flex-col" : "flex-col md:flex-row"
        }`}
      >
        <span
          className={`bg-[var(--tg-edge)] ${
            vertikalSaja ? "h-4 w-[2px]" : "h-4 w-[2px] md:h-[2px] md:w-5"
          }`}
        />
        <ChevronRight
          className={`h-4 w-4 shrink-0 ${
            vertikalSaja ? "rotate-90" : "rotate-90 md:rotate-0"
          }`}
        />
      </div>
    </div>
  );
}

/**
 * Peta Tree / Graph interaktif sub-materi di dalam halaman detail course (/materi/[kode]).
 * Menampilkan jalur prasyarat dan percabangan nyata sesuai kurikulum skripsi.
 */
export function PetaPohonSubMateri({
  kelompokKode,
  kelompokNama,
  simpul,
}: {
  kelompokKode: KodeKelompokMateri;
  kelompokNama: string;
  simpul: SimpulPetaSubMateri[];
}) {
  const cari = (kode: string) => simpul.find((s) => s.kode === kode);

  return (
    <section
      aria-label={`Peta alur sub-materi ${kelompokNama}`}
      className="tg-tile space-y-4 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tg-line-2)] pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--tg-primary)] text-[var(--tg-on-primary)]">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-base font-extrabold text-[var(--tg-ink)]">
              Peta Alur Sub-Materi {kelompokNama}
            </h2>
            <p className="text-xs text-[var(--tg-ink-2)]">
              Klik simpul mana saja untuk langsung masuk ke sub-materi.
            </p>
          </div>
        </div>
        <span className="font-mono text-xs font-bold text-[var(--tg-ink-3)]">
          {simpul.length} simpul
        </span>
      </div>

      {/* LINKED LIST: Pemanasan Pointer -> Singly -> (Doubly & Circular) */}
      {kelompokKode === "LL" && (
        <div className="flex flex-col md:flex-row md:items-center">
          {cari("PEMANASAN") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("PEMANASAN")!} />
            </div>
          )}
          <PanahAlur />
          {cari("TP-SLL") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-SLL")!} />
            </div>
          )}
          <PanahAlur />
          <div className="flex min-w-0 flex-col gap-2.5 border-l-2 border-[var(--tg-edge)] pl-3 md:flex-[1.15]">
            {cari("TP-DLL") && <KartuSimpulPeta simpul={cari("TP-DLL")!} />}
            {cari("TP-CLL") && <KartuSimpulPeta simpul={cari("TP-CLL")!} />}
          </div>
        </div>
      )}

      {/* QUEUE: Queue -> Priority Queue */}
      {kelompokKode === "QUE" && (
        <div className="flex flex-col md:flex-row md:items-center">
          {cari("TP-QUE") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-QUE")!} />
            </div>
          )}
          <PanahAlur />
          {cari("TP-PQ") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-PQ")!} />
            </div>
          )}
        </div>
      )}

      {/* STACK: Stack Array -> (Stack Linked List & Infix/Postfix) */}
      {kelompokKode === "STK" && (
        <div className="flex flex-col md:flex-row md:items-center">
          {cari("TP-STKA") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-STKA")!} />
            </div>
          )}
          <PanahAlur />
          <div className="flex min-w-0 flex-col gap-2.5 border-l-2 border-[var(--tg-edge)] pl-3 md:flex-[1.25]">
            {cari("TP-STKL") && <KartuSimpulPeta simpul={cari("TP-STKL")!} />}
            {cari("TP-PFX") && <KartuSimpulPeta simpul={cari("TP-PFX")!} />}
          </div>
        </div>
      )}

      {/* TREE: Binary Tree -> Cabang 1 (CBT -> Heap) & Cabang 2 (BST -> AVL) */}
      {kelompokKode === "TREE" && (
        <div className="flex flex-col lg:flex-row lg:items-center">
          {cari("TP-BT") && (
            <div className="min-w-0 lg:w-64 lg:shrink-0">
              <KartuSimpulPeta simpul={cari("TP-BT")!} />
            </div>
          )}
          <PanahAlur />
          <div className="flex min-w-0 flex-1 flex-col gap-3 border-l-2 border-[var(--tg-edge)] pl-3">
            {/* Jalur Array / Heap */}
            <div className="flex flex-col md:flex-row md:items-center">
              {cari("TP-CBT") && (
                <div className="min-w-0 md:flex-1">
                  <KartuSimpulPeta simpul={cari("TP-CBT")!} />
                </div>
              )}
              <PanahAlur />
              {cari("TP-HEAP") && (
                <div className="min-w-0 md:flex-1">
                  <KartuSimpulPeta simpul={cari("TP-HEAP")!} />
                </div>
              )}
            </div>
            {/* Jalur Pencarian & Seimbang */}
            <div className="flex flex-col md:flex-row md:items-center">
              {cari("TP-BST") && (
                <div className="min-w-0 md:flex-1">
                  <KartuSimpulPeta simpul={cari("TP-BST")!} />
                </div>
              )}
              <PanahAlur />
              {cari("TP-AVL") && (
                <div className="min-w-0 md:flex-1">
                  <KartuSimpulPeta simpul={cari("TP-AVL")!} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* GRAPH: Adjacency Matrix -> Adjacency List -> (BFS & DFS) */}
      {kelompokKode === "GRAPH" && (
        <div className="flex flex-col md:flex-row md:items-center">
          {cari("TP-ADJM") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-ADJM")!} />
            </div>
          )}
          <PanahAlur />
          {cari("TP-ADJL") && (
            <div className="min-w-0 md:flex-1">
              <KartuSimpulPeta simpul={cari("TP-ADJL")!} />
            </div>
          )}
          <PanahAlur />
          <div className="flex min-w-0 flex-col gap-2.5 border-l-2 border-[var(--tg-edge)] pl-3 md:flex-[1.15]">
            {cari("TP-BFS") && <KartuSimpulPeta simpul={cari("TP-BFS")!} />}
            {cari("TP-DFS") && <KartuSimpulPeta simpul={cari("TP-DFS")!} />}
          </div>
        </div>
      )}
    </section>
  );
}

export interface ItemPetaMini {
  kode: string;
  nama: string;
  href: string;
  selesai?: boolean;
  adalahPemanasan?: boolean;
}

/**
 * Strip navigasi cepat antar sub-materi di dalam kelompok yang sama.
 * Dipakai pada halaman /pemanasan dan /topik/[kode].
 */
export function PetaMiniSubMateri({
  kelompokNama,
  kelompokHref,
  kodeAktif,
  daftar,
}: {
  kelompokNama: string;
  kelompokHref: string;
  kodeAktif: string;
  daftar: ItemPetaMini[];
}) {
  if (daftar.length === 0) return null;

  return (
    <nav
      aria-label={`Peta sub-materi ${kelompokNama}`}
      className="tg-tile p-3.5 sm:px-4"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={kelompokHref}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--tg-surface-2)] px-3 py-1.5 text-xs font-extrabold text-[var(--tg-ink)] transition-colors hover:bg-[var(--tg-inset)]"
        >
          <GitBranch className="h-3.5 w-3.5 text-[var(--tg-primary)]" aria-hidden="true" />
          <span>Peta {kelompokNama}</span>
        </Link>

        <span className="h-4 w-[1px] bg-[var(--tg-line-2)]" aria-hidden="true" />

        <ol className="flex flex-wrap items-center gap-1.5">
          {daftar.map((item, idx) => {
            const aktif = item.kode === kodeAktif;
            return (
              <li key={item.kode} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tg-ink-3)]"
                    aria-hidden="true"
                  />
                )}
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    aktif
                      ? "bg-[var(--tg-primary)] text-[var(--tg-primary-ink)]"
                      : item.selesai
                        ? "bg-[var(--tg-good)] text-[#12241E] hover:opacity-90"
                        : "bg-[var(--tg-surface-2)] text-[var(--tg-ink-2)] hover:bg-[var(--tg-inset)] hover:text-[var(--tg-ink)]"
                  }`}
                >
                  {item.selesai && !aktif ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : item.adalahPemanasan ? (
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : null}
                  <span>{item.nama}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
