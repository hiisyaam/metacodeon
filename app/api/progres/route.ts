import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  hitungRaporDuaKomponen,
  type BuktiRiwayatSkor,
} from "@/lib/asesmen/mesin-asesmen";
import {
  DAFTAR_KELOMPOK_LENGKAP,
  SEMUA_JALUR_TOPIK,
} from "@/lib/konten/katalog-jalur-lengkap";

interface CatatanProgresModul {
  modul_kode: string;
  skor: number;
  lulus: boolean;
  percobaan: number;
  jawaban_terakhir: {
    topikKode?: string;
    skorK1?: number;
    skorK2?: number;
    skorAkhir?: number;
    durasiDetik?: number;
    buktiIndikator?: BuktiRiwayatSkor[];
  } | null;
  selesai_pada: string | null;
  diubah_pada: string;
}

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
      daftarTopik: SEMUA_JALUR_TOPIK.map((t) => ({ kode: t.kode, nama: t.nama })),
      riwayatTopik: [],
      rapor: hitungRaporDuaKomponen([]),
    });
  }

  const [resModul, resRiwayatLama] = await Promise.all([
    supabase
      .from("progres_pemanasan")
      .select("modul_kode, skor, lulus, percobaan, jawaban_terakhir, selesai_pada, diubah_pada")
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .order("diubah_pada", { ascending: false }),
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
  ]);

  const daftarModul = (resModul.data || []) as CatatanProgresModul[];

  // Kumpulkan bukti indikator dari aktivitas grinding & uji akhir terbaru
  const buktiGabungan: BuktiRiwayatSkor[] = [];
  for (const m of daftarModul) {
    if (
      !m.modul_kode.startsWith("GRINDING::") &&
      !m.modul_kode.startsWith("UJIAKHIR::")
    ) {
      continue;
    }
    const bagian = m.modul_kode.split("::");
    const topikKode = bagian[1] || "";
    const topikObj = SEMUA_JALUR_TOPIK.find((t) => t.kode === topikKode);

    if (cakupan === "topik" && kode && topikKode !== kode) continue;
    if (cakupan === "kelompok" && kode && topikObj?.kelompokKode !== kode) continue;

    const bukti = m.jawaban_terakhir?.buktiIndikator || [];
    for (const b of bukti) {
      buktiGabungan.push(b);
    }
  }

  // Sertakan bukti riwayat_pengerjaan lama untuk kompatibilitas mundur
  for (const item of resRiwayatLama.data || []) {
    if (cakupan !== "semua" && kode) {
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
      if (cakupan === "topik" && topObj?.kode !== kode) continue;
    }
    buktiGabungan.push({
      indikator_id: item.indikator_id,
      skor: item.skor,
      dibuat_pada: item.dibuat_pada,
    });
  }

  buktiGabungan.sort((a, b) =>
    String(b.dibuat_pada || "").localeCompare(String(a.dibuat_pada || "")),
  );

  const rapor = hitungRaporDuaKomponen(buktiGabungan);

  const petaModul = new Map<string, CatatanProgresModul>(
    daftarModul.map((m) => [m.modul_kode, m]),
  );

  const ringkasanKelompok = DAFTAR_KELOMPOK_LENGKAP.map((klp) => {
    const topikKlp = SEMUA_JALUR_TOPIK.filter((t) => t.kelompokKode === klp.kode);
    let totalLangkah = 0;
    let selesaiLangkah = 0;
    for (const t of topikKlp) {
      totalLangkah += t.operasiInti.length + 1;
      for (const op of t.operasiInti) {
        if (petaModul.get(`GRINDING::${t.kode}::${op.kode}`)?.lulus) {
          selesaiLangkah += 1;
        }
      }
      if (petaModul.get(`UJIAKHIR::${t.kode}`)?.lulus) {
        selesaiLangkah += 1;
      }
    }
    return {
      kode: klp.kode,
      nama: klp.nama,
      unitDikuasai: selesaiLangkah,
      totalUnit: totalLangkah,
      persen: totalLangkah > 0 ? Math.round((selesaiLangkah / totalLangkah) * 100) : 0,
    };
  });

  const riwayatTopik = SEMUA_JALUR_TOPIK.map((t) => {
    let opSelesai = 0;
    let totalSkorGrinding = 0;
    let opDicoba = 0;

    for (const op of t.operasiInti) {
      const rec = petaModul.get(`GRINDING::${t.kode}::${op.kode}`);
      if (rec) {
        opDicoba += 1;
        totalSkorGrinding += Number(rec.skor || 0);
        if (rec.lulus) opSelesai += 1;
      }
    }
    const recUji = petaModul.get(`UJIAKHIR::${t.kode}`);
    const detail = recUji?.jawaban_terakhir;

    if (opDicoba === 0 && !recUji) return null;

    return {
      topikKode: t.kode,
      topikNama: t.nama,
      kelompokNama: t.kelompokNama,
      operasiSelesai: opSelesai,
      totalOperasi: t.operasiInti.length,
      rataGrinding: opDicoba > 0 ? Math.round(totalSkorGrinding / opDicoba) : null,
      ujiAkhirLulus: Boolean(recUji?.lulus),
      skorK1: typeof detail?.skorK1 === "number" ? detail.skorK1 : null,
      skorK2: typeof detail?.skorK2 === "number" ? detail.skorK2 : null,
      skorAkhir: recUji?.lulus ? Number(recUji.skor || 0) : null,
      diubahPada: recUji?.diubah_pada || new Date().toISOString(),
    };
  }).filter(Boolean);

  return NextResponse.json({
    cakupan: { jenis: cakupan, kode },
    ringkasanKelompok,
    daftarTopik: SEMUA_JALUR_TOPIK.map((t) => ({ kode: t.kode, nama: t.nama })),
    riwayatTopik,
    rapor,
  });
}
