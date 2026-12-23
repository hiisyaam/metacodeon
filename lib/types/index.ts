// Tipe data umum untuk aplikasi MetaCodeon
// Sesuai dengan 04-arsitektur-dan-stack.md

export type StatusRonde = 'berjalan' | 'bersih' | 'dibantu' | 'ditinggalkan';
export type StatusUnit = 'terkunci' | 'terbuka' | 'berjalan' | 'dikuasai';
export type Indikator = 'I1' | 'I2' | 'I3' | 'I4' | 'I5' | 'I6' | 'I7' | 'I8' | 'I9' | 'I10';
export type Komponen = 'K1' | 'K2';
export type Aspek = 'A1.1' | 'A1.2' | 'A1.3' | 'A2.1' | 'A2.2';

// Tipe untuk Simulator
export interface Frame<TState = any> {
  langkahId: string;
  state: TState;
  sorotan?: string[];
  narasi?: {
    lengkap: string;
    singkat: string;
  };
}

export interface Simulator<TParams = any, TState = any> {
  operasiId: string;
  renderer: string;
  bangkitkanParams(tag: string, seed: number): TParams;
  keadaanAwal(params: TParams): TState;
  jalankan(params: TParams): {
    frames: Frame<TState>[];
    keadaanAkhir: TState;
    nilaiKembali?: any;
  };
}

// Tipe untuk varian
export interface VarianRingkas {
  id: string;
  tagKasus: string;
  parametrik: boolean;
}

// Tipe untuk grinding engine
export interface InputPilihVarian {
  pool: VarianRingkas[];
  riwayatVarianTerakhir: string[];
  kasusWajibBelumTerpenuhi: string[];
  tagRondeGagalTerakhir?: string;
  rng: () => number;
}

export interface HasilPilihVarian {
  varianId: string;
  seed: number;
}

export interface AturanLevel {
  penguasaan: {
    min_ronde_bersih: number;
    streak_minimal: number;
    kasus_wajib: string;
    batas_percobaan_bersih: Record<number, number>;
    maks_hint_bersih: number;
  };
  tampilan: {
    konsep: string;
    visualisasi: string;
    studi_kasus: string;
    hint_tersedia: number;
    solusi_tersedia: boolean;
    visibilitas_uji: string;
  };
  asesmen: {
    ambang_ronde: number;
    ambang_unit: number;
    jumlah_opsi_pg: number;
    penjelasan_opsi: string;
    bentuk_jejak: string;
  };
}

export interface InputTentukanStatusRonde {
  percobaan: { tahapan: number; jumlahGagal: number }[];
  hintDibuka: number;
  solusiDibuka: boolean;
  skorRondeK1: number;
  skorRondeK2: number;
  aturan: AturanLevel;
}

export interface ProgresUnit {
  mahasiswaId: string;
  operasiId: string;
  levelId: number;
  status: StatusUnit;
  rondeSelesai: number;
  rondeBersih: number;
  streak: number;
  kasusTerpenuhi: string[];
}

export interface HasilRonde {
  status: StatusRonde;
  tagKasus: string;
  skorK1: number;
  skorK2: number;
  indikatorTercakup: Set<Indikator>;
}

// Tipe untuk asesmen
export interface BuktiSkor {
  indikatorId: Indikator;
  skor: number;
  dibuatPada: Date;
}

export interface Rapor {
  cakupan: {
    jenis: 'semua' | 'kelompok' | 'topik' | 'operasi';
    kode?: string;
  };
  komponen: {
    id: Komponen;
    nama: string;
    skor: number | null;
    aspek: {
      id: Aspek;
      skor: number | null;
      indikator: {
        id: Indikator;
        skor: number | null;
        jumlahBukti: number;
      }[];
    }[];
  }[];
  catatan: string;
}

// Tipe untuk Code Runner
export interface InputCodeRunner {
  files: { name: string; content: string }[];
  mainClass: string;
  timeLimitMs: number;
  memoryLimitMb: number;
}

export interface OutputCodeRunner {
  status: 'ok' | 'compile_error' | 'runtime_error' | 'timeout' | 'memory_limit' | 'internal_error';
  compileOutput?: string;
  stdout: string;
  stderr: string;
  timeMs?: number;
}

export interface CodeRunner {
  run(req: InputCodeRunner): Promise<OutputCodeRunner>;
}

// Tipe untuk hasil uji
export interface HasilUji {
  nama: string;
  status: 'lulus' | 'gagal' | 'exception';
  tersembunyi?: boolean;
  beda?: {
    field: string;
    diharapkan: any;
    hasil: any;
  }[];
  keadaanDiharapkan?: any;
  keadaanHasil?: any;
  pesanPolaSalah?: string;
}

export interface HasilEksekusi {
  status: string;
  lulus: boolean;
  galatKompilasi?: { baris: number; kolom?: number; pesan: string }[];
  uji: HasilUji[];
  outputProgram: string;
  waktuMs?: number;
  indikatorGagal?: Indikator[];
}
