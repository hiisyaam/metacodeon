/**
 * Helper Bersama untuk Perhitungan Matriks Topik, Aturan Level, dan Sanitasi Respons Ronde
 * Memastikan jawaban benar dan uji tersembunyi tidak pernah bocor ke klien sebelum selesai.
 */

import {
  KAMUS_INDIKATOR,
  type ButirSnapshotRonde,
  type KodeIndikator,
  type SnapshotRondeLengkap,
} from "@/lib/asesmen/mesin-asesmen";
import {
  ambilKontenOperasi,
  type KontenOperasiLengkap,
} from "@/lib/konten/katalog-operasi";

export interface AturanAngkaLevel {
  minRondeBersih: number;
  streakMinimal: number;
  kasusWajibMode: "normal" | "normal+1_tepi" | "normal+semua_tepi";
  batasPercobaanTahap: Record<number, number>;
  maksHintBersih: number;
  hintTersedia: number;
  solusiTersedia: boolean;
  ambangRonde: number;
  ambangUnit: number;
  modeKonsep: "penuh" | "ringkas" | "definisi" | "tersembunyi";
  modeVisualisasi:
    | "animasi_narasi"
    | "animasi_singkat"
    | "manual"
    | "awal_akhir"
    | "awal";
  visibilitasUji:
    | "semua"
    | "normal_terlihat_tepi_nama"
    | "contoh_saja_nama"
    | "contoh_saja";
}

export function ambilAturanAngkaLevel(
  levelId: number,
  aturanDb?: Record<string, unknown> | null,
): AturanAngkaLevel {
  const bawaan: Record<number, AturanAngkaLevel> = {
    0: {
      minRondeBersih: 2,
      streakMinimal: 2,
      kasusWajibMode: "normal",
      batasPercobaanTahap: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 5 },
      maksHintBersih: 99,
      hintTersedia: 3,
      solusiTersedia: true,
      ambangRonde: 50,
      ambangUnit: 60,
      modeKonsep: "penuh",
      modeVisualisasi: "animasi_narasi",
      visibilitasUji: "semua",
    },
    1: {
      minRondeBersih: 3,
      streakMinimal: 2,
      kasusWajibMode: "normal",
      batasPercobaanTahap: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 4 },
      maksHintBersih: 2,
      hintTersedia: 3,
      solusiTersedia: true,
      ambangRonde: 55,
      ambangUnit: 65,
      modeKonsep: "ringkas",
      modeVisualisasi: "animasi_singkat",
      visibilitasUji: "semua",
    },
    2: {
      minRondeBersih: 3,
      streakMinimal: 3,
      kasusWajibMode: "normal+1_tepi",
      batasPercobaanTahap: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 4 },
      maksHintBersih: 1,
      hintTersedia: 2,
      solusiTersedia: true,
      ambangRonde: 60,
      ambangUnit: 70,
      modeKonsep: "ringkas",
      modeVisualisasi: "manual",
      visibilitasUji: "semua",
    },
    3: {
      minRondeBersih: 3,
      streakMinimal: 3,
      kasusWajibMode: "normal+semua_tepi",
      batasPercobaanTahap: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3 },
      maksHintBersih: 1,
      hintTersedia: 2,
      solusiTersedia: false,
      ambangRonde: 65,
      ambangUnit: 70,
      modeKonsep: "ringkas",
      modeVisualisasi: "awal_akhir",
      visibilitasUji: "normal_terlihat_tepi_nama",
    },
    4: {
      minRondeBersih: 3,
      streakMinimal: 3,
      kasusWajibMode: "normal+semua_tepi",
      batasPercobaanTahap: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3 },
      maksHintBersih: 0,
      hintTersedia: 1,
      solusiTersedia: false,
      ambangRonde: 70,
      ambangUnit: 75,
      modeKonsep: "definisi",
      modeVisualisasi: "awal",
      visibilitasUji: "contoh_saja_nama",
    },
    5: {
      minRondeBersih: 3,
      streakMinimal: 3,
      kasusWajibMode: "normal+semua_tepi",
      batasPercobaanTahap: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 3 },
      maksHintBersih: 0,
      hintTersedia: 0,
      solusiTersedia: false,
      ambangRonde: 70,
      ambangUnit: 75,
      modeKonsep: "tersembunyi",
      modeVisualisasi: "awal",
      visibilitasUji: "contoh_saja",
    },
  };

  const dasar = bawaan[levelId] || bawaan[0];
  if (!aturanDb) return dasar;

  return {
    ...dasar,
    minRondeBersih: Number(aturanDb.targetSesiMandiri ?? dasar.minRondeBersih),
    streakMinimal: Number(aturanDb.targetBeruntun ?? dasar.streakMinimal),
  };
}

