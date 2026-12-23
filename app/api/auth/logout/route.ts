import { NextResponse } from "next/server";
import { keluarAkunPengguna } from "@/lib/otentikasi/sesi";

export async function POST() {
  await keluarAkunPengguna();
  return new NextResponse(null, { status: 204 });
}
