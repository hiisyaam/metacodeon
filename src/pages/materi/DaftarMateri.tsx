import {
  IconArrowRight,
  IconBinaryTree2,
  IconBook2,
  IconCheck,
  IconFlame,
  IconInfoCircle,
  IconLink,
  IconListNumbers,
  IconNetwork,
  IconPlayerPlay,
  IconStack2,
} from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { Ring } from '@/components/charts';
import { CountUp } from '@/components/motion/CountUp';
import { Stagger } from '@/components/motion/Stagger';
import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { PageHead } from '@/components/shell/PageHead';
import {
  Button,
  Chip,
  EmptyState,
  Icon,
  type IconComponent,
  SearchInput,
  Segmented,
  Tile,
  Track,
} from '@/components/ui';
import {
  DAFTAR_KELOMPOK_MATERI,
  hitungPersentase,
  hitungRingkasanKelompok,
  hitungRingkasanKeseluruhan,
  type KelompokMateri,
  labelStatusTopik,
  LATIHAN_BERJALAN_TERAKHIR,
  type TopikMateri,
} from '@/data/dataMateri';
import { useKurikulumSupabase } from '@/hooks/useKurikulumSupabase';

const PETA_IKON_KELOMPOK: Record<KelompokMateri['ikon'], IconComponent> = {
  list: IconLink,
  queue: IconListNumbers,
  stack: IconStack2,
  tree: IconBinaryTree2,
  graph: IconNetwork,
};

const OPSI_FILTER_KELOMPOK = [
  { value: 'semua', label: 'Semua Kelompok' },
  ...DAFTAR_KELOMPOK_MATERI.map((kelompok) => ({
    value: kelompok.id,
    label: kelompok.nama,
  })),
];

function nadaStatusTopik(status: TopikMateri['status']): 'good' | 'warn' | 'neutral' {
  if (status === 'tuntas') return 'good';
  if (status === 'berjalan') return 'warn';
  return 'neutral';
}