export function tentukanDaftarKasusWajib(
  levelId: number,
  tagKasusOperasi: string[],
): string[] {
  const unik = Array.from(new Set(tagKasusOperasi));
  if (levelId <= 1) {
    return ["normal"];
  }
  if (levelId === 2) {
    const tepi = unik.find((t) => t !== "normal");
    return tepi ? ["normal", tepi] : ["normal"];
  }
  return unik.length > 0 ? unik : ["normal"];
}

export interface BarisProgresDb {
  operasi_id: string;
  level_id: number;
  status: string;
  ronde_selesai: number;
  ronde_bersih: number;
  streak: number;
  kasus_terpenuhi: string[];
}

export interface BarisOperasiDb {
  id: string;
  kode: string;
  nama: string;
  signature: string;
  ringkasan: string;
  urutan: number;
  wajib: boolean;
  prasyarat_id: string | null;
  tag_kasus: string[];
}

export function hitungMatriksOperasiTopik(
  daftarOperasi: BarisOperasiDb[],
  daftarProgres: BarisProgresDb[],
  modeLevel: string,
  levelBukaOperasiBerikut: number,
) {
  const petaNamaOperasi = new Map(
    daftarOperasi.map((o) => [o.id, o.nama.replace(/`/g, "")]),
  );

  return daftarOperasi.map((op) => {
    const siapMain = Boolean(ambilKontenOperasi(op.kode));
    const prasyaratNama = op.prasyarat_id
      ? petaNamaOperasi.get(op.prasyarat_id) || "operasi sebelumnya"
      : null;

    let prasyaratTerpenuhi = true;
    if (op.prasyarat_id && modeLevel !== "bebas") {
      const progresPrasyarat = daftarProgres.find(
        (p) =>
          p.operasi_id === op.prasyarat_id &&
          p.level_id === levelBukaOperasiBerikut &&
          p.status === "dikuasai",
      );
      prasyaratTerpenuhi = Boolean(progresPrasyarat);
    }

    const daftarLevel = [0, 1, 2, 3, 4, 5].map((nomor) => {
      const prog = daftarProgres.find(
        (p) => p.operasi_id === op.id && p.level_id === nomor,
      );

      let status: "terkunci" | "terbuka" | "berjalan" | "dikuasai" = "terkunci";
      let alasanKunci: string | undefined;

      if (!siapMain) {
        status = "terkunci";
        alasanKunci = "Materi operasi ini sedang disiapkan dan segera hadir.";
      } else if (prog && (prog.status === "dikuasai" || prog.status === "berjalan")) {
        status = prog.status as "dikuasai" | "berjalan";
      } else if (modeLevel === "bebas") {
        status = "terbuka";
      } else if (!prasyaratTerpenuhi) {
        status = "terkunci";
        alasanKunci = `Kuasai ${prasyaratNama} Level ${levelBukaOperasiBerikut} terlebih dulu.`;
      } else if (nomor === 0) {
        status = "terbuka";
      } else {
        const prev = daftarProgres.find(
          (p) => p.operasi_id === op.id && p.level_id === nomor - 1,
        );
        if (prev?.status === "dikuasai") {
          status = "terbuka";
        } else {
          status = "terkunci";
          alasanKunci = `Kuasai Level ${nomor - 1} dulu sebelum membuka Level ${nomor}.`;
        }
      }

      const aturan = ambilAturanAngkaLevel(nomor);

      return {
        nomor,
        status,
        alasanKunci,
        progres: {
          rondeSelesai: prog?.ronde_selesai ?? 0,
          rondeBersih: prog?.ronde_bersih ?? 0,
          streak: prog?.streak ?? 0,
          targetRondeBersih: aturan.minRondeBersih,
          targetStreak: aturan.streakMinimal,
          kasusTerpenuhi: prog?.kasus_terpenuhi ?? [],
          kasusWajib: tentukanDaftarKasusWajib(nomor, op.tag_kasus || ["normal"]),
        },
      };
    });

    const jumlahDikuasai = daftarLevel.filter((l) => l.status === "dikuasai").length;

    return {
      id: op.id,
      kode: op.kode,
      nama: op.nama.replace(/`/g, ""),
      signature: op.signature,
      ringkasan: op.ringkasan,
      wajib: op.wajib,
      siapMain,
      prasyaratNama,
      jumlahDikuasai,
      level: daftarLevel,
    };
  });
}

