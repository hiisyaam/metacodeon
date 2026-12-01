import {
  IconArrowLeft,
  IconArrowRight,
  IconBook2,
  IconBulb,
  IconCheck,
  IconFlame,
  IconRefresh,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns';
import { type StatusSlotEvaluasi, SusunKartu } from '@/components/pembelajaran/SusunKartu';
import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { Alert, Button, Chip, Drawer, Icon, Steps, Track } from '@/components/ui';
import {
  BANK_IDENTIFIKASI_L2,
  BANK_PSEUDOCODE_L2,
  BUTIR_EVALUASI_PSEUDOCODE,
  type KartuLangkah,
  PETUNJUK_TAHAP_SUSUN,
  SLOT_IDENTIFIKASI_L2,
  SLOT_PSEUDOCODE_L2,
  type SlotSusunKartu,
} from '@/data/dataLatihanSusunKartu';
import { DAFTAR_TAHAPAN_LATIHAN, KONTEKS_LATIHAN_AKTIF } from '@/data/dataLatihanVisualisasi';
import { hitungPersentase } from '@/data/dataMateri';
import { cx } from '@/lib/cx';
import { toast } from '@/lib/toast';

function evaluasiSusunan(
  daftarSlot: SlotSusunKartu[],
  isian: Record<string, string>,
  daftarKartu: KartuLangkah[],
): {
  hasilSlot: Record<string, StatusSlotEvaluasi>;
  semuaBenar: boolean;
  catatanPengecoh: string[];
  jumlahSalah: number;
} {
  const petaKartu = new Map(daftarKartu.map((k) => [k.id, k]));
  const hasilSlot: Record<string, StatusSlotEvaluasi> = {};
  const catatanPengecoh: string[] = [];
  let jumlahSalah = 0;

  for (const slot of daftarSlot) {
    if (slot.terkunci) continue;
    const idTerisi = isian[slot.idSlot];
    if (!idTerisi) {
      hasilSlot[slot.idSlot] = 'salah';
      jumlahSalah += 1;
      continue;
    }
    const kartu = petaKartu.get(idTerisi);
    const boleh = slot.setaraDengan ? slot.setaraDengan.includes(idTerisi) : idTerisi === slot.kunciId;
    if (boleh) {
      hasilSlot[slot.idSlot] = 'benar';
    } else {
      hasilSlot[slot.idSlot] = 'salah';
      jumlahSalah += 1;
      if (kartu?.pengecoh && kartu.alasanPengecoh) {
        catatanPengecoh.push(`Slot ${slot.nomor}: ${kartu.alasanPengecoh}`);
      }
    }
  }

  return {
    hasilSlot,
    semuaBenar: jumlahSalah === 0,
    catatanPengecoh,
    jumlahSalah,
  };
}

export default function IdentifikasiPseudocode(): React.JSX.Element {
  const [tahapAktif, setTahapAktif] = useState<number>(3);
  const [laciKonsepTerbuka, setLaciKonsepTerbuka] = useState<boolean>(false);
  const [petunjukDipakai, setPetunjukDipakai] = useState<number>(0);
  const [petunjukTampil, setPetunjukTampil] = useState<boolean>(false);
  const [percobaanSalah, setPercobaanSalah] = useState<number>(0);

  const [isianIdentifikasi, setIsianIdentifikasi] = useState<Record<string, string>>({
    s1: 'L1',
    s3: 'L3',
  });
  const [hasilIdentifikasi, setHasilIdentifikasi] = useState<Record<string, StatusSlotEvaluasi>>({});
  const [umpanIdentifikasi, setUmpanIdentifikasi] = useState<{
    nada: 'good' | 'bad';
    judul: string;
    detail: string;
  } | null>(null);

  const [isianPseudocode, setIsianPseudocode] = useState<Record<string, string>>({
    p2: 'P2',
    p4: 'P4',
    p9: 'P9',
  });
  const [hasilPseudocode, setHasilPseudocode] = useState<Record<string, StatusSlotEvaluasi>>({});
  const [umpanPseudocode, setUmpanPseudocode] = useState<{
    nada: 'good' | 'bad';
    judul: string;
    detail: string;
  } | null>(null);

  const [opsiEvaluasi, setOpsiEvaluasi] = useState<string | null>(null);
  const [statusEvaluasi, setStatusEvaluasi] = useState<'belum' | 'benar' | 'salah'>('belum');

  const progres = KONTEKS_LATIHAN_AKTIF.progresUnit;
  const sisaPetunjukMandiri = Math.max(0, progres.batasPetunjukMandiri - petunjukDipakai);
  const masihMandiri =
    percobaanSalah <= progres.batasSalahMandiri && petunjukDipakai <= progres.batasPetunjukMandiri;

  function tanganiTaruhKartu(
    setIsian: React.Dispatch<React.SetStateAction<Record<string, string>>>,
    setHasil: React.Dispatch<React.SetStateAction<Record<string, StatusSlotEvaluasi>>>,
    idSlot: string,
    idKartu: string,
  ): void {
    setIsian((prev) => {
      const salinan = { ...prev };
      for (const [kunci, nilai] of Object.entries(salinan)) {
        if (nilai === idKartu) delete salinan[kunci];
      }
      salinan[idSlot] = idKartu;
      return salinan;
    });
    setHasil((prev) => {
      const salinan = { ...prev };
      delete salinan[idSlot];
      return salinan;
    });
  }

  function tanganiLepasKartu(
    setIsian: React.Dispatch<React.SetStateAction<Record<string, string>>>,
    setHasil: React.Dispatch<React.SetStateAction<Record<string, StatusSlotEvaluasi>>>,
    idSlot: string,
  ): void {
    setIsian((prev) => {
      const salinan = { ...prev };
      delete salinan[idSlot];
      return salinan;
    });
    setHasil((prev) => {
      const salinan = { ...prev };
      delete salinan[idSlot];
      return salinan;
    });
  }

  function tanganiPeriksaSusunan(): void {
    if (tahapAktif === 3) {
      const ev = evaluasiSusunan(SLOT_IDENTIFIKASI_L2, isianIdentifikasi, BANK_IDENTIFIKASI_L2);
      setHasilIdentifikasi(ev.hasilSlot);
      if (ev.semuaBenar) {
        setUmpanIdentifikasi({
          nada: 'good',
          judul: 'Susunan langkah sudah tepat',
          detail:
            'Ketujuh langkah penghapusan node paling depan sudah berurutan benar tanpa kartu pengecoh.',
        });
        toast({ text: 'Susunan langkah penyelesaian sudah tepat.', tone: 'good' });
      } else {
        setPercobaanSalah((n) => n + 1);
        setUmpanIdentifikasi({
          nada: 'bad',
          judul: 'Urutan langkah belum tepat',
          detail:
            ev.catatanPengecoh.length > 0
              ? ev.catatanPengecoh.join(' ')
              : `Masih ada ${ev.jumlahSalah} slot yang kosong atau keliru urutannya. Petunjuk: ${PETUNJUK_TAHAP_SUSUN.identifikasi}`,
        });
        toast({ text: 'Masih ada slot yang belum tepat pada Tahap 4.', tone: 'bad' });
      }
      return;
    }

    const ev = evaluasiSusunan(SLOT_PSEUDOCODE_L2, isianPseudocode, BANK_PSEUDOCODE_L2);
    setHasilPseudocode(ev.hasilSlot);
    if (ev.semuaBenar) {
      setUmpanPseudocode({
        nada: 'good',
        judul: 'Susunan blok pseudocode sudah tepat',
        detail:
          'Semua baris pseudocode sudah terpasang benar. Lanjutkan dengan menjawab cek logika cabang di bawah.',
      });
      toast({ text: 'Susunan pseudocode tepat. Lanjut cek logika cabang.', tone: 'good' });
    } else {
      setPercobaanSalah((n) => n + 1);
      setUmpanPseudocode({
        nada: 'bad',
        judul: 'Susunan pseudocode belum tepat',
        detail:
          ev.catatanPengecoh.length > 0
            ? ev.catatanPengecoh.join(' ')
            : `Masih ada ${ev.jumlahSalah} baris yang kosong atau keliru. Petunjuk: ${PETUNJUK_TAHAP_SUSUN.pseudocode}`,
      });
      toast({ text: 'Masih ada baris pseudocode yang belum tepat.', tone: 'bad' });
    }
  }

  function tanganiResetSusunan(): void {
    if (tahapAktif === 3) {
      setIsianIdentifikasi({});
      setHasilIdentifikasi({});
      setUmpanIdentifikasi(null);
    } else {
      setIsianPseudocode({});
      setHasilPseudocode({});
      setUmpanPseudocode(null);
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
    setPetunjukTampil(true);
  }

  function tanganiPeriksaEvaluasi(): void {
    if (!opsiEvaluasi) return;
    const benar = opsiEvaluasi === BUTIR_EVALUASI_PSEUDOCODE.kunciId;
    setStatusEvaluasi(benar ? 'benar' : 'salah');
    if (benar) {
      toast({ text: 'Jawaban cek logika cabang tepat.', tone: 'good' });
    } else {
      setPercobaanSalah((n) => n + 1);
      toast({ text: 'Jawaban belum tepat. Periksa kasus satu elemen.', tone: 'bad' });
    }
  }

  return (
    <>
      <AppFrame
        title={`${KONTEKS_LATIHAN_AKTIF.topik} · ${KONTEKS_LATIHAN_AKTIF.operasiPolos} · Level ${KONTEKS_LATIHAN_AKTIF.tingkat}`}
        layout="3b"
        toolbar={
          <>
            <Button
              variant="ghost"
              size="sm"
              icon={IconArrowLeft}
              to="latihan/visualisasi-studi-kasus"
            >
              Tahap 2 dan 3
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
                if (idx === 3 || idx === 4) setTahapAktif(idx);
                else if (idx === 0) setLaciKonsepTerbuka(true);
              }}
            />
            <div className="flex items-center gap-1.5">
              <Button
                variant={tahapAktif === 3 ? 'primary' : 'soft'}
                size="sm"
                onClick={() => {
                  setTahapAktif(3);
                  setPetunjukTampil(false);
                }}
              >
                Tahap 4 · Urutan Langkah
              </Button>
              <Button
                variant={tahapAktif === 4 ? 'primary' : 'soft'}
                size="sm"
                onClick={() => {
                  setTahapAktif(4);
                  setPetunjukTampil(false);
                }}
              >
                Tahap 5 · Pseudocode
              </Button>
            </div>
          </div>

          {tahapAktif === 3 && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="tg-caps">
                    Tahap 4 dari 6 · Urutan Langkah · Level 2: 4 slot kosong, 2 kartu pengecoh
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-ink">
                    Susun Urutan Langkah <TeksDenganKode teks="`removeFirst()`" />
                  </h2>
                </div>
                <Chip tone="info" size="sm">
                  Susun Langkah Penyelesaian
                </Chip>
              </div>

              <SusunKartu
                judulBank="Pilihan Kartu Langkah"
                judulSlot="Urutan Langkah 1 sampai 7"
                daftarKartu={BANK_IDENTIFIKASI_L2}
                daftarSlot={SLOT_IDENTIFIKASI_L2}
                isianSlot={isianIdentifikasi}
                hasilSlot={hasilIdentifikasi}
                onTaruhKartu={(idSlot, idKartu) =>
                  tanganiTaruhKartu(setIsianIdentifikasi, setHasilIdentifikasi, idSlot, idKartu)
                }
                onLepasKartu={(idSlot) =>
                  tanganiLepasKartu(setIsianIdentifikasi, setHasilIdentifikasi, idSlot)
                }
              />

              {umpanIdentifikasi && (
                <Alert tone={umpanIdentifikasi.nada} title={umpanIdentifikasi.judul}>
                  <p className="text-xs">
                    <TeksDenganKode teks={umpanIdentifikasi.detail} />
                  </p>
                </Alert>
              )}
            </div>
          )}

          {tahapAktif === 4 && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="tg-caps">
                    Tahap 5 dari 6 · Pseudocode · Level 2: kerangka tersedia, 7 baris kosong, 2 pengecoh
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-ink">
                    Susun Blok Pseudocode <TeksDenganKode teks="`removeFirst()`" />
                  </h2>
                </div>
                <Chip tone="info" size="sm">
                  Susun Alur &amp; Cek Logika
                </Chip>
              </div>

              <SusunKartu
                judulBank="Pilihan Blok Pseudocode"
                judulSlot="Susunan Pseudocode Berindentasi"
                daftarKartu={BANK_PSEUDOCODE_L2}
                daftarSlot={SLOT_PSEUDOCODE_L2}
                isianSlot={isianPseudocode}
                hasilSlot={hasilPseudocode}
                denganIndentasi
                izinkanUbahIndentasi
                onTaruhKartu={(idSlot, idKartu) =>
                  tanganiTaruhKartu(setIsianPseudocode, setHasilPseudocode, idSlot, idKartu)
                }
                onLepasKartu={(idSlot) =>
                  tanganiLepasKartu(setIsianPseudocode, setHasilPseudocode, idSlot)
                }
              />

              {umpanPseudocode && (
                <Alert tone={umpanPseudocode.nada} title={umpanPseudocode.judul}>
                  <p className="text-xs">
                    <TeksDenganKode teks={umpanPseudocode.detail} />
                  </p>
                </Alert>
              )}

              <div className="tg-inset flex flex-col gap-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Chip tone="info" size="sm">
                    {BUTIR_EVALUASI_PSEUDOCODE.labelTujuan}
                  </Chip>
                  {statusEvaluasi === 'benar' && (
                    <Chip tone="good" size="sm" icon={IconCheck}>
                      Jawaban benar
                    </Chip>
                  )}
                </div>
                <p className="text-sm font-bold text-ink">
                  <TeksDenganKode teks={BUTIR_EVALUASI_PSEUDOCODE.pertanyaan} />
                </p>
                <div className="flex flex-col gap-2">
                  {BUTIR_EVALUASI_PSEUDOCODE.opsi.map((opsi) => {
                    const aktif = opsiEvaluasi === opsi.id;
                    return (
                      <button
                        key={opsi.id}
                        type="button"
                        onClick={() => setOpsiEvaluasi(opsi.id)}
                        className={cx(
                          'flex items-start gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer',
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
                {statusEvaluasi === 'salah' && (
                  <Alert tone="bad" title="Belum tepat, periksa lagi cabang logikanya">
                    <p className="text-xs">
                      <TeksDenganKode teks={BUTIR_EVALUASI_PSEUDOCODE.pesanSalahRingkas} />
                    </p>
                    <p className="mt-1 text-xs">
                      <b>Petunjuk:</b> <TeksDenganKode teks={BUTIR_EVALUASI_PSEUDOCODE.petunjukPemandu} />
                    </p>
                  </Alert>
                )}
                {statusEvaluasi === 'benar' && (
                  <Alert tone="good" title="Jawaban kamu tepat">
                    <p className="text-xs">
                      <TeksDenganKode
                        teks={
                          BUTIR_EVALUASI_PSEUDOCODE.opsi.find((o) => o.id === opsiEvaluasi)?.penjelasan ??
                          ''
                        }
                      />
                    </p>
                  </Alert>
                )}
                <div className="flex justify-end">
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={!opsiEvaluasi || statusEvaluasi === 'benar'}
                    onClick={tanganiPeriksaEvaluasi}
                  >
                    Periksa Jawaban
                  </Button>
                </div>
              </div>
            </div>
          )}

          {petunjukTampil && (
            <Alert tone="warn" title="Petunjuk Belajar">
              <p className="text-xs">
                <TeksDenganKode
                  teks={
                    tahapAktif === 3
                      ? PETUNJUK_TAHAP_SUSUN.identifikasi
                      : PETUNJUK_TAHAP_SUSUN.pseudocode
                  }
                />
              </p>
            </Alert>
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line-2 pt-3">
            <div className="flex items-center gap-2">
              <Button variant="line" size="sm" icon={IconBulb} onClick={tanganiBukaPetunjuk}>
                Petunjuk · Sisa {sisaPetunjukMandiri}
              </Button>
              <Button variant="soft" size="sm" icon={IconRefresh} onClick={tanganiResetSusunan}>
                Reset Slot
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm" onClick={tanganiPeriksaSusunan}>
                Periksa Susunan
              </Button>
              <Button
                variant="accent"
                size="sm"
                iconEnd={IconArrowRight}
                to={tahapAktif === 4 ? 'latihan/kode-java' : undefined}
                onClick={
                  tahapAktif === 3
                    ? () => {
                        setTahapAktif(4);
                        setPetunjukTampil(false);
                        toast({ text: 'Lanjut ke Tahap 5 · Pseudocode.', tone: 'good' });
                      }
                    : undefined
                }
              >
                {tahapAktif === 3 ? 'Lanjut ke Pseudocode' : 'Lanjut ke Kode Java'}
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
                  <span>Percobaan salah</span>
                  <span className="text-ink">
                    {percobaanSalah} / {progres.batasSalahMandiri}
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
