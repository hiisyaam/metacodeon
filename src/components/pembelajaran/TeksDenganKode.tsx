import { Fragment } from 'react';

import { cx } from '@/lib/cx';

export interface PropertiTeksDenganKode {
  teks: string;
  className?: string;
}

/**
 * Merender teks yang memuat potongan kode di antara tanda backtick (`...`)
 * menggunakan font monospace dan kotak sorotan adaptif sesuai tema aktif.
 */
export function TeksDenganKode({ teks, className }: PropertiTeksDenganKode): React.JSX.Element {
  const bagian = teks.split(/(`[^`]+`)/g);
  return (
    <span className={cx(className)}>
      {bagian.map((potongan, indeks) => {
        if (potongan.startsWith('`') && potongan.endsWith('`') && potongan.length >= 2) {
          const isiKode = potongan.slice(1, -1);
          return (
            <code key={`${indeks}-${isiKode}`} className="tg-sorot-kode">
              {isiKode}
            </code>
          );
        }
        return <Fragment key={`${indeks}-${potongan}`}>{potongan}</Fragment>;
      })}
    </span>
  );
}
