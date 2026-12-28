import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { periksaOtorisasiPengguna } from "@/lib/otentikasi/sesi";
import {
  ambilJalurTopik,
  ambilTopikBerikutnya,
} from "@/lib/konten/katalog-jalur-lengkap";
import {
  hitungRaporDuaKomponen,
  KAMUS_INDIKATOR,
  type KodeIndikator,
} from "@/lib/asesmen/mesin-asesmen";
import { jalankanUjiJavaTopik } from "@/lib/pelaksana-java/pelaksana-uji-topik";
import type {
  DefinisiJalurTopik,
  SoalGrindingOperasi,
} from "@/lib/konten/jalur-topik-tipe";

interface StatusButirUji {
  selesai: boolean;
  percobaan: number;
  skor: number; // 0..1
  indikator: KodeIndikator;
  dipilih?: string | number;
}

interface StateUjiAkhirTersimpan {
  topikKode: string;
  tahapanSekarang: number;
  selesaiPenuh: boolean;
  mulaiPada: string;
  selesaiPada?: string;
  durasiDetik?: number;
  butir: Record<string, StatusButirUji>;
  tahap4Selesai: boolean;
  tahap4Percobaan: number;
  tahap5Selesai: boolean;
  tahap5Percobaan: number;
  tahap6LulusKode: boolean;
  tahap6GagalKompilasi: number;
  tahap6GagalUji: number;
  isianTerakhir: Record<string, string>;
  skorK1?: number;
  skorK2?: number;
  skorAkhir?: number;
  buktiIndikator: {
    indikator_id: KodeIndikator;
    skor: number;
    dibuat_pada: string;
    butir_kode: string;
  }[];
}

function buatStateAwal(topikKode: string): StateUjiAkhirTersimpan {
  return {
    topikKode,
    tahapanSekarang: 1,
    selesaiPenuh: false,
    mulaiPada: new Date().toISOString(),
    butir: {},
    tahap4Selesai: false,
    tahap4Percobaan: 0,
    tahap5Selesai: false,
    tahap5Percobaan: 0,
    tahap6LulusKode: false,
    tahap6GagalKompilasi: 0,
    tahap6GagalUji: 0,
    isianTerakhir: {},
    buktiIndikator: [],
  };
}

function susunSoalPublik(s: SoalGrindingOperasi) {
  const meta = KAMUS_INDIKATOR[s.indikator];
  return {
    id: s.id,
    indikator: {
      id: meta.id,
      komponen: meta.komponen,
      namaKomponen: meta.namaKomponen,
      namaAspek: meta.namaAspek,
      teks: meta.teks,
    },
    pertanyaan: s.pertanyaan,
    petunjuk: s.petunjuk,
    opsi: s.opsi.map((o) => ({ id: o.id, teks: o.teks })),
  };
}

function acakDeterministik<T>(daftar: T[], benih: string): T[] {
  const salinan = [...daftar];
  let hash = 0;
  for (let i = 0; i < benih.length; i++) {
    hash = (hash * 31 + benih.charCodeAt(i)) % 233280;
  }
  for (let i = salinan.length - 1; i > 0; i--) {
    hash = (hash * 9301 + 49297) % 233280;
    const j = hash % (i + 1);
    const tmp = salinan[i];
    salinan[i] = salinan[j];
    salinan[j] = tmp;
  }
  return salinan;
}

