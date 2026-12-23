import { NextResponse } from "next/server";
import { ambilSesiPengguna } from "@/lib/otentikasi/sesi";

export async function GET() {
  const pengguna = await ambilSesiPengguna();
  if (!pengguna) {
    return NextResponse.json(
      {
        galat: {
          kode: "BELUM_LOGIN",
          pesan: "Sesi belum aktif.",
        },
      },
      { status: 401 },
    );
  }

  return NextResponse.json({
    user: {
      id: pengguna.id,
      username: pengguna.username,
      nama: pengguna.nama,
      role: pengguna.peran,
      mahasiswaId: pengguna.mahasiswaId,
      nim: pengguna.nim,
      kelas: pengguna.kelas,
    },
  });
}
