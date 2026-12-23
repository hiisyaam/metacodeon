import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";

export async function PATCH(
  permintaan: NextRequest,
  konteks: { params: Promise<{ id: string }> },
) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { id } = await konteks.params;
  const badan = await permintaan.json();
  const supabase = await createClient();

  const { data: mhs } = await supabase
    .from("mahasiswa")
    .select("id, user_id")
    .eq("id", id)
    .maybeSingle();

  if (!mhs) {
    return NextResponse.json(
      { galat: { kode: "AKUN_TIDAK_DITEMUKAN", pesan: "Akun tidak ditemukan." } },
      { status: 404 },
    );
  }

  if (typeof badan.nama === "string" || typeof badan.kelas === "string") {
    await supabase
      .from("mahasiswa")
      .update({
        ...(typeof badan.nama === "string" && badan.nama.trim()
          ? { nama: badan.nama.trim() }
          : {}),
        ...(typeof badan.kelas === "string"
          ? { kelas: badan.kelas.trim() || null }
          : {}),
      })
      .eq("id", mhs.id);
  }

  if (typeof badan.aktif === "boolean") {
    await supabase
      .from("users")
      .update({ aktif: badan.aktif })
      .eq("id", mhs.user_id);
  }

  if (typeof badan.kataSandiBaru === "string" && badan.kataSandiBaru.length >= 6) {
    const { error } = await supabase.rpc("atur_ulang_sandi_admin", {
      p_user_id: mhs.user_id,
      p_password_baru: badan.kataSandiBaru,
    });
    if (error) {
      return NextResponse.json(
        { galat: { kode: "GAGAL_ATUR_SANDI", pesan: error.message } },
        { status: 400 },
      );
    }
  }

  return NextResponse.json({ sukses: true });
}
