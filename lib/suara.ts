/**
 * Efek suara ringan berbasis Web Audio API (tanpa file audio eksternal).
 * Sesuai rancangan skripsi Bab 4: efek suara singkat saat perpindahan posisi node & umpan balik.
 * Dapat dimatikan kapan saja oleh pengguna.
 */

let konteksAudio: AudioContext | null = null;

function ambilKonteksAudio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!konteksAudio) {
    const KelasAudio =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!KelasAudio) return null;
    konteksAudio = new KelasAudio();
  }
  if (konteksAudio.state === "suspended") {
    void konteksAudio.resume();
  }
  return konteksAudio;
}

export function putarSuaraLangkah(suaraAktif: boolean): void {
  if (!suaraAktif) return;
  const ctx = ambilKonteksAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch {
    // Abaikan jika browser memblokir autoplay audio
  }
}

export function putarSuaraBenar(suaraAktif: boolean): void {
  if (!suaraAktif) return;
  const ctx = ambilKonteksAudio();
  if (!ctx) return;
  try {
    const sekarang = ctx.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, sekarang + i * 0.08);
      gain.gain.setValueAtTime(0.06, sekarang + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, sekarang + i * 0.08 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(sekarang + i * 0.08);
      osc.stop(sekarang + i * 0.08 + 0.15);
    });
  } catch {
    // Abaikan
  }
}

export function putarSuaraSalah(suaraAktif: boolean): void {
  if (!suaraAktif) return;
  const ctx = ambilKonteksAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(175, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.17);
  } catch {
    // Abaikan
  }
}
