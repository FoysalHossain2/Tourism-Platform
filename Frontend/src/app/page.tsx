import Hero from '@/components/hero/Hero';
import AboutSection from '@/components/sections/AboutSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import FreshPicksSection from '@/components/sections/FreshPicksSection';
import TestimonialSection from '@/components/sections/TestimonialSection';
import BlogSection from '@/components/sections/BlogSection';
import MomentsMarquee from '@/components/sections/MomentsMarquee';
import Footer from '@/components/layout/Footer';
import { getAbout, getFeatures, getGallery, getHero, getSiteSettings } from '@/sanity/client';

export const revalidate = 60;

export default async function HomePage() {
  const [settings, hero, about, features] = await Promise.all([
    getSiteSettings(), getHero(), getAbout(), getFeatures(), getGallery(),
  ]);
  return (
    <main>
      <Hero settings={settings} hero={hero} />
      <AboutSection data={about} />
      <FeaturesSection data={features} />
      <WhyChooseUsSection />
      <FreshPicksSection />
      <TestimonialSection />
      <BlogSection />
      <MomentsMarquee />
      <Footer />
    </main>
  );
}
