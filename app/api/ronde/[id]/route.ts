import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
import type { SnapshotRondeLengkap } from "@/lib/asesmen/mesin-asesmen";
import {
  ambilAturanAngkaLevel,
  cekSyaratTahapSelesai,
  hitungSkorRondeKomponen,
  susunPayloadTahapanRonde,
  tentukanDaftarKasusWajib,
} from "@/lib/ronde/bantu-ronde";

export async function GET(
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
  const supabase = await createClient();

  const { data: ronde, error } = await supabase
    .from("ronde")
    .select(
      "id, mahasiswa_id, operasi_id, level_id, status, tahapan_sekarang, hint_dibuka, solusi_dibuka, snapshot, mulai_pada, selesai_pada, operasi(kode, nama, signature, tag_kasus, topik(kode, nama)), level_kesulitan(kode, nama, julukan, aturan)",
    )
    .eq("id", id)
    .maybeSingle();

  if (error || !ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde latihan tidak ditemukan." } },
      { status: 404 },
    );
  }

  const opObj = Array.isArray(ronde.operasi) ? ronde.operasi[0] : ronde.operasi;
  const topikObj = opObj
    ? Array.isArray(opObj.topik)
      ? opObj.topik[0]
      : opObj.topik
    : null;
  const levelObj = Array.isArray(ronde.level_kesulitan)
    ? ronde.level_kesulitan[0]
    : ronde.level_kesulitan;

  const konten = ambilKontenOperasi(opObj?.kode || "");
  if (!konten) {
    return NextResponse.json(
      { galat: { kode: "KONTEN_TIDAK_ADA", pesan: "Konten operasi tidak ditemukan." } },
      { status: 404 },
    );
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const aturan = ambilAturanAngkaLevel(
    ronde.level_id,
    (levelObj?.aturan || null) as Record<string, unknown> | null,
  );

  // Izinkan melihat tahapan yang sudah selesai (read-only) jika query ?lihatTahap=N valid
  const lihatTahapParam = Number(
    permintaan.nextUrl.searchParams.get("lihatTahap") || 0,
  );
  const tahapanTampil =
    lihatTahapParam >= 1 && lihatTahapParam <= ronde.tahapan_sekarang
      ? lihatTahapParam
      : ronde.tahapan_sekarang;

  const [resProgres, resJumlahRonde] = await Promise.all([
    supabase
      .from("progres_belajar")
      .select("status, ronde_selesai, ronde_bersih, streak, kasus_terpenuhi")
      .eq("mahasiswa_id", ronde.mahasiswa_id)
      .eq("operasi_id", ronde.operasi_id)
      .eq("level_id", ronde.level_id)
      .maybeSingle(),
    supabase
      .from("ronde")
      .select("id", { count: "exact", head: true })
      .eq("mahasiswa_id", ronde.mahasiswa_id)
      .eq("operasi_id", ronde.operasi_id)
      .eq("level_id", ronde.level_id),
  ]);

  const kasusWajib = tentukanDaftarKasusWajib(
    ronde.level_id,
    opObj?.tag_kasus || ["normal"],
  );
  const cekLanjut = cekSyaratTahapSelesai(ronde.tahapan_sekarang, snapshot);
  const skorKomponenRonde = hitungSkorRondeKomponen(snapshot);

  return NextResponse.json({
    id: ronde.id,
    topik: {
      kode: topikObj?.kode || "TP-SLL",
      nama: topikObj?.nama || "Singly Linked List",
    },
    operasi: {
      kode: opObj?.kode || konten.kode,
      nama: (opObj?.nama || konten.namaTampil).replace(/`/g, ""),
      signature: opObj?.signature || konten.signature,
    },
    level: ronde.level_id,
    levelNama: levelObj?.julukan || `Level ${ronde.level_id}`,
    rondeKe: resJumlahRonde.count || 1,
    status: ronde.status,
    tahapanSekarang: ronde.tahapan_sekarang,
    tahapanTampil,
    bisaLanjut: cekLanjut.selesai,
    konteks: snapshot.konteks,
    tagKasus: snapshot.tagKasus,
    konsepLaci: {
      penuh: konten.konsep.isiMd,
      ringkas: konten.konsep.ringkasanMd,
      definisi: konten.konsep.definisiMd,
    },
    progresUnit: {
      status: resProgres.data?.status || "berjalan",
      rondeBersih: resProgres.data?.ronde_bersih ?? 0,
      targetRondeBersih: aturan.minRondeBersih,
      streak: resProgres.data?.streak ?? 0,
      targetStreak: aturan.streakMinimal,
      kasusWajib,
      kasusTerpenuhi: resProgres.data?.kasus_terpenuhi ?? [],
    },
    rondeInfo: {
      percobaanPerTahap: snapshot.percobaanPerTahap,
      batasPercobaanTahap: aturan.batasPercobaanTahap,
      hintDibuka: ronde.hint_dibuka,
      maksHintBersih: aturan.maksHintBersih,
      hintTersedia: aturan.hintTersedia,
      solusiTersedia: aturan.solusiTersedia,
      solusiDibuka: ronde.solusi_dibuka,
      skorK1: skorKomponenRonde.skorK1,
      skorK2: skorKomponenRonde.skorK2,
      mulaiPada: ronde.mulai_pada,
      selesaiPada: ronde.selesai_pada,
      daftarSkorButir: snapshot.skorPerButir,
    },
    tahapan: susunPayloadTahapanRonde(
      tahapanTampil,
      ronde.level_id,
      snapshot,
      konten,
      aturan,
    ),
  });
}
