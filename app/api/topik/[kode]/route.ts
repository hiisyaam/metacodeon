import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { hitungMatriksOperasiTopik } from "@/lib/ronde/bantu-ronde";

export async function GET(
  _permintaan: NextRequest,
  konteks: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { kode } = await konteks.params;
  const supabase = await createClient();

  const { data: topik, error: galatTopik } = await supabase
    .from("topik")
    .select(
      "id, kode, nama, deskripsi, renderer, kerangka_kelas, mode_level, level_buka_operasi_berikut, kelompok_materi(kode, nama)",
    )
    .eq("kode", kode)
    .maybeSingle();

  if (galatTopik || !topik) {
    return NextResponse.json(
      {
        galat: {
          kode: "TOPIK_TIDAK_DITEMUKAN",
          pesan: "Topik yang kamu cari tidak ditemukan.",
        },
      },
      { status: 404 },
    );
  }

  const [resOperasi, resLevel, resSemuaTopik] = await Promise.all([
    supabase
      .from("operasi")
      .select(
        "id, kode, nama, signature, ringkasan, urutan, wajib, prasyarat_id, tag_kasus",
      )
      .eq("topik_id", topik.id)
      .eq("status", "terbit")
      .order("urutan", { ascending: true }),
    supabase
      .from("level_kesulitan")
      .select("id, kode, nama, julukan, deskripsi, aturan")
      .order("id", { ascending: true }),
    supabase
      .from("topik")
      .select("kode, nama")
      .eq("status", "terbit")
      .in("kode", ["TP-SLL", "TP-STKA", "TP-QUE"])
      .order("urutan", { ascending: true }),
  ]);

  const daftarOperasi = resOperasi.data || [];
  let daftarProgres: {
    operasi_id: string;
    level_id: number;
    status: string;
    ronde_selesai: number;
    ronde_bersih: number;
    streak: number;
    kasus_terpenuhi: string[];
  }[] = [];

  if (auth.pengguna.mahasiswaId && daftarOperasi.length > 0) {
    const { data: prog } = await supabase
      .from("progres_belajar")
      .select(
        "operasi_id, level_id, status, ronde_selesai, ronde_bersih, streak, kasus_terpenuhi",
      )
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .in(
        "operasi_id",
        daftarOperasi.map((o) => o.id),
      );
    daftarProgres = prog || [];
  }

  const matriksOperasi = hitungMatriksOperasiTopik(
    daftarOperasi,
    daftarProgres,
    topik.mode_level,
    topik.level_buka_operasi_berikut,
  );

  const totalUnit = matriksOperasi.length * 6;
  const unitDikuasai = matriksOperasi.reduce((a, o) => a + o.jumlahDikuasai, 0);
  const persenUnit =
    totalUnit > 0 ? Math.round((unitDikuasai / totalUnit) * 100) : 0;

  const kelompokObj = Array.isArray(topik.kelompok_materi)
    ? topik.kelompok_materi[0]
    : topik.kelompok_materi;

  return NextResponse.json({
    topik: {
      kode: topik.kode,
      nama: topik.nama,
      deskripsi: topik.deskripsi,
      renderer: topik.renderer,
      kerangkaKelas: topik.kerangka_kelas,
      modeLevel: topik.mode_level,
      levelBukaOperasiBerikut: topik.level_buka_operasi_berikut,
      kelompokNama: kelompokObj?.nama || "",
      unitDikuasai,
      totalUnit,
      persenUnit,
    },
    daftarLevel: resLevel.data || [],
    topikCepat: resSemuaTopik.data || [],
    operasi: matriksOperasi,
  });
}
