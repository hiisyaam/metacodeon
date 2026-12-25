/**
 * Kamus istilah ramah pelajar (POV mahasiswa) agar bebas dari kode internal
 * (I0..I10, A1.1, TP-SLL, L0..L5 mentah, istilah tidak umum seperti "ronde bersih").
 */

export interface InfoLevelMahasiswa {
  nomor: number;
  label: string;
  julukan: string;
  ringkasKolom: string;
  konteksAwam: string;
  ringkasan: string;
  detailBantuan: {
    aspek: string;
    uraian: string;
  }[];
}

export const DAFTAR_LEVEL_MAHASISWA: Record<number, InfoLevelMahasiswa> = {
  0: {
    nomor: 0,
    label: "Level 0",
    julukan: "Panduan Penuh",
    ringkasKolom: "Panduan",
    konteksAwam: "Untuk pemula yang baru mengenal operasi ini",
    ringkasan:
      "Setiap langkah disertai bantuan lengkap agar kamu cepat menangkap alur dasarnya.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Animasi berjalan otomatis dilengkapi penjelasan pada tiap langkah.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Struktur kelas Java sudah utuh, kamu cukup melengkapi 1 hingga 2 bagian.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Tersedia 3 tingkat petunjuk bertahap dan tombol lihat solusi.",
      },
    ],
  },
  1: {
    nomor: 1,
    label: "Level 1",
    julukan: "Latihan Terbimbing",
    ringkasKolom: "Terbimbing",
    konteksAwam: "Mulai melatih pola dengan bantuan lebih ringkas",
    ringkasan:
      "Ringkasan konsep lebih singkat dan bagian kode yang harus dilengkapi mulai bertambah.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Animasi otomatis dengan catatan singkat per perpindahan pointer.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Kerangka kode tersedia, kamu melengkapi beberapa bagian kunci.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Maksimal 2 petunjuk untuk status tuntas mandiri, solusi masih tersedia.",
      },
    ],
  },
  2: {
    nomor: 2,
    label: "Level 2",
    julukan: "Latihan Bertahap",
    ringkasKolom: "Bertahap",
    konteksAwam: "Mulai mengenali kasus khusus seperti data kosong",
    ringkasan:
      "Visualisasi dikendalikan manual dan kamu mulai menghadapi skenario kondisi tepi.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Kontrol langkah manual supaya kamu bisa mengamati alur sesuai ritmemu.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Editor kode terbuka dengan sebagian kerangka operasi.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Tersedia hingga 2 petunjuk dan tombol solusi bila dibutuhkan.",
      },
    ],
  },
  3: {
    nomor: 3,
    label: "Level 3",
    julukan: "Mandiri Sebagian",
    ringkasKolom: "Semi-Mandiri",
    konteksAwam: "Menebak hasil sendiri dan menulis blok kode utama",
    ringkasan:
      "Solusi tidak lagi ditampilkan dan kamu diuji pada seluruh skenario kondisi tepi.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Hanya menampilkan kondisi awal dan hasil akhir sebagai pembanding.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Menulis logika utama method langsung di editor kode Java.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Hingga 2 petunjuk tersedia tanpa tombol lihat solusi.",
      },
    ],
  },
  4: {
    nomor: 4,
    label: "Level 4",
    julukan: "Menulis Kode Utuh",
    ringkasKolom: "Kode Utuh",
    konteksAwam: "Menyusun seluruh isi method dengan bantuan minimal",
    ringkasan:
      "Hanya definisi singkat yang tampil di awal. Kamu menulis isi method secara utuh.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Hanya menampilkan data awal agar kamu membayangkan prosesnya sendiri.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Menulis seluruh isi method Java dari badan fungsi kosong.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Tersedia 1 petunjuk darurat tanpa tombol lihat solusi.",
      },
    ],
  },
  5: {
    nomor: 5,
    label: "Level 5",
    julukan: "Tantangan Mandiri",
    ringkasKolom: "Mandiri",
    konteksAwam: "Uji penguasaan penuh tanpa petunjuk maupun solusi",
    ringkasan:
      "Mode tantangan akhir tanpa petunjuk untuk memastikan kamu benar-benar menguasai operasi ini.",
    detailBantuan: [
      {
        aspek: "Visualisasi",
        uraian: "Hanya menampilkan kondisi awal untuk analisis mandiri.",
      },
      {
        aspek: "Latihan Kode",
        uraian: "Menulis method lengkap beserta seluruh penanganan kasus tepi.",
      },
      {
        aspek: "Bantuan Belajar",
        uraian: "Tanpa petunjuk dan tanpa solusi, catatan konsep tetap bisa dibuka jika lupa.",
      },
    ],
  },
};

export function ambilInfoLevel(nomor: number): InfoLevelMahasiswa {
  return DAFTAR_LEVEL_MAHASISWA[nomor] ?? DAFTAR_LEVEL_MAHASISWA[0];
}

export function formatLabelLevel(nomor: number): string {
  const info = ambilInfoLevel(nomor);
  return `${info.label} · ${info.julukan}`;
}

export function labelStatusLevel(
  status: "terkunci" | "terbuka" | "berjalan" | "dikuasai" | string,
): string {
  if (status === "dikuasai") return "Selesai Dikuasai";
  if (status === "berjalan") return "Sedang Dilatih";
  if (status === "terbuka") return "Siap Dimulai";
  if (status === "terkunci") return "Terkunci";
  return status;
}

export function labelStatusSesi(status: string): string {
  if (status === "bersih") return "Tuntas Mandiri";
  if (status === "dibantu") return "Dengan Bantuan";
  if (status === "berjalan") return "Sedang Berjalan";
  if (status === "ditinggalkan") return "Belum Selesai";
  return status;
}

const PETA_TAG_KASUS: Record<string, string> = {
  normal: "Data Normal",
  kosong: "Data Kosong",
  satu_elemen: "Satu Elemen",
  satu_node: "Satu Elemen",
  penuh: "Kapasitas Penuh",
  banyak_elemen: "Banyak Elemen",
  duplikat: "Data Duplikat",
  tidak_ditemukan: "Data Tidak Ada",
  awal: "Posisi Awal",
  akhir: "Posisi Akhir",
  tengah: "Posisi Tengah",
};

export function labelTagKasus(tag: string): string {
  const kunci = tag.trim().toLowerCase();
  if (PETA_TAG_KASUS[kunci]) return PETA_TAG_KASUS[kunci];
  return tag
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
