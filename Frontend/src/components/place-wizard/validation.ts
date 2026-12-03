import { MIN_PHOTOS, PlaceDraft } from './types';

export function validateStep(step: number, d: PlaceDraft): string[] {
  const e: string[] = [];
  switch (step) {
    case 1:
      if (d.name.trim().length < 3) e.push('Enter a place name (at least 3 characters).');
      if (d.shortBio.trim().length < 10) e.push('Write a short bio (at least 10 characters).');
      if (d.description.trim().length < 50) e.push('Write a detailed description (at least 50 characters).');
      if (!d.country.trim()) e.push('Enter the country.');
      if (!d.city.trim()) e.push('Enter the city or area.');
      break;
    case 2:
      if (!d.category) e.push('Choose the category that best describes your place.');
      break;
    case 3:
      if (!d.locationConfirmed || d.lat === null || d.lng === null)
        e.push('Search an address, use your location, or move the pin to confirm the spot.');
      break;
    case 5: {
      const n = d.photos.length;
      if (n < MIN_PHOTOS) e.push(`Add at least ${MIN_PHOTOS} photos (${n}/${MIN_PHOTOS} so far).`);
      if (n > 0 && !d.photos.some((p) => p.isCover)) e.push('Choose a cover photo.');
      break;
    }
    default:
      break; // steps 4 and 6 are always valid
  }
  return e;
}
