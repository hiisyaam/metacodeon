import {
  IconArrowLeft,
  IconBook2,
  IconBug,
  IconBulb,
  IconCheck,
  IconCode,
  IconFlame,
  IconLock,
  IconPlayerPlay,
  IconRefresh,
  IconSparkles,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns';
import { TeksDenganKode } from '@/components/pembelajaran/TeksDenganKode';
import { VisualisasiSll } from '@/components/pembelajaran/VisualisasiSll';
import { Alert, Button, Chip, Drawer, Icon, Segmented, Steps, Track } from '@/components/ui';
import {
  BUTIR_UJI_PROGRAM,
  BUTIR_VARIABEL_TIPE,
  type HasilEksekusiJava,
  jalankanEvaluasiJava,
  KODE_NODE_JAVA_REFERENSI,
  type ModeLevelJava,
  TEMPLATE_KODE_L2_AWAL,
  TEMPLATE_KODE_L5_AWAL,
} from '@/data/dataLatihanKodeJava';
import { DAFTAR_TAHAPAN_LATIHAN, KONTEKS_LATIHAN_AKTIF } from '@/data/dataLatihanVisualisasi';
import { hitungPersentase } from '@/data/dataMateri';
import { cx } from '@/lib/cx';
import { toast } from '@/lib/toast';

export default function KodeJava(): React.JSX.Element {
  const [modeLevel, setModeLevel] = useState<ModeLevelJava>('L2');
  const [tabBerkas, setTabBerkas] = useState<'sll' | 'node'>('sll');
  const [kodeEditor, setKodeEditor] = useState<string>(TEMPLATE_KODE_L2_AWAL);
  const [tokenL0Satu, setTokenL0Satu] = useState<string>('head.next');
  const [tokenL0Dua, setTokenL0Dua] = useState<string>('size--');

  const [hasilUji, setHasilUji] = useState<HasilEksekusiJava>(() =>
    jalankanEvaluasiJava('L2', TEMPLATE_KODE_L2_AWAL, 'head.next', 'size--'),
  );
  const [ujiDipilihId, setUjiDipilihId] = useState<string>('u3');

  const [opsiVariabel, setOpsiVariabel] = useState<string | null>('a');
  const [statusVariabel, setStatusVariabel] = useState<'belum' | 'benar' | 'salah'>('benar');

  const [opsiBug, setOpsiBug] = useState<string | null>(null);
  const [statusBug, setStatusBug] = useState<'belum' | 'benar' | 'salah'>('belum');

  const [laciKonsepTerbuka, setLaciKonsepTerbuka] = useState<boolean>(false);
  const [petunjukDipakai, setPetunjukDipakai] = useState<number>(0);
  const [runGagal, setRunGagal] = useState<number>(1);

  const progres = KONTEKS_LATIHAN_AKTIF.progresUnit;
  const ujiAktif =
    hasilUji.daftarUji.find((u) => u.id === ujiDipilihId) ?? hasilUji.daftarUji[0] ?? null;
  const sisaPetunjukMandiri = Math.max(0, progres.batasPetunjukMandiri - petunjukDipakai);
  const masihMandiri = runGagal <= 4 && petunjukDipakai <= progres.batasPetunjukMandiri;

  function tanganiGantiModeLevel(modeBaru: string): void {
    const mode = modeBaru as ModeLevelJava;
    setModeLevel(mode);
    setTabBerkas('sll');
    if (mode === 'L2') {
      setKodeEditor(TEMPLATE_KODE_L2_AWAL);
      const res = jalankanEvaluasiJava('L2', TEMPLATE_KODE_L2_AWAL, tokenL0Satu, tokenL0Dua);
      setHasilUji(res);
      setUjiDipilihId('u3');
    } else if (mode === 'L5') {
      setKodeEditor(TEMPLATE_KODE_L5_AWAL);
      const res = jalankanEvaluasiJava('L5', TEMPLATE_KODE_L5_AWAL, tokenL0Satu, tokenL0Dua);
      setHasilUji(res);
      setUjiDipilihId('u1');
    } else {
      const res = jalankanEvaluasiJava('L0', kodeEditor, tokenL0Satu, tokenL0Dua);
      setHasilUji(res);
      setUjiDipilihId('u1');
    }
  }

  function tanganiJalankanUji(): void {
    const res = jalankanEvaluasiJava(modeLevel, kodeEditor, tokenL0Satu, tokenL0Dua);
    setHasilUji(res);
    const gagalPertama = res.daftarUji.find((u) => !u.lulus);
    setUjiDipilihId(gagalPertama?.id ?? res.daftarUji[0]?.id ?? 'u1');

    if (res.status === 'berhasil') {
      toast({
        text: `Semua uji lulus, ${res.jumlahLulus} dari ${res.totalUji} dalam ${res.waktuDetik}.`,
        tone: 'good',
      });
    } else {
      setRunGagal((n) => n + 1);
      toast({
        text:
          res.status === 'gagal_kompilasi'
            ? 'Kode belum bisa dijalankan. Periksa pesan kesalahan pada baris yang ditandai.'
            : `Masih ada kasus uji yang gagal, ${res.jumlahLulus} dari ${res.totalUji} lulus.`,
        tone: 'bad',
      });
    }
  }

  function tanganiTerapkanPerbaikan(): void {
    const kodeBenar = TEMPLATE_KODE_L2_AWAL.replace(
      'head = null;',
      'head = null;\n            tail = null;',
    );
    setKodeEditor(kodeBenar);
    const res = jalankanEvaluasiJava(modeLevel, kodeBenar, 'head.next', 'size--');
    setHasilUji(res);
    setUjiDipilihId('u3');
    toast({
      text: 'Perbaikan tail = null; diterapkan dan seluruh 3 uji lulus.',
      tone: 'good',
    });
  }

  return (
    <>
      <AppFrame
        title={`${KONTEKS_LATIHAN_AKTIF.topik} · ${KONTEKS_LATIHAN_AKTIF.operasiPolos} · Tahap 6: Kode Java`}
        layout="3b"
        toolbar={
          <>
            <Button
              variant="ghost"
              size="sm"
              icon={IconArrowLeft}
              to="latihan/identifikasi-pseudocode"
            >
              Tahap 4 dan 5
            </Button>
            <Segmented
              value={modeLevel}
              onChange={tanganiGantiModeLevel}
              label="Mode kesulitan kode Java"
              options={[
                { value: 'L0', label: 'Level 0 · Rumpang' },
                { value: 'L2', label: 'Level 2 · Baris Kosong' },
                { value: 'L5', label: 'Level 5 · Mandiri' },
              ]}
            />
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
              current={5}
              onSelect={(idx) => {
                if (idx === 0) setLaciKonsepTerbuka(true);
              }}
            />
            <Chip tone="info" size="sm">
              Implementasi dan Pengujian Java
            </Chip>
          </div>

          <div className="tg-inset flex flex-wrap items-center justify-between gap-3 p-3.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Chip tone={statusVariabel === 'benar' ? 'good' : 'bad'} size="sm" icon={IconCheck}>
                {BUTIR_VARIABEL_TIPE.labelTujuan}
              </Chip>
              <span className="font-semibold text-ink">
                Variabel sementara:{' '}
                <TeksDenganKode
                  teks={BUTIR_VARIABEL_TIPE.opsi.find((o) => o.id === opsiVariabel)?.teks ?? ''}
                />
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {BUTIR_VARIABEL_TIPE.opsi.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setOpsiVariabel(o.id);
                    setStatusVariabel(o.id === BUTIR_VARIABEL_TIPE.kunciId ? 'benar' : 'salah');
                  }}
                  className={cx(
                    'rounded-full px-2.5 py-1 font-mono text-[11px] font-bold cursor-pointer',
                    opsiVariabel === o.id
                      ? statusVariabel === 'benar'
                        ? 'bg-good text-ink'
                        : 'bg-bad text-ink'
                      : 'bg-surface text-ink-2',
                  )}
                >
                  {o.teks.replace(/`/g, '')}
                </button>
              ))}
            </div>
          </div>

          <div className="tg-inset flex flex-col gap-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Button
                  variant={tabBerkas === 'sll' ? 'primary' : 'soft'}
                  size="sm"
                  icon={IconCode}
                  onClick={() => setTabBerkas('sll')}
                >
                  SinglyLinkedList.java
                </Button>
                <Button
                  variant={tabBerkas === 'node' ? 'primary' : 'soft'}
                  size="sm"
                  icon={IconLock}
                  onClick={() => setTabBerkas('node')}
                >
                  Node.java · Referensi
                </Button>
              </div>
              <Chip tone="warn" size="sm">
                {modeLevel === 'L0'
                  ? 'Level 0: Lengkapi Bagian Rumpang'
                  : modeLevel === 'L2'
                    ? 'Level 2: Tulis Kode dengan Komentar Panduan'
                    : 'Level 5: Tulis Method Lengkap Mandiri'}
              </Chip>
            </div>

            {tabBerkas === 'node' ? (
              <pre className="overflow-x-auto rounded-2xl bg-primary p-4 font-mono text-xs leading-relaxed text-primary-ink">
                {KODE_NODE_JAVA_REFERENSI}
              </pre>
            ) : modeLevel === 'L0' ? (
              <div className="overflow-x-auto rounded-2xl bg-primary p-4 font-mono text-xs leading-7 text-primary-ink">
                <div className="opacity-70">1  public class SinglyLinkedList {'{'}</div>
                <div className="opacity-70">2      public Node removeFirst() {'{'}</div>
                <div className="opacity-70">3          if (head == null) return null;</div>
                <div className="opacity-70">4          Node temp = head;</div>
                <div className="opacity-70">5          if (head == tail) {'{'} head = null; tail = null; {'}'}</div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span>6          else {'{'} head = </span>
                  <input
                    type="text"
                    aria-label="Token kosong 1"
                    value={tokenL0Satu}
                    onChange={(e) => setTokenL0Satu(e.target.value)}
                    className="w-28 rounded-lg bg-accent px-2 py-0.5 font-mono text-xs font-extrabold text-ink outline-none"
                  />
                  <span>; {'}'}</span>
                </div>
                <div className="opacity-70">7          temp.next = null;</div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span>8          </span>
                  <input
                    type="text"
                    aria-label="Token kosong 2"
                    value={tokenL0Dua}
                    onChange={(e) => setTokenL0Dua(e.target.value)}
                    className="w-28 rounded-lg bg-accent px-2 py-0.5 font-mono text-xs font-extrabold text-ink outline-none"
                  />
                  <span>;</span>
                </div>
                <div className="opacity-70">9          return temp;</div>
                <div className="opacity-70">10     {'}'}</div>
                <div className="opacity-70">11 {'}'}</div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border-2 border-line-2 bg-primary text-primary-ink">
                <div className="flex items-center justify-between border-b border-primary-ink/15 px-4 py-2 font-mono text-[11px] opacity-80">
                  <span>public class SinglyLinkedList {'{'} // bagian terkunci</span>
                  <Icon icon={IconLock} size={13} />
                </div>
                <div className="border-b border-primary-ink/15 px-4 py-1.5 font-mono text-xs opacity-85">
                  {'    '}public Node removeFirst() {'{'}
                </div>
                <textarea
                  aria-label="Editor kode Java method removeFirst"
                  value={kodeEditor}
                  onChange={(e) => setKodeEditor(e.target.value)}
                  rows={modeLevel === 'L5' ? 7 : 11}
                  spellCheck={false}
                  className="w-full resize-y bg-primary-2 px-4 py-3 font-mono text-xs leading-relaxed text-primary-ink outline-none"
                />
                <div className="flex items-center justify-between border-t border-primary-ink/15 px-4 py-2 font-mono text-xs opacity-85">
                  <span>{'        '}return temp; {'}'} {'}'}</span>
                  <span className="text-[11px] opacity-75">bagian terkunci</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="accent" size="sm" icon={IconPlayerPlay} onClick={tanganiJalankanUji}>
                  Jalankan &amp; Uji
                </Button>
                {modeLevel !== 'L0' && hasilUji.status !== 'berhasil' && (
                  <Button
                    variant="soft"
                    size="sm"
                    icon={IconSparkles}
                    onClick={tanganiTerapkanPerbaikan}
                  >
                    <TeksDenganKode teks="Coba Perbaikan `tail = null`" />
                  </Button>
                )}
              </div>
              <Button
                variant="quiet"
                size="sm"
                icon={IconRefresh}
                onClick={() => tanganiGantiModeLevel(modeLevel)}
              >
                Reset Kode
              </Button>
            </div>
          </div>

          <div className="tg-inset flex flex-col gap-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-2 pb-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Chip
                  tone={hasilUji.status === 'berhasil' ? 'good' : 'bad'}
                  icon={hasilUji.status === 'berhasil' ? IconCheck : IconBug}
                >
                  {hasilUji.status === 'berhasil'
                    ? `Semua uji lulus · ${hasilUji.jumlahLulus} dari ${hasilUji.totalUji}`
                    : hasilUji.status === 'gagal_kompilasi'
                      ? 'Kode Belum Bisa Dijalankan'
                      : `Gagal uji · ${hasilUji.jumlahLulus} dari ${hasilUji.totalUji} lulus`}
                </Chip>
                {hasilUji.ringkasanMasalah && (
                  <span className="text-xs font-bold text-bad-text">
                    {hasilUji.ringkasanMasalah}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs font-semibold text-ink-2">
                Waktu: {hasilUji.waktuDetik}
              </span>
            </div>

            {hasilUji.pesanKompilasi && (
              <Alert tone="bad" title="Kesalahan Penulisan Kode">
                <ul className="space-y-1 font-mono text-xs">
                  {hasilUji.pesanKompilasi.map((g) => (
                    <li key={g.baris}>
                      Baris {g.baris}: <TeksDenganKode teks={g.pesan} />
                    </li>
                  ))}
                </ul>
              </Alert>
            )}

            {hasilUji.daftarUji.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {hasilUji.daftarUji.map((uji) => (
                  <button
                    key={uji.id}
                    type="button"
                    onClick={() => setUjiDipilihId(uji.id)}
                    className={cx(
                      'inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold cursor-pointer',
                      ujiAktif?.id === uji.id ? 'border-line' : 'border-transparent',
                      uji.lulus ? 'bg-good text-ink' : 'bg-bad text-ink',
                    )}
                  >
                    <Icon icon={uji.lulus ? IconCheck : IconX} size={13} />
                    <span>{uji.nama}</span>
                  </button>
                ))}
              </div>
            )}

            {ujiAktif && !ujiAktif.lulus && !ujiAktif.tersembunyi && (
              <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-extrabold text-ink">
                    Detail Uji Gagal: <TeksDenganKode teks={`\`${ujiAktif.nama}\``} />
                  </span>
                  <Chip tone="bad" size="sm">
                    Hasil Belum Sesuai
                  </Chip>
                </div>

                {ujiAktif.perbandinganField && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-line-2 font-bold uppercase text-ink-3">
                          <th className="py-1.5 pr-3">Variabel</th>
                          <th className="py-1.5 pr-3">Seharusnya</th>
                          <th className="py-1.5">Hasil Kodemu</th>
                        </tr>
                      </thead>
                      <tbody className="font-mono">
                        {ujiAktif.perbandinganField.map((f) => (
                          <tr
                            key={f.field}
                            className={cx(
                              'border-b border-line-3',
                              f.berbeda && 'bg-bad-soft font-bold text-ink',
                            )}
                          >
                            <td className="py-2 pr-3">{f.field}</td>
                            <td className="py-2 pr-3">{f.diharapkan}</td>
                            <td className="py-2">
                              {f.hasilKode}
                              {f.berbeda && (
                                <span className="ml-2 font-sans text-[11px] font-extrabold text-bad-text">
                                  berbeda
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {ujiAktif.polaSalah && (
                  <Alert tone="warn" title="Penyebab yang Terdeteksi">
                    <p className="text-xs">
                      <TeksDenganKode teks={ujiAktif.polaSalah} />
                    </p>
                  </Alert>
                )}

                {ujiAktif.visualDiharapkan && ujiAktif.visualKodemu && (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <VisualisasiSll
                      daftarNode={ujiAktif.visualDiharapkan.daftarNode}
                      pointerHead={ujiAktif.visualDiharapkan.pointerHead}
                      pointerTail={ujiAktif.visualDiharapkan.pointerTail}
                      ukuran={ujiAktif.visualDiharapkan.ukuran}
                      judul="Keadaan yang Seharusnya"
                      ringkas
                    />
                    <VisualisasiSll
                      daftarNode={ujiAktif.visualKodemu.daftarNode}
                      pointerHead={ujiAktif.visualKodemu.pointerHead}
                      pointerTail={ujiAktif.visualKodemu.pointerTail}
                      ukuran={ujiAktif.visualKodemu.ukuran}
                      judul="Keadaan Hasil Kodemu"
                      ringkas
                    />
                  </div>
                )}
              </div>
            )}

            {ujiAktif?.tersembunyi && !ujiAktif.lulus && (
              <Alert tone="bad" title={`${ujiAktif.nama}: Gagal`}>
                <p className="text-xs">
                  Pada Level 5, data uji rahasia tidak ditampilkan. Periksa kembali semua kasus
                  khusus seperti list kosong dan satu elemen pada kodemu.
                </p>
              </Alert>
            )}

            <div className="rounded-xl bg-surface px-3.5 py-2 font-mono text-xs text-ink-2">
              <b>Hasil eksekusi:</b> {hasilUji.outputProgram}
            </div>
          </div>

          <div className="tg-inset flex flex-col gap-2.5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Chip tone="info" size="sm">
                {BUTIR_UJI_PROGRAM.labelTujuan}
              </Chip>
              {statusBug === 'benar' && (
                <Chip tone="good" size="sm" icon={IconCheck}>
                  Jawaban benar
                </Chip>
              )}
            </div>
            <p className="text-xs font-bold text-ink">
              <TeksDenganKode teks={BUTIR_UJI_PROGRAM.pertanyaan} />
            </p>
            <div className="flex flex-col gap-1.5">
              {BUTIR_UJI_PROGRAM.opsi.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setOpsiBug(o.id);
                    setStatusBug(o.id === BUTIR_UJI_PROGRAM.kunciId ? 'benar' : 'salah');
                  }}
                  className={cx(
                    'rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold cursor-pointer',
                    opsiBug === o.id
                      ? 'border-line bg-surface text-ink'
                      : 'border-transparent bg-surface/70 text-ink-2',
                  )}
                >
                  <b className="mr-1.5 uppercase">{o.id}.</b>
                  <TeksDenganKode teks={o.teks} />
                </button>
              ))}
            </div>
            {statusBug === 'benar' && (
              <Alert tone="good" title="Jawaban kamu tepat">
                <p className="text-xs">
                  <TeksDenganKode
                    teks={BUTIR_UJI_PROGRAM.opsi.find((o) => o.id === opsiBug)?.penjelasan ?? ''}
                  />
                </p>
              </Alert>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line-2 pt-3">
            <Button
              variant="line"
              size="sm"
              icon={IconBulb}
              onClick={() => {
                setPetunjukDipakai((h) => h + 1);
                toast({
                  text: 'Petunjuk: Periksa cabang if (head == tail) dan pastikan pointer head serta tail sama-sama diisi null.',
                });
              }}
            >
              Petunjuk · Sisa {sisaPetunjukMandiri}
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={IconCheck}
              disabled={hasilUji.status !== 'berhasil'}
              onClick={() =>
                toast({
                  text: 'Sesi ke-4 selesai. Sesi mandiri bertambah menjadi 3 dari 3.',
                  tone: 'good',
                })
              }
            >
              Selesaikan Latihan
            </Button>
          </div>
        </Pane>

        <Pane inset scroll>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-extrabold text-ink">Progres Level Ini</h2>
            <Chip tone="warn" size="sm">
              Level {modeLevel.slice(1)}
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
              <span className="tg-caps">Kasus Wajib</span>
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
              <span className="tg-caps">Tahap 6 · Eksekusi Kode</span>
              <ul className="mt-2 space-y-1.5 font-semibold text-ink-2">
                <li className="flex justify-between">
                  <span>Percobaan jalan gagal</span>
                  <span className="text-ink">{runGagal} / 4</span>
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
          Ringkasan Materi · Level {modeLevel.slice(1)}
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
