import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  DAFTAR_KELOMPOK_LENGKAP,
  SEMUA_JALUR_TOPIK,
} from "@/lib/konten/katalog-jalur-lengkap";

export async function GET() {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();

  const [resBankSoal, resJawaban] = await Promise.all([
    supabase
      .from("bank_soal_evaluasi")
      .select(
        "kode, kategori, nomor, kelompok_materi, topik, judul, bentuk_interaksi, indikator, level_taksonomi, skor_maks, aktif, urutan",
      )
      .order("urutan"),
    supabase.from("jawaban_soal_evaluasi").select("soal_kode, skor, lulus"),
  ]);

  const pohon = DAFTAR_KELOMPOK_LENGKAP.map((klp) => ({
    id: klp.kode,
    kode: klp.kode,
    nama: klp.nama,
    topik: SEMUA_JALUR_TOPIK.filter((t) => t.kelompokKode === klp.kode)
      .sort((a, b) => a.urutanTopik - b.urutanTopik)
      .map((t) => ({
        id: t.kode,
        kode: t.kode,
        nama: t.nama,
        mode_level: "linear + uji 6 tahap",
        status: "terbit",
        operasi: [
          ...t.operasiInti.map((op) => ({
            id: op.kode,
            kode: op.kode,
            nama: op.nama,
            signature: op.signature,
            siapMain: true,
            jumlahVarian: op.soalGrinding.length,
            status: "terbit",
          })),
          {
            id: `UA-${t.kode}`,
            kode: `UA-${t.kode}`,
            nama: t.ujiAkhir.judulTantangan,
            signature: "Uji Akhir 6 Tahapan (I1 sampai I10)",
            siapMain: true,
            jumlahVarian: t.ujiAkhir.kasusUjiJava.length,
            status: "terbit",
          },
        ],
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
