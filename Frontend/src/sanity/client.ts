import { createClient } from 'next-sanity';
import { defaultHero, defaultSettings } from '@/lib/defaults';
import { defaultAbout, defaultFeatures, defaultGallery } from '@/lib/defaultSections';
import type { AboutData, FeaturesData, GalleryData, HeroData, SiteSettings } from '@/types';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2024-11-01', useCdn: true })
  : null;

const Q = {
  settings: `*[_type == "siteSettings"][0]`,
  hero: `*[_type == "hero"][0]{ ..., "background": background.asset->url, "stripImage": stripImage.asset->url }`,
  about: `*[_type == "about"][0]{ ..., "imageOne": imageOne.asset->url, "imageTwo": imageTwo.asset->url }`,
  features: `*[_type == "features"][0]`,
  gallery: `*[_type == "gallery"][0]{
    "topRow": topRow[defined(image.asset)]{ title, tours, href, "image": image.asset->url },
    "bottomRow": bottomRow[defined(image.asset)]{ title, tours, href, "image": image.asset->url }
  }`,
};

// Sanity values are merged over defaults so a section never breaks on missing/empty fields.
async function fetchWithFallback<T extends object>(query: string, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    const data = await client.fetch<Partial<T> | null>(query, {}, { next: { revalidate: 60 } });
    if (!data) return fallback;
    const clean = Object.fromEntries(
      Object.entries(data).filter(([, v]) => v != null && !(Array.isArray(v) && v.length === 0)),
    );
    return { ...fallback, ...clean } as T;
  } catch {
    return fallback;
  }
}

export const getSiteSettings = () => fetchWithFallback<SiteSettings>(Q.settings, defaultSettings);
export const getHero = () => fetchWithFallback<HeroData>(Q.hero, defaultHero);
export const getAbout = () => fetchWithFallback<AboutData>(Q.about, defaultAbout);
export const getFeatures = () => fetchWithFallback<FeaturesData>(Q.features, defaultFeatures);
export const getGallery = () => fetchWithFallback<GalleryData>(Q.gallery, defaultGallery);