function bangunResponsPublik(
  jalur: DefinisiJalurTopik,
  state: StateUjiAkhirTersimpan,
  semuaGrindingSelesai: boolean,
) {
  const ua = jalur.ujiAkhir;

  const bankTahap4 = acakDeterministik(
    [
      ...ua.langkahIdentifikasi.map((l) => ({ id: l.id, teks: l.teks })),
      ...ua.distraktorIdentifikasi.map((d) => ({ id: d.id, teks: d.teks })),
    ],
    `${jalur.kode}-T4`,
  );

  const bankTahap5 = acakDeterministik(
    [
      ...ua.blokPseudocode.map((b) => ({ id: b.id, teks: b.teks })),
      ...ua.distraktorPseudocode.map((d) => ({ id: d.id, teks: d.teks })),
    ],
    `${jalur.kode}-T5`,
  );

  const petunjukIsian: Record<string, string> = {};
  for (const [k, v] of Object.entries(ua.isianJava || {})) {
    petunjukIsian[k] = v.petunjuk;
  }

  const raporSementara = hitungRaporDuaKomponen(state.buktiIndikator);
  const topikBerikut = ambilTopikBerikutnya(jalur.kode);

  return {
    topik: {
      kode: jalur.kode,
      nama: jalur.nama,
      kelompokKode: jalur.kelompokKode,
      kelompokNama: jalur.kelompokNama,
    },
    semuaGrindingSelesai,
    ujiAkhir: {
      judulTantangan: ua.judulTantangan,
      konteksKasus: ua.konteksKasus,
      narasiKasus: ua.narasiKasus,
      ringkasanKonsep: ua.ringkasanKonsep,
      bingkaiVisual: ua.bingkaiVisual,
      keadaanAwal: ua.keadaanAwal,
      keadaanAkhir: ua.keadaanAkhir,
      soalTahap1: susunSoalPublik(ua.soalTahap1),
      soalTahap2: susunSoalPublik(ua.soalTahap2),
      soalTahap3I1: susunSoalPublik(ua.soalTahap3I1),
      soalTahap3I2: susunSoalPublik(ua.soalTahap3I2),
      tahap4: {
        jumlahTarget: ua.langkahIdentifikasi.length,
        bank: bankTahap4,
        petunjuk: ua.petunjukIdentifikasi,
        selesai: state.tahap4Selesai,
      },
      tahap5: {
        jumlahTarget: ua.blokPseudocode.length,
        bank: bankTahap5,
        petunjuk: ua.petunjukPseudocode,
        selesai: state.tahap5Selesai,
        soalEvaluasi: susunSoalPublik(ua.soalEvaluasiAlgoritma),
      },
      tahap6: {
        soalVariabel: susunSoalPublik(ua.soalVariabelTipe),
        namaBerkasJava: ua.namaBerkasJava,
        kelasPendukung: ua.kelasPendukung,
        modeKode: ua.modeKode,
        templateKodeJava: ua.templateKodeJava,
        petunjukIsian,
        lulusKode: state.tahap6LulusKode,
        isianTerakhir: state.isianTerakhir,
        soalI8: susunSoalPublik(ua.soalUjiProgramI8),
        soalI9: {
          id: ua.soalCariErrorSintaksI9.id,
          indikator: KAMUS_INDIKATOR.I9,
          pertanyaan: ua.soalCariErrorSintaksI9.pertanyaan,
          kodeBaris: ua.soalCariErrorSintaksI9.kodeBaris,
          petunjuk: ua.soalCariErrorSintaksI9.petunjuk,
        },
        soalI10: {
          id: ua.soalCariErrorLogikaI10.id,
          indikator: KAMUS_INDIKATOR.I10,
          pertanyaan: ua.soalCariErrorLogikaI10.pertanyaan,
          kodeBaris: ua.soalCariErrorLogikaI10.kodeBaris,
          petunjuk: ua.soalCariErrorLogikaI10.petunjuk,
        },
      },
    },
    state: {
      tahapanSekarang: state.tahapanSekarang,
      selesaiPenuh: state.selesaiPenuh,
      butir: state.butir,
      skorK1: state.skorK1 ?? raporSementara.komponen[0]?.skor ?? null,
      skorK2: state.skorK2 ?? raporSementara.komponen[1]?.skor ?? null,
      skorAkhir: state.skorAkhir ?? null,
      durasiDetik: state.durasiDetik ?? null,
      rapor: raporSementara,
    },
    topikBerikut: topikBerikut
      ? { kode: topikBerikut.kode, nama: topikBerikut.nama }
      : null,
  };
}

function catatBukti(
  state: StateUjiAkhirTersimpan,
  butirKode: string,
  indikatorId: KodeIndikator,
  skor: number,
) {
  const sudah = state.buktiIndikator.findIndex((b) => b.butir_kode === butirKode);
  const entri = {
    indikator_id: indikatorId,
    skor: Math.max(0, Math.min(1, Number(skor.toFixed(2)))),
    dibuat_pada: new Date().toISOString(),
    butir_kode: butirKode,
  };
  if (sudah >= 0) {
    state.buktiIndikator[sudah] = entri;
  } else {
    state.buktiIndikator.push(entri);
  }
}

