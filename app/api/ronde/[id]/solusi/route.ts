import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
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
  const tahapan = Number(badan?.tahapan ?? 6);

  const supabase = await createClient();
  const { data: ronde } = await supabase
    .from("ronde")
    .select("id, level_id, operasi(kode), level_kesulitan(aturan)")
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  const levelObj = Array.isArray(ronde.level_kesulitan)
    ? ronde.level_kesulitan[0]
    : ronde.level_kesulitan;
  const aturan = ambilAturanAngkaLevel(
    ronde.level_id,
    (levelObj?.aturan || null) as Record<string, unknown> | null,
  );

  if (!aturan.solusiTersedia) {
    return NextResponse.json(
      {
        galat: {
          kode: "SOLUSI_TIDAK_TERSEDIA",
          pesan: `Tombol lihat solusi tidak tersedia di Level ${ronde.level_id}.`,
        },
      },
      { status: 403 },
    );
  }

  const opObj = Array.isArray(ronde.operasi) ? ronde.operasi[0] : ronde.operasi;
  const konten = ambilKontenOperasi(opObj?.kode || "");
  if (!konten) {
    return NextResponse.json(
      { galat: { kode: "KONTEN_TIDAK_ADA", pesan: "Konten tidak ditemukan." } },
      { status: 404 },
    );
  }

  await supabase
    .from("ronde")
    .update({ solusi_dibuka: true })
    .eq("id", ronde.id);

  await supabase.from("riwayat_pengerjaan").insert({
    ronde_id: ronde.id,
    tahapan,
    jenis: "solusi",
    percobaan_ke: 1,
    jawaban: { dibuka: true },
  });

  if (tahapan === 4) {
    return NextResponse.json({
      solusi: konten.identifikasi.langkah.map((l) =>
        Array.isArray(l.teks) ? l.teks[0] : l.teks,
      ),
    });
  }
  if (tahapan === 5) {
    return NextResponse.json({
      solusi: konten.pseudocode.blok.map(
        (b) =>
          `${"  ".repeat(b.indent ?? 0)}${Array.isArray(b.teks) ? b.teks[0] : b.teks}`,
      ),
    });
  }

  const konfigJava = konten.java.perLevel[ronde.level_id];
  return NextResponse.json({
    solusiKode: konten.java.solusiReferensi,
    solusiIsian: konfigJava?.isian
      ? Object.fromEntries(
          Object.entries(konfigJava.isian).map(([k, v]) => [k, v.jawaban]),
        )
      : undefined,
  });
}
