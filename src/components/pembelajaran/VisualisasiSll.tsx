import { IconArrowRight, IconScissors } from '@tabler/icons-react';

import { Chip, Icon } from '@/components/ui';
import { type NodeVisualSll } from '@/data/dataLatihanVisualisasi';
import { cx } from '@/lib/cx';

export interface PropertiVisualisasiSll {
  daftarNode: NodeVisualSll[];
  pointerHead: string | null;
  pointerTail: string | null;
  pointerTemp?: string | null;
  ukuran: number;
  nilaiKembali?: string;
  judul?: string;
  ringkas?: boolean;
}

/**
 * Komponen visualisasi struktur data Singly Linked List (`singly-list`).
 * Menampilkan node berantai, panah next, label pointer (head, tail, temp), dan status null.
 */
export function VisualisasiSll({
  daftarNode,
  pointerHead,
  pointerTail,
  pointerTemp = null,
  ukuran,
  nilaiKembali,
  judul,
  ringkas = false,
}: PropertiVisualisasiSll): React.JSX.Element {
  return (
    <div className={cx('tg-inset flex flex-col gap-3', ringkas ? 'p-3.5' : 'p-5')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tg-caps">{judul ?? 'Keadaan Singly Linked List'}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip tone="neutral" size="sm">
            size = {ukuran}
          </Chip>
          {nilaiKembali && (
            <Chip tone="good" size="sm">
              return: {nilaiKembali}
            </Chip>
          )}
        </div>
      </div>

      {daftarNode.length === 0 ? (
        <div className="flex flex-wrap items-center justify-center gap-3 py-5">
          <Chip tone="ink" size="sm">
            head → null
          </Chip>
          <Chip tone="ink" size="sm">
            tail → null
          </Chip>
        </div>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="flex min-w-max items-end gap-2 pt-2">
            {daftarNode.map((node, indeks) => {
              const adalahHead = pointerHead === node.id;
              const adalahTail = pointerTail === node.id;
              const adalahTemp = pointerTemp === node.id;
              const adaNodeBerikut = indeks < daftarNode.length - 1;

              const kelasKotak = cx(
                'flex flex-col rounded-2xl border-2 px-4 py-3 min-w-[116px] transition-colors',
                node.disorot === 'peringatan'
                  ? 'border-line bg-accent text-ink'
                  : node.disorot === 'baik'
                    ? 'border-line bg-good text-ink'
                    : node.disorot === 'utama'
                      ? 'border-line bg-surface text-ink'
                      : 'border-line-2 bg-surface text-ink',
                node.terputus && 'border-dashed opacity-85',
              );

              return (
                <div key={node.id} className="flex items-end gap-2">
                  <div className="flex flex-col items-center gap-1.5">
                    {/* Label Pointer di atas node */}
                    <div className="flex min-h-[24px] flex-wrap items-center justify-center gap-1">
                      {adalahHead && (
                        <Chip tone="ink" size="sm">
                          head
                        </Chip>
                      )}
                      {adalahTail && (
                        <Chip tone="info" size="sm">
                          tail
                        </Chip>
                      )}
                      {adalahTemp && (
                        <Chip tone="warn" size="sm">
                          temp
                        </Chip>
                      )}
                    </div>

                    {/* Kotak Node (data | next) */}
                    <div className={kelasKotak}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-ink-3">
                        Node
                      </span>
                      <span className="font-display text-base font-extrabold text-ink">
                        {node.data}
                      </span>
                      <span className="mt-1 border-t border-line-2 pt-1 font-mono text-[11px] text-ink-2">
                        next: {node.terputus || !adaNodeBerikut ? 'null' : '→'}
                      </span>
                    </div>
                  </div>

                  {/* Panah sambungan antar node */}
                  {adaNodeBerikut ? (
                    node.terputus ? (
                      <div className="mb-5 flex flex-col items-center px-1 text-bad-text">
                        <Icon icon={IconScissors} size={16} />
                        <span className="font-mono text-[10px] font-bold">putus</span>
                      </div>
                    ) : (
                      <div className="mb-6 text-ink-2">
                        <Icon icon={IconArrowRight} size={20} />
                      </div>
                    )
                  ) : (
                    <div className="mb-5 flex items-center gap-1.5">
                      <Icon icon={IconArrowRight} size={18} className="text-ink-3" />
                      <span className="rounded-full bg-inset px-2.5 py-1 font-mono text-xs font-bold text-ink-2">
                        null
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
