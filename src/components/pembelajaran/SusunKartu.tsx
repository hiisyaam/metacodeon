import {
  IconCheck,
  IconGripVertical,
  IconIndentDecrease,
  IconIndentIncrease,
  IconLock,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';

import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { Button, Chip, Icon } from '@/components/ui';
import { type KartuLangkah, type SlotSusunKartu } from '@/data/dataLatihanSusunKartu';
import { cx } from '@/lib/cx';

export type StatusSlotEvaluasi = 'belum' | 'benar' | 'salah';

export interface PropertiSusunKartu {
  judulBank: string;
  judulSlot: string;
  daftarKartu: KartuLangkah[];
  daftarSlot: SlotSusunKartu[];
  isianSlot: Record<string, string>;
  hasilSlot: Record<string, StatusSlotEvaluasi>;
  denganIndentasi?: boolean;
  izinkanUbahIndentasi?: boolean;
  onTaruhKartu: (idSlot: string, idKartu: string) => void;
  onLepasKartu: (idSlot: string) => void;
}

/**
 * Komponen `SusunKartu` untuk menyusun urutan langkah maupun blok pseudocode.
 * Mendukung seret-lepas serta pilih-taruh lewat klik dan papan ketik.
 */
export function SusunKartu({
  judulBank,
  judulSlot,
  daftarKartu,
  daftarSlot,
  isianSlot,
  hasilSlot,
  denganIndentasi = false,
  izinkanUbahIndentasi = false,
  onTaruhKartu,
  onLepasKartu,
}: PropertiSusunKartu): React.JSX.Element {
  const [kartuAktifKlik, setKartuAktifKlik] = useState<string | null>(null);
  const [slotSorotSeret, setSlotSorotSeret] = useState<string | null>(null);
  const [indentasiKustom, setIndentasiKustom] = useState<Record<string, number>>({});

  const idTerpakai = new Set(Object.values(isianSlot));
  const kartuTersedia = daftarKartu.filter((k) => !idTerpakai.has(k.id));
  const petaKartu = new Map(daftarKartu.map((k) => [k.id, k]));

  function tanganiKlikSlot(slot: SlotSusunKartu): void {
    if (slot.terkunci) return;
    if (kartuAktifKlik) {
      onTaruhKartu(slot.idSlot, kartuAktifKlik);
      setKartuAktifKlik(null);
    }
  }

  function ubahIndentasi(idSlot: string, delta: number, dasar: number): void {
    setIndentasiKustom((prev) => {
      const saatIni = prev[idSlot] ?? dasar;
      return { ...prev, [idSlot]: Math.max(0, Math.min(2, saatIni + delta)) };
    });
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="tg-inset flex flex-col gap-3 p-4 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <span className="tg-caps">{judulBank}</span>
          <Chip tone="neutral" size="sm">
            {kartuTersedia.length} tersisa
          </Chip>
        </div>

        <p className="text-xs text-ink-2">
          Seret kartu ke slot kosong di sebelah kanan, atau klik kartu lalu klik slot tujuan.
        </p>

        <div className="flex flex-col gap-2">
          {kartuTersedia.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-line-2 p-4 text-center text-xs font-semibold text-ink-3">
              Semua kartu sudah dipasang atau yang tersisa hanyalah kartu pengecoh.
            </div>
          ) : (
            kartuTersedia.map((kartu) => {
              const dipilih = kartuAktifKlik === kartu.id;
              return (
                <div
                  key={kartu.id}
                  draggable
                  role="button"
                  tabIndex={0}
                  aria-pressed={dipilih}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', kartu.id);
                    setKartuAktifKlik(kartu.id);
                  }}
                  onDragEnd={() => setSlotSorotSeret(null)}
                  onClick={() => setKartuAktifKlik(dipilih ? null : kartu.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setKartuAktifKlik(dipilih ? null : kartu.id);
                    }
                  }}
                  className={cx(
                    'flex items-start gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-grab active:cursor-grabbing',
                    dipilih
                      ? 'border-line bg-accent text-ink'
                      : 'border-line-2 bg-surface text-ink hover:border-line',
                  )}
                >
                  <Icon icon={IconGripVertical} size={15} className="mt-0.5 shrink-0 text-ink-3" />
                  {denganIndentasi ? (
                    <span className="font-mono leading-relaxed">{kartu.teks}</span>
                  ) : (
                    <TeksDenganKode teks={kartu.teks} className="leading-relaxed" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="tg-inset flex flex-col gap-2.5 p-4 lg:col-span-7">
        <div className="flex items-center justify-between gap-2">
          <span className="tg-caps">{judulSlot}</span>
          {kartuAktifKlik && (
            <Chip tone="warn" size="sm">
              Pilih slot tujuan untuk memasang kartu
            </Chip>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {daftarSlot.map((slot) => {
            const idKartuIsi = isianSlot[slot.idSlot];
            const kartuIsi = idKartuIsi ? petaKartu.get(idKartuIsi) : undefined;
            const status = hasilSlot[slot.idSlot] ?? 'belum';
            const disorot = slotSorotSeret === slot.idSlot;
            const tingkatIndent = denganIndentasi
              ? (indentasiKustom[slot.idSlot] ?? slot.indentasi)
              : 0;

            return (
              <div
                key={slot.idSlot}
                style={{ paddingLeft: tingkatIndent * 24 }}
                onDragOver={(e) => {
                  if (slot.terkunci) return;
                  e.preventDefault();
                  setSlotSorotSeret(slot.idSlot);
                }}
                onDragLeave={() => {
                  if (slotSorotSeret === slot.idSlot) setSlotSorotSeret(null);
                }}
                onDrop={(e) => {
                  if (slot.terkunci) return;
                  e.preventDefault();
                  const idSeret = e.dataTransfer.getData('text/plain') || kartuAktifKlik;
                  if (idSeret) onTaruhKartu(slot.idSlot, idSeret);
                  setSlotSorotSeret(null);
                  setKartuAktifKlik(null);
                }}
                className="flex items-center gap-2"
              >
                <span className="w-6 shrink-0 text-right font-mono text-xs font-bold text-ink-3">
                  {slot.nomor}.
                </span>

                {slot.terkunci ? (
                  <div
                    className={cx(
                      'flex flex-1 items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold',
                      slot.penandaStruktur
                        ? 'bg-primary text-primary-ink font-mono'
                        : 'bg-surface/80 text-ink-2',
                    )}
                  >
                    {denganIndentasi ? (
                      <span className="font-mono">{slot.teksTerkunci}</span>
                    ) : (
                      <TeksDenganKode teks={slot.teksTerkunci ?? ''} />
                    )}
                    <Icon
                      icon={IconLock}
                      size={14}
                      className={slot.penandaStruktur ? 'opacity-75' : 'text-ink-3'}
                    />
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Slot nomor ${slot.nomor}`}
                    onClick={() => tanganiKlikSlot(slot)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        tanganiKlikSlot(slot);
                      }
                    }}
                    className={cx(
                      'flex flex-1 items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-xs font-semibold transition-colors',
                      status === 'benar'
                        ? 'border-line bg-good text-ink'
                        : status === 'salah'
                          ? 'border-line bg-bad text-ink'
                          : disorot
                            ? 'border-line bg-accent/60 text-ink'
                            : kartuIsi
                              ? 'border-line bg-surface text-ink'
                              : 'border-dashed border-line-2 bg-surface/50 text-ink-3 hover:border-line',
                      !kartuIsi && kartuAktifKlik && 'cursor-pointer border-line bg-accent/30',
                    )}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      {status === 'benar' && <Icon icon={IconCheck} size={15} className="shrink-0" />}
                      {status === 'salah' && <Icon icon={IconX} size={15} className="shrink-0" />}
                      {kartuIsi ? (
                        denganIndentasi ? (
                          <span className="font-mono leading-relaxed">{kartuIsi.teks}</span>
                        ) : (
                          <TeksDenganKode teks={kartuIsi.teks} className="leading-relaxed" />
                        )
                      ) : (
                        <span className="leading-relaxed">
                          Lepas atau klik untuk mengisi slot {slot.nomor}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {izinkanUbahIndentasi && kartuIsi && (
                        <>
                          <Button
                            variant="quiet"
                            size="sm"
                            iconOnly
                            icon={IconIndentDecrease}
                            onClick={(e) => {
                              e.stopPropagation();
                              ubahIndentasi(slot.idSlot, -1, slot.indentasi);
                            }}
                          >
                            Kurangi indentasi
                          </Button>
                          <Button
                            variant="quiet"
                            size="sm"
                            iconOnly
                            icon={IconIndentIncrease}
                            onClick={(e) => {
                              e.stopPropagation();
                              ubahIndentasi(slot.idSlot, 1, slot.indentasi);
                            }}
                          >
                            Tambah indentasi
                          </Button>
                        </>
                      )}
                      {kartuIsi && (
                        <Button
                          variant="quiet"
                          size="sm"
                          iconOnly
                          icon={IconX}
                          onClick={(e) => {
                            e.stopPropagation();
                            onLepasKartu(slot.idSlot);
                          }}
                        >
                          Lepas kartu dari slot {slot.nomor}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
