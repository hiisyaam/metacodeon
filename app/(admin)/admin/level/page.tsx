"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";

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
    <KerangkaAplikasi
      peran="admin"
      namaPengguna="Admin Metacodeon"
      subLabelPengguna="Pengelola Sistem"
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Aturan Tingkat Kesulitan"
          subjudul="Atur target ronde bersih dan streak per level (Level 0 sampai 5). Perubahan berlaku untuk ronde baru."
        />

        {pesan && (
          <UbinBento nada="mint">
            <p className="text-sm font-bold text-[#12241E]">{pesan}</p>
          </UbinBento>
        )}

        {memuat ? (
          <div className="tg-tile flex min-h-[50vh] items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {daftar.map((lvl) => (
              <UbinBento key={lvl.id}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <KepingStatus nada="primary">
                      <span className="font-mono">{lvl.kode}</span> · {lvl.julukan}
                    </KepingStatus>
                    <h2 className="mt-2 font-display text-xl font-extrabold text-[var(--tg-ink)]">
                      {lvl.nama}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => void simpanLevel(lvl)}
                    className="tg-btn tg-btn--primary tg-btn--sm"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simpan</span>
                  </button>
                </div>
                <p className="text-xs text-[var(--tg-ink-2)]">{lvl.deskripsi}</p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label htmlFor={`rb-${lvl.id}`} className="tg-caps block pl-2">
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
                      className="tg-input-pill mt-1.5 font-mono text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label htmlFor={`st-${lvl.id}`} className="tg-caps block pl-2">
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
                      className="tg-input-pill mt-1.5 font-mono text-sm font-bold"
                    />
                  </div>
                </div>
              </UbinBento>
            ))}
          </div>
        )}
      </div>
    </KerangkaAplikasi>
  );
}
