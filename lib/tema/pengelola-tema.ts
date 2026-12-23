/**
 * Pengelola Tema Tangram untuk Metacodeon
 * Mendukung mode terang/gelap, 5 skema warna (green, cocoa, navy, plum, calm),
 * kepadatan (nyaman/ringkas), dan mode sidebar (penuh/rail).
 */

export type ModeTema = "light" | "dark";
export type SkemaWarna = "green" | "cocoa" | "navy" | "plum" | "calm";
export type KepadatanTampilan = "comfortable" | "compact";
export type ModeBilahSamping = "expanded" | "rail";

export interface PengaturanTema {
  tema: ModeTema;
  skema: SkemaWarna;
  kepadatan: KepadatanTampilan;
  bilahSamping: ModeBilahSamping;
}

export const DAFTAR_SKEMA_WARNA: {
  id: SkemaWarna;
  label: string;
  kanvas: string;
  aksen: string;
}[] = [
  { id: "green", label: "Hijau Hutan", kanvas: "#0e4a3a", aksen: "#f6d75e" },
  { id: "cocoa", label: "Kakao Hangat", kanvas: "#4a2e22", aksen: "#fec759" },
  { id: "navy", label: "Biru Kelasi", kanvas: "#17305a", aksen: "#ffd054" },
  { id: "plum", label: "Ungu Plum", kanvas: "#4a2350", aksen: "#ffca7b" },
  { id: "calm", label: "Tenang Gading", kanvas: "#e9e3d5", aksen: "#f6d75e" },
];

export const PENGATURAN_BAWAAN: PengaturanTema = {
  tema: "light",
  skema: "green",
  kepadatan: "comfortable",
  bilahSamping: "expanded",
};

export function bacaPengaturanTema(): PengaturanTema {
  if (typeof window === "undefined") return PENGATURAN_BAWAAN;
  try {
    const tema = (window.localStorage.getItem("tg:theme") as ModeTema) || "light";
    const skema = (window.localStorage.getItem("tg:scheme") as SkemaWarna) || "green";
    const kepadatan =
      (window.localStorage.getItem("tg:density") as KepadatanTampilan) ||
      "comfortable";
    const bilahSamping =
      (window.localStorage.getItem("tg:island") as ModeBilahSamping) || "expanded";
    return { tema, skema, kepadatan, bilahSamping };
  } catch {
    return PENGATURAN_BAWAAN;
  }
}

export function terapkanPengaturanTema(pengaturan: PengaturanTema): void {
  if (typeof document === "undefined") return;
  const akar = document.documentElement;

  if (pengaturan.tema === "dark") {
    akar.setAttribute("data-tg-theme", "dark");
  } else {
    akar.removeAttribute("data-tg-theme");
  }

  if (pengaturan.skema && pengaturan.skema !== "green") {
    akar.setAttribute("data-tg-scheme", pengaturan.skema);
  } else {
    akar.setAttribute("data-tg-scheme", "green");
  }

  if (pengaturan.kepadatan === "compact") {
    akar.setAttribute("data-tg-density", "compact");
  } else {
    akar.removeAttribute("data-tg-density");
  }

  if (pengaturan.bilahSamping === "rail") {
    akar.setAttribute("data-tg-island", "rail");
  } else {
    akar.removeAttribute("data-tg-island");
  }

  try {
    window.localStorage.setItem("tg:theme", pengaturan.tema);
    window.localStorage.setItem("tg:scheme", pengaturan.skema);
    window.localStorage.setItem("tg:density", pengaturan.kepadatan);
    window.localStorage.setItem("tg:island", pengaturan.bilahSamping);
  } catch {
    // Abaikan jika penyimpanan lokal diblokir browser
  }
}
