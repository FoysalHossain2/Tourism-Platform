import { Loader2 } from 'lucide-react';

interface Props {
  step: number;
  total: number;
  nextLabel?: string;
  busy?: boolean;
  onBack: () => void;
  onNext: () => void;
}

export default function WizardNavigation({ step, total, nextLabel, busy, onBack, onNext }: Props) {
  return (
    <div className="flex items-center justify-between px-5 py-4 sm:px-10">
      <button type="button" onClick={onBack} disabled={step === 1}
        className="rounded-lg px-3 py-2.5 text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:bg-neutral-100 disabled:invisible">
        Back
      </button>
      <button type="button" onClick={onNext} disabled={busy}
        className="inline-flex items-center gap-2 rounded-lg bg-[#FF4A1C] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E03D12] disabled:opacity-60">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}
        {nextLabel ?? (step === total ? 'Submit for review' : 'Next')}
      </button>
    </div>
  );
}
