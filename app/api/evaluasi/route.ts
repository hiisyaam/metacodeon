import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  ambilSemuaSoalPublik,
  hitungRingkasanNilaiEvaluasi,
  type CatatanJawabanTersimpan,
} from "@/lib/evaluasi/bank-soal-evaluasi";

export async function GET() {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const mahasiswaId = auth.pengguna.mahasiswaId;

  const [resBankAktif, resJawaban] = await Promise.all([
    supabase
      .from("bank_soal_evaluasi")
      .select("kode, aktif")
      .order("urutan"),
    mahasiswaId
      ? supabase
          .from("jawaban_soal_evaluasi")
          .select("soal_kode, skor, lulus, jumlah_coba, jawaban, umpan_balik, updated_at")
          .eq("mahasiswa_id", mahasiswaId)
      : Promise.resolve({ data: [] as CatatanJawabanTersimpan[], error: null }),
  ]);

  const petaAktif = new Map<string, boolean>(
    (resBankAktif.data || []).map((r) => [r.kode, Boolean(r.aktif)]),
  );

  const semuaSoal = ambilSemuaSoalPublik().filter((s) =>
    petaAktif.size > 0 ? petaAktif.get(s.kode) !== false : true,
  );

  const daftarJawaban = (resJawaban.data || []) as CatatanJawabanTersimpan[];
  const ringkasan = hitungRingkasanNilaiEvaluasi(daftarJawaban);

  return NextResponse.json({
    pengguna: {
      nama: auth.pengguna.nama || auth.pengguna.username,
      nim: auth.pengguna.nim || auth.pengguna.username,
      kelas: auth.pengguna.kelas || "Umum",
      peran: auth.pengguna.peran,
    },
    daftarSoal: semuaSoal,
    daftarJawaban,
    ringkasan,
  });
}