export async function GET(
  _permintaan: NextRequest,
  konteks: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi) {
    return NextResponse.json(
      { galat: { kode: auth.kodeGalat, pesan: auth.pesan } },
      { status: auth.statusHttp },
    );
  }

  const { kode } = await konteks.params;
  const jalur = ambilJalurTopik(kode);
  if (!jalur) {
    return NextResponse.json(
      { galat: { kode: "TOPIK_TIDAK_DITEMUKAN", pesan: "Topik tidak ditemukan." } },
      { status: 404 },
    );
  }

  const supabase = await createClient();
  const modulUji = `UJIAKHIR::${jalur.kode}`;
  const modulGrinding = jalur.operasiInti.map(
    (op) => `GRINDING::${jalur.kode}::${op.kode}`,
  );

  let state = buatStateAwal(jalur.kode);
  let semuaGrindingSelesai = true;

  if (auth.pengguna.mahasiswaId) {
    const { data } = await supabase
      .from("progres_pemanasan")
      .select("modul_kode, lulus, jawaban_terakhir")
      .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
      .in("modul_kode", [modulUji, ...modulGrinding]);

    const daftar = data || [];
    const recUji = daftar.find((d) => d.modul_kode === modulUji);
    if (recUji?.jawaban_terakhir) {
      state = {
        ...state,
        ...(recUji.jawaban_terakhir as unknown as StateUjiAkhirTersimpan),
      };
    }

    const lulusGrinding = daftar.filter(
      (d) => modulGrinding.includes(d.modul_kode) && d.lulus,
    ).length;
    semuaGrindingSelesai = lulusGrinding >= jalur.operasiInti.length;
  }

  return NextResponse.json(
    bangunResponsPublik(jalur, state, semuaGrindingSelesai),
  );
}

