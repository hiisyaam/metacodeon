import { type DeskripsiTingkat } from '@/data/dataMatriksTopik';

import { klienSupabase } from './klien';
import { type Tables } from './tipeDatabase';

export type BarisKelompokMateri = Tables<'kelompok_materi'>;
export type BarisTopik = Tables<'topik'>;
export type BarisOperasi = Tables<'operasi'>;
export type BarisLevelKesulitan = Tables<'level_kesulitan'>;
export type BarisStudiKasus = Tables<'studi_kasus'>;
export type BarisMateriKonsep = Tables<'materi_konsep'>;

export interface DataKurikulumSupabase {
  kelompokMateri: BarisKelompokMateri[];
  topik: BarisTopik[];
  operasi: BarisOperasi[];
  levelKesulitan: DeskripsiTingkat[];
}

interface AturanLevelJson {
  konsep?: string;
  visualisasi?: string;
  studiKasus?: string;
  identifikasi?: string;
  pseudocode?: string;
  kodeJava?: string;
  petunjuk?: string;
  visibilitasUji?: string;
  targetSesiMandiri?: number;
  targetBeruntun?: number;
  batasPetunjukMandiri?: string;
}

function petakanLevelKesulitan(baris: BarisLevelKesulitan): DeskripsiTingkat {
  const aturan =
    typeof baris.aturan === 'object' && baris.aturan !== null && !Array.isArray(baris.aturan)
      ? (baris.aturan as AturanLevelJson)
      : {};

  return {
    tingkat: baris.id,
    kode: baris.kode,
    julukan: baris.julukan,
    ringkasan: baris.deskripsi,
    konsep: aturan.konsep ?? '',
    visualisasi: aturan.visualisasi ?? '',
    studiKasus: aturan.studiKasus ?? '',
    identifikasi: aturan.identifikasi ?? '',
    pseudocode: aturan.pseudocode ?? '',
    kodeJava: aturan.kodeJava ?? '',
    petunjuk: aturan.petunjuk ?? '',
    visibilitasUji: aturan.visibilitasUji ?? '',
    targetSesiMandiri: aturan.targetSesiMandiri ?? 3,
    targetBeruntun: aturan.targetBeruntun ?? 3,
    batasPetunjukMandiri: aturan.batasPetunjukMandiri ?? 'Tanpa petunjuk',
  };
}

let cacheKurikulum: Promise<DataKurikulumSupabase | null> | null = null;

/**
 * Memuat katalog kelompok materi, topik, operasi, dan 6 level kesulitan dari Supabase.
 * Mengembalikan null bila koneksi belum dikonfigurasi atau gagal agar UI tetap punya cadangan lokal.
 */
export function muatKurikulumSupabase(): Promise<DataKurikulumSupabase | null> {
  if (!klienSupabase) {
    return Promise.resolve(null);
  }
  if (cacheKurikulum) {
    return cacheKurikulum;
  }

  cacheKurikulum = (async (): Promise<DataKurikulumSupabase | null> => {
    const [resKelompok, resTopik, resOperasi, resLevel] = await Promise.all([
      klienSupabase.from('kelompok_materi').select('*').order('urutan', { ascending: true }),
      klienSupabase.from('topik').select('*').order('urutan', { ascending: true }),
      klienSupabase.from('operasi').select('*').order('urutan', { ascending: true }),
      klienSupabase.from('level_kesulitan').select('*').order('id', { ascending: true }),
    ]);

    if (resKelompok.error ?? resTopik.error ?? resOperasi.error ?? resLevel.error) {
      cacheKurikulum = null;
      return null;
    }

    return {
      kelompokMateri: resKelompok.data,
      topik: resTopik.data,
      operasi: resOperasi.data,
      levelKesulitan: resLevel.data.map(petakanLevelKesulitan),
    };
  })();

  return cacheKurikulum;
}

export interface DetailLatihanOperasiSupabase {
  operasi: BarisOperasi;
  konsep: BarisMateriKonsep | null;
  studiKasus: BarisStudiKasus[];
}

export async function muatLatihanOperasiSupabase(
  kodeOperasi: string,
): Promise<DetailLatihanOperasiSupabase | null> {
  if (!klienSupabase) return null;

  const { data: operasi, error: errOp } = await klienSupabase
    .from('operasi')
    .select('*')
    .eq('kode', kodeOperasi)
    .maybeSingle();

  if (errOp || !operasi) return null;

  const [resKonsep, resKasus] = await Promise.all([
    klienSupabase.from('materi_konsep').select('*').eq('operasi_id', operasi.id).maybeSingle(),
    klienSupabase
      .from('studi_kasus')
      .select('*')
      .eq('operasi_id', operasi.id)
      .eq('aktif', true),
  ]);

  return {
    operasi,
    konsep: resKonsep.data ?? null,
    studiKasus: resKasus.data ?? [],
  };
}
