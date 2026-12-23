import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
import { KAMUS_INDIKATOR, type KodeIndikator } from "@/lib/asesmen/mesin-asesmen";
import { ambilAturanAngkaLevel } from "@/lib/ronde/bantu-ronde";

export async function POST(
  permintaan: NextRequest,
  konteks: { params: Promise<{ id: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { id } = await konteks.params;
  const badan = await permintaan.json();
  const tahapan = Number(badan?.tahapan ?? 1);
  const tingkat = Math.max(1, Math.min(3, Number(badan?.tingkat ?? 1)));

  const supabase = await createClient();
  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, level_id, hint_dibuka, operasi(kode), level_kesulitan(aturan)")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  const opObj = Array.isArray(ronde.operasi) ? ronde.operasi[0] : ronde.operasi;
  const levelObj = Array.isArray(ronde.level_kesulitan)
    ? ronde.level_kesulitan[0]
    : ronde.level_kesulitan;
  const konten = ambilKontenOperasi(opObj?.kode || "");
  const aturan = ambilAturanAngkaLevel(
    ronde.level_id,
    (levelObj?.aturan || null) as Record<string, unknown> | null,
  );

  if (aturan.hintTersedia === 0) {
    return NextResponse.json(
      {
        galat: {
          kode: "HINT_TIDAK_TERSEDIA",
          pesan: "Di Level 5 petunjuk dimatikan. Manfaatkan pesan kompilasi dan hasil uji ya.",
        },
      },
      { status: 403 },
    );
  }

  const indikatorDefault: Record<number, KodeIndikator> = {
    1: "I2",
    2: "I4",
    3: "I1",
    4: "I3",
    5: "I3",
    6: "I7",
  };

  let isiHint = KAMUS_INDIKATOR[indikatorDefault[tahapan] || "I3"].pertanyaanPemandu;
  if (konten) {
    if (tahapan === 4 && konten.identifikasi.hint[tingkat]) {
      isiHint = konten.identifikasi.hint[tingkat];
    } else if (tahapan === 5 && konten.pseudocode.hint[tingkat]) {
      isiHint = konten.pseudocode.hint[tingkat];
    } else if (tahapan === 6 && konten.java.hint[ronde.level_id]?.[tingkat]) {
      isiHint = konten.java.hint[ronde.level_id][tingkat];
    }
  }

  const hintBaru = (ronde.hint_dibuka || 0) + 1;
  await supabase
    .from("ronde")
    .update({ hint_dibuka: hintBaru })
    .eq("id", ronde.id);

  await supabase.from("riwayat_pengerjaan").insert({
    ronde_id: ronde.id,
    tahapan,
    jenis: "hint",
    indikator_id: indikatorDefault[tahapan] || "I3",
    percobaan_ke: hintBaru,
    jawaban: { tingkat },
  });

  return NextResponse.json({
    isi: isiHint,
    tingkat,
    hintDibuka: hintBaru,
    mempengaruhiBersih: hintBaru > aturan.maksHintBersih,
  });
}
