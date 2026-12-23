import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { ambilDaftarOperasiSiapMain } from "@/lib/konten/katalog-operasi";
import { tentukanDaftarKasusWajib } from "@/lib/ronde/bantu-ronde";

const PRASYARAT_DISARANKAN: Record<string, string[]> = {
  "TP-DLL": ["Singly Linked List"],
  "TP-CLL": ["Doubly Linked List"],
  "TP-STKL": ["Singly Linked List"],
  "TP-PFX": ["Stack menggunakan Array"],
  "TP-QUE": ["Singly Linked List"],
  "TP-PQ": ["Queue"],
  "TP-HEAP": ["Complete Binary Tree"],
  "TP-AVL": ["Binary Search Tree"],
  "TP-ADJL": ["Singly Linked List"],
  "TP-BFS": ["Queue"],
  "TP-DFS": ["Stack menggunakan Array"],
};

export async function GET() {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const siapMainSet = new Set(ambilDaftarOperasiSiapMain());

  const [resKelompok, resTopik, resOperasi] = await Promise.all([
    supabase
      .from("kelompok_materi")
      .select("id, kode, nama, deskripsi, urutan")
      .order("urutan", { ascending: true }),
    supabase
      .from("topik")
      .select("id, kelompok_id, kode, nama, deskripsi, urutan, status")
      .eq("status", "terbit")
      .order("urutan", { ascending: true }),
    supabase
      .from("operasi")
      .select("id, topik_id, kode, nama, wajib, tag_kasus")
      .eq("status", "terbit"),
  ]);

  const daftarKelompok = resKelompok.data || [];
  const daftarTopik = resTopik.data || [];
  const daftarOperasi = resOperasi.data || [];

  let daftarProgres: {
    operasi_id: string;
    level_id: number;
    status: string;
    ronde_bersih: number;
    streak: number;
    kasus_terpenuhi: string[];
  }[] = [];

  let rondeBerjalanTerakhir: {
    id: string;
    operasiKode: string;
    operasiNama: string;
    topikKode: string;
    topikNama: string;
    level: number;
    tahapanSekarang: number;
    rondeBersih: number;
    targetRondeBersih: number;
    streak: number;
    targetStreak: number;
    kasusTerpenuhi: string[];
    kasusWajib: string[];
  } | null = null;

  let pemanasanPointer: { lulus: boolean; skor: number } | null = null;

  if (auth.pengguna.mahasiswaId) {
    const [resProg, resRonde, resPemanasan] = await Promise.all([
      supabase
        .from("progres_belajar")
        .select(
          "operasi_id, level_id, status, ronde_bersih, streak, kasus_terpenuhi",
        )
        .eq("mahasiswa_id", auth.pengguna.mahasiswaId),
      supabase
        .from("ronde")
        .select(
          "id, operasi_id, level_id, tahapan_sekarang, status, diubah_pada, operasi(kode, nama, tag_kasus, topik(kode, nama))",
        )
        .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
        .in("status", ["berjalan", "ditinggalkan"])
        .order("diubah_pada", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("progres_pemanasan")
        .select("lulus, skor")
        .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
        .eq("modul_kode", "PEMANASAN-POINTER-NODE")
        .maybeSingle(),
    ]);

    daftarProgres = resProg.data || [];
    if (resPemanasan.data) {
      pemanasanPointer = {
        lulus: resPemanasan.data.lulus,
        skor: resPemanasan.data.skor,
      };
    }

    if (resRonde.data) {
      const r = resRonde.data;
      const opObj = Array.isArray(r.operasi) ? r.operasi[0] : r.operasi;
      const topikObj = opObj
        ? Array.isArray(opObj.topik)
          ? opObj.topik[0]
          : opObj.topik
        : null;
      const progUnit = daftarProgres.find(
        (p) => p.operasi_id === r.operasi_id && p.level_id === r.level_id,
      );
      rondeBerjalanTerakhir = {
        id: r.id,
        operasiKode: opObj?.kode || "",
        operasiNama: (opObj?.nama || "").replace(/`/g, ""),
        topikKode: topikObj?.kode || "TP-SLL",
        topikNama: topikObj?.nama || "Singly Linked List",
        level: r.level_id,
        tahapanSekarang: r.tahapan_sekarang,
        rondeBersih: progUnit?.ronde_bersih ?? 0,
        targetRondeBersih: r.level_id === 0 ? 2 : 3,
        streak: progUnit?.streak ?? 0,
        targetStreak: r.level_id <= 1 ? 2 : 3,
        kasusTerpenuhi: progUnit?.kasus_terpenuhi ?? [],
        kasusWajib: tentukanDaftarKasusWajib(
          r.level_id,
          opObj?.tag_kasus || ["normal"],
        ),
      };
    }
  }

  let totalOperasiTersedia = 0;
  let totalOperasiTuntas = 0;

  const kelompokHasil = daftarKelompok.map((kelompok) => {
    const topikDalamKelompok = daftarTopik
      .filter((t) => t.kelompok_id === kelompok.id)
      .map((topik) => {
        const opTopik = daftarOperasi.filter(
          (o) => o.topik_id === topik.id && o.wajib,
        );
        const opSiap = opTopik.filter((o) => siapMainSet.has(o.kode));
        let tuntas = 0;
        let berjalan = 0;
        let levelTertinggi = -1;

        for (const op of opTopik) {
          const progOp = daftarProgres.filter((p) => p.operasi_id === op.id);
          const dikuasai = progOp.filter((p) => p.status === "dikuasai");
          if (dikuasai.length >= 6) {
            tuntas += 1;
          } else if (progOp.length > 0) {
            berjalan += 1;
          }
          for (const d of dikuasai) {
            if (d.level_id > levelTertinggi) levelTertinggi = d.level_id;
          }
        }

        totalOperasiTersedia += opTopik.length;
        totalOperasiTuntas += tuntas;

        const totalUnit = opTopik.length * 6;
        const unitDikuasai = opTopik.reduce((acc, op) => {
          return (
            acc +
            daftarProgres.filter(
              (p) => p.operasi_id === op.id && p.status === "dikuasai",
            ).length
          );
        }, 0);

        const persenTuntas =
          totalUnit > 0 ? Math.round((unitDikuasai / totalUnit) * 100) : 0;

        return {
          kode: topik.kode,
          nama: topik.nama,
          deskripsi: topik.deskripsi,
          jumlahOperasi: opTopik.length,
          jumlahSiapMain: opSiap.length,
          operasiTuntas: tuntas,
          sedangBerjalan: berjalan > 0,
          levelTertinggi: levelTertinggi >= 0 ? levelTertinggi : null,
          persenTuntas,
          prasyaratDisarankan: PRASYARAT_DISARANKAN[topik.kode] || [],
        };
      });

    const jumlahOpKelompok = topikDalamKelompok.reduce(
      (a, t) => a + t.jumlahOperasi,
      0,
    );
    const persenKelompok = topikDalamKelompok.length
      ? Math.round(
          topikDalamKelompok.reduce((a, t) => a + t.persenTuntas, 0) /
            topikDalamKelompok.length,
        )
      : 0;

    return {
      kode: kelompok.kode,
      nama: kelompok.nama,
      deskripsi: kelompok.deskripsi,
      urutan: kelompok.urutan,
      jumlahOperasi: jumlahOpKelompok,
      persenTuntas: persenKelompok,
      topik: topikDalamKelompok,
    };
  });

  const totalUnitSemua = totalOperasiTersedia * 6;
  const totalUnitDikuasai = daftarProgres.filter(
    (p) => p.status === "dikuasai",
  ).length;
  const persenKeseluruhan =
    totalUnitSemua > 0
      ? Math.round((totalUnitDikuasai / totalUnitSemua) * 100)
      : 0;

  return NextResponse.json({
    pengguna: {
      nama: auth.pengguna.nama,
      username: auth.pengguna.username,
      nim: auth.pengguna.nim,
      kelas: auth.pengguna.kelas,
      peran: auth.pengguna.peran,
    },
    pemanasanPointer,
    rondeBerjalanTerakhir,
    ringkasan: {
      persenKeseluruhan,
      totalUnitDikuasai,
      totalUnitSemua,
      totalOperasiTuntas,
      totalOperasiTersedia,
      jumlahKelompok: kelompokHasil.length,
      jumlahTopik: daftarTopik.length,
    },
    kelompok: kelompokHasil,
  });
}
