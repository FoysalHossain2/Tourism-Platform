import { ReactNode } from 'react';

export function StepHeader({ step, title, subtitle }: { step: number; title: string; subtitle: string }) {
  return (
    <header className="mb-8">
      <p className="mb-2 text-sm font-semibold text-emerald-700">Step {step}</p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">{title}</h1>
      <p className="mt-2 text-neutral-500">{subtitle}</p>
    </header>
  );
}

const inputCls =
  'w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 ' +
  'focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900';

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-neutral-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

export const TextInput = (p: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...p} className={`${inputCls} ${p.className ?? ''}`} />
);
export const TextArea = (p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea {...p} className={`${inputCls} min-h-[140px] resize-y ${p.className ?? ''}`} />
);

export interface StepProps {
  draft: import('./types').PlaceDraft;
  update: (patch: Partial<import('./types').PlaceDraft>) => void;
}
