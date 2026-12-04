import HomePage from '@/components/home/HomePage';
import { getAbout, getFeatures, getGallery, getHero, getSiteSettings } from '@/sanity/client';

export const revalidate = 60;

export default async function Page() {
  const [settings, hero, about, features] = await Promise.all([
    getSiteSettings(),
    getHero(),
    getAbout(),
    getFeatures(),
    getGallery(),
  ]);

  return <HomePage settings={settings} hero={hero} about={about} features={features} />;
}
