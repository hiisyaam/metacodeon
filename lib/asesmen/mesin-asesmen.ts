/**
 * Mesin Asesmen Otomatis 10 Indikator Pemecahan Masalah Pemrograman
 * Mengacu Maryono et al. (2025) Tabel 1 (K1: I1-I5, K2: I6-I10) dan dokumen 11.
 * Bahasa umpan balik dibuat santai, jelas, dan membangun untuk pelajar umur 18 tahun.
 */

import type { KontenOperasiLengkap } from "@/lib/konten/katalog-operasi";
import type {
  HasilSimulasiOperasi,
  KeadaanSLL,
  KeadaanStackArray,
} from "@/lib/simulator/mesin-simulator";

export type KodeIndikator =
  | "I1"
  | "I2"
  | "I3"
  | "I4"
  | "I5"
  | "I6"
  | "I7"
  | "I8"
  | "I9"
  | "I10";

export interface MetadataIndikator {
  id: KodeIndikator;
  komponen: "K1" | "K2";
  namaKomponen: string;
  aspek: string;
  namaAspek: string;
  teks: string;
  pertanyaanPemandu: string;
}

export const KAMUS_INDIKATOR: Record<KodeIndikator, MetadataIndikator> = {
  I1: {
    id: "I1",
    komponen: "K1",
    namaKomponen: "Analisis & Algoritma",
    aspek: "A1.1",
    namaAspek: "Memahami masalah",
    teks: "Menentukan input dan output yang benar",
    pertanyaanPemandu:
      "Coba cek lagi: data apa yang masuk ke operasi ini, dan perubahan atau hasil apa yang harus keluar?",
  },
  I2: {
    id: "I2",
    komponen: "K1",
    namaKomponen: "Analisis & Algoritma",
    aspek: "A1.1",
    namaAspek: "Memahami masalah",
    teks: "Menentukan komponen input/output (tipe, batasan, kondisi)",
    pertanyaanPemandu:
      "Pikirkan kondisi batasnya: apa yang terjadi kalau datanya kosong atau cuma satu elemen?",
  },
  I3: {
    id: "I3",
    komponen: "K1",
    namaKomponen: "Analisis & Algoritma",
    aspek: "A1.2",
    namaAspek: "Merancang solusi algoritmik",
    teks: "Menentukan urutan algoritma yang tepat",
    pertanyaanPemandu:
      "Kondisi apa saja yang bisa muncul di input? Pastikan tiap kondisi sudah punya langkahnya secara urut.",
  },
  I4: {
    id: "I4",
    komponen: "K1",
    namaKomponen: "Analisis & Algoritma",
    aspek: "A1.3",
    namaAspek: "Mengevaluasi algoritma",
    teks: "Menelusuri (trace) perubahan pointer/data",
    pertanyaanPemandu:
      "Coba jalankan langkahnya pelan-pelan di kepala. Lihat ke mana tiap pointer menunjuk setelah satu baris jalan.",
  },
  I5: {
    id: "I5",
    komponen: "K1",
    namaKomponen: "Analisis & Algoritma",
    aspek: "A1.3",
    namaAspek: "Mengevaluasi algoritma",
    teks: "Mengevaluasi kebenaran atau efisiensi algoritma",
    pertanyaanPemandu:
      "Uji algoritmanya pakai kasus paling kecil (kosong atau 1 node). Apakah semua pointer tetap rapi?",
  },
  I6: {
    id: "I6",
    komponen: "K2",
    namaKomponen: "Implementasi & Debugging",
    aspek: "A2.1",
    namaAspek: "Menulis program",
    teks: "Menentukan variabel dan tipe data yang tepat",
    pertanyaanPemandu:
      "Cocokkan kebutuhan variabel dengan pseudocode-nya: apakah kamu butuh Node, Object, int, atau boolean?",
  },
  I7: {
    id: "I7",
    komponen: "K2",
    namaKomponen: "Implementasi & Debugging",
    aspek: "A2.1",
    namaAspek: "Menulis program",
    teks: "Menulis kode program Java sesuai algoritma",
    pertanyaanPemandu:
      "Bandingkan kode Java-mu baris demi baris dengan pseudocode di tahap sebelumnya.",
  },
  I8: {
    id: "I8",
    komponen: "K2",
    namaKomponen: "Implementasi & Debugging",
    aspek: "A2.2",
    namaAspek: "Menguji program",
    teks: "Menelusuri output dari potongan program",
    pertanyaanPemandu:
      "Ikuti nilai variabel setelah method dipanggil, lalu cocokkan dengan perintah System.out.println.",
  },
  I9: {
    id: "I9",
    komponen: "K2",
    namaKomponen: "Implementasi & Debugging",
    aspek: "A2.2",
    namaAspek: "Menguji program",
    teks: "Menemukan dan memperbaiki kesalahan sintaks",
    pertanyaanPemandu:
      "Periksa tanda titik koma (;), kurung kurawal {}, dan ejaan nama field (mis. next, data, head, tail).",
  },
  I10: {
    id: "I10",
    komponen: "K2",
    namaKomponen: "Implementasi & Debugging",
    aspek: "A2.2",
    namaAspek: "Menguji program",
    teks: "Menemukan dan memperbaiki kesalahan logika",
    pertanyaanPemandu:
      "Bandingkan hasil eksekusimu dengan keadaan yang diharapkan di kasus tepi (kosong / 1 node).",
  },
};

