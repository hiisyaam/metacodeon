import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  cariSoalEvaluasi,
  hitungRingkasanNilaiEvaluasi,
  type CatatanJawabanTersimpan,
} from "@/lib/evaluasi/bank-soal-evaluasi";
import { nilaiJawabanEvaluasi } from "@/lib/evaluasi/penilai-evaluasi";

export async function POST(
  request: Request,
  context: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { kode } = await context.params;
  const soal = cariSoalEvaluasi(kode);
  if (!soal) {
    return NextResponse.json(
      { galat: { kode: "SOAL_TIDAK_DITEMUKAN", pesan: "Soal evaluasi tidak ditemukan." } },
      { status: 404 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { galat: { kode: "PERMINTAAN_TIDAK_VALID", pesan: "Format jawaban tidak valid." } },
      { status: 400 },
    );
  }

  const hasil = nilaiJawabanEvaluasi(soal, body);
  const supabase = await createClient();
  const mahasiswaId = auth.pengguna.mahasiswaId;

  let daftarJawaban: CatatanJawabanTersimpan[] = [];

  if (mahasiswaId) {
    const { data: lama } = await supabase
      .from("jawaban_soal_evaluasi")
      .select("id, jumlah_coba, skor")
      .eq("mahasiswa_id", mahasiswaId)
      .eq("soal_kode", soal.kode)
      .maybeSingle();

    const jumlahCobaBaru = (lama?.jumlah_coba || 0) + 1;

    await supabase.from("jawaban_soal_evaluasi").upsert(
      {
        mahasiswa_id: mahasiswaId,
        soal_kode: soal.kode,
        jawaban: body,
        skor: hasil.skor,
        lulus: hasil.lulus,
        jumlah_coba: jumlahCobaBaru,
        umpan_balik: hasil,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "mahasiswa_id,soal_kode" },
    );

    const { data: semua } = await supabase
      .from("jawaban_soal_evaluasi")
      .select("soal_kode, skor, lulus, jumlah_coba, jawaban, umpan_balik, updated_at")
      .eq("mahasiswa_id", mahasiswaId);

    daftarJawaban = (semua || []) as CatatanJawabanTersimpan[];
  }

  return NextResponse.json({
    hasil,
    ringkasan: hitungRingkasanNilaiEvaluasi(daftarJawaban),
  });
}
