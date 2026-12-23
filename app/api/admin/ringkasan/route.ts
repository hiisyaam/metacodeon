import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import { hitungRaporDuaKomponen } from "@/lib/asesmen/mesin-asesmen";
import { ambilDaftarOperasiSiapMain } from "@/lib/konten/katalog-operasi";

export async function GET() {
  const auth = await periksaOtorisasiPengguna("admin");
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const supabase = await createClient();
  const [resMhs, resRonde, resOp, resRiwayat, resPemanasan] = await Promise.all([
    supabase
      .from("mahasiswa")
      .select("id, nim, nama, kelas, users(aktif, login_terakhir)"),
    supabase.from("ronde").select("id, status"),
    supabase.from("operasi").select("id, kode, status"),
    supabase
      .from("riwayat_pengerjaan")
      .select("indikator_id, skor, dibuat_pada")
      .in("jenis", ["skor_butir", "skor_kinerja"])
      .not("skor", "is", null)
      .order("dibuat_pada", { ascending: false })
      .limit(500),
    supabase.from("progres_pemanasan").select("id, lulus"),
  ]);

  const daftarMhs = resMhs.data || [];
  const jumlahAktif = daftarMhs.filter((m) => {
    const u = Array.isArray(m.users) ? m.users[0] : m.users;
    return u?.aktif !== false;
  }).length;

  const daftarRonde = resRonde.data || [];
  const rondeBersih = daftarRonde.filter((r) => r.status === "bersih").length;

  const raporKelas = hitungRaporDuaKomponen(resRiwayat.data || []);

  return NextResponse.json({
    statistik: {
      totalMahasiswa: daftarMhs.length,
      mahasiswaAktif: jumlahAktif,
      lulusPemanasan: (resPemanasan.data || []).filter((p) => p.lulus).length,
      totalRonde: daftarRonde.length,
      rondeBersih,
      operasiTerbit: (resOp.data || []).filter((o) => o.status === "terbit").length,
      operasiSiapMain: ambilDaftarOperasiSiapMain().length,
    },
    raporKelas,
  });
}
