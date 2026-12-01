import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCircle,
  IconCircleFilled,
  IconFlame,
  IconLock,
  IconPlayerPlay,
  IconRefresh,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Chip, Icon, Segmented, Tile, Track } from '@/components/ui';
import { hitungPersentase } from '@/data/dataMateri';
import {
  type DataUnitLevel,
  hitungProgresTopikPeta,
  labelStatusUnit,
  type OperasiTopik,
  type StatusUnitLevel,
} from '@/data/dataMatriksTopik';
import { useKurikulumSupabase } from '@/hooks/useKurikulumSupabase';
import { cx } from '@/lib/cx';
import { toast } from '@/lib/toast';

function kelasSelStatus(status: StatusUnitLevel, terpilih: boolean): string {
  const dasar =
    'inline-flex h-11 w-full items-center justify-center gap-1 rounded-xl text-xs font-bold transition-transform active:scale-95 cursor-pointer';
  const bingkai = terpilih ? 'tg-line-2' : 'border-2 border-transparent';

  if (status === 'dikuasai') {
    return cx(dasar, bingkai, 'bg-good text-ink');
  }
  if (status === 'berjalan') {
    return cx(dasar, bingkai, 'bg-accent text-ink');
  }
  if (status === 'terbuka') {
    return cx(dasar, bingkai, 'bg-surface text-ink border-2 border-line-2');
  }
  return cx(dasar, bingkai, 'bg-surface-2 text-ink-3 opacity-80');
}

function IkonStatusSel({ status }: { status: StatusUnitLevel }): React.JSX.Element {
  if (status === 'dikuasai') return <Icon icon={IconCheck} size={16} />;
  if (status === 'berjalan') return <Icon icon={IconCircleFilled} size={12} />;
  if (status === 'terbuka') return <Icon icon={IconCircle} size={15} />;
  return <Icon icon={IconLock} size={15} />;
}

