import Link from 'next/link';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GlowCard from '@/components/common/GlowCard';
import type { DestinationItem } from '@/types';

/** Gallery card: on hover a white info card slides up at the bottom of the image. */
export default function DestinationCard({ image, title, tours, href = '#' }: DestinationItem) {
  const count = String(tours ?? 0).padStart(2, '0');
  return (
    <GlowCard
      src={image}
      alt={title}
      sizes="(max-width:600px) 220px, 24vw"
      sx={{ width: 'clamp(220px, 24vw, 457px)', flexShrink: 0 }}
    >
      <Box
        className="glow-overlay"
        sx={{
          position: 'absolute', left: 12, right: 12, bottom: 12, zIndex: 2, bgcolor: '#fff', borderRadius: '14px',
          px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transform: 'translateY(120%)', opacity: 0, transition: 'transform .45s cubic-bezier(.2,.8,.2,1), opacity .35s ease',
          '@media (hover: none)': { transform: 'none', opacity: 1 }, // touch screens: always visible
        }}
      >
        <Box>
          <Typography fontWeight={600} sx={{ fontSize: { xs: 16, md: 20 }, lineHeight: 1.2 }}>{title}</Typography>
          <Typography color="text.secondary" sx={{ fontSize: 14 }}>{count} Tour</Typography>
        </Box>
        <IconButton
          component={Link}
          href={href}
          aria-label={`View ${title} tours`}
          sx={{ bgcolor: 'primary.main', color: '#fff', width: { xs: 38, md: 44 }, height: { xs: 38, md: 44 }, '&:hover': { bgcolor: 'primary.dark' } }}
        >
          <ArrowForwardIcon fontSize="small" />
        </IconButton>
      </Box>
    </GlowCard>
  );
}
