"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, UserCheck, UserX } from "lucide-react";
import { KerangkaAplikasi } from "@/components/tata-letak/KerangkaAplikasi";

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
    <KerangkaAplikasi peran="admin" namaPengguna="Admin Metacodeon" subLabelPengguna="Pengelola Sistem">
      <div className="space-y-4">
        <div className="px-1">
          <h1 className="text-2xl font-extrabold text-[#F6F3EB] sm:text-3xl">
            Kelola Akun Pelajar
          </h1>
          <p className="mt-0.5 text-sm text-[#CBEAD5]">
            Tambah akun baru atau nonaktifkan akses tanpa menghapus riwayat belajar.
          </p>
        </div>

        {/* Form tambah akun */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-6">
          <h2 className="text-base font-extrabold text-[#11241E]">
            Tambah Akun Pelajar Baru
          </h2>
          <form onSubmit={tambahAkun} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="f-nim" className="block text-xs font-bold text-[#42544D]">
                Username / NIM
              </label>
              <input
                id="f-nim"
                type="text"
                required
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="mis. 2351506001"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 text-xs text-[#11241E]"
              />
            </div>
            <div>
              <label htmlFor="f-nama" className="block text-xs font-bold text-[#42544D]">
                Nama Lengkap
              </label>
              <input
                id="f-nama"
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama pelajar"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 text-xs text-[#11241E]"
              />
            </div>
            <div>
              <label htmlFor="f-kelas" className="block text-xs font-bold text-[#42544D]">
                Kelas (opsional)
              </label>
              <input
                id="f-kelas"
                type="text"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder="mis. TI-A"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 text-xs text-[#11241E]"
              />
            </div>
            <div>
              <label htmlFor="f-sandi" className="block text-xs font-bold text-[#42544D]">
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
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#CFC8B6] bg-white px-3 text-xs text-[#11241E]"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={sedangSimpan}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#164435] px-4 text-xs font-extrabold text-[#F6F3EB] hover:bg-[#1E5945]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{sedangSimpan ? "Menyimpan..." : "Buat Akun"}</span>
              </button>
            </div>
          </form>
          {pesan && (
            <p className="mt-3 text-xs font-bold text-[#164435]">{pesan}</p>
          )}
        </section>

        {/* Tabel akun */}
        <section className="rounded-[24px] bg-[#F6F3EB] p-6">
          <h2 className="text-base font-extrabold text-[#11241E]">
            Daftar Akun Terdaftar ({daftar.length})
          </h2>
          {memuat ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-[#164435]" aria-hidden="true" />
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDD7C7] text-[11px] uppercase text-[#42544D]">
                    <th className="py-2 pr-3">NIM / Username</th>
                    <th className="py-2 pr-3">Nama</th>
                    <th className="py-2 pr-3">Kelas</th>
                    <th className="py-2 pr-3">Pemanasan</th>
                    <th className="py-2 pr-3">Unit Dikuasai</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((m) => (
                    <tr key={m.id} className="border-b border-[#EFECE3]">
                      <td className="py-3 pr-3 font-mono font-bold text-[#11241E]">
                        {m.nim}
                      </td>
                      <td className="py-3 pr-3 font-semibold text-[#11241E]">
                        {m.nama}
                      </td>
                      <td className="py-3 pr-3 text-[#42544D]">{m.kelas || "-"}</td>
                      <td className="py-3 pr-3">
                        {m.pemanasanLulus
                          ? `Lulus (${m.pemanasanSkor}%)`
                          : "Belum"}
                      </td>
                      <td className="py-3 pr-3 font-mono font-bold">
                        {m.unitDikuasai}
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`rounded-md px-2 py-0.5 font-bold ${
                            m.aktif
                              ? "bg-[#CBEAD5] text-[#11241E]"
                              : "bg-[#B93815]/15 text-[#8C280C]"
                          }`}
                        >
                          {m.aktif ? "Aktif" : "Nonaktif"}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => void ubahStatusAktif(m)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#CFC8B6] bg-[#EFECE3] px-3 text-xs font-bold text-[#11241E] hover:bg-[#E5DFCF]"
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
        </section>
      </div>
    </KerangkaAplikasi>
  );
}