export default function PetaOperasi(): React.JSX.Element {
  const { daftarTopikPeta, daftarDeskripsiTingkat } = useKurikulumSupabase();
  const [kodeTopikAktif, setKodeTopikAktif] = useState<string>(daftarTopikPeta[0].kode);
  const topikAktif = useMemo(
    () => daftarTopikPeta.find((t) => t.kode === kodeTopikAktif) ?? daftarTopikPeta[0],
    [daftarTopikPeta, kodeTopikAktif],
  );

  const [pilihan, setPilihan] = useState<{ idOperasi: string; tingkat: number }>({
    idOperasi: 'OP-SLL-REMOVE-FIRST',
    tingkat: 2,
  });

  const operasiTerpilih: OperasiTopik = useMemo(() => {
    const cocok = topikAktif.daftarOperasi.find((op) => op.id === pilihan.idOperasi);
    return cocok ?? topikAktif.daftarOperasi[0];
  }, [topikAktif, pilihan.idOperasi]);

  const unitTerpilih: DataUnitLevel = useMemo(() => {
    return operasiTerpilih.daftarLevel[pilihan.tingkat] ?? operasiTerpilih.daftarLevel[0];
  }, [operasiTerpilih, pilihan.tingkat]);

  const deskripsiTingkat =
    daftarDeskripsiTingkat[unitTerpilih.tingkat] ?? daftarDeskripsiTingkat[0];
  const ringkasanTopik = useMemo(() => hitungProgresTopikPeta(topikAktif), [topikAktif]);

  function tanganiGantiTopik(kodeBaru: string): void {
    setKodeTopikAktif(kodeBaru);
    const target = daftarTopikPeta.find((t) => t.kode === kodeBaru) ?? daftarTopikPeta[0];
    const operasiBerjalan = target.daftarOperasi.find((op) =>
      op.daftarLevel.some((lvl) => lvl.status === 'berjalan'),
    );
    if (operasiBerjalan) {
      const levelBerjalan = operasiBerjalan.daftarLevel.find((lvl) => lvl.status === 'berjalan');
      setPilihan({
        idOperasi: operasiBerjalan.id,
        tingkat: levelBerjalan?.tingkat ?? 0,
      });
    } else {
      setPilihan({
        idOperasi: target.daftarOperasi[0].id,
        tingkat: 0,
      });
    }
  }

  function tanganiTerkunci(): void {
    toast({
      text: unitTerpilih.alasanTerkunci ?? 'Tingkat latihan ini belum terbuka.',
      tone: 'bad',
    });
  }

  return (
    <>
      <PageHead
        title={`${topikAktif.nama}`}
        docTitle={`Topik ${topikAktif.nama}`}
        subtitle={`${topikAktif.kelompok} · ${topikAktif.kode} · ${ringkasanTopik.unitDikuasai} dari ${ringkasanTopik.totalUnit} tingkat sudah dikuasai, setara ${ringkasanTopik.persentase}%`}
        actions={
          <>
            <Button variant="ghost" icon={IconArrowLeft} to="materi/daftar-materi">
              Daftar Materi
            </Button>
            <Segmented
              value={kodeTopikAktif}
              onChange={tanganiGantiTopik}
              label="Pilih topik contoh"
              options={daftarTopikPeta.map((t) => ({
                value: t.kode,
                label: t.nama,
              }))}
            />
          </>
        }
      />

      <Stagger className="tg-bento">
        <Tile
          span={8}
          title="Peta Operasi dan 6 Tingkat Latihan"
          actions={
            <Chip tone="info" size="sm">
              Syarat buka operasi berikut: Level {topikAktif.levelBukaOperasiBerikut}
            </Chip>
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <Chip tone="good" size="sm" icon={IconCheck}>
                Dikuasai
              </Chip>
              <Chip tone="warn" size="sm" icon={IconCircleFilled}>
                Sedang Berjalan
              </Chip>
              <Chip tone="line" size="sm" icon={IconCircle}>
                Siap Dikerjakan
              </Chip>
              <Chip tone="neutral" size="sm" icon={IconLock}>
                Belum Terbuka
              </Chip>
            </div>
            <span className="tg-tiny">Klik kotak tingkat mana saja untuk melihat detail latihan</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs font-bold uppercase tracking-wider text-ink-3">
                  <th className="pb-1 pr-3">Operasi</th>
                  {daftarDeskripsiTingkat.map((lvl) => (
                    <th key={lvl.kode} className="w-16 pb-1 text-center">
                      {lvl.kode}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topikAktif.daftarOperasi.map((op) => {
                  const jumlahDikuasai = op.daftarLevel.filter(
                    (l) => l.status === 'dikuasai',
                  ).length;
                  const sedangDipilih = op.id === operasiTerpilih.id;

                  return (
                    <tr
                      key={op.id}
                      className={cx(
                        'rounded-2xl transition-colors',
                        sedangDipilih ? 'bg-surface-2' : 'bg-surface',
                      )}
                    >
                      <td className="rounded-l-2xl py-2.5 pl-3 pr-3 align-middle">
                        <div className="font-display text-sm font-bold text-ink">
                          <TeksDenganKode teks={op.nama} />
                        </div>
                        <div className="mt-1 text-xs text-ink-2">
                          {jumlahDikuasai} dari 6 level dikuasai
                          {op.prasyaratNama ? (
                            <>
                              {' · Syarat: '}
                              <TeksDenganKode teks={op.prasyaratNama} />
                            </>
                          ) : (
                            ' · Operasi pembuka'
                          )}
                        </div>
                      </td>
                      {op.daftarLevel.map((unit) => {
                        const terpilih =
                          op.id === operasiTerpilih.id && unit.tingkat === unitTerpilih.tingkat;
                        const labelAksesibilitas = `${op.nama} Level ${unit.tingkat}: ${labelStatusUnit(unit.status)}`;

                        return (
                          <td
                            key={`${op.id}-L${unit.tingkat}`}
                            className="px-1 py-2 text-center align-middle last:rounded-r-2xl last:pr-2"
                          >
                            <button
                              type="button"
                              aria-label={labelAksesibilitas}
                              aria-pressed={terpilih}
                              onClick={() =>
                                setPilihan({ idOperasi: op.id, tingkat: unit.tingkat })
                              }
                              className={kelasSelStatus(unit.status, terpilih)}
                            >
                              <IkonStatusSel status={unit.status} />
                              <span className="sr-only">{labelStatusUnit(unit.status)}</span>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="tg-inset p-3.5">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="tg-caps">Kerangka Kelas Java · {topikAktif.kode}</span>
              <Chip tone="neutral" size="sm">
                Tampilan visual: {topikAktif.renderer}
              </Chip>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink">
              {topikAktif.kerangkaKelas}
            </pre>
          </div>
        </Tile>

        <Tile
          span={4}
          tone={
            unitTerpilih.status === 'berjalan'
              ? 'butter'
              : unitTerpilih.status === 'dikuasai'
                ? 'mint'
                : 'bone'
          }
          title="Detail Tingkat Pilihan"
          actions={
            <Chip tone="ink" size="sm">
              Level {unitTerpilih.tingkat} · {labelStatusUnit(unitTerpilih.status)}
            </Chip>
          }
        >
          <div className="flex flex-col gap-1">
            <span className="tg-caps">{operasiTerpilih.id}</span>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              <TeksDenganKode teks={operasiTerpilih.nama} />
            </h3>
            <p className="text-xs font-medium text-ink-2">
              <TeksDenganKode teks={operasiTerpilih.ringkasan} />
            </p>
          </div>

          {unitTerpilih.status === 'terkunci' ? (
            <div className="tg-inset flex flex-col gap-2 p-4">
              <div className="flex items-center gap-2 font-bold text-ink">
                <Icon icon={IconLock} size={18} />
                <span>Tingkat Ini Belum Terbuka</span>
              </div>
              <p className="text-sm text-ink-2">
                <TeksDenganKode
                  teks={
                    unitTerpilih.alasanTerkunci ??
                    'Selesaikan level sebelumnya lebih dulu untuk membuka tingkat latihan ini.'
                  }
                />
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="tg-inset p-3">
                  <span className="tg-caps">Sesi Mandiri</span>
                  <div className="mt-1 font-display text-xl font-extrabold text-ink">
                    {unitTerpilih.sesiMandiri} / {unitTerpilih.targetSesiMandiri}
                  </div>
                  <Track
                    value={hitungPersentase(
                      unitTerpilih.sesiMandiri,
                      unitTerpilih.targetSesiMandiri,
                    )}
                    tone="ink"
                    size="thin"
                    label="Progres sesi mandiri"
                    className="mt-2"
                  />
                </div>
                <div className="tg-inset p-3">
                  <span className="tg-caps flex items-center gap-1">
                    <Icon icon={IconFlame} size={13} />
                    Beruntun
                  </span>
                  <div className="mt-1 font-display text-xl font-extrabold text-ink">
                    {unitTerpilih.beruntunMandiri} / {unitTerpilih.targetBeruntun}
                  </div>
                  <Track
                    value={hitungPersentase(unitTerpilih.beruntunMandiri, unitTerpilih.targetBeruntun)}
                    tone="ink"
                    size="thin"
                    label="Progres beruntun mandiri"
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="tg-inset flex flex-col gap-2.5 p-3">
                <div>
                  <span className="tg-caps">Kasus yang Harus Dilewati</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {unitTerpilih.kasusWajib.map((kasus) => (
                      <Chip
                        key={kasus.tag}
                        tone={kasus.terpenuhi ? 'ink' : 'line'}
                        size="sm"
                        icon={kasus.terpenuhi ? IconCheck : IconX}
                      >
                        {kasus.label}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="tg-inset flex flex-col gap-2.5 p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold text-ink">
                <Icon icon={IconShieldCheck} size={15} />
                <span>
                  Fasilitas Level {unitTerpilih.tingkat} · {deskripsiTingkat.julukan}
                </span>
              </div>
              <Chip tone="neutral" size="sm">
                {deskripsiTingkat.batasPetunjukMandiri}
              </Chip>
            </div>
            <p className="font-medium leading-relaxed text-ink-2">
              <TeksDenganKode teks={deskripsiTingkat.ringkasan} />
            </p>
            <div className="divide-y divide-line-2 border-t border-line-2 text-xs">
              {[
                { label: 'Visualisasi', nilai: deskripsiTingkat.visualisasi },
                { label: 'Urutan Langkah', nilai: deskripsiTingkat.identifikasi },
                { label: 'Pseudocode', nilai: deskripsiTingkat.pseudocode },
                { label: 'Kode Java', nilai: deskripsiTingkat.kodeJava },
                { label: 'Petunjuk', nilai: deskripsiTingkat.petunjuk },
              ].map((baris) => (
                <div
                  key={baris.label}
                  className="grid grid-cols-[104px_minmax(0,1fr)] items-baseline gap-x-3 py-1.5"
                >
                  <span className="font-semibold text-ink">{baris.label}</span>
                  <span className="text-ink-2">
                    <TeksDenganKode teks={baris.nilai} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-1">
            <Button
              variant={unitTerpilih.status === 'terkunci' ? 'line' : 'ink'}
              block
              disabled={unitTerpilih.status === 'terkunci'}
              to={unitTerpilih.status === 'terkunci' ? undefined : 'latihan/visualisasi-studi-kasus'}
              icon={
                unitTerpilih.status === 'dikuasai'
                  ? IconRefresh
                  : unitTerpilih.status === 'terkunci'
                    ? IconLock
                    : IconPlayerPlay
              }
              iconEnd={unitTerpilih.status === 'terkunci' ? undefined : IconArrowRight}
              onClick={unitTerpilih.status === 'terkunci' ? tanganiTerkunci : undefined}
            >
              {unitTerpilih.status === 'berjalan'
                ? `Lanjutkan Sesi ke-${unitTerpilih.sesiBerjalanKe ?? 1}`
                : unitTerpilih.status === 'dikuasai'
                  ? `Ulangi Level ${unitTerpilih.tingkat}`
                  : unitTerpilih.status === 'terbuka'
                    ? `Mulai Latihan Level ${unitTerpilih.tingkat}`
                    : 'Tingkat Belum Terbuka'}
            </Button>
          </div>
        </Tile>

        <Tile
          span={12}
          title="Panduan Bantuan Tiap Tingkat"
          actions={
            <span className="tg-tiny">
              Makin tinggi levelnya, makin sedikit bantuannya
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {daftarDeskripsiTingkat.map((lvl) => {
              const aktif = lvl.tingkat === unitTerpilih.tingkat;
              return (
                <button
                  key={lvl.kode}
                  type="button"
                  onClick={() => setPilihan((prev) => ({ ...prev, tingkat: lvl.tingkat }))}
                  className={cx(
                    'tg-inset flex flex-col gap-2.5 p-4 text-left transition-colors cursor-pointer',
                    aktif ? 'tg-line-2' : 'border-2 border-transparent',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-extrabold text-ink">
                      Level {lvl.tingkat} · {lvl.julukan}
                    </span>
                    <Chip tone={aktif ? 'ink' : 'neutral'} size="sm">
                      Beruntun ≥ {lvl.targetBeruntun}
                    </Chip>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-2">
                    <TeksDenganKode teks={lvl.ringkasan} />
                  </p>
                  <div className="mt-auto grid grid-cols-1 gap-2 border-t border-line-2 pt-2.5 text-xs">
                    <div className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-x-2">
                      <span className="font-semibold text-ink">Kode Java</span>
                      <span className="text-ink-2">
                        <TeksDenganKode teks={lvl.kodeJava} />
                      </span>
                    </div>
                    <div className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-x-2">
                      <span className="font-semibold text-ink">Data Uji</span>
                      <span className="text-ink-2">{lvl.visibilitasUji}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Tile>
      </Stagger>
    </>
  );
}
