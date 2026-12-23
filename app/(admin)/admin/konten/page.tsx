"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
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

export default function HalamanKontenAdmin() {
  const [pohon, setPohon] = useState<PohonKelompok[]>([]);
  const [memuat, setMemuat] = useState(true);

  useEffect(() => {
    const muat = async () => {
      try {
        const res = await fetch("/api/admin/konten");
        if (res.ok) {
          const j = await res.json();
          setPohon(j.pohon || []);
        }
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, []);

  return (
    <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
      <div className="space-y-4">
        <div className="px-1">
          <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
            Pohon Konten Struktur Data
          </h1>
          <p className="mt-0.5 text-sm text-[#CBEAD5]">
            Struktur lengkap 5 kelompok materi, 17 topik, operasi, dan status kesiapan varian soal.
          </p>
        </div>

        {memuat ? (
          <div className="flex min-h-[50vh] items-center justify-center rounded-[28px] bg-[#F6F3EB]">
            <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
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
