import {
  IconArrowLeft,
  IconArrowRight,
  IconBook2,
  IconBulb,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconEye,
  IconEyeOff,
  IconFlame,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerSkipBack,
  IconX,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns';
import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { VisualisasiSll } from '@/components/pembelajaran/VisualisasiSll';
import { Alert, Button, Chip, Drawer, Icon, Steps, Track } from '@/components/ui';
import {
  BUTIR_ATURAN_BATAS,
  BUTIR_JEJAK_VISUALISASI,
  BUTIR_PREDIKSI_HASIL,
  type ButirAsesmen,
  DAFTAR_TAHAPAN_LATIHAN,
  FRAME_VISUALISASI_REMOVE_FIRST,
  KONTEKS_LATIHAN_AKTIF,
} from '@/data/dataLatihanVisualisasi';
import { hitungPersentase } from '@/data/dataMateri';
import { cx } from '@/lib/cx';
import { toast } from '@/lib/toast';

interface StatusJawabanButir {
  opsiDipilih: string | null;
  status: 'belum' | 'benar' | 'salah';
  percobaan: number;
}

function KartuButirInteraktif({
  butir,
  jawaban,
  onPilihOpsi,
  onPeriksa,
}: {
  butir: ButirAsesmen;
  jawaban: StatusJawabanButir;
  onPilihOpsi: (idOpsi: string) => void;
  onPeriksa: () => void;
}): React.JSX.Element {
  const opsiTerpilih = butir.opsi.find((o) => o.id === jawaban.opsiDipilih);

  return (
    <div className="tg-inset flex flex-col gap-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Chip tone="info" size="sm">
          {butir.labelTujuan}
        </Chip>
        {jawaban.status === 'benar' && (
          <Chip tone="good" size="sm" icon={IconCheck}>
            Jawaban benar
          </Chip>
        )}
      </div>

      <p className="text-sm font-bold text-ink">
        <TeksDenganKode teks={butir.pertanyaan} />
      </p>

      <div className="flex flex-col gap-2" role="radiogroup" aria-label={butir.pertanyaan}>
        {butir.opsi.map((opsi) => {
          const aktif = jawaban.opsiDipilih === opsi.id;
          return (
            <button
              key={opsi.id}
              type="button"
              role="radio"
              aria-checked={aktif}
              onClick={() => onPilihOpsi(opsi.id)}
              className={cx(
                'flex items-start gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer',
                aktif
                  ? 'border-line bg-surface text-ink'
                  : 'border-transparent bg-surface/70 text-ink-2 hover:bg-surface',
              )}
            >
              <span
                className={cx(
                  'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold uppercase',
                  aktif ? 'bg-primary text-primary-ink' : 'bg-inset text-ink-2',
                )}
              >
                {opsi.id}
              </span>
              <TeksDenganKode teks={opsi.teks} className="leading-relaxed" />
            </button>
          );
        })}
      </div>

      {jawaban.status === 'salah' && (
        <Alert tone="bad" title="Belum tepat, coba periksa lagi">
          <p className="text-xs">
            <TeksDenganKode teks={butir.pesanSalahRingkas} />
          </p>
          {opsiTerpilih && (
            <p className="mt-1 text-xs font-semibold">
              <TeksDenganKode teks={opsiTerpilih.penjelasan} />
            </p>
          )}
          <p className="mt-1.5 text-xs">
            <b>Petunjuk:</b> <TeksDenganKode teks={butir.petunjukPemandu} />
          </p>
        </Alert>
      )}

      {jawaban.status === 'benar' && opsiTerpilih && (
        <Alert tone="good" title="Jawaban kamu tepat">
          <p className="text-xs">
            <TeksDenganKode teks={opsiTerpilih.penjelasan} />
          </p>
        </Alert>
      )}

      <div className="flex justify-end">
        <Button
          variant="primary"
          size="sm"
          disabled={!jawaban.opsiDipilih || jawaban.status === 'benar'}
          onClick={onPeriksa}
        >
          Periksa Jawaban
        </Button>
      </div>
    </div>
  );
}

export default function VisualisasiStudiKasus(): React.JSX.Element {
  const [tahapAktif, setTahapAktif] = useState<number>(1);
  const [indeksFrame, setIndeksFrame] = useState<number>(2);
  const [sedangPutar, setSedangPutar] = useState<boolean>(false);
  const [laciKonsepTerbuka, setLaciKonsepTerbuka] = useState<boolean>(false);
  const [petunjukDipakai, setPetunjukDipakai] = useState<number>(0);
  const [petunjukAktifTampil, setPetunjukAktifTampil] = useState<boolean>(false);

  const [jawabanJejak, setJawabanJejak] = useState<StatusJawabanButir>({
    opsiDipilih: null,
    status: 'belum',
    percobaan: 0,
  });
  const [jawabanPrediksi, setJawabanPrediksi] = useState<StatusJawabanButir>({
    opsiDipilih: null,
    status: 'belum',
    percobaan: 0,
  });
  const [jawabanBatas, setJawabanBatas] = useState<StatusJawabanButir>({
    opsiDipilih: null,
    status: 'belum',
    percobaan: 0,
  });

  const frameAktif =
    FRAME_VISUALISASI_REMOVE_FIRST[indeksFrame] ?? FRAME_VISUALISASI_REMOVE_FIRST[0];
  const progres = KONTEKS_LATIHAN_AKTIF.progresUnit;
  const totalPercobaanSalah =
    (jawabanJejak.status === 'salah' ? jawabanJejak.percobaan : 0) +
    (jawabanPrediksi.status === 'salah' ? jawabanPrediksi.percobaan : 0) +
    (jawabanBatas.status === 'salah' ? jawabanBatas.percobaan : 0);

  useEffect(() => {
    if (!sedangPutar) return;
    const pewaktu = window.setInterval(() => {
      setIndeksFrame((sebelum) => {
        if (sebelum >= FRAME_VISUALISASI_REMOVE_FIRST.length - 1) {
          setSedangPutar(false);
          return sebelum;
        }
        return sebelum + 1;
      });
    }, 1100);
    return () => window.clearInterval(pewaktu);
  }, [sedangPutar]);

  function tanganiPeriksaButir(
    butir: ButirAsesmen,
    state: StatusJawabanButir,
    setState: React.Dispatch<React.SetStateAction<StatusJawabanButir>>,
  ): void {
    if (!state.opsiDipilih) return;
    const benar = state.opsiDipilih === butir.kunciId;
    setState((prev) => ({
      ...prev,
      status: benar ? 'benar' : 'salah',
      percobaan: prev.percobaan + (benar ? 0 : 1),
    }));
    if (benar) {
      toast({ text: `Bagus, jawaban pada ${butir.labelTujuan} sudah tepat.`, tone: 'good' });
    } else {
      toast({ text: 'Jawaban belum tepat. Coba baca petunjuk di bawah soal.', tone: 'bad' });
    }
  }

  function tanganiBukaPetunjuk(): void {
    if (petunjukDipakai >= progres.batasPetunjukMandiri) {
      toast({
        text: 'Batas petunjuk mandiri terlampaui, sesi ini dicatat dengan bantuan.',
        tone: 'bad',
      });
    } else {
      toast({ text: 'Petunjuk ditampilkan. Masih terhitung sesi mandiri.', tone: 'good' });
    }
    setPetunjukDipakai((h) => h + 1);
    setPetunjukAktifTampil(true);
  }

  const sisaPetunjukMandiri = Math.max(0, progres.batasPetunjukMandiri - petunjukDipakai);
  const masihMandiri =
    totalPercobaanSalah <= progres.batasSalahMandiri &&
    petunjukDipakai <= progres.batasPetunjukMandiri;

  return (
    <>
      <AppFrame
        title={`${KONTEKS_LATIHAN_AKTIF.topik} · ${KONTEKS_LATIHAN_AKTIF.operasiPolos} · Level ${KONTEKS_LATIHAN_AKTIF.tingkat}`}
        layout="3b"
        toolbar={
          <>
            <Button variant="ghost" size="sm" icon={IconArrowLeft} to="topik/peta-operasi">
              Kembali
            </Button>
            <Chip tone="warn" size="sm">
              Sesi ke-{KONTEKS_LATIHAN_AKTIF.sesiKe} · {KONTEKS_LATIHAN_AKTIF.tagKasus}
            </Chip>
            <Button
              variant="surface"
              size="sm"
              icon={IconBook2}
              onClick={() => setLaciKonsepTerbuka(true)}
            >
              Buka Konsep
            </Button>
          </>
        }
      >
        <Pane className="xl:col-span-2" scroll>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-2 pb-3">
            <Steps
              steps={DAFTAR_TAHAPAN_LATIHAN}
              current={tahapAktif}
              onSelect={(idx) => {
                if (idx === 1 || idx === 2) {
                  setTahapAktif(idx);
                } else if (idx === 0) {
                  setLaciKonsepTerbuka(true);
                }
              }}
            />
            <div className="flex items-center gap-1.5">
              <Button
                variant={tahapAktif === 1 ? 'primary' : 'soft'}
                size="sm"
                onClick={() => setTahapAktif(1)}
              >
                Tahap 2 · Visualisasi
              </Button>
              <Button
                variant={tahapAktif === 2 ? 'primary' : 'soft'}
                size="sm"
                onClick={() => setTahapAktif(2)}
              >
                Tahap 3 · Studi Kasus
              </Button>
            </div>
          </div>

          {tahapAktif === 1 && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="tg-caps">
                    Tahap 2 dari 6 · Visualisasi {KONTEKS_LATIHAN_AKTIF.konteksCerita}
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-ink">
                    {frameAktif.kodeLangkah} · <TeksDenganKode teks={frameAktif.judulLangkah} />
                  </h2>
                </div>
                <Chip tone="line" size="sm">
                  Langkah {indeksFrame + 1} dari {FRAME_VISUALISASI_REMOVE_FIRST.length}
                </Chip>
              </div>

              <VisualisasiSll
                daftarNode={frameAktif.daftarNode}
                pointerHead={frameAktif.pointerHead}
                pointerTail={frameAktif.pointerTail}
                pointerTemp={frameAktif.pointerTemp}
                ukuran={frameAktif.ukuran}
                nilaiKembali={frameAktif.nilaiKembali}
              />

              <div className="tg-inset flex flex-col gap-3 p-4">
                <p className="text-sm font-medium text-ink">
                  <TeksDenganKode teks={frameAktif.narasiLengkap} />
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button
                      variant="line"
                      size="sm"
                      icon={IconPlayerSkipBack}
                      onClick={() => {
                        setSedangPutar(false);
                        setIndeksFrame(0);
                      }}
                    >
                      Awal
                    </Button>
                    <Button
                      variant="line"
                      size="sm"
                      icon={IconChevronLeft}
                      disabled={indeksFrame === 0}
                      onClick={() => {
                        setSedangPutar(false);
                        setIndeksFrame((i) => Math.max(0, i - 1));
                      }}
                    >
                      Sebelumnya
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      icon={sedangPutar ? IconPlayerPause : IconPlayerPlay}
                      onClick={() => {
                        if (indeksFrame >= FRAME_VISUALISASI_REMOVE_FIRST.length - 1) {
                          setIndeksFrame(0);
                        }
                        setSedangPutar((p) => !p);
                      }}
                    >
                      {sedangPutar ? 'Jeda' : 'Putar'}
                    </Button>
                    <Button
                      variant="accent"
                      size="sm"
                      iconEnd={IconChevronRight}
                      disabled={indeksFrame >= FRAME_VISUALISASI_REMOVE_FIRST.length - 1}
                      onClick={() => {
                        setSedangPutar(false);
                        setIndeksFrame((i) =>
                          Math.min(FRAME_VISUALISASI_REMOVE_FIRST.length - 1, i + 1),
                        );
                      }}
                    >
                      Langkah Berikutnya
                    </Button>
                  </div>
                  <div className="text-xs font-bold text-ink-2">
                    <TeksDenganKode teks={frameAktif.narasiSingkat} />
                  </div>
                </div>
              </div>

              <KartuButirInteraktif
                butir={BUTIR_JEJAK_VISUALISASI}
                jawaban={jawabanJejak}
                onPilihOpsi={(idOpsi) =>
                  setJawabanJejak((prev) => ({ ...prev, opsiDipilih: idOpsi }))
                }
                onPeriksa={() =>
                  tanganiPeriksaButir(BUTIR_JEJAK_VISUALISASI, jawabanJejak, setJawabanJejak)
                }
              />
            </div>
          )}

          {tahapAktif === 2 && (
            <div className="flex flex-col gap-4 pt-1">
              <div>
                <span className="tg-caps">
                  Tahap 3 dari 6 · Studi Kasus · {KONTEKS_LATIHAN_AKTIF.tagKasus}
                </span>
                <h2 className="font-display text-xl font-extrabold text-ink">
                  {KONTEKS_LATIHAN_AKTIF.konteksCerita}
                </h2>
              </div>

              <div className="tg-inset p-4">
                <p className="text-sm font-medium leading-relaxed text-ink">
                  <TeksDenganKode teks={KONTEKS_LATIHAN_AKTIF.narasiKasus} />
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="tg-inset flex flex-col gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <span className="tg-caps">Kondisi Awal</span>
                    <Chip tone="info" size="sm">
                      Data awal tersedia
                    </Chip>
                  </div>
                  <VisualisasiSll
                    daftarNode={FRAME_VISUALISASI_REMOVE_FIRST[0].daftarNode}
                    pointerHead={FRAME_VISUALISASI_REMOVE_FIRST[0].pointerHead}
                    pointerTail={FRAME_VISUALISASI_REMOVE_FIRST[0].pointerTail}
                    ukuran={FRAME_VISUALISASI_REMOVE_FIRST[0].ukuran}
                    judul="Antrean Sebelum Diproses"
                    ringkas
                  />
                  <div className="text-xs text-ink-2">
                    Operasi yang dijalankan:{' '}
                    <TeksDenganKode teks={KONTEKS_LATIHAN_AKTIF.dataAwalRingkas.operasiDipanggil} />
                  </div>
                </div>

                <div
                  className={cx(
                    'flex flex-col gap-2 rounded-2xl p-4',
                    jawabanPrediksi.status === 'benar' ? 'bg-good text-ink' : 'tg-inset',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="tg-caps">Hasil Akhir</span>
                    <Chip
                      tone={jawabanPrediksi.status === 'benar' ? 'ink' : 'warn'}
                      size="sm"
                      icon={jawabanPrediksi.status === 'benar' ? IconEye : IconEyeOff}
                    >
                      {jawabanPrediksi.status === 'benar' ? 'Terbuka' : 'Tebak Hasil'}
                    </Chip>
                  </div>
                  {jawabanPrediksi.status === 'benar' ? (
                    <>
                      <VisualisasiSll
                        daftarNode={FRAME_VISUALISASI_REMOVE_FIRST[5].daftarNode}
                        pointerHead={FRAME_VISUALISASI_REMOVE_FIRST[5].pointerHead}
                        pointerTail={FRAME_VISUALISASI_REMOVE_FIRST[5].pointerTail}
                        ukuran={FRAME_VISUALISASI_REMOVE_FIRST[5].ukuran}
                        nilaiKembali={FRAME_VISUALISASI_REMOVE_FIRST[5].nilaiKembali}
                        judul="Antrean Setelah Diproses"
                        ringkas
                      />
                      <div className="text-xs font-semibold">
                        Nilai yang dikembalikan:{' '}
                        <TeksDenganKode teks={KONTEKS_LATIHAN_AKTIF.hasilAkhirDiharapkan.nilaiKembali} />
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
                      <Icon icon={IconEyeOff} size={24} className="text-ink-3" />
                      <p className="text-xs font-semibold text-ink-2">
                        Pada Level 2, hasil akhir disembunyikan dulu. Jawab soal Tebak Hasil Akhir
                        di bawah untuk melihat visualisasi lengkapnya.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <KartuButirInteraktif
                butir={BUTIR_PREDIKSI_HASIL}
                jawaban={jawabanPrediksi}
                onPilihOpsi={(idOpsi) =>
                  setJawabanPrediksi((prev) => ({ ...prev, opsiDipilih: idOpsi }))
                }
                onPeriksa={() =>
                  tanganiPeriksaButir(BUTIR_PREDIKSI_HASIL, jawabanPrediksi, setJawabanPrediksi)
                }
              />

              <KartuButirInteraktif
                butir={BUTIR_ATURAN_BATAS}
                jawaban={jawabanBatas}
                onPilihOpsi={(idOpsi) =>
                  setJawabanBatas((prev) => ({ ...prev, opsiDipilih: idOpsi }))
                }
                onPeriksa={() =>
                  tanganiPeriksaButir(BUTIR_ATURAN_BATAS, jawabanBatas, setJawabanBatas)
                }
              />
            </div>
          )}

          {petunjukAktifTampil && (
            <Alert tone="warn" title="Petunjuk Belajar">
              <p className="text-xs">
                <TeksDenganKode
                  teks={
                    tahapAktif === 1
                      ? BUTIR_JEJAK_VISUALISASI.petunjukPemandu
                      : `${BUTIR_PREDIKSI_HASIL.petunjukPemandu} ${BUTIR_ATURAN_BATAS.petunjukPemandu}`
                  }
                />
              </p>
            </Alert>
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line-2 pt-3">
            <Button variant="line" size="sm" icon={IconBulb} onClick={tanganiBukaPetunjuk}>
              Petunjuk · Sisa {sisaPetunjukMandiri}
            </Button>
            <div className="flex items-center gap-2">
              {tahapAktif === 2 && (
                <Button variant="soft" size="sm" onClick={() => setTahapAktif(1)}>
                  Lihat Visualisasi
                </Button>
              )}
              <Button
                variant="accent"
                size="sm"
                iconEnd={IconArrowRight}
                to={tahapAktif === 2 ? 'latihan/identifikasi-pseudocode' : undefined}
                onClick={
                  tahapAktif === 1
                    ? () => {
                        setTahapAktif(2);
                        setPetunjukAktifTampil(false);
                        toast({ text: 'Lanjut ke Tahap 3 · Studi Kasus.', tone: 'good' });
                      }
                    : undefined
                }
              >
                {tahapAktif === 1 ? 'Lanjut ke Studi Kasus' : 'Lanjut ke Urutan Langkah'}
              </Button>
            </div>
          </div>
        </Pane>

        <Pane inset scroll>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-extrabold text-ink">Progres Level Ini</h2>
            <Chip tone="warn" size="sm">
              Level {KONTEKS_LATIHAN_AKTIF.tingkat}
            </Chip>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-2xl bg-surface p-3.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-ink-2">Sesi Mandiri</span>
                <span className="text-ink">
                  {progres.sesiMandiri} / {progres.targetSesiMandiri}
                </span>
              </div>
              <Track
                value={hitungPersentase(progres.sesiMandiri, progres.targetSesiMandiri)}
                tone="primary"
                size="thin"
                label="Progres sesi mandiri"
                className="mt-2"
              />
            </div>

            <div className="rounded-2xl bg-surface p-3.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1 text-ink-2">
                  <Icon icon={IconFlame} size={14} />
                  Beruntun Mandiri
                </span>
                <span className="text-ink">
                  {progres.beruntunMandiri} / {progres.targetBeruntun}
                </span>
              </div>
              <Track
                value={hitungPersentase(progres.beruntunMandiri, progres.targetBeruntun)}
                tone="accent"
                size="thin"
                label="Progres beruntun mandiri"
                className="mt-2"
              />
            </div>

            <div className="rounded-2xl bg-surface p-3.5">
              <span className="tg-caps">Kasus Wajib Level {KONTEKS_LATIHAN_AKTIF.tingkat}</span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {progres.kasusWajib.map((kasus) => (
                  <Chip
                    key={kasus.tag}
                    tone={kasus.terpenuhi ? 'good' : 'line'}
                    size="sm"
                    icon={kasus.terpenuhi ? IconCheck : IconX}
                  >
                    {kasus.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-surface p-3.5 text-xs">
              <span className="tg-caps">Sesi ke-{KONTEKS_LATIHAN_AKTIF.sesiKe} · Sedang Aktif</span>
              <ul className="mt-2 space-y-1.5 font-semibold text-ink-2">
                <li className="flex justify-between">
                  <span>Jawaban salah</span>
                  <span className="text-ink">
                    {totalPercobaanSalah} / {progres.batasSalahMandiri}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Petunjuk dibuka</span>
                  <span className="text-ink">
                    {petunjukDipakai} / {progres.batasPetunjukMandiri}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Status latihan</span>
                  <Chip tone={masihMandiri ? 'good' : 'bad'} size="sm">
                    {masihMandiri ? 'Mandiri' : 'Dengan Bantuan'}
                  </Chip>
                </li>
              </ul>
            </div>
          </div>
        </Pane>
      </AppFrame>

      <Drawer
        open={laciKonsepTerbuka}
        onClose={() => setLaciKonsepTerbuka(false)}
        title={`Konsep · ${KONTEKS_LATIHAN_AKTIF.operasiPolos}`}
      >
        <Chip tone="info" size="sm">
          Ringkasan Materi · Level {KONTEKS_LATIHAN_AKTIF.tingkat}
        </Chip>
        <ul className="space-y-2.5 text-sm leading-relaxed text-ink-2">
          {KONTEKS_LATIHAN_AKTIF.ringkasanKonsep.map((poin) => (
            <li key={poin} className="tg-inset p-3 text-ink">
              <TeksDenganKode teks={poin} />
            </li>
          ))}
        </ul>
      </Drawer>
    </>
  );
}
