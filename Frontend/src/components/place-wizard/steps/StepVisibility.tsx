'use client';
import dynamic from 'next/dynamic';
import { Circle, MapPin } from 'lucide-react';
import { DEFAULT_CENTER, VisibilityMode } from '../types';
import { StepProps } from '../ui';

const MapPicker = dynamic(() => import('../MapPicker'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-neutral-100" />,
});

const OPTIONS: { id: VisibilityMode; title: string; text: string; icon: typeof MapPin }[] = [
  { id: 'precise', title: 'Precise location', text: 'Travelers see the exact pin. Best for public attractions.', icon: MapPin },
  { id: 'approximate', title: 'Approximate location', text: 'Travelers see only the general area. Best for private or sensitive sites.', icon: Circle },
];

export default function StepVisibility({ draft, update }: StepProps) {
  const lat = draft.lat ?? DEFAULT_CENTER.lat;
  const lng = draft.lng ?? DEFAULT_CENTER.lng;
  return (
    <div className="space-y-5">
      <div className="h-[320px] overflow-hidden rounded-3xl border border-neutral-200 sm:h-[380px]">
        <MapPicker lat={lat} lng={lng} approximate={draft.visibility === 'approximate'} zoom={15} />
      </div>
      <div role="radiogroup" aria-label="Location visibility" className="grid gap-3 sm:grid-cols-2">
        {OPTIONS.map(({ id, title, text, icon: Icon }) => {
          const on = draft.visibility === id;
          return (
            <button key={id} type="button" role="radio" aria-checked={on} onClick={() => update({ visibility: id })}
              className={`flex gap-4 rounded-2xl border p-4 text-left transition
                ${on ? 'border-2 border-neutral-900 bg-neutral-50 p-[15px]' : 'border-neutral-300 hover:border-neutral-900'}`}>
              <Icon className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={1.5} />
              <span><span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm text-neutral-500">{text}</span></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
