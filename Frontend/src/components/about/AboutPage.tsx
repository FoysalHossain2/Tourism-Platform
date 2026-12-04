import AboutHero from './AboutHero';
import AboutIntroSection from './AboutIntroSection';
import AboutStatsSection from './AboutStatsSection';
import AboutNatureSection from './AboutNatureSection';
import AboutServicesRow from './AboutServicesRow';
import AboutTestimonialsSection from './AboutTestimonialsSection';
import AboutTravelProcess from './AboutTravelProcess';
import AboutFAQSection from './AboutFAQSection';
import Footer from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutIntroSection />
      <AboutStatsSection />
      <AboutNatureSection />
      <AboutServicesRow />
      <AboutTestimonialsSection />
      <AboutTravelProcess />
      <AboutFAQSection />
      <Footer />
    </main>
  );
}
