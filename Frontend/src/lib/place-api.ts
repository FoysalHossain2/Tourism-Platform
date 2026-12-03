import type { PlaceDraft } from '@/components/place-wizard';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

/** Submit: photos as multipart, everything else as JSON. Server sets status "pending". */
export async function submitPlace(draft: PlaceDraft) {
  const { photos, ...rest } = draft;
  const fd = new FormData();
  fd.append('data', JSON.stringify({
    ...rest,
    photos: photos.map(({ file, url, ...photo }) => ({ ...photo, name: photo.name.slice(0, 200), url: file ? '' : url })),
  }));
  photos.forEach((p) => {
    if (!p.file) return;
    const extension = p.name.match(/\.[a-z0-9]{1,10}$/i)?.[0] ?? '';
    fd.append('photos', p.file, `${p.id}${extension}`);
  });
  const res = await fetch(`${API_URL}/destinations/submissions`, { method: 'POST', body: fd });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? body?.error?.message ?? 'Submit failed');
  }
}
