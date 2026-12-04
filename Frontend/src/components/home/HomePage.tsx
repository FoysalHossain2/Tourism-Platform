import Hero from '@/components/hero/Hero';
import AboutSection from '@/components/sections/AboutSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TravelMarquee from '@/components/about/TravelMarquee';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import FreshPicksSection from '@/components/sections/FreshPicksSection';
import TestimonialSection from '@/components/sections/TestimonialSection';
import BlogSection from '@/components/sections/BlogSection';
import MomentsMarquee from '@/components/sections/MomentsMarquee';
import Footer from '@/components/layout/Footer';
import type { AboutData, FeaturesData, HeroData, SiteSettings } from '@/types';

interface HomePageProps {
  settings: SiteSettings;
  hero: HeroData;
  about: AboutData;
  features: FeaturesData;
}

export default function HomePage({ settings, hero, about, features }: HomePageProps) {
  return (
    <main>
      <Hero settings={settings} hero={hero} />
      <AboutSection data={about} />
      <FeaturesSection data={features} />
      <TravelMarquee />
      <WhyChooseUsSection />
      <FreshPicksSection />
      <TestimonialSection />
      <BlogSection />
      <MomentsMarquee />
      <Footer />
    </main>
  );
}