export interface ButirSnapshotRonde {
  butirRondeId: string;
  kode: string;
  tahapan: 1 | 2 | 3 | 4 | 5 | 6;
  subTahap?: "6a" | "6d";
  indikatorId: KodeIndikator;
  jenis:
    | "cek_konsep"
    | "jejak_frame"
    | "kelompok_io"
    | "prediksi_io"
    | "komponen_io"
    | "evaluasi_algoritma"
    | "variabel_tipe"
    | "jejak_output"
    | "cari_error_sintaks"
    | "cari_error_logika";
  bentukJawaban: "pg" | "pilihan_jamak" | "isian" | "kelompok_io" | "nomor_baris";
  soal: string;
  pseudocode?: string[];
  kodeBaris?: string[];
  opsi?: { id: string; teks: string; alasan?: string }[];
  kartuIO?: { id: string; teks: string; peranKunci: "input" | "output" }[];
  kunci: unknown;
  alasanKunci?: string;
  status: "belum" | "selesai";
  percobaan: number;
  skorTerakhir?: number;
}

export interface SnapshotRondeLengkap {
  operasiKode: string;
  varianKode: string;
  tagKasus: string;
  konteks: string;
  narasi: string;
  paramsTerpakai: Record<string, unknown>;
  simulasi: HasilSimulasiOperasi;
  tahap4: {
    slotTerkunci: Record<number, { kartuId: string; langkahId: string; teks: string; indent: number }>;
    bankAwal: { kartuId: string; langkahId: string; teks: string; adalahDistraktor: boolean }[];
    kunciUrutan: { langkahId: string; indent: number }[];
    petaKartuKeLangkah: Record<string, string>;
    nomorPosisi: boolean;
    selesai: boolean;
    percobaan: number;
  };
  tahap5: {
    slotTerkunci: Record<number, { kartuId: string; langkahId: string; teks: string; indent: number }>;
    bankAwal: { kartuId: string; langkahId: string; teks: string; adalahDistraktor: boolean }[];
    kunciUrutan: { langkahId: string; indent: number }[];
    petaKartuKeLangkah: Record<string, string>;
    denganIndentasi: boolean;
    selesai: boolean;
    percobaan: number;
  };
  tahap6: {
    lulusUjiKode: boolean;
    jumlahGagalKompilasi: number;
    jumlahGagalUji: number;
    pernahGagalKompilasi: boolean;
    pernahGagalUji: boolean;
    kodeTerakhir?: string;
  };
  butir: ButirSnapshotRonde[];
  percobaanPerTahap: Record<number, number>;
  skorPerButir: { indikatorId: KodeIndikator; skor: number; tahapan: number; kode: string }[];
}

