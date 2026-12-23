import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  hitungRaporDuaKomponen,
  type SnapshotRondeLengkap,
} from "@/lib/asesmen/mesin-asesmen";
import {
  ambilAturanAngkaLevel,
  cekSyaratTahapSelesai,
  hitungSkorRondeKomponen,
  tentukanDaftarKasusWajib,
} from "@/lib/ronde/bantu-ronde";

export async function POST(
  _permintaan: NextRequest,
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

  const { data: ronde } = await supabase
    .from("ronde")
    .select(
      "id, mahasiswa_id, operasi_id, level_id, status, hint_dibuka, solusi_dibuka, snapshot, operasi(kode, nama, tag_kasus, topik_id, topik(level_buka_operasi_berikut)), level_kesulitan(aturan)",
    )
    .eq("id", id)
    .maybeSingle();

  if (!ronde) {
    return NextResponse.json(
      { galat: { kode: "RONDE_TIDAK_DITEMUKAN", pesan: "Ronde tidak ditemukan." } },
      { status: 404 },
    );
  }

  if (ronde.status === "bersih" || ronde.status === "dibantu") {
    return NextResponse.json({
      sudahSelesai: true,
      statusRonde: ronde.status,
    });
  }

  const snapshot = ronde.snapshot as unknown as SnapshotRondeLengkap;
  const cek6 = cekSyaratTahapSelesai(6, snapshot);
  if (!cek6.selesai) {
    return NextResponse.json(
      {
        galat: {
          kode: "TAHAPAN_BELUM_SELESAI",
          pesan: cek6.pesan || "Selesaikan Tahap 6 terlebih dulu.",
        },
      },
      { status: 409 },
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

  const aturan = ambilAturanAngkaLevel(
    ronde.level_id,
    (levelObj?.aturan || null) as Record<string, unknown> | null,
  );
  const { skorK1, skorK2 } = hitungSkorRondeKomponen(snapshot);

  // Tentukan status ronde (bersih vs dibantu)
  let bersih = true;
  if (ronde.solusi_dibuka) bersih = false;
  if ((ronde.hint_dibuka || 0) > aturan.maksHintBersih) bersih = false;
  for (let t = 1; t <= 6; t++) {
    const gagalTahap = snapshot.percobaanPerTahap[t] || 0;
    const batas = aturan.batasPercobaanTahap[t] ?? 3;
    if (gagalTahap > batas) bersih = false;
  }
  if (skorK1 < aturan.ambangRonde || skorK2 < aturan.ambangRonde) {
    bersih = false;
  }

  const statusRonde: "bersih" | "dibantu" = bersih ? "bersih" : "dibantu";

  await supabase
    .from("ronde")
    .update({
      status: statusRonde,
      selesai_pada: new Date().toISOString(),
    })
    .eq("id", ronde.id);

  // Perbarui progres_belajar unit (Operasi, Level)
  const { data: progLama } = await supabase
    .from("progres_belajar")
    .select("*")
    .eq("mahasiswa_id", ronde.mahasiswa_id)
    .eq("operasi_id", ronde.operasi_id)
    .eq("level_id", ronde.level_id)
    .maybeSingle();

  const rondeSelesaiBaru = (progLama?.ronde_selesai ?? 0) + 1;
  const rondeBersihBaru =
    (progLama?.ronde_bersih ?? 0) + (statusRonde === "bersih" ? 1 : 0);
  const streakBaru =
    statusRonde === "bersih" ? (progLama?.streak ?? 0) + 1 : 0;

  const kasusTerpenuhiBaru = new Set<string>(progLama?.kasus_terpenuhi || []);
  if (statusRonde === "bersih" && snapshot.tagKasus) {
    kasusTerpenuhiBaru.add(snapshot.tagKasus);
  }

  // Hitung rapor unit untuk memeriksa ambang unit & cakupan indikator
  const { data: buktiUnit } = await supabase
    .from("riwayat_pengerjaan")
    .select("indikator_id, skor, dibuat_pada, ronde!inner(mahasiswa_id, operasi_id, level_id)")
    .eq("ronde.mahasiswa_id", ronde.mahasiswa_id)
    .eq("ronde.operasi_id", ronde.operasi_id)
    .eq("ronde.level_id", ronde.level_id)
    .in("jenis", ["skor_butir", "skor_kinerja"])
    .not("skor", "is", null)
    .order("dibuat_pada", { ascending: false })
    .limit(100);

  const raporUnit = hitungRaporDuaKomponen(buktiUnit || []);
  const skorK1Unit = raporUnit.komponen[0]?.skor ?? skorK1;
  const skorK2Unit = raporUnit.komponen[1]?.skor ?? skorK2;
  const kasusWajib = tentukanDaftarKasusWajib(
    ronde.level_id,
    opObj?.tag_kasus || ["normal"],
  );
  const semuaKasusTerpenuhi = kasusWajib.every((k) => kasusTerpenuhiBaru.has(k));

  const sudahDikuasaiSebelumnya = progLama?.status === "dikuasai";
  const syaratDikuasaiTerpenuhi =
    rondeBersihBaru >= aturan.minRondeBersih &&
    streakBaru >= aturan.streakMinimal &&
    semuaKasusTerpenuhi &&
    skorK1Unit >= aturan.ambangUnit &&
    skorK2Unit >= aturan.ambangUnit;

  const statusUnitBaru =
    sudahDikuasaiSebelumnya || syaratDikuasaiTerpenuhi ? "dikuasai" : "berjalan";
  const baruDikuasai = !sudahDikuasaiSebelumnya && statusUnitBaru === "dikuasai";

  if (progLama) {
    await supabase
      .from("progres_belajar")
      .update({
        status: statusUnitBaru,
        ronde_selesai: rondeSelesaiBaru,
        ronde_bersih: rondeBersihBaru,
        streak: streakBaru,
        kasus_terpenuhi: Array.from(kasusTerpenuhiBaru),
        dikuasai_pada: baruDikuasai
          ? new Date().toISOString()
          : progLama.dikuasai_pada,
      })
      .eq("id", progLama.id);
  } else {
    await supabase.from("progres_belajar").insert({
      mahasiswa_id: ronde.mahasiswa_id,
      operasi_id: ronde.operasi_id,
      level_id: ronde.level_id,
      status: statusUnitBaru,
      ronde_selesai: rondeSelesaiBaru,
      ronde_bersih: rondeBersihBaru,
      streak: streakBaru,
      kasus_terpenuhi: Array.from(kasusTerpenuhiBaru),
      dikuasai_pada: baruDikuasai ? new Date().toISOString() : null,
    });
  }

  let levelBaruTerbuka: number | null = null;
  let operasiBaruTerbuka: string | null = null;

  if (baruDikuasai) {
    if (ronde.level_id < 5) {
      levelBaruTerbuka = ronde.level_id + 1;
    }
    const levelBuka = topikObj?.level_buka_operasi_berikut ?? 1;
    if (ronde.level_id === levelBuka) {
      const { data: opBerikut } = await supabase
        .from("operasi")
        .select("nama")
        .eq("prasyarat_id", ronde.operasi_id)
        .maybeSingle();
      if (opBerikut?.nama) {
        operasiBaruTerbuka = opBerikut.nama.replace(/`/g, "");
      }
    }
  }

  return NextResponse.json({
    statusRonde,
    skorK1,
    skorK2,
    progres: {
      status: statusUnitBaru,
      rondeSelesai: rondeSelesaiBaru,
      rondeBersih: rondeBersihBaru,
      targetRondeBersih: aturan.minRondeBersih,
      streak: streakBaru,
      targetStreak: aturan.streakMinimal,
      kasusTerpenuhi: Array.from(kasusTerpenuhiBaru),
      kasusWajib,
    },
    baruDikuasai,
    levelBaruTerbuka,
    operasiBaruTerbuka,
  });
}
