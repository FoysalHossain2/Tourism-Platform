'use client';
import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { AlertCircle, LocateFixed, Loader2, MapPin, Search } from 'lucide-react';
import { DEFAULT_CENTER } from '../types';
import { GeoResult, reverseGeocode, searchAddress } from '../geocode';
import { Field, StepProps, TextArea } from '../ui';

const MapPicker = dynamic(() => import('../MapPicker'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-neutral-100" />,
});

export default function StepLocation({ draft, update }: StepProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [busy, setBusy] = useState<'search' | 'gps' | null>(null);
  const [notice, setNotice] = useState('');
  const seq = useRef(0);

  const setPoint = async (lat: number, lng: number, label?: string) => {
    update({ lat, lng, locationConfirmed: true, ...(label ? { address: label } : {}) });
    if (!label) {
      const id = ++seq.current;
      try {
        const addr = await reverseGeocode(lat, lng);
        if (id === seq.current) update({ lat, lng, locationConfirmed: true, address: addr });
      } catch { /* keep manual address */ }
    }
  };

  const doSearch = async () => {
    if (query.trim().length < 3) return;
    setBusy('search'); setNotice(''); setResults([]);
    try {
      const r = await searchAddress(query.trim());
      setResults(r);
      if (!r.length) setNotice('No results. Try a different spelling or drag the pin.');
    } catch { setNotice('Address search is unavailable right now. Drag the pin instead.'); }
    setBusy(null);
  };

  const useGps = () => {
    if (!navigator.geolocation) return setNotice('Your device does not support location.');
    setBusy('gps'); setNotice('');
    navigator.geolocation.getCurrentPosition(
      (p) => { setBusy(null); void setPoint(p.coords.latitude, p.coords.longitude); },
      () => { setBusy(null); setNotice('We couldn’t find your exact location. Search an address instead.'); },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const lat = draft.lat ?? DEFAULT_CENTER.lat;
  const lng = draft.lng ?? DEFAULT_CENTER.lng;

  return (
    <div className="space-y-5">
      <div className="relative">
        <form onSubmit={(e) => { e.preventDefault(); void doSearch(); }}
          className="flex items-center gap-2 rounded-full border border-neutral-300 bg-white py-1.5 pl-5 pr-1.5 shadow-sm focus-within:border-neutral-900">
          <Search className="h-4 w-4 text-neutral-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search an address or landmark"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none" aria-label="Search address" />
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white">
            {busy === 'search' && <Loader2 className="h-4 w-4 animate-spin" />}Search
          </button>
        </form>
        {results.length > 0 && (
          <ul className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg">
            {results.map((r) => (
              <li key={`${r.lat}${r.lng}`}>
                <button type="button" className="flex w-full items-start gap-3 px-4 py-3 text-left text-sm hover:bg-neutral-50"
                  onClick={() => { setResults([]); setQuery(r.label); void setPoint(r.lat, r.lng, r.label); }}>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />{r.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="h-[380px] overflow-hidden rounded-3xl border border-neutral-200 sm:h-[440px]">
        <MapPicker lat={lat} lng={lng} onChange={(a, b) => void setPoint(a, b)} zoom={draft.lat ? 15 : 7} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={useGps}
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold hover:border-neutral-900">
          {busy === 'gps' ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
          Use my current location
        </button>
        <p className="font-mono text-xs text-neutral-500">
          {draft.lat !== null ? `${lat.toFixed(6)}, ${lng.toFixed(6)}` : 'Pin not set yet · click the map or drag the pin'}
        </p>
      </div>

      {notice && (
        <div className="flex items-start gap-3 rounded-xl bg-neutral-100 p-4 text-sm text-neutral-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />{notice}
        </div>
      )}

      <Field label="Formatted address" hint="Filled in automatically from the pin. You can edit it.">
        <TextArea className="!min-h-[84px]" value={draft.address} onChange={(e) => update({ address: e.target.value })} />
      </Field>
    </div>
  );
}
