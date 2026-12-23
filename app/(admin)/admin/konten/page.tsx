"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";

interface PohonKelompok {
  id: string;
  kode: string;
  nama: string;
  topik: {
    id: string;
    kode: string;
    nama: string;
    mode_level: string;
    status: string;
    operasi: {
      id: string;
      kode: string;
      nama: string;
      signature: string;
      siapMain: boolean;
      jumlahVarian: number;
      status: string;
    }[];
  }[];
}

interface ItemBankSoalAdmin {
  kode: string;
  kategori: "pilihan_ganda" | "uraian" | "kinerja";
  nomor: number;
  kelompok_materi: string;
  topik: string;
  judul: string;
  bentuk_interaksi: string;
  indikator: string[];
  level_taksonomi: string;
  skor_maks: number;
  aktif: boolean;
  urutan: number;
  jumlahPengerjaan: number;
  rataSkor: number | null;
}

export default function HalamanKontenAdmin() {
  const [pohon, setPohon] = useState<PohonKelompok[]>([]);
  const [bankSoal, setBankSoal] = useState<ItemBankSoalAdmin[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [tabAktif, setTabAktif] = useState<"bank_soal" | "pohon_materi">("bank_soal");
  const [filterKategori, setFilterKategori] = useState<string>("semua");
  const [filterMateri, setFilterMateri] = useState<string>("Semua");
  const [sedangUbah, setSedangUbah] = useState<string | null>(null);

  useEffect(() => {
    const muat = async () => {
      try {
        const res = await fetch("/api/admin/konten");
        if (res.ok) {
          const j = await res.json();
          setPohon(j.pohon || []);
          setBankSoal(j.bankSoal || []);
        }
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, []);

  const ubahStatusAktifSoal = async (kode: string, aktifBaru: boolean) => {
    setSedangUbah(kode);
    try {
      const res = await fetch("/api/admin/konten", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kode, aktif: aktifBaru }),
      });
      if (res.ok) {
        setBankSoal((prev) =>
          prev.map((s) => (s.kode === kode ? { ...s, aktif: aktifBaru } : s)),
        );
      }
    } finally {
      setSedangUbah(null);
    }
  };

  const soalTersaring = useMemo(() => {
    return bankSoal.filter((s) => {
      const okKat = filterKategori === "semua" || s.kategori === filterKategori;
      const okMat = filterMateri === "Semua" || s.kelompok_materi === filterMateri;
      return okKat && okMat;
    });
  }, [bankSoal, filterKategori, filterMateri]);

  const jumlahPg = bankSoal.filter((s) => s.kategori === "pilihan_ganda").length;
  const jumlahUraian = bankSoal.filter((s) => s.kategori === "uraian").length;
  const jumlahKinerja = bankSoal.filter((s) => s.kategori === "kinerja").length;

  return (
    <KerangkaAplikasi
      peran="admin"
      namaPengguna="Admin Metacodeon"
      subLabelPengguna="Pengelola Sistem"
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Pohon Konten & Bank Soal"
          subjudul="Kelola 40 butir soal evaluasi (PG, Uraian, Praktik Java) serta peta 5 kelompok materi dan 17 topik."
          aksi={
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTabAktif("bank_soal")}
                className={`tg-btn tg-btn--sm ${
                  tabAktif === "bank_soal" ? "tg-btn--accent" : "tg-btn--ghost"
                }`}
              >
                Bank Soal ({bankSoal.length})
              </button>
              <button
                type="button"
                onClick={() => setTabAktif("pohon_materi")}
                className={`tg-btn tg-btn--sm ${
                  tabAktif === "pohon_materi" ? "tg-btn--accent" : "tg-btn--ghost"
                }`}
              >
                Pohon Materi &amp; Operasi
              </button>
            </div>
          }
        />

        {memuat ? (
          <div className="tg-tile flex min-h-[50vh] items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
          </div>
        ) : tabAktif === "bank_soal" ? (
          <div className="space-y-4">
            {/* Bento KPI Tangram: 1 butter hero + 2 bone + 1 mint */}
            <div className="tg-bento">
              <UbinBento nada="butter" className="col-span-12 sm:col-span-6 lg:col-span-3">
                <span className="tg-caps">Total Soal Tersimpan</span>
                <p className="tg-num text-5xl">{bankSoal.length}</p>
                <span className="text-xs font-semibold text-[#2D443C]">
                  Butir aktif di Supabase
                </span>
              </UbinBento>

              <UbinBento className="col-span-12 sm:col-span-6 lg:col-span-3">
                <span className="tg-caps">Pilihan Ganda</span>
                <p className="tg-num text-5xl text-[var(--tg-ink)]">{jumlahPg}</p>
                <span className="text-xs text-[var(--tg-ink-2)]">
                  Skor 0 atau 5 (total 100)
                </span>
              </UbinBento>

              <UbinBento className="col-span-12 sm:col-span-6 lg:col-span-3">
                <span className="tg-caps">Uraian Interaktif</span>
                <p className="tg-num text-5xl text-[var(--tg-ink)]">{jumlahUraian}</p>
                <span className="text-xs text-[var(--tg-ink-2)]">
                  Skor 1 sampai 5 (total 50)
                </span>
              </UbinBento>

              <UbinBento nada="mint" className="col-span-12 sm:col-span-6 lg:col-span-3">
                <span className="tg-caps">Praktik Kode Java</span>
                <p className="tg-num text-5xl">{jumlahKinerja}</p>
                <span className="text-xs font-semibold text-[#2D443C]">
                  Uji otomatis di sandbox Java
                </span>
              </UbinBento>
            </div>

            {/* Filter Pil & Tabel Tangram */}
            <UbinBento>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "semua", label: "Semua" },
                    { id: "pilihan_ganda", label: "Pilihan Ganda" },
                    { id: "uraian", label: "Uraian" },
                    { id: "kinerja", label: "Praktik Java" },
                  ].map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setFilterKategori(k.id)}
                      className={`tg-btn tg-btn--sm ${
                        filterKategori === k.id ? "tg-btn--primary" : "tg-btn--soft"
                      }`}
                    >
                      {k.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Semua", "Linked List", "Queue", "Stack", "Tree", "Graph"].map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setFilterMateri(m)}
                        className={`tg-btn tg-btn--sm ${
                          filterMateri === m ? "tg-btn--ink" : "tg-btn--soft"
                        }`}
                      >
                        {m}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="tg-table min-w-[700px]">
                  <thead>
                    <tr>
                      <th>Kode</th>
                      <th>Materi &amp; Topik</th>
                      <th>Judul Butir Soal</th>
                      <th>Indikator</th>
                      <th>Level</th>
                      <th>Pengerjaan</th>
                      <th className="text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {soalTersaring.map((s) => (
                      <tr key={s.kode}>
                        <td className="font-mono font-extrabold text-[var(--tg-ink)]">
                          {s.kode}
                        </td>
                        <td>
                          <p className="font-bold text-[var(--tg-ink)]">{s.kelompok_materi}</p>
                          <p className="text-xs text-[var(--tg-ink-3)]">{s.topik}</p>
                        </td>
                        <td>
                          <p className="font-semibold text-[var(--tg-ink)]">{s.judul}</p>
                          <p className="text-xs text-[var(--tg-ink-3)]">
                            {s.bentuk_interaksi.replace(/_/g, " ")} · maks {s.skor_maks} poin
                          </p>
                        </td>
                        <td>
                          <KepingStatus nada="good">
                            <span className="font-mono">{(s.indikator || []).join(", ")}</span>
                          </KepingStatus>
                        </td>
                        <td className="font-mono font-bold text-[var(--tg-ink)]">
                          {s.level_taksonomi}
                        </td>
                        <td>
                          {s.jumlahPengerjaan}x
                          {s.rataSkor !== null ? ` · rata ${s.rataSkor}/5` : ""}
                        </td>
                        <td className="text-right">
                          <button
                            type="button"
                            disabled={sedangUbah === s.kode}
                            onClick={() => ubahStatusAktifSoal(s.kode, !s.aktif)}
                            className={`tg-btn tg-btn--sm ${
                              s.aktif ? "tg-btn--primary" : "tg-btn--soft"
                            }`}
                          >
                            {s.aktif ? (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{s.aktif ? "Aktif" : "Nonaktif"}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </UbinBento>
          </div>
        ) : (
          <div className="space-y-4">
            {pohon.map((klp) => (
              <UbinBento key={klp.id} judul={`${klp.nama} (${klp.kode})`}>
                <div className="space-y-3">
                  {klp.topik.map((t) => (
                    <div key={t.id} className="tg-inset space-y-3 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[var(--tg-ink)]">
                          {t.nama}{" "}
                          <span className="font-mono text-xs text-[var(--tg-ink-3)]">
                            ({t.kode})
                          </span>
                        </h3>
                        <KepingStatus>
                          Mode: {t.mode_level} · {t.operasi.length} operasi
                        </KepingStatus>
                      </div>

                      {t.operasi.length > 0 && (
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {t.operasi.map((op) => (
                            <li
                              key={op.id}
                              className="flex items-center justify-between rounded-[14px] bg-[var(--tg-surface)] px-3.5 py-2.5 text-xs"
                            >
                              <div>
                                <p className="font-mono font-bold text-[var(--tg-ink)]">
                                  {op.nama}
                                </p>
                                <p className="text-[11px] text-[var(--tg-ink-3)]">
                                  {op.jumlahVarian} varian aktif
                                </p>
                              </div>
                              <KepingStatus nada={op.siapMain ? "good" : "default"}>
                                {op.siapMain ? "Siap Latih" : "Antrean Konten"}
                              </KepingStatus>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </UbinBento>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
