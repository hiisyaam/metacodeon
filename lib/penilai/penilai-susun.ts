/**
 * Penilai Susunan Kartu (Tahap 4 Identifikasi Masalah & Tahap 5 Pseudocode)
 * Mendukung grup setara (langkah yang boleh bertukar urutan), distraktor, dan cek indentasi L5.
 */

export interface SlotMasukanPengguna {
  kartuId: string;
  indent?: number;
}

export interface KunciSlotSusun {
  langkahId: string;
  indent: number;
}

export interface HasilPenilaianSusun {
  benar: boolean;
  slotBenar: boolean[];
  slotSalahPertama?: number;
  pesanKesalahan?: string;
}

export function periksaSusunanKartu(
  slotPengguna: SlotMasukanPengguna[],
  petaKartuKeLangkah: Record<string, string>,
  kunciUrutan: KunciSlotSusun[],
  grupSetara: string[][],
  periksaIndentasi: boolean,
  levelId: number,
  daftarAlasanDistraktor: Record<string, string>,
): HasilPenilaianSusun {
  if (slotPengguna.length !== kunciUrutan.length) {
    return {
      benar: false,
      slotBenar: kunciUrutan.map(() => false),
      slotSalahPertama: 1,
      pesanKesalahan: "Masih ada slot yang belum terisi. Lengkapi semua slot dulu ya.",
    };
  }

  const langkahPengguna = slotPengguna.map(
    (s) => petaKartuKeLangkah[s.kartuId] || "",
  );
  const slotBenar = new Array<boolean>(kunciUrutan.length).fill(false);

  // Petakan indeks kunci yang masuk ke grup setara yang sama
  const petaGrup = new Map<string, number>();
  grupSetara.forEach((grup, idx) => {
    grup.forEach((id) => petaGrup.set(id, idx));
  });

  // Cek langkah satu per satu, dengan toleransi pertukaran dalam grup setara yang bersebelahan
  let i = 0;
  while (i < kunciUrutan.length) {
    const idKunci = kunciUrutan[i].langkahId;
    const grupIdx = petaGrup.get(idKunci);

    if (grupIdx !== undefined) {
      // Kumpulkan seluruh rentang posisi bersebelahan dalam grup yang sama
      let j = i;
      while (
        j < kunciUrutan.length &&
        petaGrup.get(kunciUrutan[j].langkahId) === grupIdx
      ) {
        j += 1;
      }
      const himpunanKunci = new Set(
        kunciUrutan.slice(i, j).map((k) => k.langkahId),
      );
      const himpunanUser = new Set(langkahPengguna.slice(i, j));

      const grupCocok =
        himpunanKunci.size === himpunanUser.size &&
        [...himpunanKunci].every((id) => himpunanUser.has(id));

      for (let pos = i; pos < j; pos++) {
        const indentCocok =
          !periksaIndentasi ||
          (slotPengguna[pos].indent ?? 0) === kunciUrutan[pos].indent;
        slotBenar[pos] = grupCocok && indentCocok;
      }
      i = j;
    } else {
      const langkahCocok = langkahPengguna[i] === idKunci;
      const indentCocok =
        !periksaIndentasi ||
        (slotPengguna[i].indent ?? 0) === kunciUrutan[i].indent;
      slotBenar[i] = langkahCocok && indentCocok;
      i += 1;
    }
  }

  const semuaBenar = slotBenar.every(Boolean);
  if (semuaBenar) {
    return {
      benar: true,
      slotBenar,
    };
  }

  const indeksSalahPertama = slotBenar.findIndex((ok) => !ok);
  const langkahSalah = langkahPengguna[indeksSalahPertama];
  const alasanDistraktor = daftarAlasanDistraktor[langkahSalah];

  let pesanKesalahan = "Urutan langkahnya masih belum pas. Coba cek alur perubahannya lagi.";
  if (alasanDistraktor && levelId <= 3) {
    pesanKesalahan = `Kartu di posisi ${indeksSalahPertama + 1} itu pengecoh: ${alasanDistraktor}`;
  } else if (levelId <= 3) {
    pesanKesalahan = `Cek lagi posisi ke-${indeksSalahPertama + 1}. Pastikan urutan kondisi dan perubahan pointernya runtut.`;
  }

  return {
    benar: false,
    slotBenar: levelId <= 3 ? slotBenar : kunciUrutan.map(() => false),
    slotSalahPertama: levelId <= 3 ? indeksSalahPertama + 1 : undefined,
    pesanKesalahan,
  };
}
