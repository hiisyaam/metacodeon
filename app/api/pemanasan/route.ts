import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  ambilModulPemanasan,
  periksaJawabanPemanasan,
} from "@/lib/pemanasan/katalog-pemanasan";

export async function GET() {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const modul = ambilModulPemanasan();
  let progres: {
    skor: number;
    lulus: boolean;
    percobaan: number;
    selesaiPada: string | null;
  } | null = null;

  if (auth.pengguna.mahasiswaId) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("progres_pemanasan")
      .select("skor, lulus, percobaan, selesai_pada")
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .eq("modul_kode", modul.kode)
      .maybeSingle();

    if (data) {
      progres = {
        skor: data.skor,
        lulus: data.lulus,
        percobaan: data.percobaan,
        selesaiPada: data.selesai_pada,
      };
    }
  }

  // Kirim soal tanpa kunciId agar tidak bocor di inspeksi jaringan
  return NextResponse.json({
    modul: {
      kode: modul.kode,
      judul: modul.judul,
      ringkasan: modul.ringkasan,
      targetKelompok: modul.targetKelompok,
      durasiMenit: modul.durasiMenit,
      simulasiMini: modul.simulasiMini,
      daftarSoal: modul.daftarSoal.map((s) => ({
        id: s.id,
        judul: s.judul,
        konteks: s.konteks,
        potonganKode: s.potonganKode,
        pertanyaan: s.pertanyaan,
        opsi: s.opsi.map((o) => ({ id: o.id, teks: o.teks })),
      })),
    },
    progres,
  });
}

export async function POST(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const badan = await permintaan.json();
  const modulKode = String(badan?.modulKode || "PEMANASAN-POINTER-NODE");
  const jawaban = (badan?.jawaban || {}) as Record<string, string>;

  const hasil = periksaJawabanPemanasan(modulKode, jawaban);

  if (auth.pengguna.mahasiswaId) {
    const supabase = await createClient();
    const { data: lama } = await supabase
      .from("progres_pemanasan")
      .select("id, percobaan, lulus, skor")
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .eq("modul_kode", modulKode)
      .maybeSingle();

    const skorTertinggi = Math.max(lama?.skor ?? 0, hasil.skor);
    const sudahLulus = Boolean(lama?.lulus || hasil.lulus);

    if (lama) {
      await supabase
        .from("progres_pemanasan")
        .update({
          skor: skorTertinggi,
          lulus: sudahLulus,
          percobaan: (lama.percobaan ?? 0) + 1,
          jawaban_terakhir: jawaban,
          selesai_pada: sudahLulus ? new Date().toISOString() : null,
        })
        .eq("id", lama.id);
    } else {
      await supabase.from("progres_pemanasan").insert({
        mahasiswa_id: auth.pengguna.mahasiswaId,
        modul_kode: modulKode,
        skor: hasil.skor,
        lulus: hasil.lulus,
        percobaan: 1,
        jawaban_terakhir: jawaban,
        selesai_pada: hasil.lulus ? new Date().toISOString() : null,
      });
    }
  }

  return NextResponse.json(hasil);
}
