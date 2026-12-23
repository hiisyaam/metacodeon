import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import type { SnapshotRondeLengkap } from "@/lib/asesmen/mesin-asesmen";
import { cekSyaratTahapSelesai } from "@/lib/ronde/bantu-ronde";

export async function POST(
  _permintaan: NextRequest,
  konteks: { params: Promise<{ id: string; n: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { id, n } = await konteks.params;
  const nomorTahap = Number(n);
  const supabase = await createClient();

  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, tahapan_sekarang, snapshot")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  if (nomorTahap !== ronde.tahapan_sekarang) {
    return NextResponse.json(
      {
        galat: {
          kode: "TAHAPAN_TIDAK_COCOK",
          pesan: "Selesaikan tahapan yang sedang aktif secara berurutan ya.",
        },
      },
      { status: 409 },
    );
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const cek = cekSyaratTahapSelesai(nomorTahap, snapshot);
  if (!cek.selesai) {
    return NextResponse.json(
      {
        galat: {
          kode: "BUTIR_BELUM_BENAR",
          pesan: cek.pesan || "Selesaikan dulu soal di tahap ini sebelum lanjut.",
        },
      },
      { status: 409 },
    );
  }

  const tahapBerikut = Math.min(6, nomorTahap + 1);
  await supabase
    .from("ronde")
    .update({ tahapan_sekarang: tahapBerikut })
    .eq("id", ronde.id);

  return NextResponse.json({
    tahapanSekarang: tahapBerikut,
  });
}