function KartuTopik({ topik }: { topik: TopikMateri }): React.JSX.Element {
  const persentase = hitungPersentase(topik.jumlahOperasiTuntas, topik.jumlahOperasiWajib);
  const nadaTrack = topik.status === 'tuntas' ? 'good' : 'primary';

  return (
    <div className="tg-inset flex flex-col gap-3 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tg-caps">{topik.kode}</span>
            <Chip tone={nadaStatusTopik(topik.status)} size="sm">
              {labelStatusTopik(topik.status)}
            </Chip>
            {topik.levelTertinggi && (
              <Chip tone="line" size="sm">
                Capai {topik.levelTertinggi}
              </Chip>
            )}
          </div>
          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
            {topik.nama}
          </h3>
          <p className="mt-1 text-sm text-ink-2">
            <TeksDenganKode teks={topik.deskripsiSingkat} />
          </p>
        </div>
        <Button
          variant={topik.status === 'berjalan' ? 'primary' : 'line'}
          size="sm"
          iconEnd={IconArrowRight}
          to="topik/peta-operasi"
        >
          {topik.status === 'berjalan' ? 'Lanjutkan' : 'Buka Topik'}
        </Button>
      </div>

      {topik.prasyaratDisarankan && (
        <div className="flex items-center gap-1.5 text-xs font-medium text-ink-3">
          <Icon icon={IconInfoCircle} size={14} />
          <span>Disarankan setelah: {topik.prasyaratDisarankan}</span>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-ink-2">
            {topik.jumlahOperasiTuntas} / {topik.jumlahOperasiWajib} operasi wajib tuntas
            {topik.jumlahOperasiTotal > topik.jumlahOperasiWajib
              ? `, ditambah ${topik.jumlahOperasiTotal - topik.jumlahOperasiWajib} operasi tambahan`
              : ''}
          </span>
          <span className="text-ink">{persentase}%</span>
        </div>
        <Track
          value={persentase}
          tone={nadaTrack}
          size="thin"
          label={`Progres ${topik.nama}, ${persentase} persen`}
        />
      </div>
    </div>
  );
}

export default function DaftarMateri(): React.JSX.Element {
  const { daftarKelompok } = useKurikulumSupabase();
  const [filterKelompok, setFilterKelompok] = useState<string>('semua');
  const [kataKunci, setKataKunci] = useState<string>('');

  const ringkasan = useMemo(() => hitungRingkasanKeseluruhan(), []);
  const latihan = LATIHAN_BERJALAN_TERAKHIR;

  const kelompokTersaring = useMemo(() => {
    const kueri = kataKunci.trim().toLowerCase();
    return daftarKelompok
      .filter((kelompok) => filterKelompok === 'semua' || kelompok.id === filterKelompok)
      .map((kelompok) => {
        if (!kueri) return kelompok;
        const topikCocok = kelompok.daftarTopik.filter(
          (topik) =>
            topik.nama.toLowerCase().includes(kueri) ||
            topik.kode.toLowerCase().includes(kueri) ||
            topik.deskripsiSingkat.toLowerCase().includes(kueri) ||
            kelompok.nama.toLowerCase().includes(kueri),
        );
        return { ...kelompok, daftarTopik: topikCocok };
      })
      .filter((kelompok) => kelompok.daftarTopik.length > 0);
  }, [daftarKelompok, filterKelompok, kataKunci]);

  return (
    <>
      <PageHead
        title="Daftar Materi"
        docTitle="Daftar Materi"
        subtitle={`CPMK-051 Algoritma & Struktur Data · ${ringkasan.totalKelompok} kelompok materi, ${ringkasan.totalTopik} topik, ${ringkasan.totalOperasiWajib} operasi wajib.`}
        actions={
          <Button variant="accent" icon={IconPlayerPlay} to="latihan/visualisasi-studi-kasus">
            Lanjutkan Latihan
          </Button>
        }
      />

      <Stagger className="tg-bento">
        <Tile
          tone="butter"
          span={5}
          title="Latihan Berjalan Terakhir"
          actions={
            <Chip tone="ink" size="sm">
              Level {latihan.tingkat} · Sesi ke-{latihan.sesiKe}
            </Chip>
          }
        >
          <div className="flex flex-col gap-1">
            <span className="tg-caps">{latihan.namaTopik}</span>
            <div className="font-display text-3xl font-extrabold tracking-tight text-ink">
              <TeksDenganKode teks={latihan.namaOperasi} />
            </div>
            <p className="text-sm font-medium text-ink-2">
              Berhenti di Tahap {latihan.tahapAktif} dari 6 · <b>{latihan.namaTahapAktif}</b>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="tg-inset p-3">
              <span className="tg-caps">Sesi Mandiri</span>
              <div className="mt-1 font-display text-2xl font-extrabold text-ink">
                {latihan.sesiMandiri} / {latihan.targetSesiMandiri}
              </div>
              <Track
                value={hitungPersentase(latihan.sesiMandiri, latihan.targetSesiMandiri)}
                tone="ink"
                size="thin"
                label="Progres sesi mandiri"
                className="mt-2"
              />
            </div>
            <div className="tg-inset p-3">
              <span className="tg-caps flex items-center gap-1">
                <Icon icon={IconFlame} size={13} />
                Beruntun Mandiri
              </span>
              <div className="mt-1 font-display text-2xl font-extrabold text-ink">
                {latihan.beruntunMandiri} / {latihan.targetBeruntunMandiri}
              </div>
              <Track
                value={hitungPersentase(latihan.beruntunMandiri, latihan.targetBeruntunMandiri)}
                tone="ink"
                size="thin"
                label="Progres capaian beruntun"
                className="mt-2"
              />
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {latihan.kasusWajib.map((kasus) => (
                <Chip
                  key={kasus.nama}
                  tone={kasus.terpenuhi ? 'ink' : 'line'}
                  size="sm"
                  icon={kasus.terpenuhi ? IconCheck : undefined}
                >
                  {kasus.nama}
                </Chip>
              ))}
            </div>
            <Button variant="ink" iconEnd={IconArrowRight} to="latihan/visualisasi-studi-kasus">
              Lanjutkan
            </Button>
          </div>
        </Tile>

        <Tile span={4} className="tg-kpi" title="Progres Belajar CPMK-051">
          <div className="tg-num tg-num--kpi">
            <CountUp value={ringkasan.persentaseKeseluruhan} suffix="%" />
          </div>
          <div className="tg-ring mt-auto">
            <Ring value={ringkasan.persentaseKeseluruhan} label="Ketuntasan CPMK-051" />
            <div>
              <b className="text-base">
                {ringkasan.totalOperasiTuntas} / {ringkasan.totalOperasiWajib} operasi wajib
              </b>
              <div className="tg-tiny">
                {ringkasan.topikTuntas} topik tuntas · {ringkasan.topikBerjalan} topik berjalan ·{' '}
                {ringkasan.totalTopik - ringkasan.topikTuntas - ringkasan.topikBerjalan} belum mulai
              </div>
            </div>
          </div>
        </Tile>

        <Tile tone="mint" span={3} title="Ringkasan 5 Kelompok">
          <ul className="tg-list">
            {daftarKelompok.map((kelompok) => {
              const info = hitungRingkasanKelompok(kelompok);
              return (
                <li key={kelompok.id}>
                  <span className="tg-list__name">{kelompok.nama}</span>
                  <span className="tg-list__bar">
                    <Track
                      value={info.persentase}
                      tone="ink"
                      size="thin"
                      label={`Progres kelompok ${kelompok.nama}, ${info.persentase} persen`}
                    />
                  </span>
                  <span className="tg-list__num">{info.persentase}%</span>
                </li>
              );
            })}
          </ul>
          <p className="tg-tiny tg-tiny--2 mt-auto">
            Semua topik bisa langsung kamu pilih sesuai kebutuhan, urutan daftar ini sekadar panduan belajar.
          </p>
        </Tile>

        <Tile span={12}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented
              value={filterKelompok}
              onChange={setFilterKelompok}
              options={OPSI_FILTER_KELOMPOK}
              label="Filter kelompok materi"
            />
            <div className="w-full sm:w-72">
              <SearchInput
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari topik atau kode seperti TP-SLL..."
                aria-label="Cari topik materi"
              />
            </div>
          </div>
        </Tile>

        {kelompokTersaring.length === 0 ? (
          <Tile span={12}>
            <EmptyState
              icon={IconBook2}
              title="Topik tidak ditemukan"
              text="Tidak ada topik yang cocok dengan kata kunci atau filter kelompok saat ini."
              action={
                <Button
                  variant="primary"
                  onClick={() => {
                    setFilterKelompok('semua');
                    setKataKunci('');
                  }}
                >
                  Reset filter
                </Button>
              }
            />
          </Tile>
        ) : (
          kelompokTersaring.map((kelompok) => {
            const info = hitungRingkasanKelompok(kelompok);
            const IkonKelompok = PETA_IKON_KELOMPOK[kelompok.ikon];
            const lebarKolom = filterKelompok !== 'semua' || kelompok.daftarTopik.length >= 4 ? 12 : 6;

            return (
              <Tile
                key={kelompok.id}
                span={lebarKolom}
                title={
                  <span className="flex items-center gap-2.5">
                    <span className="tg-inset inline-flex h-8 w-8 items-center justify-center rounded-full">
                      <Icon icon={IkonKelompok} size={17} />
                    </span>
                    <span>
                      {String(kelompok.urutan).padStart(2, '0')} · {kelompok.nama}
                    </span>
                  </span>
                }
                actions={
                  <Chip tone={info.persentase === 100 ? 'good' : info.persentase > 0 ? 'warn' : 'neutral'}>
                    {info.operasiTuntas} / {info.operasiWajib} operasi · {info.persentase}%
                  </Chip>
                }
              >
                <p className="text-sm text-ink-2">
                  <TeksDenganKode teks={kelompok.ringkasan} />
                </p>
                <Track
                  value={info.persentase}
                  tone={info.persentase === 100 ? 'good' : 'primary'}
                  size="thin"
                  label={`Progres keseluruhan kelompok ${kelompok.nama}`}
                />
                <div
                  className={
                    lebarKolom === 12
                      ? 'grid grid-cols-1 gap-3 md:grid-cols-2'
                      : 'flex flex-col gap-3'
                  }
                >
                  {kelompok.daftarTopik.map((topik) => (
                    <KartuTopik key={topik.kode} topik={topik} />
                  ))}
                </div>
              </Tile>
            );
          })
        )}
      </Stagger>
    </>
  );
}