function buatAcak(seed: number): () => number {
  let s = Math.abs(Math.floor(seed)) % 233280 || 17;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function acakArray<T>(daftar: T[], rng: () => number): T[] {
  const salinan = [...daftar];
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

export function hitungSkorButir(
  jumlahGagal: number,
  hintDibuka: number,
  solusiDibuka: boolean,
  jumlahOpsi?: number,
): number {
  if (solusiDibuka) return 0;
  const penaltiGagal = jumlahOpsi === 2 ? 0.5 : 0.25;
  const skor = 1 - penaltiGagal * jumlahGagal - 0.25 * hintDibuka;
  return Number(Math.max(0, Math.min(1, skor)).toFixed(3));
}

export function hitungSkorKinerjaKode(
  indikator: "I7" | "I9" | "I10",
  jumlahGagal: number,
  solusiDibuka: boolean,
): number {
  if (solusiDibuka) return 0;
  let skor = 1;
  if (indikator === "I7") {
    skor = 1 - 0.15 * jumlahGagal;
  } else if (indikator === "I9") {
    skor = 1 - 0.25 * Math.max(0, jumlahGagal - 1);
  } else {
    skor = 1 - 0.2 * Math.max(0, jumlahGagal - 1);
  }
  return Number(Math.max(0, Math.min(1, skor)).toFixed(3));
}

export function susunUmpanBalikIndikator(
  indikatorId: KodeIndikator,
  benar: boolean,
  penjelasan?: string,
  levelId = 0,
) {
  const meta = KAMUS_INDIKATOR[indikatorId];
  const tampilkanPenjelasan = benar || levelId <= 3;

  return {
    benar,
    komponen: `${meta.komponen} · ${meta.namaKomponen}`,
    aspek: `${meta.aspek} · ${meta.namaAspek}`,
    indikator: `${meta.id} · ${meta.teks}`,
    kalimat: benar
      ? `Pas! Kamu sudah tepat pada bagian ${meta.teks.toLowerCase()}.`
      : `Belum pas. Kesalahanmu ada di bagian ${meta.teks.toLowerCase()}.`,
    pertanyaanPemandu: benar ? undefined : meta.pertanyaanPemandu,
    penjelasan: tampilkanPenjelasan ? penjelasan : undefined,
  };
}

function bangunDataSusunTahap(
  daftarLangkah: KontenOperasiLengkap["identifikasi"]["langkah"],
  daftarDistraktor: KontenOperasiLengkap["identifikasi"]["distraktor"],
  konfig: KontenOperasiLengkap["identifikasi"]["perLevel"][number],
  rng: () => number,
  awalanId: string,
) {
  const slotTerkunci: Record<
    number,
    { kartuId: string; langkahId: string; teks: string; indent: number }
  > = {};
  const bankAwal: {
    kartuId: string;
    langkahId: string;
    teks: string;
    adalahDistraktor: boolean;
  }[] = [];
  const petaKartuKeLangkah: Record<string, string> = {};
  const kunciUrutan: { langkahId: string; indent: number }[] = [];

  const himpunanKosong = new Set(konfig.kosong || []);
  let nomorKartu = 1;

  daftarLangkah.forEach((langkah, indeks) => {
    const daftarRedaksi = Array.isArray(langkah.teks)
      ? langkah.teks
      : [langkah.teks];
    const teksDipakai =
      konfig.redaksi === "ringkas"
        ? langkah.teksRingkas
        : daftarRedaksi[Math.floor(rng() * daftarRedaksi.length)] ||
          daftarRedaksi[0];
    const indent = langkah.indent ?? 0;
    kunciUrutan.push({ langkahId: langkah.id, indent });

    const kartuId = `${awalanId}${nomorKartu++}`;
    petaKartuKeLangkah[kartuId] = langkah.id;

    const adalahSlotTerkunci =
      konfig.mode === "isi_slot"
        ? !himpunanKosong.has(langkah.id)
        : Boolean(konfig.strukturTersedia && langkah.struktur);

    if (adalahSlotTerkunci) {
      slotTerkunci[indeks] = {
        kartuId,
        langkahId: langkah.id,
        teks: teksDipakai,
        indent,
      };
    } else {
      bankAwal.push({
        kartuId,
        langkahId: langkah.id,
        teks: teksDipakai,
        adalahDistraktor: false,
      });
    }
  });

  const jumlahDist =
    konfig.jumlahDistraktor === "semua"
      ? daftarDistraktor.length
      : Math.min(konfig.jumlahDistraktor, daftarDistraktor.length);

  const distraktorTerpilih = acakArray(daftarDistraktor, rng).slice(0, jumlahDist);
  for (const dist of distraktorTerpilih) {
    const kartuId = `${awalanId}${nomorKartu++}`;
    petaKartuKeLangkah[kartuId] = dist.id;
    bankAwal.push({
      kartuId,
      langkahId: dist.id,
      teks: dist.teks,
      adalahDistraktor: true,
    });
  }

  return {
    slotTerkunci,
    bankAwal: acakArray(bankAwal, rng),
    kunciUrutan,
    petaKartuKeLangkah,
  };
}

export function bangkitkanSnapshotRonde(
  konten: KontenOperasiLengkap,
  levelId: number,
  varian: { kode: string; tagKasus: string; konteks: string; narasi: string },
  simulasi: HasilSimulasiOperasi,
  indikatorBelumTercakup: KodeIndikator[],
  seed: number,
): SnapshotRondeLengkap {
  const rng = buatAcak(seed);
  const butir: ButirSnapshotRonde[] = [];
  let nomorButir = 1;

  // 1. Tahap 1 - Cek Konsep (I2 / I5)
  const poolKonsep = konten.asesmen.cekKonsep;
  const pilihKonsep =
    poolKonsep.find((b) => indikatorBelumTercakup.includes(b.indikator)) ||
    poolKonsep[Math.floor(rng() * poolKonsep.length)];
  if (pilihKonsep) {
    const kunciOpsi = pilihKonsep.opsi?.find((o) => o.benar)?.id || "a";
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: pilihKonsep.kode,
      tahapan: 1,
      indikatorId: pilihKonsep.indikator,
      jenis: "cek_konsep",
      bentukJawaban: "pg",
      soal: pilihKonsep.soal,
      opsi: acakArray(
        (pilihKonsep.opsi || []).map((o) => ({
          id: o.id,
          teks: o.teks,
          alasan: o.alasan,
        })),
        rng,
      ),
      kunci: kunciOpsi,
      status: "belum",
      percobaan: 0,
    });
  }

  // 2. Tahap 2 - Jejak Frame (I4, otomatis dari simulator!)
  const frameAkhir = simulasi.frames[simulasi.frames.length - 1];
  if (simulasi.renderer === "singly-list") {
    const sAkhir = frameAkhir.state as KeadaanSLL;
    const headData = sAkhir.pointers.head
      ? String(sAkhir.nodes.find((n) => n.id === sAkhir.pointers.head)?.data ?? "null")
      : "null";
    const tailData = sAkhir.pointers.tail
      ? String(sAkhir.nodes.find((n) => n.id === sAkhir.pointers.tail)?.data ?? "null")
      : "null";
    const jawabanBenarTeks = `head -> ${headData}, tail -> ${tailData}, size = ${sAkhir.size}`;
    const pilihanSalah1 = `head -> ${tailData}, tail -> null, size = ${sAkhir.size + 1}`;
    const pilihanSalah2 = `head -> null, tail -> ${headData}, size = ${Math.max(0, sAkhir.size - 1)}`;

    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: `${konten.kode}/GEN-I4`,
      tahapan: 2,
      indikatorId: "I4",
      jenis: "jejak_frame",
      bentukJawaban: levelId >= 3 ? "isian" : "pg",
      soal:
        levelId >= 3
          ? `Setelah seluruh langkah animasi selesai, berapa nilai size akhir? (tulis angkanya saja)`
          : `Setelah seluruh langkah selesai pada kasus ini, ke mana pointer head, tail, dan berapa nilai size akhirnya?`,
      opsi:
        levelId >= 3
          ? undefined
          : acakArray(
              [
                { id: "a", teks: jawabanBenarTeks, alasan: "Cocok persis dengan kondisi akhir di visualisasi." },
                { id: "b", teks: pilihanSalah1, alasan: "Cek lagi langkah terakhir di animasi untuk posisi tail dan size." },
                { id: "c", teks: pilihanSalah2, alasan: "Perhatikan ke mana head dan tail menunjuk setelah operasi selesai." },
              ],
              rng,
            ),
      kunci: levelId >= 3 ? String(sAkhir.size) : "a",
      alasanKunci: `Keadaan akhirnya adalah ${jawabanBenarTeks}.`,
      status: "belum",
      percobaan: 0,
    });
  } else {
    const sAkhir = frameAkhir.state as KeadaanStackArray;
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: `${konten.kode}/GEN-I4`,
      tahapan: 2,
      indikatorId: "I4",
      jenis: "jejak_frame",
      bentukJawaban: levelId >= 3 ? "isian" : "pg",
      soal: "Setelah operasi stack pada animasi selesai dijalankan, berada di indeks berapa nilai `top` sekarang?",
      opsi:
        levelId >= 3
          ? undefined
          : acakArray(
              [
                { id: "a", teks: `top = ${sAkhir.top}`, alasan: "Tepat sesuai hasil jejak langkah." },
                { id: "b", teks: `top = ${sAkhir.top + 1}`, alasan: "Cek lagi apakah top naik, turun, atau tetap." },
                { id: "c", teks: `top = ${sAkhir.top - 1}`, alasan: "Perhatikan indeks elemen paling atas." },
              ],
              rng,
            ),
      kunci: levelId >= 3 ? String(sAkhir.top) : "a",
      alasanKunci: `Nilai akhir indeks top adalah ${sAkhir.top}.`,
      status: "belum",
      percobaan: 0,
    });
  }

  // 3. Tahap 3 - Studi Kasus: I1 (kelompok_io untuk L0-L1 / prediksi_io untuk L2+) + I2 (komponen_io)
  const elemenAwal = (simulasi.paramsTerpakai.elemenAwal as (string | number)[]) || [];
  const teksAwal = elemenAwal.length ? `[${elemenAwal.join(" -> ")}]` : "[] (kosong)";
  const teksAkhir =
    simulasi.renderer === "singly-list"
      ? (simulasi.keadaanAkhir as KeadaanSLL).nodes.length
        ? `[${(simulasi.keadaanAkhir as KeadaanSLL).nodes.map((n) => n.data).join(" -> ")}]`
        : "[] (kosong)"
      : `[${(simulasi.keadaanAkhir as KeadaanStackArray).data.filter((v) => v !== null).join(", ")}]`;

  if (levelId <= 1) {
    const kartuIO = acakArray(
      [
        { id: "io1", teks: `Keadaan awal: ${teksAwal}`, peranKunci: "input" as const },
        ...(simulasi.paramsTerpakai.nilaiBaru !== undefined
          ? [
              {
                id: "io2",
                teks: `Data baru masuk: ${String(simulasi.paramsTerpakai.nilaiBaru)}`,
                peranKunci: "input" as const,
              },
            ]
          : []),
        { id: "io3", teks: `Keadaan akhir: ${teksAkhir}`, peranKunci: "output" as const },
        ...(simulasi.nilaiKembali !== null
          ? [
              {
                id: "io4",
                teks: `Nilai kembali: ${String(simulasi.nilaiKembali)}`,
                peranKunci: "output" as const,
              },
            ]
          : []),
      ],
      rng,
    );

    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: `${konten.kode}/GEN-I1-KLP`,
      tahapan: 3,
      indikatorId: "I1",
      jenis: "kelompok_io",
      bentukJawaban: "kelompok_io",
      soal: "Kelompokkan kartu berikut: mana yang termasuk Input (kondisi awal/parameter) dan mana yang termasuk Output (hasil setelah operasi)?",
      kartuIO,
      kunci: {
        input: kartuIO.filter((k) => k.peranKunci === "input").map((k) => k.id),
        output: kartuIO.filter((k) => k.peranKunci === "output").map((k) => k.id),
      },
      alasanKunci: "Input adalah data sebelum operasi jalan; Output adalah keadaan atau nilai setelah operasi selesai.",
      status: "belum",
      percobaan: 0,
    });
  } else {
    const prediksiSalah1 =
      elemenAwal.length > 0 ? `[${[...elemenAwal].reverse().join(" -> ")}]` : "[null]";
    const prediksiSalah2 =
      elemenAwal.length > 1 ? `[${elemenAwal.slice(0, -1).join(" -> ")}]` : "[0]";

    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: `${konten.kode}/GEN-I1-PRD`,
      tahapan: 3,
      indikatorId: "I1",
      jenis: "prediksi_io",
      bentukJawaban: levelId >= 3 ? "isian" : "pg",
      soal:
        levelId >= 3
          ? `Prediksikan urutan isi akhir setelah operasi selesai! Tulis persis dalam format seperti ${teksAkhir.includes("kosong") ? "kosong" : "A, B"} (pisahkan koma, atau ketik kosong jika habis).`
          : `Jika operasi dijalankan pada data awal ${teksAwal}, bagaimana isi struktur data setelah operasi selesai?`,
      opsi:
        levelId >= 3
          ? undefined
          : acakArray(
              [
                { id: "a", teks: `${teksAkhir}${simulasi.nilaiKembali !== null ? ` (return: ${simulasi.nilaiKembali})` : ""}`, alasan: "Tepat sekali." },
                { id: "b", teks: prediksiSalah1, alasan: "Bukan urutan itu. Telusuri lagi efek operasi pada ujung list." },
                { id: "c", teks: prediksiSalah2, alasan: "Cek lagi elemen mana yang berubah atau terlepas." },
              ],
              rng,
            ),
      kunci:
        levelId >= 3
          ? simulasi.renderer === "singly-list"
            ? (simulasi.keadaanAkhir as KeadaanSLL).nodes.map((n) => String(n.data)).join(",") || "kosong"
            : (simulasi.keadaanAkhir as KeadaanStackArray).data.filter((v) => v !== null).join(",") || "kosong"
          : "a",
      alasanKunci: `Hasil akhirnya adalah ${teksAkhir}.`,
      status: "belum",
      percobaan: 0,
    });
  }

  const pilihKompIO =
    konten.asesmen.komponenIO[Math.floor(rng() * konten.asesmen.komponenIO.length)];
  if (pilihKompIO) {
    const kunciKomp = pilihKompIO.pilihanJamak
      ? (pilihKompIO.opsi || []).filter((o) => o.benar).map((o) => o.id)
      : (pilihKompIO.opsi || []).find((o) => o.benar)?.id || "a";

    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: pilihKompIO.kode,
      tahapan: 3,
      indikatorId: "I2",
      jenis: "komponen_io",
      bentukJawaban: pilihKompIO.pilihanJamak ? "pilihan_jamak" : "pg",
      soal: pilihKompIO.soal,
      opsi: acakArray(
        (pilihKompIO.opsi || []).map((o) => ({
          id: o.id,
          teks: o.teks,
          alasan: o.alasan,
        })),
        rng,
      ),
      kunci: kunciKomp,
      status: "belum",
      percobaan: 0,
    });
  }

  // 4. Tahap 5 - Mulai Level 2 tambah evaluasi_algoritma (I5)
  if (levelId >= 2 && konten.asesmen.evaluasiAlgoritma.length > 0) {
    const pilihEval =
      konten.asesmen.evaluasiAlgoritma[
        Math.floor(rng() * konten.asesmen.evaluasiAlgoritma.length)
      ];
    const kunciEval = (pilihEval.opsi || []).find((o) => o.benar)?.id || "a";
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: pilihEval.kode,
      tahapan: 5,
      indikatorId: "I5",
      jenis: "evaluasi_algoritma",
      bentukJawaban: "pg",
      soal: pilihEval.soal,
      pseudocode: pilihEval.pseudocode,
      opsi: (pilihEval.opsi || []).map((o) => ({
        id: o.id,
        teks: o.teks,
        alasan: o.alasan,
      })),
      kunci: kunciEval,
      alasanKunci: pilihEval.alasanKunci,
      status: "belum",
      percobaan: 0,
    });
  }

  // 5. Tahap 6a - Variabel & Tipe (I6)
  const pilihVar =
    konten.asesmen.variabelTipe[Math.floor(rng() * konten.asesmen.variabelTipe.length)];
  if (pilihVar) {
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: pilihVar.kode,
      tahapan: 6,
      subTahap: "6a",
      indikatorId: "I6",
      jenis: "variabel_tipe",
      bentukJawaban: "pg",
      soal: pilihVar.soal,
      opsi: acakArray(
        (pilihVar.opsi || []).map((o) => ({
          id: o.id,
          teks: o.teks,
          alasan: o.alasan,
        })),
        rng,
      ),
      kunci: (pilihVar.opsi || []).find((o) => o.benar)?.id || "a",
      status: "belum",
      percobaan: 0,
    });
  }

  // 6. Tahap 6d - Rotasi I8 (jejak_output) -> I9 (cari_error_sintaks) -> I10 (cari_error_logika)
  const kandidatRotasi: ("I8" | "I9" | "I10")[] = ["I8", "I9", "I10"];
  const pilihIndikator6d =
    kandidatRotasi.find((ind) => indikatorBelumTercakup.includes(ind)) ||
    kandidatRotasi[Math.floor(rng() * kandidatRotasi.length)];

  if (pilihIndikator6d === "I8") {
    const outBenar = simulasi.outputCetak || "(kosong)";
    const opsiSalah1 = outBenar === "true 0" ? "false 1" : "null 0";
    const opsiSalah2 = outBenar.split(" ").reverse().join(" ") || "0";
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: `${konten.kode}/GEN-I8`,
      tahapan: 6,
      subTahap: "6d",
      indikatorId: "I8",
      jenis: "jejak_output",
      bentukJawaban: levelId >= 3 ? "isian" : "pg",
      soal: `Kalau method ${konten.namaTampil} dijalankan pada data kasus ronde ini lalu hasil utamanya dicetak, output mana yang keluar?`,
      opsi:
        levelId >= 3
          ? undefined
          : acakArray(
              [
                { id: "a", teks: outBenar, alasan: "Cocok dengan hasil eksekusi program." },
                { id: "b", teks: opsiSalah1, alasan: "Cek lagi nilai balik dan keadaan akhirnya." },
                { id: "c", teks: opsiSalah2 === outBenar ? "error null" : opsiSalah2, alasan: "Urutan atau nilai yang tercetak belum sesuai." },
              ],
              rng,
            ),
      kunci: levelId >= 3 ? outBenar : "a",
      alasanKunci: `Output yang benar adalah "${outBenar}".`,
      status: "belum",
      percobaan: 0,
    });
  } else if (pilihIndikator6d === "I9" && konten.asesmen.mutasiSintaks.length > 0) {
    const mutasi =
      konten.asesmen.mutasiSintaks[Math.floor(rng() * konten.asesmen.mutasiSintaks.length)];
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: mutasi.kode,
      tahapan: 6,
      subTahap: "6d",
      indikatorId: "I9",
      jenis: "cari_error_sintaks",
      bentukJawaban: "nomor_baris",
      soal: mutasi.soal,
      kodeBaris: mutasi.kodeBaris,
      kunci: { baris: mutasi.barisKunci, perbaikan: mutasi.perbaikanKunci },
      alasanKunci: mutasi.alasanKunci,
      status: "belum",
      percobaan: 0,
    });
  } else if (konten.asesmen.mutasiLogika.length > 0) {
    const mutasi =
      konten.asesmen.mutasiLogika[Math.floor(rng() * konten.asesmen.mutasiLogika.length)];
    butir.push({
      butirRondeId: `b${nomorButir++}`,
      kode: mutasi.kode,
      tahapan: 6,
      subTahap: "6d",
      indikatorId: "I10",
      jenis: "cari_error_logika",
      bentukJawaban: "nomor_baris",
      soal: mutasi.soal,
      kodeBaris: mutasi.kodeBaris,
      kunci: { baris: mutasi.barisKunci, perbaikan: mutasi.perbaikanKunci },
      alasanKunci: mutasi.alasanKunci,
      status: "belum",
      percobaan: 0,
    });
  }

  // Bangun susun kartu tahap 4 & tahap 5
  const konfig4 = konten.identifikasi.perLevel[levelId] || konten.identifikasi.perLevel[0];
  const data4 = bangunDataSusunTahap(
    konten.identifikasi.langkah,
    konten.identifikasi.distraktor,
    konfig4,
    rng,
    "k4_",
  );

  const konfig5 = konten.pseudocode.perLevel[levelId] || konten.pseudocode.perLevel[0];
  const data5 = bangunDataSusunTahap(
    konten.pseudocode.blok,
    konten.pseudocode.distraktor,
    konfig5,
    rng,
    "k5_",
  );

  return {
    operasiKode: konten.kode,
    varianKode: varian.kode,
    tagKasus: varian.tagKasus,
    konteks: varian.konteks,
    narasi: varian.narasi,
    paramsTerpakai: simulasi.paramsTerpakai,
    simulasi,
    tahap4: {
      ...data4,
      nomorPosisi: konfig4.nomorPosisi ?? true,
      selesai: false,
      percobaan: 0,
    },
    tahap5: {
      ...data5,
      denganIndentasi: !(konfig5.indentasiTersedia ?? true),
      selesai: false,
      percobaan: 0,
    },
    tahap6: {
      lulusUjiKode: false,
      jumlahGagalKompilasi: 0,
      jumlahGagalUji: 0,
      pernahGagalKompilasi: false,
      pernahGagalUji: false,
    },
    butir,
    percobaanPerTahap: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
    skorPerButir: [],
  };
}

