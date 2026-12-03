export const TOTAL_STEPS = 6;
export const MIN_PHOTOS = 5;
export const MAX_PHOTOS = 20;

export type CategoryId =
  | 'beach' | 'nature' | 'hill' | 'historical' | 'waterfall' | 'lake'
  | 'forest' | 'religious' | 'desert' | 'park' | 'village' | 'other';

export type VisibilityMode = 'approximate' | 'precise';
export type AccommodationType = 'hotel' | 'resort' | 'guesthouse' | 'homestay';

export interface PhotoItem {
  id: string;
  url: string; // blob: URL while local, https URL after upload
  name: string;
  isCover: boolean;
  file?: File; // never persisted
}

export interface Accommodation {
  id: string;
  type: AccommodationType;
  name: string;
  distanceKm: number | null;
  website: string;
}

export interface PlaceDraft {
  // Step 1
  name: string;
  shortBio: string;
  description: string;
  country: string;
  city: string;
  // Step 2
  category: CategoryId | null;
  // Step 3
  address: string;
  lat: number | null;
  lng: number | null;
  locationConfirmed: boolean;
  // Step 4
  visibility: VisibilityMode;
  // Step 5
  photos: PhotoItem[];
  // Step 6 (optional)
  accommodations: Accommodation[];
}

export const emptyDraft: PlaceDraft = {
  name: '', shortBio: '', description: '', country: '', city: '',
  category: null,
  address: '', lat: null, lng: null, locationConfirmed: false,
  visibility: 'precise',
  photos: [],
  accommodations: [],
};

export const DEFAULT_CENTER = { lat: 23.8103, lng: 90.4125 };

export const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
