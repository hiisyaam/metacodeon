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

  const [resKelompok, resTopik, resOperasi, resVarian, resBankSoal, resJawaban] =
    await Promise.all([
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
      supabase
        .from("bank_soal_evaluasi")
        .select(
          "kode, kategori, nomor, kelompok_materi, topik, judul, bentuk_interaksi, indikator, level_taksonomi, skor_maks, aktif, urutan",
        )
        .order("urutan"),
      supabase.from("jawaban_soal_evaluasi").select("soal_kode, skor, lulus"),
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

  const jawabanList = resJawaban.data || [];
  const bankSoal = (resBankSoal.data || []).map((s) => {
    const terkait = jawabanList.filter((j) => j.soal_kode === s.kode);
    const rataSkor =
      terkait.length > 0
        ? Math.round(
            (terkait.reduce((acc, item) => acc + (item.skor || 0), 0) /
              terkait.length) *
              10,
          ) / 10
        : null;
    return {
      ...s,
      jumlahPengerjaan: terkait.length,
      rataSkor,
    };
  });

  return NextResponse.json({ pohon, bankSoal });
}

export async function PATCH(request: Request) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  let body: { kode?: string; aktif?: boolean };
  try {
    body = (await request.json()) as { kode?: string; aktif?: boolean };
  } catch {
    return NextResponse.json(
      { galat: { kode: "PERMINTAAN_TIDAK_VALID", pesan: "Payload tidak valid." } },
      { status: 400 },
    );
  }

  if (!body.kode || typeof body.aktif !== "boolean") {
    return NextResponse.json(
      { galat: { kode: "FIELD_KURANG", pesan: "Kode soal dan status aktif wajib diisi." } },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("bank_soal_evaluasi")
    .update({ aktif: body.aktif, updated_at: new Date().toISOString() })
    .eq("kode", body.kode);

  if (error) {
    return NextResponse.json(
      { galat: { kode: "GAGAL_PERBARUI", pesan: error.message } },
      { status: 500 },
    );
  }

  return NextResponse.json({ sukses: true, kode: body.kode, aktif: body.aktif });
}