function saringButirUntukKlien(butir: ButirSnapshotRonde) {
  const meta = KAMUS_INDIKATOR[butir.indikatorId];
  return {
    butirRondeId: butir.butirRondeId,
    kode: butir.kode,
    tahapan: butir.tahapan,
    subTahap: butir.subTahap,
    jenis: butir.jenis,
    bentukJawaban: butir.bentukJawaban,
    indikator: {
      id: meta.id,
      komponen: meta.komponen,
      namaKomponen: meta.namaKomponen,
      aspek: meta.aspek,
      namaAspek: meta.namaAspek,
      teks: meta.teks,
    },
    soal: butir.soal,
    pseudocode: butir.pseudocode,
    kodeBaris: butir.kodeBaris,
    opsi: butir.opsi?.map((o) => ({ id: o.id, teks: o.teks })),
    kartuIO: butir.kartuIO?.map((k) => ({ id: k.id, teks: k.teks })),
    status: butir.status,
    percobaan: butir.percobaan,
  };
}

export function susunPayloadTahapanRonde(
  tahapan: number,
  levelId: number,
  snapshot: SnapshotRondeLengkap,
  konten: KontenOperasiLengkap,
  aturan: AturanAngkaLevel,
) {
  const butirTahap = snapshot.butir
    .filter((b) => b.tahapan === tahapan)
    .map(saringButirUntukKlien);

  if (tahapan === 1) {
    let md = konten.konsep.isiMd;
    if (aturan.modeKonsep === "ringkas") md = konten.konsep.ringkasanMd;
    if (aturan.modeKonsep === "definisi") md = konten.konsep.definisiMd;
    if (aturan.modeKonsep === "tersembunyi") md = "";

    return {
      nomor: 1,
      jenis: "konsep",
      modeKonsep: aturan.modeKonsep,
      md,
      konsepLengkapTersedia: true,
      butir: butirTahap,
    };
  }

  if (tahapan === 2) {
    const semuaFrame = snapshot.simulasi.frames;
    let framesTampil = semuaFrame;
    if (aturan.modeVisualisasi === "awal_akhir" && semuaFrame.length >= 2) {
      framesTampil = [semuaFrame[0], semuaFrame[semuaFrame.length - 1]];
    } else if (aturan.modeVisualisasi === "awal" && semuaFrame.length >= 1) {
      framesTampil = [semuaFrame[0]];
    }

    return {
      nomor: 2,
      jenis: "visualisasi",
      renderer: snapshot.simulasi.renderer,
      modeVisualisasi: aturan.modeVisualisasi,
      frames: framesTampil,
      butir: butirTahap,
    };
  }

  if (tahapan === 3) {
    return {
      nomor: 3,
      jenis: "studi_kasus",
      konteks: snapshot.konteks,
      tagKasus: snapshot.tagKasus,
      narasi: snapshot.narasi,
      renderer: snapshot.simulasi.renderer,
      keadaanAwal: snapshot.simulasi.keadaanAwal,
      tampilkanEksplisit: levelId <= 1,
      keadaanAkhirEksplisit: levelId <= 1 ? snapshot.simulasi.keadaanAkhir : undefined,
      nilaiKembaliEksplisit: levelId <= 1 ? snapshot.simulasi.nilaiKembali : undefined,
      butir: butirTahap,
    };
  }

  if (tahapan === 4) {
    const t4 = snapshot.tahap4;
    const slot = t4.kunciUrutan.map((_, idx) => ({
      posisi: idx + 1,
      terisi: t4.slotTerkunci[idx]
        ? {
            kartuId: t4.slotTerkunci[idx].kartuId,
            teks: t4.slotTerkunci[idx].teks,
            terkunci: true,
            indent: 0,
          }
        : null,
    }));

    return {
      nomor: 4,
      jenis: "susun",
      selesaiSusun: t4.selesai,
      nomorPosisi: t4.nomorPosisi,
      denganIndentasi: false,
      slot,
      bank: t4.bankAwal.map((b) => ({ kartuId: b.kartuId, teks: b.teks })),
      butir: [],
    };
  }

  if (tahapan === 5) {
    const t5 = snapshot.tahap5;
    const slot = t5.kunciUrutan.map((k, idx) => ({
      posisi: idx + 1,
      indentTarget: t5.denganIndentasi ? 0 : k.indent,
      terisi: t5.slotTerkunci[idx]
        ? {
            kartuId: t5.slotTerkunci[idx].kartuId,
            teks: t5.slotTerkunci[idx].teks,
            terkunci: true,
            indent: t5.slotTerkunci[idx].indent,
          }
        : null,
    }));

    return {
      nomor: 5,
      jenis: "susun",
      selesaiSusun: t5.selesai,
      nomorPosisi: true,
      denganIndentasi: t5.denganIndentasi,
      slot,
      bank: t5.bankAwal.map((b) => ({ kartuId: b.kartuId, teks: b.teks })),
      butir: butirTahap,
    };
  }

  // Tahapan 6: Kode Java
  const konfigJava =
    konten.java.perLevel[levelId] || konten.java.perLevel[0];
  const petunjukIsian: Record<string, string> = {};
  if (konfigJava.isian) {
    for (const [k, v] of Object.entries(konfigJava.isian)) {
      petunjukIsian[k] = v.petunjuk;
    }
  }

  return {
    nomor: 6,
    jenis: "java",
    mode: konfigJava.mode,
    namaBerkas: konten.java.namaBerkas,
    template: konfigJava.template,
    petunjukIsian,
    berkasHanyaBaca: konten.java.kelasPendukung,
    lulusUjiKode: snapshot.tahap6.lulusUjiKode,
    kodeTerakhir: snapshot.tahap6.kodeTerakhir,
    butir6a: butirTahap.filter((b) => b.subTahap === "6a"),
    butir6d: snapshot.tahap6.lulusUjiKode
      ? butirTahap.filter((b) => b.subTahap === "6d")
      : [],
  };
}

