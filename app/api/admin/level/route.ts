import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";

export async function GET() {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("level_kesulitan")
    .select("id, kode, nama, julukan, deskripsi, aturan")
    .order("id", { ascending: true });

  return NextResponse.json({ level: data || [] });
}

export async function PATCH(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const badan = await permintaan.json();
  const id = Number(badan?.id);
  if (Number.isNaN(id) || id < 0 || id > 5) {
    return NextResponse.json(
      { galat: { kode: "LEVEL_TIDAK_VALID", pesan: "Nomor level harus antara 0 sampai 5." } },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { data: lama } = await supabase
    .from("level_kesulitan")
    .select("aturan")
    .eq("id", id)
    .maybeSingle();

  const aturanBaru = {
    ...((lama?.aturan || {}) as Record<string, unknown>),
    ...(badan.aturan || {}),
  };

  const { error } = await supabase
    .from("level_kesulitan")
    .update({ aturan: aturanBaru })
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { galat: { kode: "GAGAL_SIMPAN_LEVEL", pesan: error.message } },
      { status: 500 },
    );
  }

  return NextResponse.json({ sukses: true, id, aturan: aturanBaru });
}
