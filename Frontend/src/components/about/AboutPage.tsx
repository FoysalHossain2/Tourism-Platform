import AboutHero from './AboutHero';
import AboutIntroSection from './AboutIntroSection';
import AboutStatsSection from './AboutStatsSection';
import AboutNatureSection from './AboutNatureSection';
import TravelMarquee from './TravelMarquee';
import AboutServicesRow from './AboutServicesRow';
import AboutTeamSection from './AboutTeamSection';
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
      <TravelMarquee />
      <AboutServicesRow />
      <AboutTeamSection />
      <AboutTestimonialsSection />
      <AboutTravelProcess />
      <AboutFAQSection />
      <Footer />
    </main>
  );
}