export function cekSyaratTahapSelesai(
  tahapan: number,
  snapshot: SnapshotRondeLengkap,
): { selesai: boolean; pesan?: string } {
  const butirTahap = snapshot.butir.filter((b) => b.tahapan === tahapan);

  if (tahapan === 4) {
    if (!snapshot.tahap4.selesai) {
      return {
        selesai: false,
        pesan: "Susun dulu seluruh langkah identifikasi masalah sampai benar ya.",
      };
    }
    return { selesai: true };
  }

  if (tahapan === 5) {
    if (!snapshot.tahap5.selesai) {
      return {
        selesai: false,
        pesan: "Susun blok pseudocode sampai benar dulu sebelum lanjut.",
      };
    }
    const adaBelum = butirTahap.some((b) => b.status !== "selesai");
    if (adaBelum) {
      return {
        selesai: false,
        pesan: "Jawab dulu soal evaluasi algoritma di bawah pseudocode.",
      };
    }
    return { selesai: true };
  }

  if (tahapan === 6) {
    const belum6a = butirTahap.some(
      (b) => b.subTahap === "6a" && b.status !== "selesai",
    );
    if (belum6a) {
      return {
        selesai: false,
        pesan: "Jawab dulu cek variabel dan tipe data sebelum menjalankan kode.",
      };
    }
    if (!snapshot.tahap6.lulusUjiKode) {
      return {
        selesai: false,
        pesan: "Jalankan kode Java kamu sampai lulus seluruh skenario pengujian.",
      };
    }
    const belum6d = butirTahap.some(
      (b) => b.subTahap === "6d" && b.status !== "selesai",
    );
    if (belum6d) {
      return {
        selesai: false,
        pesan: "Selesaikan satu soal uji program terakhir di bagian bawah dulu.",
      };
    }
    return { selesai: true };
  }

  const adaBelum = butirTahap.some((b) => b.status !== "selesai");
  if (adaBelum) {
    return {
      selesai: false,
      pesan: "Jawab dulu cek pemahaman di tahap ini sampai benar sebelum lanjut.",
    };
  }
  return { selesai: true };
}

export function hitungSkorRondeKomponen(snapshot: SnapshotRondeLengkap): {
  skorK1: number;
  skorK2: number;
} {
  const skorK1Daftar: number[] = [];
  const skorK2Daftar: number[] = [];

  for (const item of snapshot.skorPerButir) {
    const komp = KAMUS_INDIKATOR[item.indikatorId]?.komponen;
    if (komp === "K1") skorK1Daftar.push(item.skor);
    if (komp === "K2") skorK2Daftar.push(item.skor);
  }

  const rata = (daftar: number[]) =>
    daftar.length
      ? Math.round((daftar.reduce((a, b) => a + b, 0) / daftar.length) * 100)
      : 100;

  return {
    skorK1: rata(skorK1Daftar),
    skorK2: rata(skorK2Daftar),
  };
}

export function ambilSemuaKodeIndikator(): KodeIndikator[] {
  return ["I1", "I2", "I3", "I4", "I5", "I6", "I7", "I8", "I9", "I10"];
}
