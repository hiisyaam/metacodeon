import { NextRequest, NextResponse } from "next/server";
import { masukAkunPengguna } from "@/lib/otentikasi/sesi";

export async function POST(permintaan: NextRequest) {
  try {
    const badan = await permintaan.json();
    const username = String(badan?.username ?? "").trim();
    const password = String(badan?.password ?? "");

    if (!username || !password) {
      return NextResponse.json(
        {
          galat: {
            kode: "INPUT_TIDAK_LENGKAP",
            pesan: "Isi username dan kata sandi dulu ya.",
          },
        },
        { status: 400 },
      );
    }

    const hasil = await masukAkunPengguna(username, password);

    if (!hasil.sukses || !hasil.pengguna) {
      const statusHttp = hasil.kodeGalat === "AKUN_NONAKTIF" ? 403 : 401;
      return NextResponse.json(
        {
          galat: {
            kode: hasil.kodeGalat || "KREDENSIAL_SALAH",
            pesan: hasil.pesan || "Gagal masuk ke akun.",
          },
        },
        { status: statusHttp },
      );
    }

    return NextResponse.json({
      user: {
        id: hasil.pengguna.id,
        username: hasil.pengguna.username,
        nama: hasil.pengguna.nama,
        role: hasil.pengguna.peran,
        mahasiswaId: hasil.pengguna.mahasiswaId,
        nim: hasil.pengguna.nim,
        kelas: hasil.pengguna.kelas,
      },
    });
  } catch (galat) {
    console.error("Galat endpoint login:", galat);
    return NextResponse.json(
      {
        galat: {
          kode: "GALAT_SERVER",
          pesan: "Ada gangguan di server saat mencoba masuk.",
        },
      },
      { status: 500 },
    );
  }
}
