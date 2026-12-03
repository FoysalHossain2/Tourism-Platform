'use client';
import { useRef, useState } from 'react';
import { ImagePlus, Star, X } from 'lucide-react';
import { MAX_PHOTOS, MIN_PHOTOS, PhotoItem, uid } from '../types';
import { StepProps } from '../ui';

const MAX_MB = 10;

export default function StepPhotos({ draft, update }: StepProps) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [warn, setWarn] = useState('');
  const photos = draft.photos;

  const add = (files: FileList | File[]) => {
    const list = Array.from(files);
    const ok = list.filter((f) => f.type.startsWith('image/') && f.size <= MAX_MB * 1024 * 1024);
    const room = MAX_PHOTOS - photos.length;
    setWarn(
      ok.length < list.length ? `Some files were skipped (images up to ${MAX_MB} MB only).`
        : ok.length > room ? `You can add up to ${MAX_PHOTOS} photos.` : '',
    );
    const fresh: PhotoItem[] = ok.slice(0, room).map((file) => ({
      id: uid(), url: URL.createObjectURL(file), name: file.name, isCover: false, file,
    }));
    const merged = [...photos, ...fresh];
    if (merged.length && !merged.some((p) => p.isCover)) merged[0] = { ...merged[0], isCover: true };
    update({ photos: merged });
  };

  const remove = (id: string) => {
    const gone = photos.find((p) => p.id === id);
    if (gone?.url.startsWith('blob:')) URL.revokeObjectURL(gone.url);
    const rest = photos.filter((p) => p.id !== id);
    if (rest.length && !rest.some((p) => p.isCover)) rest[0] = { ...rest[0], isCover: true };
    update({ photos: rest });
  };

  const setCover = (id: string) => update({ photos: photos.map((p) => ({ ...p, isCover: p.id === id })) });
  const pct = Math.min(100, (photos.length / MIN_PHOTOS) * 100);

  return (
    <div className="space-y-6">
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        className={`flex flex-col items-center rounded-3xl border-2 border-dashed px-6 py-12 text-center transition
          ${drag ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-300'}`}>
        <ImagePlus className="h-10 w-10 text-neutral-700" strokeWidth={1.25} />
        <p className="mt-3 text-lg font-semibold">Drag your photos here</p>
        <p className="text-sm text-neutral-500">Choose at least {MIN_PHOTOS} photos · up to {MAX_PHOTOS} · JPG, PNG or WebP</p>
        <button type="button" onClick={() => input.current?.click()}
          className="mt-5 rounded-lg border border-neutral-900 px-5 py-2.5 text-sm font-semibold hover:bg-neutral-50">
          Upload from your device
        </button>
        <input ref={input} type="file" accept="image/*" multiple hidden
          onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ''; }} />
      </div>

      <div>
        <div className="mb-1.5 flex justify-between text-sm">
          <span className="font-medium">{photos.length} of {MIN_PHOTOS} required photos</span>
          <span className={photos.length >= MIN_PHOTOS ? 'text-emerald-700' : 'text-neutral-500'}>
            {photos.length >= MIN_PHOTOS ? 'Requirement met' : `${MIN_PHOTOS - photos.length} more to go`}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        {warn && <p className="mt-2 text-sm text-amber-700">{warn}</p>}
      </div>

      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((p) => (
            <li key={p.id} className={`group relative overflow-hidden rounded-2xl ${p.isCover ? 'col-span-2 row-span-2' : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.name} className={`w-full object-cover ${p.isCover ? 'h-full min-h-[200px]' : 'h-36'}`} />
              {p.isCover && (
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">Cover photo</span>
              )}
              <div className="absolute right-2 top-2 flex gap-1.5">
                {!p.isCover && (
                  <button type="button" onClick={() => setCover(p.id)} aria-label="Make cover photo"
                    className="rounded-full bg-white/95 p-2 shadow hover:bg-white"><Star className="h-4 w-4" /></button>
                )}
                <button type="button" onClick={() => remove(p.id)} aria-label="Remove photo"
                  className="rounded-full bg-white/95 p-2 shadow hover:bg-white"><X className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
