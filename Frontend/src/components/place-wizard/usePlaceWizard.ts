'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { emptyDraft, PlaceDraft, TOTAL_STEPS } from './types';
import { validateStep } from './validation';

export type SaveState = 'idle' | 'saving' | 'saved' | 'error';

export interface UsePlaceWizardOptions {
  storageKey?: string;
  /** Persist the draft to your API (e.g. MongoDB). Called debounced on every change. */
  onSaveDraft?: (draft: PlaceDraft, step: number) => Promise<void>;
}

const serializable = (d: PlaceDraft): PlaceDraft => ({
  ...d,
  // local files can't be stored; only keep photos already uploaded (https URLs)
  photos: d.photos.filter((p) => !p.url.startsWith('blob:')).map(({ file: _f, ...rest }) => rest),
});

export function usePlaceWizard({ storageKey = 'turisom:place-draft', onSaveDraft }: UsePlaceWizardOptions = {}) {
  const [draft, setDraft] = useState<PlaceDraft>(emptyDraft);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [ready, setReady] = useState(false);
  const [resumed, setResumed] = useState(false);
  const saveRef = useRef(onSaveDraft);
  saveRef.current = onSaveDraft;

  // restore draft after refresh
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as { draft: PlaceDraft; step: number };
        setDraft({ ...emptyDraft, ...saved.draft });
        setStep(Math.min(Math.max(saved.step ?? 1, 1), TOTAL_STEPS));
        setResumed(true);
      }
    } catch { /* ignore corrupt draft */ }
    setReady(true);
  }, [storageKey]);

  // debounced auto-save
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(async () => {
      setSaveState('saving');
      try {
        const snap = serializable(draft);
        localStorage.setItem(storageKey, JSON.stringify({ draft: snap, step }));
        await saveRef.current?.(snap, step);
        setSaveState('saved');
      } catch {
        setSaveState('error');
      }
    }, 600);
    return () => clearTimeout(t);
  }, [draft, step, ready, storageKey]);

  const update = useCallback((patch: Partial<PlaceDraft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors([]);
  }, []);

  const next = useCallback(() => {
    const e = validateStep(step, draft);
    setErrors(e);
    if (e.length) return false;
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
    return true;
  }, [step, draft]);

  const back = useCallback(() => {
    setErrors([]);
    setStep((s) => Math.max(1, s - 1));
  }, []);

  /** Validates every step; jumps to the first invalid one. */
  const validateAll = useCallback(() => {
    for (let s = 1; s <= TOTAL_STEPS; s++) {
      const e = validateStep(s, draft);
      if (e.length) { setStep(s); setErrors(e); return false; }
    }
    return true;
  }, [draft]);

  const reset = useCallback(() => {
    try { localStorage.removeItem(storageKey); } catch { /* noop */ }
    setDraft(emptyDraft); setStep(1); setErrors([]); setResumed(false);
  }, [storageKey]);

  return { draft, update, step, errors, saveState, ready, resumed, next, back, validateAll, reset };
}
