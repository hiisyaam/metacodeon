"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";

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
        <div className="flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
              Pohon Konten & Bank Soal Evaluasi
            </h1>
            <p className="mt-0.5 text-sm text-[#CBEAD5]">
              Kelola 40 butir soal evaluasi (PG, Uraian, Praktik Java) serta peta 5 kelompok materi dan 17 topik.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTabAktif("bank_soal")}
              className={`min-h-[42px] rounded-xl px-4 text-xs font-extrabold transition-colors ${
                tabAktif === "bank_soal"
                  ? "bg-[#F6D34B] text-[#11241E]"
                  : "bg-[#F6F3EB]/15 text-[#F6F3EB] hover:bg-[#F6F3EB]/25"
              }`}
            >
              Bank Soal ({bankSoal.length})
            </button>
            <button
              type="button"
              onClick={() => setTabAktif("pohon_materi")}
              className={`min-h-[42px] rounded-xl px-4 text-xs font-extrabold transition-colors ${
                tabAktif === "pohon_materi"
                  ? "bg-[#F6D34B] text-[#11241E]"
                  : "bg-[#F6F3EB]/15 text-[#F6F3EB] hover:bg-[#F6F3EB]/25"
              }`}
            >
              Pohon Materi & Operasi
            </button>
          </div>
        </div>

        {memuat ? (
          <div className="flex min-h-[50vh] items-center justify-center rounded-[28px] bg-[#F6F3EB]">
            <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          </div>
        ) : tabAktif === "bank_soal" ? (
          <div className="space-y-4">
            {/* Ringkasan Bank Soal */}
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-[20px] bg-[#F6F3EB] p-4">
                <p className="text-xs font-bold text-[#42544D]">Total Soal Tersimpan</p>
                <p className="mt-1 text-2xl font-extrabold text-[#11241E]">{bankSoal.length} Butir</p>
              </div>
              <div className="rounded-[20px] bg-[#F6F3EB] p-4">
                <p className="text-xs font-bold text-[#42544D]">Pilihan Ganda</p>
                <p className="mt-1 text-2xl font-extrabold text-[#11241E]">{jumlahPg} Butir</p>
              </div>
              <div className="rounded-[20px] bg-[#F6F3EB] p-4">
                <p className="text-xs font-bold text-[#42544D]">Uraian Interaktif</p>
                <p className="mt-1 text-2xl font-extrabold text-[#11241E]">{jumlahUraian} Butir</p>
              </div>
              <div className="rounded-[20px] bg-[#CBEAD5] p-4">
                <p className="text-xs font-bold text-[#164435]">Praktik Kode Java</p>
                <p className="mt-1 text-2xl font-extrabold text-[#11241E]">{jumlahKinerja} Butir</p>
              </div>
            </div>

            {/* Filter & Daftar 40 Soal */}
            <section className="rounded-[24px] bg-[#F6F3EB] p-5 space-y-4">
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
                      className={`min-h-[36px] rounded-xl px-3 text-xs font-bold ${
                        filterKategori === k.id
                          ? "bg-[#164435] text-[#F6F3EB]"
                          : "bg-[#EFECE3] text-[#11241E]"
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
                        className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                          filterMateri === m
                            ? "bg-[#CBEAD5] text-[#11241E]"
                            : "bg-[#EFECE3] text-[#42544D]"
                        }`}
                      >
                        {m}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#DDD7C7] text-[11px] uppercase tracking-wider text-[#42544D]">
                      <th className="py-2.5 pr-3">Kode</th>
                      <th className="py-2.5 pr-3">Materi & Topik</th>
                      <th className="py-2.5 pr-3">Judul Butir Soal</th>
                      <th className="py-2.5 pr-3">Indikator</th>
                      <th className="py-2.5 pr-3">Level</th>
                      <th className="py-2.5 pr-3">Pengerjaan</th>
                      <th className="py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E2D4]">
                    {soalTersaring.map((s) => (
                      <tr key={s.kode} className="align-middle">
                        <td className="py-3 pr-3 font-mono font-extrabold text-[#164435]">
                          {s.kode}
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-bold text-[#11241E]">{s.kelompok_materi}</p>
                          <p className="text-[11px] text-[#42544D]">{s.topik}</p>
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#11241E]">{s.judul}</p>
                          <p className="text-[11px] text-[#42544D]">
                            {s.bentuk_interaksi.replace(/_/g, " ")} · maks {s.skor_maks} poin
                          </p>
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-md bg-[#CBEAD5] px-2 py-0.5 font-mono text-[11px] font-bold text-[#11241E]">
                            {(s.indikator || []).join(", ")}
                          </span>
                        </td>
                        <td className="py-3 pr-3 font-mono font-bold text-[#11241E]">
                          {s.level_taksonomi}
                        </td>
                        <td className="py-3 pr-3 text-[#42544D]">
                          {s.jumlahPengerjaan}x
                          {s.rataSkor !== null ? ` · rata ${s.rataSkor}/5` : ""}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            disabled={sedangUbah === s.kode}
                            onClick={() => ubahStatusAktifSoal(s.kode, !s.aktif)}
                            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold ${
                              s.aktif
                                ? "bg-[#CBEAD5] text-[#11241E]"
                                : "bg-[#E7E2D4] text-[#42544D]"
                            }`}
                          >
                            {s.aktif ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#164435]" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5" />
                            )}
                            {s.aktif ? "Aktif" : "Nonaktif"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-4">
            {pohon.map((klp) => (
              <section key={klp.id} className="rounded-[24px] bg-[#F6F3EB] p-6">
                <h2 className="text-lg font-extrabold text-[#11241E]">
                  {klp.nama} ({klp.kode})
                </h2>
                <div className="mt-4 space-y-3">
                  {klp.topik.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-[#11241E]">
                          {t.nama}{" "}
                          <span className="font-mono text-xs text-[#42544D]">
                            ({t.kode})
                          </span>
                        </h3>
                        <span className="rounded-lg bg-[#F6F3EB] px-2.5 py-1 text-[11px] font-bold text-[#164435]">
                          Mode: {t.mode_level} · {t.operasi.length} operasi
                        </span>
                      </div>

                      {t.operasi.length > 0 && (
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {t.operasi.map((op) => (
                            <li
                              key={op.id}
                              className="flex items-center justify-between rounded-xl bg-[#F6F3EB] px-3 py-2 text-xs"
                            >
                              <div>
                                <p className="font-mono font-bold text-[#11241E]">
                                  {op.nama}
                                </p>
                                <p className="text-[11px] text-[#42544D]">
                                  {op.jumlahVarian} varian aktif
                                </p>
                              </div>
                              <span
                                className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                  op.siapMain
                                    ? "bg-[#CBEAD5] text-[#11241E]"
                                    : "bg-[#E7E2D4] text-[#42544D]"
                                }`}
                              >
                                {op.siapMain ? "Siap Latih" : "Antrean Konten"}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
