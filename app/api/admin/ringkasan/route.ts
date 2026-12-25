import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  hitungRaporDuaKomponen,
  type BuktiRiwayatSkor,
  type KodeIndikator,
} from "@/lib/asesmen/mesin-asesmen";
import {
  SEMUA_JALUR_TOPIK,
  hitungTotalOperasiInti,
} from "@/lib/konten/katalog-jalur-lengkap";
import {
  hitungRingkasanNilaiEvaluasi,
  type CatatanJawabanTersimpan,
} from "@/lib/evaluasi/bank-soal-evaluasi";

interface BarisProgresModulAdmin {
  mahasiswa_id: string;
  modul_kode: string;
  skor: number;
  lulus: boolean;
  percobaan: number;
  jawaban_terakhir: {
    topikKode?: string;
    skorK1?: number;
    skorK2?: number;
    skorAkhir?: number;
    buktiIndikator?: BuktiRiwayatSkor[];
  } | null;
  diubah_pada: string;
}

const SEMUA_INDIKATOR: KodeIndikator[] = [
  "I1",
  "I2",
  "I3",
  "I4",
  "I5",
  "I6",
  "I7",
  "I8",
  "I9",
  "I10",
];

export async function GET(permintaan: NextRequest) {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const filterTopik = permintaan.nextUrl.searchParams.get("topik") || "";
  const supabase = await createClient();

  const [resMhs, resModul, resRiwayatLama, resJawabanEval] = await Promise.all([
    supabase
      .from("mahasiswa")
      .select("id, nim, nama, kelas, users(aktif, login_terakhir)")
      .order("nim", { ascending: true }),
    supabase
      .from("progres_pemanasan")
      .select("mahasiswa_id, modul_kode, skor, lulus, percobaan, jawaban_terakhir, diubah_pada")
      .order("diubah_pada", { ascending: false }),
    supabase
      .from("riwayat_pengerjaan")
      .select("indikator_id, skor, dibuat_pada, ronde!inner(mahasiswa_id, operasi(topik(kode)))")
      .in("jenis", ["skor_butir", "skor_kinerja"])
      .not("skor", "is", null)
      .order("dibuat_pada", { ascending: false })
      .limit(800),
    supabase
      .from("jawaban_soal_evaluasi")
      .select("mahasiswa_id, soal_kode, skor, lulus, jumlah_coba, jawaban, umpan_balik, updated_at"),
  ]);

  const daftarMhs = resMhs.data || [];
  const semuaModul = (resModul.data || []) as BarisProgresModulAdmin[];
  const semuaEval = (resJawabanEval.data || []) as (CatatanJawabanTersimpan & {
    mahasiswa_id: string;
  })[];

  const jumlahAktif = daftarMhs.filter((m) => {
    const u = Array.isArray(m.users) ? m.users[0] : m.users;
    return u?.aktif !== false;
  }).length;

  const lulusPemanasan = semuaModul.filter(
    (p) => p.modul_kode === "PEMANASAN-POINTER-NODE" && p.lulus,
  ).length;

  const totalUjiAkhirSelesai = semuaModul.filter(
    (p) => p.modul_kode.startsWith("UJIAKHIR::") && p.lulus,
  ).length;
  const totalGrindingSelesai = semuaModul.filter(
    (p) => p.modul_kode.startsWith("GRINDING::") && p.lulus,
  ).length;

  const semuaBuktiKelas: BuktiRiwayatSkor[] = [];

  const rekapMahasiswa = daftarMhs.map((m) => {
    const u = Array.isArray(m.users) ? m.users[0] : m.users;
    const modulMhs = semuaModul.filter((x) => x.mahasiswa_id === m.id);
    const pemanasan = modulMhs.find((x) => x.modul_kode === "PEMANASAN-POINTER-NODE");

    const grindingMhs = modulMhs.filter((x) => {
      if (!x.modul_kode.startsWith("GRINDING::")) return false;
      if (filterTopik && x.modul_kode.split("::")[1] !== filterTopik) return false;
      return true;
    });

    const ujiAkhirMhs = modulMhs.filter((x) => {
      if (!x.modul_kode.startsWith("UJIAKHIR::")) return false;
      if (filterTopik && x.modul_kode.split("::")[1] !== filterTopik) return false;
      return true;
    });

    const operasiTuntas = grindingMhs.filter((g) => g.lulus).length;
    const rataSkorGrinding =
      grindingMhs.length > 0
        ? Math.round(
            grindingMhs.reduce((a, b) => a + Number(b.skor || 0), 0) /
              grindingMhs.length,
          )
        : null;

    const ujiLulus = ujiAkhirMhs.filter((x) => x.lulus);
    const topikTuntas = ujiLulus.length;
    const nilaiRataUjiAkhir =
      ujiLulus.length > 0
        ? Math.round(
            ujiLulus.reduce((a, b) => a + Number(b.skor || 0), 0) /
              ujiLulus.length,
          )
        : null;

    // Gabungkan seluruh bukti indikator mahasiswa ini
    const buktiMhs: BuktiRiwayatSkor[] = [];
    for (const item of [...grindingMhs, ...ujiAkhirMhs]) {
      const daftarBukti = item.jawaban_terakhir?.buktiIndikator || [];
      for (const b of daftarBukti) {
        buktiMhs.push(b);
        semuaBuktiKelas.push(b);
      }
    }

    for (const item of resRiwayatLama.data || []) {
      const rondeObj = Array.isArray(item.ronde) ? item.ronde[0] : item.ronde;
      if (rondeObj?.mahasiswa_id !== m.id) continue;
      if (filterTopik) {
        const opObj = Array.isArray(rondeObj.operasi)
          ? rondeObj.operasi[0]
          : rondeObj.operasi;
        const topObj = opObj
          ? Array.isArray(opObj.topik)
            ? opObj.topik[0]
            : opObj.topik
          : null;
        if (topObj?.kode !== filterTopik) continue;
      }
      const entri: BuktiRiwayatSkor = {
        indikator_id: item.indikator_id,
        skor: item.skor,
        dibuat_pada: item.dibuat_pada,
      };
      buktiMhs.push(entri);
      semuaBuktiKelas.push(entri);
    }

    const raporMhs = hitungRaporDuaKomponen(buktiMhs);
    const petaIndikator: Record<KodeIndikator, number | null> = {
      I1: null,
      I2: null,
      I3: null,
      I4: null,
      I5: null,
      I6: null,
      I7: null,
      I8: null,
      I9: null,
      I10: null,
    };
    for (const k of raporMhs.komponen) {
      for (const a of k.aspek) {
        for (const ind of a.indikator) {
          petaIndikator[ind.id] = ind.skor;
        }
      }
    }

    // Rekap Bank 40 Soal Evaluasi untuk mahasiswa ini
    const evalMhs = semuaEval.filter((e) => e.mahasiswa_id === m.id);
    const ringkasEval = hitungRingkasanNilaiEvaluasi(evalMhs);
    const skorEvalMentah =
      ringkasEval.pilihanGanda.skorMentah +
      ringkasEval.uraian.skorMentah +
      ringkasEval.kinerja.skorMentah;
    const maksEvalTerjawab =
      ringkasEval.pilihanGanda.skorMaksTerjawab +
      ringkasEval.uraian.skorMaksTerjawab +
      ringkasEval.kinerja.skorMaksTerjawab;
    const nilaiEvaluasiProporsional =
      maksEvalTerjawab > 0
        ? Math.round((skorEvalMentah / maksEvalTerjawab) * 100)
        : null;

    return {
      id: m.id,
      nim: m.nim,
      nama: m.nama,
      kelas: m.kelas || "-",
      aktif: u?.aktif !== false,
      pemanasanLulus: Boolean(pemanasan?.lulus),
      pemanasanSkor: pemanasan ? Number(pemanasan.skor || 0) : null,
      operasiTuntas,
      rataSkorGrinding,
      topikTuntas,
      nilaiRataUjiAkhir,
      skorK1: raporMhs.komponen[0]?.skor ?? null,
      skorK2: raporMhs.komponen[1]?.skor ?? null,
      indikator: petaIndikator,
      evaluasiTerjawab: ringkasEval.totalTerjawab,
      nilaiEvaluasiProporsional,
    };
  });

  const raporKelas = hitungRaporDuaKomponen(semuaBuktiKelas);

  return NextResponse.json({
    filterTopik,
    daftarTopik: SEMUA_JALUR_TOPIK.map((t) => ({ kode: t.kode, nama: t.nama })),
    daftarIndikator: SEMUA_INDIKATOR,
    statistik: {
      totalMahasiswa: daftarMhs.length,
      mahasiswaAktif: jumlahAktif,
      lulusPemanasan,
      totalGrindingSelesai,
      totalUjiAkhirSelesai,
      totalTopikSiap: SEMUA_JALUR_TOPIK.length,
      operasiSiapMain: hitungTotalOperasiInti(),
    },
    raporKelas,
    rekapMahasiswa,
  });
}
