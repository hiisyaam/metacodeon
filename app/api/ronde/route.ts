import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilKontenOperasi } from "@/lib/konten/katalog-operasi";
import {
  bangkitkanParameterVarian,
  formatNarasiVarian,
  jalankanSimulasiOperasi,
} from "@/lib/simulator/mesin-simulator";
import {
  bangkitkanSnapshotRonde,
  type KodeIndikator,
} from "@/lib/asesmen/mesin-asesmen";
import {
  ambilSemuaKodeIndikator,
  hitungMatriksOperasiTopik,
  tentukanDaftarKasusWajib,
} from "@/lib/ronde/bantu-ronde";
import { pilihVarian } from "@/lib/engine";

export async function POST(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi || !auth.pengguna.mahasiswaId) {
    return NextResponse.json(
      {
        galat: {
          kode: auth.terotorisasi ? "KHUSUS_MAHASISWA" : auth.kodeGalat,
          pesan: auth.terotorisasi
            ? "Silakan masuk pakai akun pelajar untuk memulai ronde latihan."
            : auth.pesan,
        },
      },
      { status: auth.terotorisasi ? 403 : auth.statusHttp },
    );
  }

  const badan = await permintaan.json();
  const operasiKode = String(badan?.operasiKode || "");
  const levelId = Number(badan?.level ?? 0);

  const konten = ambilKontenOperasi(operasiKode);
  if (!konten) {
    return NextResponse.json(
      {
        galat: {
          kode: "KONTEN_BELUM_TERSEDIA",
          pesan: "Konten latihan untuk operasi ini sedang disiapkan.",
        },
      },
      { status: 404 },
    );
  }

  const supabase = await createClient();
  const mahasiswaId = auth.pengguna.mahasiswaId;

  const { data: operasiDb } = await supabase
    .from("operasi")
    .select("id, kode, nama, topik_id, prasyarat_id, tag_kasus, topik(mode_level, level_buka_operasi_berikut)")
    .eq("kode", operasiKode)
    .maybeSingle();

  if (!operasiDb) {
    return NextResponse.json(
      { galat: { kode: "OPERASI_TIDAK_ADA", pesan: "Operasi tidak ditemukan di database." } },
      { status: 404 },
    );
  }

  // 1. Cek apakah sudah ada ronde berjalan/ditinggalkan untuk unit ini (BR-12)
  const { data: rondeLama } = await supabase
    .from("ronde")
    .select("id, status")
    .eq("mahasiswa_id", mahasiswaId)
    .eq("operasi_id", operasiDb.id)
    .eq("level_id", levelId)
    .in("status", ["berjalan", "ditinggalkan"])
    .order("dibuat_pada", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (rondeLama) {
    if (rondeLama.status === "ditinggalkan") {
      await supabase
        .from("ronde")
        .update({ status: "berjalan" })
        .eq("id", rondeLama.id);
    }
    return NextResponse.json({ rondeId: rondeLama.id, dilanjutkan: true });
  }

  // 2. Validasi penguncian level/operasi (BR-15 / BR-16)
  const topikObj = Array.isArray(operasiDb.topik)
    ? operasiDb.topik[0]
    : operasiDb.topik;
  const { data: semuaOpTopik } = await supabase
    .from("operasi")
    .select("id, kode, nama, signature, ringkasan, urutan, wajib, prasyarat_id, tag_kasus")
    .eq("topik_id", operasiDb.topik_id)
    .eq("status", "terbit")
    .order("urutan", { ascending: true });

  const { data: semuaProgTopik } = await supabase
    .from("progres_belajar")
    .select("operasi_id, level_id, status, ronde_selesai, ronde_bersih, streak, kasus_terpenuhi")
    .eq("mahasiswa_id", mahasiswaId)
    .in(
      "operasi_id",
      (semuaOpTopik || []).map((o) => o.id),
    );

  const matriks = hitungMatriksOperasiTopik(
    semuaOpTopik || [],
    semuaProgTopik || [],
    topikObj?.mode_level || "bertahap",
    topikObj?.level_buka_operasi_berikut ?? 1,
  );
  const barisOp = matriks.find((m) => m.kode === operasiKode);
  const selLevel = barisOp?.level.find((l) => l.nomor === levelId);

  if (!selLevel || selLevel.status === "terkunci") {
    return NextResponse.json(
      {
        galat: {
          kode: "LEVEL_TERKUNCI",
          pesan:
            selLevel?.alasanKunci ||
            "Level ini masih terkunci. Kuasai level atau operasi sebelumnya dulu ya.",
        },
      },
      { status: 403 },
    );
  }

  // 3. Ambil pool varian studi kasus dari Supabase + riwayat ronde terakhir
  const [resVarian, resRiwayatRonde, resProgresUnit, resIndikatorUnit] =
    await Promise.all([
      supabase
        .from("studi_kasus")
        .select("id, kode, tag_kasus, konteks, narasi_template, parametrik, params")
        .eq("operasi_id", operasiDb.id)
        .eq("aktif", true),
      supabase
        .from("ronde")
        .select("studi_kasus_id, status, snapshot")
        .eq("mahasiswa_id", mahasiswaId)
        .eq("operasi_id", operasiDb.id)
        .eq("level_id", levelId)
        .order("dibuat_pada", { ascending: false })
        .limit(5),
      supabase
        .from("progres_belajar")
        .select("id, kasus_terpenuhi, status")
        .eq("mahasiswa_id", mahasiswaId)
        .eq("operasi_id", operasiDb.id)
        .eq("level_id", levelId)
        .maybeSingle(),
      supabase
        .from("riwayat_pengerjaan")
        .select("indikator_id, ronde!inner(mahasiswa_id, operasi_id, level_id)")
        .eq("ronde.mahasiswa_id", mahasiswaId)
        .eq("ronde.operasi_id", operasiDb.id)
        .eq("ronde.level_id", levelId)
        .in("jenis", ["skor_butir", "skor_kinerja"]),
    ]);

  const poolVarian = resVarian.data || [];
  if (poolVarian.length === 0) {
    return NextResponse.json(
      {
        galat: {
          kode: "VARIAN_KOSONG",
          pesan: "Belum ada studi kasus aktif untuk operasi ini.",
        },
      },
      { status: 500 },
    );
  }

  const kasusWajib = tentukanDaftarKasusWajib(levelId, operasiDb.tag_kasus || ["normal"]);
  const kasusTerpenuhi = resProgresUnit.data?.kasus_terpenuhi || [];
  const kasusWajibBelum = kasusWajib.filter((k) => !kasusTerpenuhi.includes(k));

  const riwayatTerakhir = resRiwayatRonde.data || [];
  const rondeGagalTerakhir = riwayatTerakhir[0]?.status === "dibantu"
    ? ((riwayatTerakhir[0]?.snapshot as { tagKasus?: string } | null)?.tagKasus ?? null)
    : null;

  const pilihanVarian = pilihVarian({
    pool: poolVarian.map((v) => ({
      id: v.id,
      tagKasus: v.tag_kasus,
    })),
    riwayatVarianTerakhir: riwayatTerakhir.map((r) => r.studi_kasus_id),
    kasusWajibBelumTerpenuhi: kasusWajibBelum,
    tagRondeGagalTerakhir: rondeGagalTerakhir,
    rng: Math.random,
  });

  const varianTerpilih =
    poolVarian.find((v) => v.id === pilihanVarian.varianId) || poolVarian[0];
  const seed = Math.max(1, pilihanVarian.seed);

  const paramsTerpakai = bangkitkanParameterVarian(
    operasiKode,
    varianTerpilih.tag_kasus,
    (varianTerpilih.params || {}) as Record<string, unknown>,
    varianTerpilih.parametrik,
    seed,
  );
  const narasi = formatNarasiVarian(varianTerpilih.narasi_template, paramsTerpakai);
  const simulasi = jalankanSimulasiOperasi(operasiKode, paramsTerpakai);

  const sudahTercakup = new Set(
    (resIndikatorUnit.data || [])
      .map((r) => r.indikator_id)
      .filter(Boolean) as KodeIndikator[],
  );
  const indikatorBelum = ambilSemuaKodeIndikator().filter(
    (ind) => !sudahTercakup.has(ind),
  );

  const snapshot = bangkitkanSnapshotRonde(
    konten,
    levelId,
    {
      kode: varianTerpilih.kode,
      tagKasus: varianTerpilih.tag_kasus,
      konteks: varianTerpilih.konteks,
      narasi,
    },
    simulasi,
    indikatorBelum,
    seed,
  );

  // Pastikan baris progres_belajar ada dan berstatus minimal berjalan (jangan turunkan dikuasai!)
  if (!resProgresUnit.data) {
    await supabase.from("progres_belajar").insert({
      mahasiswa_id: mahasiswaId,
      operasi_id: operasiDb.id,
      level_id: levelId,
      status: "berjalan",
    });
  } else if (resProgresUnit.data.status === "terbuka") {
    await supabase
      .from("progres_belajar")
      .update({ status: "berjalan" })
      .eq("id", resProgresUnit.data.id);
  }

  const { data: rondeBaru, error: galatInsert } = await supabase
    .from("ronde")
    .insert({
      mahasiswa_id: mahasiswaId,
      operasi_id: operasiDb.id,
      level_id: levelId,
      studi_kasus_id: varianTerpilih.id,
      seed,
      status: "berjalan",
      tahapan_sekarang: 1,
      hint_dibuka: 0,
      solusi_dibuka: false,
      snapshot,
    })
    .select("id")
    .single();

  if (galatInsert || !rondeBaru) {
    console.error("Gagal buat ronde baru:", galatInsert);
    return NextResponse.json(
      {
        galat: {
          kode: "GAGAL_BUAT_RONDE",
          pesan: "Gagal memulai ronde baru. Coba klik lagi ya.",
        },
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ rondeId: rondeBaru.id, dilanjutkan: false });
}
