"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, UserCheck, UserX } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";
import {
  KepalaHalaman,
  KepingStatus,
  UbinBento,
} from "@/components/tangram/KomponenTangram";

interface BarisMahasiswa {
  id: string;
  userId: string;
  nim: string;
  username: string;
  nama: string;
  kelas: string | null;
  aktif: boolean;
  loginTerakhir: string | null;
  unitDikuasai: number;
  pemanasanLulus: boolean;
  pemanasanSkor: number | null;
}

export default function HalamanKelolaAkunAdmin() {
  const [daftar, setDaftar] = useState<BarisMahasiswa[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [pesan, setPesan] = useState<string | null>(null);
  const [sedangSimpan, setSedangSimpan] = useState(false);

  const muatDaftar = async () => {
    setMemuat(true);
    try {
      const res = await fetch("/api/admin/mahasiswa");
      if (res.ok) {
        const j = await res.json();
        setDaftar(j.mahasiswa || []);
      }
    } finally {
      setMemuat(false);
    }
  };

  useEffect(() => {
    void muatDaftar();
  }, []);

  const tambahAkun = async (e: React.FormEvent) => {
    e.preventDefault();
    setSedangSimpan(true);
    setPesan(null);
    try {
      const res = await fetch("/api/admin/mahasiswa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nim, nama, kelas, kataSandi }),
      });
      const j = await res.json();
      if (!res.ok) {
        setPesan(j.galat?.pesan || "Gagal membuat akun.");
        return;
      }
      setNim("");
      setNama("");
      setKelas("");
      setKataSandi("");
      setPesan("Akun pelajar baru berhasil dibuat.");
      await muatDaftar();
    } finally {
      setSedangSimpan(false);
    }
  };

  const ubahStatusAktif = async (m: BarisMahasiswa) => {
    await fetch(`/api/admin/mahasiswa/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aktif: !m.aktif }),
    });
    await muatDaftar();
  };

  return (
    <KerangkaAplikasi
      peran="admin"
      namaPengguna="Admin Metacodeon"
      subLabelPengguna="Pengelola Sistem"
    >
      <div className="space-y-4">
        <KepalaHalaman
          judul="Kelola Akun Pelajar"
          subjudul="Tambah akun baru atau nonaktifkan akses tanpa menghapus riwayat belajar."
        />

        {/* Form tambah akun bergaya pil Tangram */}
        <UbinBento judul="Tambah Akun Pelajar Baru">
          <form onSubmit={tambahAkun} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="f-nim" className="tg-caps block pl-2">
                Username / NIM
              </label>
              <input
                id="f-nim"
                type="text"
                required
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="mis. 2351506001"
                className="tg-input-pill mt-1.5 text-xs"
              />
            </div>
            <div>
              <label htmlFor="f-nama" className="tg-caps block pl-2">
                Nama Lengkap
              </label>
              <input
                id="f-nama"
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama pelajar"
                className="tg-input-pill mt-1.5 text-xs"
              />
            </div>
            <div>
              <label htmlFor="f-kelas" className="tg-caps block pl-2">
                Kelas (opsional)
              </label>
              <input
                id="f-kelas"
                type="text"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder="mis. TI-A"
                className="tg-input-pill mt-1.5 text-xs"
              />
            </div>
            <div>
              <label htmlFor="f-sandi" className="tg-caps block pl-2">
                Kata Sandi Awal
              </label>
              <input
                id="f-sandi"
                type="password"
                required
                minLength={6}
                value={kataSandi}
                onChange={(e) => setKataSandi(e.target.value)}
                placeholder="Min. 6 karakter"
                className="tg-input-pill mt-1.5 text-xs"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={sedangSimpan}
                className="tg-btn tg-btn--primary w-full"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{sedangSimpan ? "Menyimpan..." : "Buat Akun"}</span>
              </button>
            </div>
          </form>
          {pesan && (
            <div className="tg-inset px-4 py-2.5 text-xs font-bold text-[var(--tg-ink)]">
              {pesan}
            </div>
          )}
        </UbinBento>

        {/* Tabel akun bergaya Tangram */}
        <UbinBento judul={`Daftar Akun Terdaftar (${daftar.length})`}>
          {memuat ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-[var(--tg-primary)]" aria-hidden="true" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tg-table min-w-[640px]">
                <thead>
                  <tr>
                    <th>NIM / Username</th>
                    <th>Nama</th>
                    <th>Kelas</th>
                    <th>Pemanasan</th>
                    <th>Unit Dikuasai</th>
                    <th>Status</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((m) => (
                    <tr key={m.id}>
                      <td className="font-mono font-bold text-[var(--tg-ink)]">
                        {m.nim}
                      </td>
                      <td className="font-semibold text-[var(--tg-ink)]">{m.nama}</td>
                      <td>{m.kelas || "-"}</td>
                      <td>
                        {m.pemanasanLulus ? `Lulus (${m.pemanasanSkor}%)` : "Belum"}
                      </td>
                      <td className="font-mono font-bold text-[var(--tg-ink)]">
                        {m.unitDikuasai}
                      </td>
                      <td>
                        <KepingStatus nada={m.aktif ? "good" : "bad"}>
                          {m.aktif ? "Aktif" : "Nonaktif"}
                        </KepingStatus>
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => void ubahStatusAktif(m)}
                          className="tg-btn tg-btn--soft tg-btn--sm"
                        >
                          {m.aktif ? (
                            <>
                              <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Nonaktifkan</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Aktifkan</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </UbinBento>
      </div>
    </KerangkaAplikasi>
  );
}
