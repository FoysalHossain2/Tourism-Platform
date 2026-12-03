'use client';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Cloud, CloudOff, Loader2 } from 'lucide-react';
import { STEP_META } from './constants';
import { PlaceDraft, TOTAL_STEPS } from './types';
import { SaveState, usePlaceWizard } from './usePlaceWizard';
import { StepHeader } from './ui';
import WizardProgress from './WizardProgress';
import WizardNavigation from './WizardNavigation';
import StepPlaceInfo from './steps/StepPlaceInfo';
import StepCategory from './steps/StepCategory';
import StepLocation from './steps/StepLocation';
import StepVisibility from './steps/StepVisibility';
import StepPhotos from './steps/StepPhotos';
import StepAccommodation from './steps/StepAccommodation';

export interface PlaceWizardProps {
  /** Persist draft to your backend (debounced). Optional. */
  onSaveDraft?: (draft: PlaceDraft, step: number) => Promise<void>;
  /** Final submit: upload photos + create the place as "pending". Throw to show an error. */
  onSubmit: (draft: PlaceDraft) => Promise<void>;
  onExit?: () => void;
  storageKey?: string;
}

const SaveBadge = ({ s }: { s: SaveState }) => {
  const cfg = {
    idle: [Cloud, 'Draft'], saving: [Loader2, 'Saving…'], saved: [Cloud, 'Draft saved'], error: [CloudOff, 'Not saved'],
  }[s] as [typeof Cloud, string];
  const Icon = cfg[0];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
      <Icon className={`h-3.5 w-3.5 ${s === 'saving' ? 'animate-spin' : ''}`} />{cfg[1]}
    </span>
  );
};

export default function PlaceWizard({ onSaveDraft, onSubmit, onExit, storageKey }: PlaceWizardProps) {
  const w = usePlaceWizard({ onSaveDraft, storageKey });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleNext = async () => {
    if (w.step < TOTAL_STEPS) { if (w.next()) window.scrollTo({ top: 0 }); return; }
    if (!w.validateAll()) return;
    setSubmitting(true); setSubmitError('');
    try { await onSubmit(w.draft); w.reset(); setDone(true); }
    catch (e) { setSubmitError(e instanceof Error ? e.message : 'Something went wrong. Please try again.'); }
    setSubmitting(false);
  };

  if (!w.ready) return <div className="min-h-screen bg-white" />;

  if (done)
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-600" strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-semibold">Sent for review</h1>
        <p className="mt-2 max-w-md text-neutral-500">
          Your place is pending admin approval. We’ll publish it on Turisom once it’s approved.
        </p>
        {onExit && <button onClick={onExit} className="mt-8 rounded-lg bg-neutral-900 px-7 py-3 text-sm font-semibold text-white">Done</button>}
      </main>
    );

  const meta = STEP_META[w.step - 1];
  const props = { draft: w.draft, update: w.update };

  return (
    <div className="min-h-screen bg-white pb-36 text-neutral-900">
      <header className="flex items-center justify-between px-5 py-4 sm:px-10">
        <a href="/" aria-label="Torisom home">
          <img src="/images/torisom-logo.png" alt="Torisom" className="h-11 w-auto" />
        </a>
        <div className="flex items-center gap-4">
          <SaveBadge s={w.saveState} />
          {onExit && <button onClick={onExit} className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:border-neutral-900">Save &amp; exit</button>}
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 pt-4 sm:pt-8">
        {w.resumed && w.step === 1 && (
          <p className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">We restored your unfinished draft.</p>
        )}
        <StepHeader step={w.step} title={meta.title} subtitle={meta.subtitle} />
        {w.step === 1 && <StepPlaceInfo {...props} />}
        {w.step === 2 && <StepCategory {...props} />}
        {w.step === 3 && <StepLocation {...props} />}
        {w.step === 4 && <StepVisibility {...props} />}
        {w.step === 5 && <StepPhotos {...props} />}
        {w.step === 6 && <StepAccommodation {...props} />}

        {(w.errors.length > 0 || submitError) && (
          <div role="alert" className="mt-6 flex gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <ul className="space-y-1">{[...w.errors, submitError].filter(Boolean).map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        )}
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-40 bg-white pb-[env(safe-area-inset-bottom)]">
        <WizardProgress step={w.step} />
        <WizardNavigation step={w.step} total={TOTAL_STEPS} busy={submitting} onBack={w.back} onNext={handleNext}
          nextLabel={w.step === 6 && !w.draft.accommodations.length ? 'Skip & submit' : undefined} />
      </footer>
    </div>
  );
}
