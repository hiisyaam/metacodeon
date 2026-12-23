import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";

export async function GET(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const cari = (permintaan.nextUrl.searchParams.get("cari") || "")
    .trim()
    .toLowerCase();
  const supabase = await createClient();

  const [resMhs, resProg, resPemanasan] = await Promise.all([
    supabase
      .from("mahasiswa")
      .select("id, user_id, nim, nama, kelas, dibuat_pada, users(username, aktif, login_terakhir)")
      .order("dibuat_pada", { ascending: false }),
    supabase
      .from("progres_belajar")
      .select("mahasiswa_id, status"),
    supabase
      .from("progres_pemanasan")
      .select("mahasiswa_id, lulus, skor"),
  ]);

  const daftarProg = resProg.data || [];
  const daftarPemanasan = resPemanasan.data || [];

  const hasil = (resMhs.data || [])
    .map((m) => {
      const u = Array.isArray(m.users) ? m.users[0] : m.users;
      const unitDikuasai = daftarProg.filter(
        (p) => p.mahasiswa_id === m.id && p.status === "dikuasai",
      ).length;
      const pem = daftarPemanasan.find((p) => p.mahasiswa_id === m.id);

      return {
        id: m.id,
        userId: m.user_id,
        nim: m.nim,
        username: u?.username || m.nim,
        nama: m.nama,
        kelas: m.kelas,
        aktif: u?.aktif ?? true,
        loginTerakhir: u?.login_terakhir ?? null,
        unitDikuasai,
        pemanasanLulus: pem?.lulus ?? false,
        pemanasanSkor: pem?.skor ?? null,
      };
    })
    .filter((m) => {
      if (!cari) return true;
      return (
        m.nim.toLowerCase().includes(cari) ||
        m.nama.toLowerCase().includes(cari) ||
        (m.kelas || "").toLowerCase().includes(cari)
      );
    });

  return NextResponse.json({ mahasiswa: hasil });
}

export async function POST(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const badan = await permintaan.json();
  const nim = String(badan?.nim || "").trim();
  const nama = String(badan?.nama || "").trim();
  const kelas = String(badan?.kelas || "").trim();
  const kataSandi = String(badan?.kataSandi || "");

  if (!nim || !nama || kataSandi.length < 6) {
    return NextResponse.json(
      {
        galat: {
          kode: "INPUT_TIDAK_VALID",
          pesan: "NIM, nama lengkap, dan kata sandi (minimal 6 karakter) wajib diisi.",
        },
      },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("buat_akun_mahasiswa_admin", {
    p_nim: nim,
    p_nama: nama,
    p_kelas: kelas,
    p_password: kataSandi,
  });

  if (error) {
    return NextResponse.json(
      { galat: { kode: "GAGAL_BUAT_AKUN", pesan: error.message } },
      { status: 400 },
    );
  }

  return NextResponse.json({ userId: data, pesan: "Akun mahasiswa berhasil dibuat." }, { status: 201 });
}
