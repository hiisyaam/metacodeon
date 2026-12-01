import { Link } from 'react-router';

import { PROFIL_MAHASISWA } from '@/data/dataMateri';
import { hrefForSlug } from '@/lib/manifest';

export function Footer(): React.JSX.Element {
  return (
    <footer className="tg-footer">
      <span>© 2026 Metacodeon</span>
      <span>{PROFIL_MAHASISWA.mataKuliah}</span>
      <span className="tg-footer__grow" />
      <Link to={hrefForSlug('materi/daftar-materi')}>Daftar Materi</Link>
      <Link to={hrefForSlug('ui/buttons')}>Kit Desain</Link>
    </footer>
  );
}
