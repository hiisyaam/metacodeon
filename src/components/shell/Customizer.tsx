/*
 * The customizer drawer: one control per axis, a reset, and "copy settings",
 * which emits the attribute set buyers paste into index.html. A demo device in
 * one file; delete it and nothing else changes.
 */
import { IconCopy, IconRotate, IconX } from '@tabler/icons-react';
import { useRef } from 'react';

import { Button } from '@/components/ui/Button';
import { Segmented } from '@/components/ui/Segmented';
import { useCustomizer } from '@/context/useCustomizer';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useHotkey } from '@/hooks/useHotkey';
import { type PresenceStatus } from '@/hooks/usePresence';
import { cx } from '@/lib/cx';
import { REGISTRY, exportSettings, type Axis } from '@/lib/theme';
import { toast } from '@/lib/toast';

const LABELS: Record<string, string> = {
  light: 'Light tiles',
  dark: 'Dark tiles',
  system: 'System',
  green: 'Green',
  cocoa: 'Cocoa',
  navy: 'Navy',
  plum: 'Plum',
  calm: 'Calm',
  comfortable: 'Comfortable',
  compact: 'Compact',
  expanded: 'Expanded',
  rail: 'Rail',
  ltr: 'Left to right',
  rtl: 'Right to left',
  full: 'Full',
  reduced: 'Reduced',
};

function Row({ axis }: { axis: Axis }): React.JSX.Element {
  const { state, set } = useCustomizer();
  const def = REGISTRY[axis];
  return (
    <div className="tg-cz__row">
      <span className="tg-lbl">{def.label}</span>
      <Segmented
        label={def.label}
        size="sm"
        block
        value={state[axis]}
        onChange={(v) => set(axis, v)}
        options={def.values.map((v) => ({ value: v, label: LABELS[v] ?? v }))}
      />
    </div>
  );
}

function ColorScheme(): React.JSX.Element {
  const { state, set } = useCustomizer();
  const label = REGISTRY.scheme.label;
  return (
    <div className="tg-cz__row">
      <span className="tg-lbl">{label}</span>
      <div className="tg-cz__swatches" role="radiogroup" aria-label={label}>
        {REGISTRY.scheme.values.map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={state.scheme === v}
            className={cx('tg-cz__swatch', state.scheme === v && 'is-active')}
            data-tg-scheme={v}
            onClick={() => set('scheme', v)}
          >
            <i aria-hidden="true" />
            {LABELS[v]}
          </button>
        ))}
      </div>
      <span className="tg-tiny">
        A scheme re-colors the whole theme: the canvas, the tiles, the ink, the charts and the
        colored tiles. The hero, good and urgent tiles keep their jobs and change their hue. Calm
        turns the canvas bone and keeps green's palette.
      </span>
    </div>
  );
}

export function Customizer({
  onClose,
  onExited,
  status = 'open',
}: {
  onClose: () => void;
  /* Called when the closing animation has run: the shell drops the drawer then. */
  onExited?: () => void;
  /* `close` is the drawer on its way off the canvas. The shell keeps it in the
     tree for that long and the stylesheet reads the attribute. */
  status?: PresenceStatus;
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { reset } = useCustomizer();
  const open = status === 'open';
  // The trap ends when the close begins, which is what hands focus back to the
  // button that opened the drawer while it is still sliding away.
  useFocusTrap(ref, open);
  useHotkey('escape', onClose, true);

  const copy = (): void => {
    const json = exportSettings();
    const text = json === '{}' ? '{}  (defaults: no attributes needed)' : json;
    void navigator.clipboard?.writeText(json).then(
      () => toast({ text: 'Settings copied as a JSON attribute set.', tone: 'good' }),
      () => toast({ text, tone: 'neutral', duration: 9000 }),
    );
  };

  return (
    <>
      <div className="tg-scrim" data-status={status} onClick={onClose} aria-hidden="true" />
      <aside
        ref={ref}
        className="tg-drawer"
        data-status={status}
        role="dialog"
        aria-modal="true"
        aria-label="Customizer"
        // `inert` and not `aria-hidden`: the drawer still holds the focus when
        // the close begins, and a browser refuses to hide a focused element
        // from assistive technology. Inert takes the focus away first, which is
        // what the focus trap is handing back to the opener anyway.
        inert={open ? undefined : true}
        // The drawer's own slide, not a control animating inside it.
        onAnimationEnd={(e) => {
          if (!open && e.target === e.currentTarget) onExited?.();
        }}
      >
        <div className="tg-drawer__head">
          <h2>Customize</h2>
          <Button variant="soft" size="sm" iconOnly icon={IconX} onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="tg-drawer__body">
          <Row axis="mode" />
          <ColorScheme />
          <Row axis="density" />
          <Row axis="island" />
          <Row axis="motion" />
          <Row axis="dir" />
          <div className="tg-cz__row">
            <span className="tg-lbl">Current attribute set</span>
            <pre className="tg-cz__code">{exportSettings()}</pre>
            <span className="tg-tiny">
              Paste these onto the html element in index.html to change the defaults.
            </span>
          </div>
        </div>
        <div className="tg-drawer__foot">
          <Button variant="primary" icon={IconCopy} onClick={copy}>
            Copy settings
          </Button>
          <Button variant="line" icon={IconRotate} onClick={reset}>
            Reset
          </Button>
        </div>
      </aside>
    </>
  );
}
