import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilDaftarOperasiSiapMain } from "@/lib/konten/katalog-operasi";

export async function GET() {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const siapSet = new Set(ambilDaftarOperasiSiapMain());

  const [resKelompok, resTopik, resOperasi, resVarian] = await Promise.all([
    supabase.from("kelompok_materi").select("id, kode, nama, urutan").order("urutan"),
    supabase
      .from("topik")
      .select("id, kelompok_id, kode, nama, mode_level, status, urutan")
      .order("urutan"),
    supabase
      .from("operasi")
      .select("id, topik_id, kode, nama, signature, wajib, status, urutan")
      .order("urutan"),
    supabase.from("studi_kasus").select("operasi_id, aktif"),
  ]);

  const pohon = (resKelompok.data || []).map((k) => ({
    ...k,
    topik: (resTopik.data || [])
      .filter((t) => t.kelompok_id === k.id)
      .map((t) => ({
        ...t,
        operasi: (resOperasi.data || [])
          .filter((o) => o.topik_id === t.id)
          .map((o) => ({
            ...o,
            nama: o.nama.replace(/`/g, ""),
            siapMain: siapSet.has(o.kode),
            jumlahVarian: (resVarian.data || []).filter(
              (v) => v.operasi_id === o.id && v.aktif,
            ).length,
          })),
      })),
  }));

  return NextResponse.json({ pohon });
}
