/*
 * The form or editor archetype: titled sections of fields, an optional aside,
 * a sticky action bar, and when `steps` is given a wizard whose last step is
 * the review. Validation returns a map of field errors; submit toasts.
 */
import { IconArrowLeft, IconArrowRight, IconCheck, IconDeviceFloppy } from '@tabler/icons-react';
import { useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button } from '@/components/ui/Button';
import { Steps } from '@/components/ui/Steps';
import { toast } from '@/lib/toast';

export interface FormSection {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  content: React.ReactNode;
  /** Wizard step index this section belongs to. */
  step?: number;
}

export interface FormPageProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  sections: FormSection[];
  aside?: React.ReactNode;
  steps?: string[];
  /** The review content for the last wizard step. */
  review?: React.ReactNode;
  submitLabel?: string;
  onSubmit?: () => string | undefined;
  /** Returns true when the current step may advance. */
  validateStep?: (step: number) => boolean;
  dirtyText?: string;
  cancelTo?: string;
  mainSpan?: 7 | 8 | 9 | 12;
}

export function FormPage({
  title,
  subtitle,
  actions,
  sections,
  aside,
  steps,
  review,
  submitLabel = 'Save',
  onSubmit,
  validateStep,
  dirtyText = 'Unsaved changes',
  cancelTo,
  mainSpan = 8,
}: FormPageProps): React.JSX.Element {
  const [step, setStep] = useState(0);
  const wizard = !!steps;
  const last = steps ? steps.length - 1 : 0;
  const shown = wizard ? sections.filter((s) => (s.step ?? 0) === step) : sections;

  const submit = (): void => {
    const msg = onSubmit?.();
    toast({ text: msg ?? 'Saved.', tone: 'good' });
  };
  const next = (): void => {
    if (validateStep && !validateStep(step)) {
      toast({ text: 'Fix the highlighted fields to continue.', tone: 'bad' });
      return;
    }
    setStep((s) => Math.min(last, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <PageHead title={title} subtitle={subtitle} actions={actions} />
      {wizard && steps && (
        <div className="px-2">
          <Steps steps={steps} current={step} onSelect={setStep} />
        </div>
      )}
      <form
        className="tg-bento"
        onSubmit={(e) => {
          e.preventDefault();
          if (wizard && step < last) next();
          else submit();
        }}
        noValidate
      >
        <Stagger
          key={step}
          className={`tg-s${aside ? mainSpan : 12} tg-stack`}
          style={{ gap: 'var(--tg-gutter)' }}
        >
          {wizard && step === last && review ? (
            <section className="tg-tile">
              <div className="tg-th">
                <h2>Review</h2>
              </div>
              {review}
            </section>
          ) : (
            shown.map((s) => (
              <section key={s.id} className="tg-tile" aria-labelledby={`sec-${s.id}`}>
                <div className="tg-th">
                  <h2 id={`sec-${s.id}`}>{s.title}</h2>
                </div>
                {s.description && <p className="tg-muted m-0 -mt-2">{s.description}</p>}
                {s.content}
              </section>
            ))
          )}
        </Stagger>
        {aside && (
          <Stagger
            className={`tg-s${12 - mainSpan} tg-stack`}
            style={{ gap: 'var(--tg-gutter)' }}
            offset={2}
          >
            {aside}
          </Stagger>
        )}
        <div className="tg-s12 tg-actionbar">
          <span className="tg-actionbar__text">
            {wizard && steps ? `Step ${step + 1} of ${steps.length}: ${steps[step]}` : dirtyText}
          </span>
          {cancelTo && (
            <Button variant="quiet" to={cancelTo}>
              Cancel
            </Button>
          )}
          {wizard && step > 0 && (
            <Button variant="line" icon={IconArrowLeft} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {wizard && step < last ? (
            <Button variant="primary" iconEnd={IconArrowRight} type="submit">
              Continue
            </Button>
          ) : (
            <Button variant="primary" icon={wizard ? IconCheck : IconDeviceFloppy} type="submit">
              {submitLabel}
            </Button>
          )}
        </div>
      </form>
    </>
  );
}
