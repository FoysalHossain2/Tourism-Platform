import { Field, StepProps, TextArea, TextInput } from '../ui';

export default function StepPlaceInfo({ draft, update }: StepProps) {
  return (
    <div className="space-y-5">
      <Field label="Place name">
        <TextInput value={draft.name} onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. Sajek Valley" maxLength={80} />
      </Field>
      <Field label="Short bio" hint={`${draft.shortBio.length}/120 · one line that makes travelers want to visit`}>
        <TextInput value={draft.shortBio} onChange={(e) => update({ shortBio: e.target.value })} maxLength={120}
          placeholder="Clouds, hills and sunrise above the valley" />
      </Field>
      <Field label="Detailed description" hint={`${draft.description.length} characters · minimum 50`}>
        <TextArea value={draft.description} onChange={(e) => update({ description: e.target.value })}
          placeholder="History, what to see, best time to visit, how to get there…" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Country">
          <TextInput value={draft.country} onChange={(e) => update({ country: e.target.value })}
            placeholder="Bangladesh" autoComplete="country-name" />
        </Field>
        <Field label="City / area">
          <TextInput value={draft.city} onChange={(e) => update({ city: e.target.value })}
            placeholder="Rangamati" autoComplete="address-level2" />
        </Field>
      </div>
    </div>
  );
}
