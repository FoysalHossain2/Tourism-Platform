'use client';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ACCOMMODATION_OPTIONS } from '../constants';
import { AccommodationType, uid } from '../types';
import { Field, StepProps, TextInput } from '../ui';

export default function StepAccommodation({ draft, update }: StepProps) {
  const [type, setType] = useState<AccommodationType>('hotel');
  const [name, setName] = useState('');
  const [km, setKm] = useState('');
  const [site, setSite] = useState('');
  const list = draft.accommodations;

  const add = () => {
    if (name.trim().length < 2) return;
    update({
      accommodations: [...list, {
        id: uid(), type, name: name.trim(), distanceKm: km ? Number(km) : null, website: site.trim(),
      }],
    });
    setName(''); setKm(''); setSite('');
  };

  return (
    <div className="space-y-6">
      <div role="radiogroup" aria-label="Accommodation type" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ACCOMMODATION_OPTIONS.map(({ id, label, icon: Icon }) => {
          const on = type === id;
          return (
            <button key={id} type="button" role="radio" aria-checked={on} onClick={() => setType(id)}
              className={`flex flex-col items-start gap-6 rounded-2xl border p-4 text-left transition
              ${on ? 'border-2 border-[#FF4A1C] bg-[#FF4A1C]/5 p-[15px] text-[#FF4A1C]' : 'border-neutral-300 hover:border-[#FF4A1C]'}`}>
              <Icon className="h-7 w-7" strokeWidth={1.5} /><span className="font-medium">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 rounded-2xl border border-neutral-200 p-5 sm:grid-cols-2">
        <Field label="Name"><TextInput value={name} onChange={(e) => setName(e.target.value)} placeholder="Sea Pearl Resort" /></Field>
        <Field label="Distance from this place (km)">
          <TextInput type="number" min={0} step="0.1" value={km} onChange={(e) => setKm(e.target.value)} placeholder="1.5" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Website or booking link (optional)">
            <TextInput type="url" value={site} onChange={(e) => setSite(e.target.value)} placeholder="https://" />
          </Field>
        </div>
        <button type="button" onClick={add} disabled={name.trim().length < 2}
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#FF4A1C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E03D12] disabled:opacity-40">
          <Plus className="h-4 w-4" />Add accommodation
        </button>
      </div>

      {list.length > 0 ? (
        <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {list.map((a) => {
            const meta = ACCOMMODATION_OPTIONS.find((o) => o.id === a.type)!;
            return (
              <li key={a.id} className="flex items-center gap-4 p-4">
                <meta.icon className="h-6 w-6 shrink-0 text-neutral-700" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{a.name}</p>
                  <p className="text-sm text-neutral-500">{meta.label}{a.distanceKm !== null && ` · ${a.distanceKm} km away`}</p>
                </div>
                <button type="button" aria-label={`Remove ${a.name}`}
                  onClick={() => update({ accommodations: list.filter((x) => x.id !== a.id) })}
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-neutral-500">Nothing added yet. You can skip this step.</p>
      )}
    </div>
  );
}
