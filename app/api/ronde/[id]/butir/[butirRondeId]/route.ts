import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  hitungSkorButir,
  periksaJawabanButirSnapshot,
  susunUmpanBalikIndikator,
  type SnapshotRondeLengkap,
} from "@/lib/asesmen/mesin-asesmen";

export async function POST(
  permintaan: NextRequest,
  konteks: { params: Promise<{ id: string; butirRondeId: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { id, butirRondeId } = await konteks.params;
  const badan = await permintaan.json();
  const jawabanPengguna = badan?.jawaban;

  const supabase = await createClient();
  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, level_id, status, hint_dibuka, solusi_dibuka, snapshot")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const indeksButir = snapshot.butir.findIndex(
    (b) => b.butirRondeId === butirRondeId,
  );

  if (indeksButir === -1) {
    return NextResponse.json(
      { galat: { kode: "BUTIR_TIDAK_DITEMUKAN", pesan: "Butir soal tidak ditemukan di ronde ini." } },
      { status: 404 },
    );
  }

  const butir = snapshot.butir[indeksButir];
  const hasil = periksaJawabanButirSnapshot(butir, jawabanPengguna, ronde.level_id);
  const percobaanKe = (butir.percobaan || 0) + 1;
  butir.percobaan = percobaanKe;

  if (!hasil.benar) {
    snapshot.percobaanPerTahap[butir.tahapan] =
      (snapshot.percobaanPerTahap[butir.tahapan] || 0) + 1;
  }

  let skorButir: number | undefined;
  if (hasil.benar) {
    const jumlahGagal = Math.max(0, percobaanKe - 1);
    skorButir = hitungSkorButir(
      jumlahGagal,
      0,
      ronde.solusi_dibuka,
      butir.opsi?.length,
    );
    butir.status = "selesai";
    butir.skorTerakhir = skorButir;

    const sudahDicatat = snapshot.skorPerButir.some(
      (s) => s.kode === butir.kode && s.tahapan === butir.tahapan,
    );
    if (!sudahDicatat) {
      snapshot.skorPerButir.push({
        indikatorId: butir.indikatorId,
        skor: skorButir,
        tahapan: butir.tahapan,
        kode: butir.kode,
      });
    }
  }

  // Simpan riwayat percobaan & skor ke Supabase
  await supabase.from("riwayat_pengerjaan").insert({
    ronde_id: ronde.id,
    tahapan: butir.tahapan,
    jenis: hasil.benar ? "skor_butir" : "jawaban",
    butir_kode: butir.kode,
    indikator_id: butir.indikatorId,
    percobaan_ke: percobaanKe,
    jawaban: { nilai: jawabanPengguna },
    benar: hasil.benar,
    skor: hasil.benar ? skorButir : null,
  });

  await supabase
    .from("ronde")
    .update({ snapshot })
    .eq("id", ronde.id);

  const umpanBalik = susunUmpanBalikIndikator(
    butir.indikatorId,
    hasil.benar,
    hasil.penjelasan,
    ronde.level_id,
  );

  return NextResponse.json({
    benar: hasil.benar,
    percobaanKe,
    umpanBalik,
    skor: skorButir,
  });
}
