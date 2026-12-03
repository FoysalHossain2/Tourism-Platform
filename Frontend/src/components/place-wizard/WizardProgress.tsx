import { TOTAL_STEPS } from './types';

export default function WizardProgress({ step }: { step: number }) {
  return (
    <div role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL_STEPS} aria-valuenow={step}
         aria-label={`Step ${step} of ${TOTAL_STEPS}`} className="flex gap-1.5">
      {Array.from({ length: TOTAL_STEPS }, (_, i) => (
        <div key={i} className="h-1.5 flex-1 overflow-hidden bg-neutral-200">
          <div className={`h-full bg-neutral-900 transition-all duration-300 ${i < step ? 'w-full' : 'w-0'}`} />
        </div>
      ))}
    </div>
  );
}
