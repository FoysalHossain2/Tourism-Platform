import Image from 'next/image';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Header from '@/components/layout/Header';
import TopBar from '@/components/layout/TopBar';
import TornEdge from '@/components/common/TornEdge';
import HeroStats from './HeroStats';
import SearchBar from './SearchBar';
import type { HeroData, SiteSettings } from '@/types';

export default function Hero({ settings, hero }: { settings: SiteSettings; hero: HeroData }) {
  const heading = hero.heading?.trim().toLowerCase() === 'beautiful places'
    ? 'Book a Tour'
    : hero.heading;

  return (
    <Box
      component="section"
      sx={{
        position: 'relative', color: '#fff', overflow: 'hidden',
        minHeight: { xs: 'auto', md: 'min(100vh, 940px)' },
        background: '#111',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Background Video */}
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          zIndex: 0,
        }}
      >
        <source src="/videos/hero-banner.mp4" type="video/mp4" />
      </Box>

        {/* Dark overlay for text contrast and readability */}
        <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(15, 10, 5, 0.45)', zIndex: 1 }} />

        <Container
          sx={{
            position: 'relative',
            zIndex: 2,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '1630px !important',
            px: { xs: 2, md: 4 },
          }}
        >
          <TopBar settings={settings} />
          <Header />

          {/* centre content */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', py: { xs: 8, md: 6 }, gap: { xs: 2, md: 3 } }}>
              <Typography variant="h1" sx={{ whiteSpace: { sm: 'pre-line' }, textShadow: '0 2px 20px rgba(0,0,0,.35)' }}>
                {heading}
              </Typography>
              <Typography sx={{ fontSize: { xs: 16, md: 18 }, fontWeight: 500, textShadow: '0 1px 10px rgba(0,0,0,.3)' }}>
                {hero.subheading}
              </Typography>
              <SearchBar destinationPlaceholder={hero.destinationPlaceholder} datePlaceholder={hero.datePlaceholder} />
          </Box>

          <Box sx={{ pb: { xs: 6, md: 8 } }}>
            <HeroStats hero={hero} />
          </Box>
        </Container>

        <TornEdge />
    </Box>
  );
}
