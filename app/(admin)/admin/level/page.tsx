"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";

interface BarisLevel {
  id: number;
  kode: string;
  nama: string;
  julukan: string;
  deskripsi: string;
  aturan: {
    targetSesiMandiri?: number;
    targetBeruntun?: number;
    batasPetunjukMandiri?: string;
    [k: string]: unknown;
  };
}

export default function HalamanAturanLevelAdmin() {
  const [daftar, setDaftar] = useState<BarisLevel[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [pesan, setPesan] = useState<string | null>(null);

  useEffect(() => {
    const muat = async () => {
      try {
        const res = await fetch("/api/admin/level");
        if (res.ok) {
          const j = await res.json();
          setDaftar(j.level || []);
        }
      } finally {
        setMemuat(false);
      }
    };
    void muat();
  }, []);

  const simpanLevel = async (lvl: BarisLevel) => {
    setPesan(null);
    const res = await fetch("/api/admin/level", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: lvl.id, aturan: lvl.aturan }),
    });
    if (res.ok) {
      setPesan(`Aturan ${lvl.nama} tersimpan. Perubahan berlaku untuk ronde baru.`);
    }
  };

  return (
    <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
      <div className="space-y-4">
        <div className="px-1">
          <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
            Pengaturan Tingkat Kesulitan (Level 0 sampai 5)
          </h1>
          <p className="mt-0.5 text-sm text-[#CBEAD5]">
            Atur target ronde bersih dan streak per level. Perubahan hanya berlaku untuk ronde baru.
          </p>
        </div>

        {pesan && (
          <div className="rounded-2xl bg-[#CBEAD5] px-4 py-3 text-xs font-extrabold text-[#11241E]">
            {pesan}
          </div>
        )}

        {memuat ? (
          <div className="flex min-h-[50vh] items-center justify-center rounded-[28px] bg-[#F6F3EB]">
            <Loader2 className="h-7 w-7 animate-spin text-[#164435]" aria-hidden="true" />
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {daftar.map((lvl) => (
              <section key={lvl.id} className="rounded-[24px] bg-[#F6F3EB] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#164435]">
                      {lvl.kode} · {lvl.julukan}
                    </span>
                    <h2 className="text-lg font-extrabold text-[#11241E]">
                      {lvl.nama}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => void simpanLevel(lvl)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E5945]"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simpan</span>
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-[#42544D]">{lvl.deskripsi}</p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`rb-${lvl.id}`}
                      className="block text-xs font-bold text-[#42544D]"
                    >
                      Target Ronde Bersih
                    </label>
                    <input
                      id={`rb-${lvl.id}`}
                      type="number"
                      min={1}
                      max={10}
                      value={lvl.aturan?.targetSesiMandiri ?? 3}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDaftar((prev) =>
                          prev.map((x) =>
                            x.id === lvl.id
                              ? { ...x, aturan: { ...x.aturan, targetSesiMandiri: val } }
                              : x,
                          ),
                        );
                      }}
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 font-mono text-xs font-bold text-[#11241E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`st-${lvl.id}`}
                      className="block text-xs font-bold text-[#42544D]"
                    >
                      Target Streak Beruntun
                    </label>
                    <input
                      id={`st-${lvl.id}`}
                      type="number"
                      min={1}
                      max={10}
                      value={lvl.aturan?.targetBeruntun ?? 2}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDaftar((prev) =>
                          prev.map((x) =>
                            x.id === lvl.id
                              ? { ...x, aturan: { ...x.aturan, targetBeruntun: val } }
                              : x,
                          ),
                        );
                      }}
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 font-mono text-xs font-bold text-[#11241E]"
                    />
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