export async function POST(
  permintaan: NextRequest,
  konteks: { params: Promise<{ kode: string }> },
) {
  const auth = await periksaOtorisasiPengguna();
  if (!auth.terotorisasi || !auth.pengguna.mahasiswaId) {
    return NextResponse.json(
      {
        galat: {
          kode: auth.terotorisasi ? "KHUSUS_MAHASISWA" : auth.kodeGalat,
          pesan: auth.terotorisasi
            ? "Silakan masuk memakai akun pelajar."
            : auth.pesan,
        },
      },
      { status: auth.terotorisasi ? 403 : auth.statusHttp },
    );
  }

  const { kode } = await konteks.params;
  const jalur = ambilJalurTopik(kode);
  if (!jalur) {
    return NextResponse.json(
      { galat: { kode: "TOPIK_TIDAK_DITEMUKAN", pesan: "Topik tidak ditemukan." } },
      { status: 404 },
    );
  }

  const badan = await permintaan.json();
  const aksi = String(badan?.aksi || "");

  const supabase = await createClient();
  const modulUji = `UJIAKHIR::${jalur.kode}`;

  const { data: lama } = await supabase
    .from("progres_pemanasan")
    .select("id, skor, lulus, percobaan, jawaban_terakhir")
    .eq("mahasiswa_id", auth.pengguna.mahasiswaId)
    .eq("modul_kode", modulUji)
    .maybeSingle();

  let state: StateUjiAkhirTersimpan = lama?.jawaban_terakhir
    ? {
        ...buatStateAwal(jalur.kode),
        ...(lama.jawaban_terakhir as unknown as StateUjiAkhirTersimpan),
      }
    : buatStateAwal(jalur.kode);

  const simpanState = async (
    skorBaru?: number,
    lulusBaru?: boolean,
    tambahPercobaan = false,
  ) => {
    const skorFinal =
      typeof skorBaru === "number"
        ? Math.max(Number(lama?.skor || 0), skorBaru)
        : Number(lama?.skor || 0);
    const lulusFinal = Boolean(lama?.lulus) || Boolean(lulusBaru);
    const percobaanFinal = (lama?.percobaan ?? 0) + (tambahPercobaan ? 1 : 0);

    const payload = {
      mahasiswa_id: auth.pengguna.mahasiswaId,
      modul_kode: modulUji,
      skor: skorFinal,
      lulus: lulusFinal,
      percobaan: Math.max(1, percobaanFinal),
      jawaban_terakhir: state,
      selesai_pada: lulusFinal ? new Date().toISOString() : null,
    };

    if (lama) {
      await supabase
        .from("progres_pemanasan")
        .update(payload)
        .eq("id", lama.id);
    } else {
      await supabase.from("progres_pemanasan").insert(payload);
    }
  };

  const ua = jalur.ujiAkhir;

  // 1. Reset / Ulang Uji Akhir
  if (aksi === "ulang_uji") {
    state = buatStateAwal(jalur.kode);
    await simpanState(undefined, undefined, true);
    return NextResponse.json({
      berhasil: true,
      data: bangunResponsPublik(jalur, state, true),
    });
  }

  // 2. Jawab Butir PG / Nomor Baris (Tahap 1, 2, 3, 5 evaluasi, 6a, 6d)
  if (aksi === "jawab_butir") {
    const butirId = String(badan?.butirId || "");
    const jawaban = badan?.jawaban;

    const petaSoalPg: Record<string, SoalGrindingOperasi> = {
      [ua.soalTahap1.id]: ua.soalTahap1,
      [ua.soalTahap2.id]: ua.soalTahap2,
      [ua.soalTahap3I1.id]: ua.soalTahap3I1,
      [ua.soalTahap3I2.id]: ua.soalTahap3I2,
      [ua.soalEvaluasiAlgoritma.id]: ua.soalEvaluasiAlgoritma,
      [ua.soalVariabelTipe.id]: ua.soalVariabelTipe,
      [ua.soalUjiProgramI8.id]: ua.soalUjiProgramI8,
    };

    let benar = false;
    let penjelasan = "";
    let indikator: KodeIndikator = "I1";

    if (petaSoalPg[butirId]) {
      const soal = petaSoalPg[butirId];
      indikator = soal.indikator;
      const opsi = soal.opsi.find((o) => o.id === String(jawaban));
      benar = Boolean(opsi?.benar);
      penjelasan =
        opsi?.alasan ||
        (benar ? "Jawabanmu tepat!" : "Belum tepat, coba periksa lagi konsepnya.");
    } else if (butirId === ua.soalCariErrorSintaksI9.id) {
      indikator = "I9";
      benar = Number(jawaban) === ua.soalCariErrorSintaksI9.barisKunci;
      penjelasan = benar
        ? ua.soalCariErrorSintaksI9.alasanKunci
        : "Bukan di baris itu. Cek tanda titik koma (;) dan penulisan sintaks Java baris demi baris.";
    } else if (butirId === ua.soalCariErrorLogikaI10.id) {
      indikator = "I10";
      benar = Number(jawaban) === ua.soalCariErrorLogikaI10.barisKunci;
      penjelasan = benar
        ? ua.soalCariErrorLogikaI10.alasanKunci
        : "Bukan baris itu. Telusuri lagi perubahan variabel dan syarat percabangannya.";
    } else {
      return NextResponse.json(
        { galat: { kode: "BUTIR_TIDAK_ADA", pesan: "Butir soal tidak dikenali." } },
        { status: 404 },
      );
    }

    const lamaButir = state.butir[butirId] || {
      selesai: false,
      percobaan: 0,
      skor: 0,
      indikator,
    };
    const percobaan = lamaButir.percobaan + 1;
    const skorButir = benar ? Math.max(0.25, 1 - 0.25 * (percobaan - 1)) : 0;

    state.butir[butirId] = {
      selesai: lamaButir.selesai || benar,
      percobaan,
      skor: lamaButir.selesai ? lamaButir.skor : skorButir,
      indikator,
      dipilih: jawaban,
    };

    if (benar) {
      catatBukti(state, `${jalur.kode}/${butirId}`, indikator, state.butir[butirId].skor);
    }

    await simpanState();

    const meta = KAMUS_INDIKATOR[indikator];
    return NextResponse.json({
      benar,
      penjelasan,
      indikatorLabel: `${meta.namaKomponen} · ${meta.namaAspek} · ${meta.teks}`,
      skorButir: Math.round(state.butir[butirId].skor * 100),
      state: bangunResponsPublik(jalur, state, true).state,
    });
  }

  // 3. Periksa Susun Urutan (Tahap 4 Identifikasi & Tahap 5 Pseudocode)
  if (aksi === "periksa_susun") {
    const tahap = Number(badan?.tahap || 4);
    const urutanUser: string[] = Array.isArray(badan?.urutan)
      ? badan.urutan.map(String)
      : [];

    const target =
      tahap === 4
        ? ua.langkahIdentifikasi.map((l) => l.id)
        : ua.blokPseudocode.map((b) => b.id);
    const distraktor =
      tahap === 4 ? ua.distraktorIdentifikasi : ua.distraktorPseudocode;

    const benar =
      urutanUser.length === target.length &&
      urutanUser.every((id: string, i: number) => id === target[i]);

    if (tahap === 4) {
      state.tahap4Percobaan += 1;
      if (benar) {
        state.tahap4Selesai = true;
        const skor = Math.max(0.25, 1 - 0.2 * (state.tahap4Percobaan - 1));
        catatBukti(state, `${jalur.kode}/SUSUN-T4`, "I3", skor);
      }
    } else {
      state.tahap5Percobaan += 1;
      if (benar) {
        state.tahap5Selesai = true;
        const skor = Math.max(0.25, 1 - 0.2 * (state.tahap5Percobaan - 1));
        catatBukti(state, `${jalur.kode}/SUSUN-T5`, "I3", skor);
      }
    }

    await simpanState();

    const kenaDistraktor = distraktor.find((d) => urutanUser.includes(d.id));
    let pesan = benar
      ? "Urutan langkah sudah tepat!"
      : "Urutan masih belum pas. Perhatikan alur prasyarat dari langkah awal hingga akhir.";
    if (!benar && kenaDistraktor) {
      pesan = `Kartu pengecoh ikut masuk: ${kenaDistraktor.alasan}`;
    } else if (!benar && urutanUser.length !== target.length) {
      pesan = `Jumlah langkah harus tepat ${target.length} kartu (tanpa memasukkan pengecoh).`;
    }

    return NextResponse.json({
      benar,
      pesan,
      state: bangunResponsPublik(jalur, state, true).state,
    });
  }

  // 4. Jalankan & Uji Kode Java (Tahap 6)
  if (aksi === "jalankan_kode") {
    const isian = (badan?.isian || {}) as Record<string, string>;
    const kodeEdit = typeof badan?.kode === "string" ? badan.kode : undefined;

    state.isianTerakhir = isian;
    const hasil = jalankanUjiJavaTopik(ua, isian, kodeEdit);

    if (hasil.status === "gagal_kompilasi") {
      state.tahap6GagalKompilasi += 1;
    } else if (!hasil.lulus) {
      state.tahap6GagalUji += 1;
    } else {
      state.tahap6LulusKode = true;
      const totalGagal = state.tahap6GagalKompilasi + state.tahap6GagalUji;
      const skorI7 = Math.max(0.4, 1 - 0.15 * totalGagal);
      catatBukti(state, `${jalur.kode}/KINERJA-I7`, "I7", skorI7);

      if (state.tahap6GagalKompilasi > 0) {
        const skorI9 = Math.max(0.4, 1 - 0.2 * (state.tahap6GagalKompilasi - 1));
        catatBukti(state, `${jalur.kode}/KINERJA-I9`, "I9", skorI9);
      }
      if (state.tahap6GagalUji > 0) {
        const skorI10 = Math.max(0.4, 1 - 0.2 * (state.tahap6GagalUji - 1));
        catatBukti(state, `${jalur.kode}/KINERJA-I10`, "I10", skorI10);
      }
    }

    await simpanState();

    return NextResponse.json({
      hasil,
      state: bangunResponsPublik(jalur, state, true).state,
    });
  }

  // 5. Lanjut Tahap (1 -> 2 -> ... -> 6) atau Selesaikan Uji Akhir
  if (aksi === "lanjut_tahap") {
    const dariTahap = Number(badan?.tahap || state.tahapanSekarang);

    // Validasi syarat selesai tiap tahap
    if (dariTahap === 1 && !state.butir[ua.soalTahap1.id]?.selesai) {
      return NextResponse.json(
        {
          galat: {
            kode: "BELUM_SELESAI",
            pesan: "Silakan jawab soal pemahaman studi kasus pada Tahap 1 hingga benar terlebih dahulu.",
          },
        },
        { status: 409 },
      );
    }
    if (dariTahap === 2 && !state.butir[ua.soalTahap2.id]?.selesai) {
      return NextResponse.json(
        {
          galat: {
            kode: "BELUM_SELESAI",
            pesan: "Silakan selesaikan soal pengamatan alur data pada Tahap 2 terlebih dahulu.",
          },
        },
        { status: 409 },
      );
    }
    if (
      dariTahap === 3 &&
      (!state.butir[ua.soalTahap3I1.id]?.selesai ||
        !state.butir[ua.soalTahap3I2.id]?.selesai)
    ) {
      return NextResponse.json(
        {
          galat: {
            kode: "BELUM_SELESAI",
            pesan: "Silakan selesaikan kedua soal analisis input dan output pada Tahap 3 terlebih dahulu.",
          },
        },
        { status: 409 },
      );
    }
    if (dariTahap === 4 && !state.tahap4Selesai) {
      return NextResponse.json(
        {
          galat: {
            kode: "BELUM_SELESAI",
            pesan: "Silakan susun urutan langkah solusi pada Tahap 4 hingga benar terlebih dahulu.",
          },
        },
        { status: 409 },
      );
    }
    if (
      dariTahap === 5 &&
      (!state.tahap5Selesai || !state.butir[ua.soalEvaluasiAlgoritma.id]?.selesai)
    ) {
      return NextResponse.json(
        {
          galat: {
            kode: "BELUM_SELESAI",
            pesan: "Silakan lengkapi susunan pseudocode dan soal pemeriksaan algoritma pada Tahap 5 terlebih dahulu.",
          },
        },
        { status: 409 },
      );
    }
    if (dariTahap === 6) {
      const cek6 =
        state.butir[ua.soalVariabelTipe.id]?.selesai &&
        state.tahap6LulusKode &&
        state.butir[ua.soalUjiProgramI8.id]?.selesai &&
        state.butir[ua.soalCariErrorSintaksI9.id]?.selesai &&
        state.butir[ua.soalCariErrorLogikaI10.id]?.selesai;

      if (!cek6) {
        return NextResponse.json(
          {
            galat: {
              kode: "BELUM_SELESAI",
              pesan:
                "Silakan selesaikan pemilihan variabel, jalankan kode Java hingga semua uji lulus, dan jawab ketiga soal pengujian program pada Tahap 6.",
            },
          },
          { status: 409 },
        );
      }

      const raporAkhir = hitungRaporDuaKomponen(state.buktiIndikator);
      const skorK1 = raporAkhir.komponen[0]?.skor ?? 100;
      const skorK2 = raporAkhir.komponen[1]?.skor ?? 100;
      const skorAkhir = Math.round((skorK1 + skorK2) / 2);

      state.selesaiPenuh = true;
      state.selesaiPada = new Date().toISOString();
      state.durasiDetik = Math.max(
        5,
        Math.round(
          (new Date(state.selesaiPada).getTime() -
            new Date(state.mulaiPada).getTime()) /
            1000,
        ),
      );
      state.skorK1 = skorK1;
      state.skorK2 = skorK2;
      state.skorAkhir = skorAkhir;

      await simpanState(skorAkhir, true, true);

      return NextResponse.json({
        selesaiPenuh: true,
        skorK1,
        skorK2,
        skorAkhir,
        state: bangunResponsPublik(jalur, state, true).state,
      });
    }

    state.tahapanSekarang = Math.min(6, Math.max(state.tahapanSekarang, dariTahap + 1));
    await simpanState();

    return NextResponse.json({
      tahapanSekarang: state.tahapanSekarang,
      state: bangunResponsPublik(jalur, state, true).state,
    });
  }

  return NextResponse.json(
    { galat: { kode: "AKSI_TIDAK_VALID", pesan: "Aksi tidak dikenali." } },
    { status: 400 },
  );
}
