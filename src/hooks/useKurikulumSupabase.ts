import { useEffect, useMemo, useState } from 'react';

import { DAFTAR_KELOMPOK_MATERI, type KelompokMateri } from '@/data/dataMateri';
import {
  DAFTAR_TOPIK_PETA,
  DESKRIPSI_ENAM_TINGKAT,
  type DeskripsiTingkat,
  type DetailTopikPeta,
} from '@/data/dataMatriksTopik';
import { type DataKurikulumSupabase, muatKurikulumSupabase } from '@/lib/supabase/layananKurikulum';

/** Pemetaan id kelompok di data lokal ke kolom `kode` tabel `kelompok_materi`. */
const KODE_KELOMPOK_DB: Record<string, string> = {
  'linked-list': 'LL',
  queue: 'QUE',
  stack: 'STK',
  tree: 'TREE',
  graph: 'GRAPH',
};

export interface HasilKurikulumSupabase {
  daftarKelompok: KelompokMateri[];
  daftarTopikPeta: DetailTopikPeta[];
  daftarDeskripsiTingkat: DeskripsiTingkat[];
  terhubungSupabase: boolean;
}

export function useKurikulumSupabase(): HasilKurikulumSupabase {
  const [dataRemote, setDataRemote] = useState<DataKurikulumSupabase | null>(null);

  useEffect(() => {
    let dibatalkan = false;
    void muatKurikulumSupabase().then((hasil) => {
      if (!dibatalkan && hasil) {
        setDataRemote(hasil);
      }
    });
    return () => {
      dibatalkan = true;
    };
  }, []);

  const daftarKelompok = useMemo<KelompokMateri[]>(() => {
    if (!dataRemote) return DAFTAR_KELOMPOK_MATERI;

    const petaKelompokDb = new Map(dataRemote.kelompokMateri.map((k) => [k.kode, k]));
    const petaTopikDb = new Map(dataRemote.topik.map((t) => [t.kode, t]));

    return DAFTAR_KELOMPOK_MATERI.map((kelompok) => {
      const dbKelompok = petaKelompokDb.get(KODE_KELOMPOK_DB[kelompok.id] ?? '');
      return {
        ...kelompok,
        nama: dbKelompok?.nama ?? kelompok.nama,
        ringkasan: dbKelompok?.deskripsi ?? kelompok.ringkasan,
        daftarTopik: kelompok.daftarTopik.map((topik) => {
          const dbTopik = petaTopikDb.get(topik.kode);
          return {
            ...topik,
            nama: dbTopik?.nama ?? topik.nama,
            deskripsiSingkat: dbTopik?.deskripsi ?? topik.deskripsiSingkat,
            renderer: dbTopik?.renderer ?? topik.renderer,
          };
        }),
      };
    });
  }, [dataRemote]);

  const daftarTopikPeta = useMemo<DetailTopikPeta[]>(() => {
    if (!dataRemote) return DAFTAR_TOPIK_PETA;

    const petaTopikDb = new Map(dataRemote.topik.map((t) => [t.kode, t]));
    const petaOperasiDb = new Map(dataRemote.operasi.map((o) => [o.kode, o]));

    return DAFTAR_TOPIK_PETA.map((topik) => {
      const dbTopik = petaTopikDb.get(topik.kode);
      return {
        ...topik,
        nama: dbTopik?.nama ?? topik.nama,
        renderer: dbTopik?.renderer ?? topik.renderer,
        kerangkaKelas: dbTopik?.kerangka_kelas ?? topik.kerangkaKelas,
        levelBukaOperasiBerikut:
          dbTopik?.level_buka_operasi_berikut ?? topik.levelBukaOperasiBerikut,
        daftarOperasi: topik.daftarOperasi.map((op) => {
          const dbOp = petaOperasiDb.get(op.id);
          return {
            ...op,
            nama: dbOp?.nama ?? op.nama,
            ringkasan: dbOp?.ringkasan ?? op.ringkasan,
            wajib: dbOp?.wajib ?? op.wajib,
          };
        }),
      };
    });
  }, [dataRemote]);

  const daftarDeskripsiTingkat = useMemo<DeskripsiTingkat[]>(() => {
    if (!dataRemote || dataRemote.levelKesulitan.length === 0) {
      return DESKRIPSI_ENAM_TINGKAT;
    }
    return dataRemote.levelKesulitan;
  }, [dataRemote]);

  return {
    daftarKelompok,
    daftarTopikPeta,
    daftarDeskripsiTingkat,
    terhubungSupabase: dataRemote !== null,
  };
}
