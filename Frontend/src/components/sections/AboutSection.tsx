import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FeatureItem from '@/components/common/FeatureItem';
import GlowCard from '@/components/common/GlowCard';
import type { AboutData } from '@/types';

const RADIUS = '10px';
const RATIO = '461 / 611';

export default function AboutSection({ data }: { data: AboutData }) {
  const images = [data.imageOne, data.imageTwo].filter(Boolean) as string[];
  return (
      <Box component="section" sx={{ position: 'relative', py: { xs: 6, md: 9, lg: 13 }, maxWidth: 1630, mx: 'auto', px: { xs: 2, sm: 4, md: 6 } }}>
        {/* grey panel behind text + first image (desktop only) */}
        <Box aria-hidden sx={{ display: { xs: 'none', lg: 'block' }, position: 'absolute', inset: '9px auto 9px 0', width: '48.5%', bgcolor: '#F7F7F9', borderRadius: '0 10px 10px 0' }} />

        <Box
          sx={{
            position: 'relative', display: 'grid', alignItems: 'center', rowGap: 4, columnGap: { xs: 2, lg: '1.7vw' },
            gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,29fr) minmax(0,27.4fr) minmax(0,27.4fr)' },
          }}
        >
          {/* text */}
          <Box sx={{ bgcolor: { xs: '#F7F7F9', lg: 'transparent' }, p: { xs: 3, sm: 5, lg: 0 }, borderRadius: { xs: '28px', lg: 0 } }}>
            <Typography sx={{ color: 'primary.main', fontSize: 13, textTransform: 'uppercase', mb: 1.5 }}>{data.eyebrow}</Typography>
            <Typography variant="h2" sx={{ fontSize: 'clamp(2rem, 3.4vw, 3.25rem)', fontWeight: 600, lineHeight: 1.1, whiteSpace: 'pre-line', mb: 3 }}>
              {data.heading}
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: 16, lineHeight: 1.7, maxWidth: 470, mb: 4 }}>{data.description}</Typography>
            <Stack spacing={3} sx={{ mb: 5 }}>
              {data.features.map((f) => (
                <FeatureItem key={f.title} {...f} layout="row" variant="outlined" />
              ))}
            </Stack>
            <Button component={Link} href={data.buttonHref} variant="contained" endIcon={<ArrowForwardIcon sx={{ fontSize: '16px !important' }} />} sx={{ height: 45, px: 3, fontSize: 15 }}>
              {data.buttonLabel}
            </Button>
          </Box>

          {/* two photos: side-by-side grid below lg, direct grid columns at lg */}
          <Box sx={{ display: { xs: 'grid', lg: 'contents' }, gridTemplateColumns: '1fr 1fr', gap: { xs: 1.5, sm: 3 } }}>
            {images.map((src, i) => (
              <GlowCard
                key={src}
                src={src}
                alt={i === 0 ? 'City tram' : 'Travel passport on a beach hammock'}
                aspectRatio={RATIO}
                radius={RADIUS}
                sizes="(max-width:1200px) 45vw, 27vw"
                sx={{ mt: { xs: i === 1 ? 4 : 0, sm: i === 1 ? 6 : 0, lg: 0 } }}
              />
            ))}
          </Box>
        </Box>
      </Box>
      );
}
