/**
 * Mesin Pemilihan Varian Studi Kasus (Model Grinding)
 * Memilih varian baru tiap ronde agar pelajar tidak menghafal jawaban satu soal saja.
 */

export interface VarianKandidat {
  id: string;
  tagKasus: string;
}

export interface MasukanPilihVarian {
  pool: VarianKandidat[];
  riwayatVarianTerakhir: string[];
  kasusWajibBelumTerpenuhi: string[];
  tagRondeGagalTerakhir: string | null;
  rng: () => number;
}

export interface HasilPilihVarian {
  varianId: string;
  seed: number;
}

export function pilihVarian(masukan: MasukanPilihVarian): HasilPilihVarian {
  const {
    pool,
    riwayatVarianTerakhir,
    kasusWajibBelumTerpenuhi,
    tagRondeGagalTerakhir,
    rng,
  } = masukan;

  const batasRiwayat = Math.min(3, Math.max(0, pool.length - 1));
  const riwayatTerbaru =
    batasRiwayat > 0 ? riwayatVarianTerakhir.slice(0, batasRiwayat) : [];

  let kandidat = pool.filter((v) => !riwayatTerbaru.includes(v.id));
  if (kandidat.length === 0) {
    kandidat = [...pool];
  }

  if (kasusWajibBelumTerpenuhi.length > 0) {
    const varianWajib = kandidat.filter((v) =>
      kasusWajibBelumTerpenuhi.includes(v.tagKasus),
    );
    if (varianWajib.length > 0) {
      kandidat = varianWajib;
    }
  }

  if (tagRondeGagalTerakhir) {
    const varianTagSama = kandidat.filter(
      (v) => v.tagKasus === tagRondeGagalTerakhir,
    );
    if (varianTagSama.length > 0) {
      kandidat = varianTagSama;
    }
  }

  const terpilih = kandidat[Math.floor(rng() * kandidat.length)] || pool[0];
  const seed = Math.max(1, Math.floor(rng() * 1_000_000));

  return {
    varianId: terpilih.id,
    seed,
  };
}
