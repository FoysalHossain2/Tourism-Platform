import { Check } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../constants';
import { StepProps } from '../ui';

export default function StepCategory({ draft, update }: StepProps) {
  return (
    <div role="radiogroup" aria-label="Place category" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {CATEGORY_OPTIONS.map(({ id, label, icon: Icon }) => {
        const on = draft.category === id;
        return (
          <button key={id} type="button" role="radio" aria-checked={on} onClick={() => update({ category: id })}
            className={`relative flex min-h-[112px] flex-col justify-between rounded-2xl border p-4 text-left transition
              ${on ? 'border-2 border-neutral-900 bg-neutral-50 p-[15px]' : 'border-neutral-300 hover:border-neutral-900'}`}>
            <Icon className="h-7 w-7 text-neutral-800" strokeWidth={1.5} />
            <span className="font-medium text-neutral-900">{label}</span>
            {on && (
              <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-white">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
