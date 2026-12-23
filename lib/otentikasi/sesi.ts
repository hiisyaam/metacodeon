/**
 * Modul Otentikasi dan Sesi Pengguna (berbasis Supabase Auth + RLS)
 * Semua nama fungsi memakai kata kerja Bahasa Indonesia baku (KBBI).
 */

import { createClient } from "@/lib/supabase/server";

export type PeranPengguna = "admin" | "mahasiswa";

export interface DataSesiPengguna {
  id: string;
  username: string;
  nama: string;
  peran: PeranPengguna;
  mahasiswaId?: string;
  nim?: string;
  kelas?: string | null;
}

export function ubahUsernameKeEmail(username: string): string {
  const bersih = username.trim().toLowerCase();
  if (bersih.includes("@")) {
    return bersih;
  }
  return `${bersih}@metacodeon.app`;
}

export async function masukAkunPengguna(
  username: string,
  kataSandi: string,
): Promise<{
  sukses: boolean;
  kodeGalat?: "KREDENSIAL_SALAH" | "AKUN_NONAKTIF" | "GALAT_SISTEM";
  pesan?: string;
  pengguna?: DataSesiPengguna;
}> {
  try {
    const supabase = await createClient();
    const emailInternal = ubahUsernameKeEmail(username);

    const { data: hasilMasuk, error: galatMasuk } =
      await supabase.auth.signInWithPassword({
        email: emailInternal,
        password: kataSandi,
      });

    if (galatMasuk || !hasilMasuk.user) {
      return {
        sukses: false,
        kodeGalat: "KREDENSIAL_SALAH",
        pesan: "Username atau kata sandi belum cocok. Coba periksa lagi.",
      };
    }

    const { data: dataPengguna, error: galatProfil } = await supabase
      .from("users")
      .select(
        "id, username, role_id, aktif, roles(nama), mahasiswa(id, nim, nama, kelas)",
      )
      .eq("id", hasilMasuk.user.id)
      .single();

    if (galatProfil || !dataPengguna) {
      await supabase.auth.signOut();
      return {
        sukses: false,
        kodeGalat: "KREDENSIAL_SALAH",
        pesan: "Profil akun tidak ditemukan. Hubungi admin.",
      };
    }

    if (!dataPengguna.aktif) {
      await supabase.auth.signOut();
      return {
        sukses: false,
        kodeGalat: "AKUN_NONAKTIF",
        pesan: "Akun kamu lagi dinonaktifkan. Hubungi admin untuk mengaktifkan lagi.",
      };
    }

    // Catat waktu masuk terakhir
    await supabase.rpc("catat_login_terakhir");

    const relasiPeran = Array.isArray(dataPengguna.roles)
      ? dataPengguna.roles[0]
      : dataPengguna.roles;
    const relasiMahasiswa = Array.isArray(dataPengguna.mahasiswa)
      ? dataPengguna.mahasiswa[0]
      : dataPengguna.mahasiswa;

    const peran: PeranPengguna =
      relasiPeran?.nama === "admin" || dataPengguna.role_id === 1
        ? "admin"
        : "mahasiswa";

    const pengguna: DataSesiPengguna = {
      id: dataPengguna.id,
      username: dataPengguna.username,
      nama:
        relasiMahasiswa?.nama ||
        (peran === "admin" ? "Admin Metacodeon" : dataPengguna.username),
      peran,
      mahasiswaId: relasiMahasiswa?.id,
      nim: relasiMahasiswa?.nim,
      kelas: relasiMahasiswa?.kelas ?? null,
    };

    return { sukses: true, pengguna };
  } catch (galat) {
    console.error("Gagal masuk akun:", galat);
    return {
      sukses: false,
      kodeGalat: "GALAT_SISTEM",
      pesan: "Koneksi ke server sedang bermasalah. Coba ulangi sebentar lagi.",
    };
  }
}

export async function keluarAkunPengguna(): Promise<void> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profilMahasiswa } = await supabase
        .from("mahasiswa")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (profilMahasiswa?.id) {
        // Tandai ronde yang sedang berjalan sebagai ditinggalkan (UC-02)
        await supabase
          .from("ronde")
          .update({ status: "ditinggalkan" })
          .eq("mahasiswa_id", profilMahasiswa.id)
          .eq("status", "berjalan");
      }
    }

    await supabase.auth.signOut();
  } catch (galat) {
    console.error("Gagal keluar akun:", galat);
  }
}

export async function ambilSesiPengguna(): Promise<DataSesiPengguna | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: galatAuth,
    } = await supabase.auth.getUser();

    if (galatAuth || !user) {
      return null;
    }

    const { data: dataPengguna, error: galatProfil } = await supabase
      .from("users")
      .select(
        "id, username, role_id, aktif, roles(nama), mahasiswa(id, nim, nama, kelas)",
      )
      .eq("id", user.id)
      .single();

    if (galatProfil || !dataPengguna || !dataPengguna.aktif) {
      return null;
    }

    const relasiPeran = Array.isArray(dataPengguna.roles)
      ? dataPengguna.roles[0]
      : dataPengguna.roles;
    const relasiMahasiswa = Array.isArray(dataPengguna.mahasiswa)
      ? dataPengguna.mahasiswa[0]
      : dataPengguna.mahasiswa;

    const peran: PeranPengguna =
      relasiPeran?.nama === "admin" || dataPengguna.role_id === 1
        ? "admin"
        : "mahasiswa";

    return {
      id: dataPengguna.id,
      username: dataPengguna.username,
      nama:
        relasiMahasiswa?.nama ||
        (peran === "admin" ? "Admin Metacodeon" : dataPengguna.username),
      peran,
      mahasiswaId: relasiMahasiswa?.id,
      nim: relasiMahasiswa?.nim,
      kelas: relasiMahasiswa?.kelas ?? null,
    };
  } catch {
    return null;
  }
}

export async function periksaOtorisasiPengguna(peranWajib?: PeranPengguna) {
  const pengguna = await ambilSesiPengguna();

  if (!pengguna) {
    return {
      terotorisasi: false as const,
      statusHttp: 401 as const,
      kodeGalat: "BELUM_LOGIN",
      pesan: "Kamu perlu masuk dulu supaya bisa mengakses halaman ini.",
      pengguna: null,
    };
  }

  if (peranWajib && pengguna.peran !== peranWajib) {
    return {
      terotorisasi: false as const,
      statusHttp: 403 as const,
      kodeGalat: "AKSES_DITOLAK",
      pesan: "Akun ini tidak punya izin untuk membuka bagian tersebut.",
      pengguna,
    };
  }

  return {
    terotorisasi: true as const,
    statusHttp: 200 as const,
    pengguna,
  };
}
