import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { hitungRaporDuaKomponen } from "@/lib/asesmen/mesin-asesmen";

export async function GET(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const cakupan = permintaan.nextUrl.searchParams.get("cakupan") || "semua";
  const kode = permintaan.nextUrl.searchParams.get("kode") || "";

  if (!auth.pengguna.mahasiswaId) {
    return NextResponse.json({
      ringkasanKelompok: [],
      riwayatRonde: [],
      rapor: hitungRaporDuaKomponen([]),
    });
  }

  const [resRonde, resRiwayat, resProgres, resKelompok, resTopik, resOperasi] =
    await Promise.all([
      supabase
        .from("ronde")
        .select(
          "id, level_id, status, mulai_pada, selesai_pada, snapshot, operasi(kode, nama, topik(kode, nama, kelompok_materi(kode, nama)))",
        )
        .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
        .order("mulai_pada", { ascending: false })
        .limit(30),
      supabase
        .from("riwayat_pengerjaan")
        .select(
          "indikator_id, skor, dibuat_pada, ronde!inner(mahasiswa_id, operasi(kode, topik(kode, kelompok_materi(kode))))",
        )
        .eq("ronde.mahasiswa_id", auth.pengguna.mahasiswaId)
        .in("jenis", ["skor_butir", "skor_kinerja"])
        .not("skor", "is", null)
        .order("dibuat_pada", { ascending: false })
        .limit(300),
      supabase
        .from("progres_belajar")
        .select("operasi_id, level_id, status")
        .eq("mahasiswa_id", auth.pengguna.mahasiswaId),
      supabase
        .from("kelompok_materi")
        .select("id, kode, nama, urutan")
        .order("urutan", { ascending: true }),
      supabase.from("topik").select("id, kelompok_id, kode, nama").eq("status", "terbit"),
      supabase.from("operasi").select("id, topik_id, kode, nama").eq("status", "terbit"),
    ]);

  // Saring riwayat skor sesuai cakupan yang dipilih
  const buktiTersaring = (resRiwayat.data || []).filter((item) => {
    if (cakupan === "semua" || !kode) return true;
    const rondeObj = Array.isArray(item.ronde) ? item.ronde[0] : item.ronde;
    const opObj = rondeObj
      ? Array.isArray(rondeObj.operasi)
        ? rondeObj.operasi[0]
        : rondeObj.operasi
      : null;
    const topObj = opObj
      ? Array.isArray(opObj.topik)
        ? opObj.topik[0]
        : opObj.topik
      : null;
    const klpObj = topObj
      ? Array.isArray(topObj.kelompok_materi)
        ? topObj.kelompok_materi[0]
        : topObj.kelompok_materi
      : null;

    if (cakupan === "operasi") return opObj?.kode === kode;
    if (cakupan === "topik") return topObj?.kode === kode;
    if (cakupan === "kelompok") return klpObj?.kode === kode;
    return true;
  });

  const rapor = hitungRaporDuaKomponen(buktiTersaring);

  const daftarProgres = resProgres.data || [];
  const daftarTopik = resTopik.data || [];
  const daftarOperasi = resOperasi.data || [];

  const ringkasanKelompok = (resKelompok.data || []).map((k) => {
    const topikK = daftarTopik.filter((t) => t.kelompok_id === k.id);
    const opK = daftarOperasi.filter((o) =>
      topikK.some((t) => t.id === o.topik_id),
    );
    const totalUnit = opK.length * 6;
    const unitDikuasai = opK.reduce(
      (acc, op) =>
        acc +
        daftarProgres.filter(
          (p) => p.operasi_id === op.id && p.status === "dikuasai",
        ).length,
      0,
    );
    return {
      kode: k.kode,
      nama: k.nama,
      unitDikuasai,
      totalUnit,
      persen: totalUnit > 0 ? Math.round((unitDikuasai / totalUnit) * 100) : 0,
    };
  });

  const riwayatRonde = (resRonde.data || []).map((r) => {
    const opObj = Array.isArray(r.operasi) ? r.operasi[0] : r.operasi;
    const snap = (r.snapshot || {}) as { konteks?: string; tagKasus?: string };
    const durasiDetik =
      r.selesai_pada && r.mulai_pada
        ? Math.max(
            1,
            Math.round(
              (new Date(r.selesai_pada).getTime() -
                new Date(r.mulai_pada).getTime()) /
                1000,
            ),
          )
        : null;

    return {
      id: r.id,
      operasiKode: opObj?.kode || "",
      operasiNama: (opObj?.nama || "").replace(/`/g, ""),
      level: r.level_id,
      status: r.status,
      konteks: snap.konteks || "Latihan",
      tagKasus: snap.tagKasus || "normal",
      mulaiPada: r.mulai_pada,
      durasiDetik,
    };
  });

  return NextResponse.json({
    cakupan: { jenis: cakupan, kode },
    ringkasanKelompok,
    daftarTopik: daftarTopik.map((t) => ({ kode: t.kode, nama: t.nama })),
    riwayatRonde,
    rapor,
  });
}