function normalisasiTeksIsian(nilai: string): string {
  return nilai
    .trim()
    .toLowerCase()
    .replace(/[\[\]"']/g, "")
    .replace(/\s*->\s*/g, ",")
    .replace(/\s*,\s*/g, ",")
    .replace(/\s+/g, " ");
}

export function periksaJawabanButirSnapshot(
  butir: ButirSnapshotRonde,
  jawabanPengguna: unknown,
  levelId: number,
): { benar: boolean; penjelasan?: string } {
  if (butir.bentukJawaban === "pg") {
    const dipilih = String(jawabanPengguna ?? "");
    const benar = dipilih === String(butir.kunci);
    const opsiDipilih = butir.opsi?.find((o) => o.id === dipilih);
    return {
      benar,
      penjelasan: benar
        ? butir.alasanKunci || opsiDipilih?.alasan
        : opsiDipilih?.alasan || butir.alasanKunci,
    };
  }

  if (butir.bentukJawaban === "pilihan_jamak") {
    const dipilih = Array.isArray(jawabanPengguna)
      ? [...jawabanPengguna].map(String).sort()
      : [];
    const kunci = Array.isArray(butir.kunci)
      ? [...butir.kunci].map(String).sort()
      : [];
    const benar =
      dipilih.length === kunci.length &&
      dipilih.every((v, idx) => v === kunci[idx]);
    return {
      benar,
      penjelasan: benar
        ? "Semua opsi yang tepat berhasil kamu pilih."
        : "Masih ada opsi yang kurang atau kelebihan. Cek lagi tiap syarat kondisinya.",
    };
  }

  if (butir.bentukJawaban === "kelompok_io") {
    const jwb = (jawabanPengguna || {}) as { input?: string[]; output?: string[] };
    const kunci = (butir.kunci || {}) as { input?: string[]; output?: string[] };
    const inUser = [...(jwb.input || [])].sort();
    const outUser = [...(jwb.output || [])].sort();
    const inKunci = [...(kunci.input || [])].sort();
    const outKunci = [...(kunci.output || [])].sort();

    const benar =
      JSON.stringify(inUser) === JSON.stringify(inKunci) &&
      JSON.stringify(outUser) === JSON.stringify(outKunci);
    return {
      benar,
      penjelasan: butir.alasanKunci,
    };
  }

  if (butir.bentukJawaban === "isian") {
    const teksUser = normalisasiTeksIsian(String(jawabanPengguna ?? ""));
    const teksKunci = normalisasiTeksIsian(String(butir.kunci ?? ""));
    const benar = teksUser === teksKunci;
    return {
      benar,
      penjelasan: benar ? butir.alasanKunci : `Coba cek lagi nilai akhirnya.${levelId <= 3 && butir.alasanKunci ? ` (${butir.alasanKunci})` : ""}`,
    };
  }

  if (butir.bentukJawaban === "nomor_baris") {
    const jwb = (jawabanPengguna || {}) as { baris?: number; perbaikan?: string };
    const kunci = (butir.kunci || {}) as { baris: number; perbaikan?: string };
    const barisBenar = Number(jwb.baris) === Number(kunci.baris);
    if (!barisBenar) {
      return {
        benar: false,
        penjelasan: "Bukan di baris itu. Baca lagi kode baris demi baris dan lihat perubahan variabelnya.",
      };
    }
    return {
      benar: true,
      penjelasan: butir.alasanKunci,
    };
  }

  return { benar: false };
}

export interface BuktiRiwayatSkor {
  indikator_id: string | null;
  skor: number | string | null;
  dibuat_pada?: string;
}

export interface HasilRaporKomponen {
  komponen: {
    id: "K1" | "K2";
    nama: string;
    skor: number | null;
    aspek: {
      id: string;
      nama: string;
      skor: number | null;
      indikator: {
        id: KodeIndikator;
        teks: string;
        skor: number | null;
        jumlahBukti: number;
      }[];
    }[];
  }[];
  catatan: string;
  indikatorTercakup: KodeIndikator[];
}

export function hitungRaporDuaKomponen(
  daftarBukti: BuktiRiwayatSkor[],
): HasilRaporKomponen {
  // Kumpulkan 10 bukti terbaru per indikator (11 §6)
  const petaBukti = new Map<KodeIndikator, number[]>();
  const semuaKode: KodeIndikator[] = [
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
  semuaKode.forEach((k) => petaBukti.set(k, []));

  for (const item of daftarBukti) {
    const ind = item.indikator_id as KodeIndikator | null;
    if (!ind || !petaBukti.has(ind) || item.skor === null || item.skor === undefined) {
      continue;
    }
    const daftar = petaBukti.get(ind)!;
    if (daftar.length < 10) {
      daftar.push(Number(item.skor));
    }
  }

  const hitungRataPersen = (daftar: number[]): number | null => {
    if (!daftar.length) return null;
    const rata = daftar.reduce((a, b) => a + b, 0) / daftar.length;
    return Math.round(rata * 100);
  };

  const bangunKomponen = (
    idKomp: "K1" | "K2",
    namaKomp: string,
    daftarAspek: { id: string; nama: string; indikator: KodeIndikator[] }[],
  ) => {
    const aspekHasil = daftarAspek.map((a) => {
      const indikatorHasil = a.indikator.map((indId) => {
        const bukti = petaBukti.get(indId) || [];
        return {
          id: indId,
          teks: KAMUS_INDIKATOR[indId].teks,
          skor: hitungRataPersen(bukti),
          jumlahBukti: bukti.length,
        };
      });
      const skorValid = indikatorHasil
        .map((x) => x.skor)
        .filter((s): s is number => s !== null);
      return {
        id: a.id,
        nama: a.nama,
        skor: skorValid.length
          ? Math.round(skorValid.reduce((x, y) => x + y, 0) / skorValid.length)
          : null,
        indikator: indikatorHasil,
      };
    });

    const semuaIndikatorKomp = aspekHasil
      .flatMap((a) => a.indikator)
      .map((i) => i.skor)
      .filter((s): s is number => s !== null);

    return {
      id: idKomp,
      nama: namaKomp,
      skor: semuaIndikatorKomp.length
        ? Math.round(
            semuaIndikatorKomp.reduce((x, y) => x + y, 0) /
              semuaIndikatorKomp.length,
          )
        : null,
      aspek: aspekHasil,
    };
  };

  const k1 = bangunKomponen("K1", "Analisis & Algoritma", [
    { id: "A1.1", nama: "Memahami masalah", indikator: ["I1", "I2"] },
    { id: "A1.2", nama: "Merancang solusi algoritmik", indikator: ["I3"] },
    { id: "A1.3", nama: "Mengevaluasi algoritma", indikator: ["I4", "I5"] },
  ]);

  const k2 = bangunKomponen("K2", "Implementasi & Debugging", [
    { id: "A2.1", nama: "Menulis program", indikator: ["I6", "I7"] },
    { id: "A2.2", nama: "Menguji & memperbaiki kode", indikator: ["I8", "I9", "I10"] },
  ]);

  const indikatorTercakup = semuaKode.filter(
    (k) => (petaBukti.get(k)?.length ?? 0) > 0,
  );

  // Cari indikator terendah untuk saran yang spesifik
  const skorTerisi = semuaKode
    .map((id) => ({ id, skor: hitungRataPersen(petaBukti.get(id) || []) }))
    .filter((x): x is { id: KodeIndikator; skor: number } => x.skor !== null)
    .sort((a, b) => a.skor - b.skor);

  let catatan =
    "Belum ada data latihan yang cukup. Mulai satu ronde dulu supaya peta kemampuanmu muncul di sini.";
  if (k1.skor !== null || k2.skor !== null) {
    const terendahPerluLatih = skorTerisi.find((x) => x.skor < 80);
    const belumDinilai = semuaKode.find((id) => (petaBukti.get(id)?.length ?? 0) === 0);
    const targetFokus = terendahPerluLatih?.id ?? belumDinilai;
    const fokusTeks = targetFokus
      ? ` Fokus latihan berikutnya: ${targetFokus} (${KAMUS_INDIKATOR[targetFokus].teks}).`
      : " Semua 10 indikator sudah kamu kuasai dengan sangat baik!";

    if ((k1.skor ?? 100) < 60) {
      catatan = `Logika dasar dan analisis masalahmu masih perlu diperkuat dulu sebelum ngebut ke kode.${fokusTeks}`;
    } else if ((k2.skor ?? 100) < 60) {
      catatan = `Logika algoritmamu sudah masuk, tinggal kuatkan bagian menulis kode Java dan debugging.${fokusTeks}`;
    } else {
      catatan = `Analisis algoritma dan implementasi kode kamu sudah seimbang. Pertahankan ritme latihanmu!${fokusTeks}`;
    }
  }

  return {
    komponen: [k1, k2],
    catatan,
    indikatorTercakup,
  };
}
