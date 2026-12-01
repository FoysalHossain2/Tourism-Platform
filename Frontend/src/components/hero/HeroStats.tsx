import Image from 'next/image';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import StatItem from './StatItem';
import type { HeroData } from '@/types';

export default function HeroStats({ hero }: { hero: HeroData }) {
  return (
    <Box
      sx={{
        display: { xs: 'grid', md: 'flex' },
        gridTemplateColumns: 'repeat(2, 1fr)', gap: { xs: 3, md: 0 },
        alignItems: 'center', justifyContent: 'space-between', color: '#fff',
      }}
    >
      {/* award */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, gridColumn: { xs: '1 / -1', md: 'auto' } }}>
        <Box sx={{ width: 80, height: 80, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <EmojiEventsOutlinedIcon sx={{ fontSize: 34 }} />
        </Box>
        <StatItem value={hero.awardText} />
      </Box>

        {/* image with 10px border radius */}
        <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'relative', width: 272, height: 80, borderRadius: '10px', overflow: 'hidden', bgcolor: 'rgba(255,255,255,.15)' }}>
          {hero.stripImage && <Image src={hero.stripImage} alt="" fill sizes="272px" style={{ objectFit: 'cover' }} />}
        </Box>

        <StatItem
          top={<Rating value={hero.rating} readOnly size="small" sx={{ color: 'primary.main' }} />}
          value={hero.ratingLabel}
        />
        <StatItem label={hero.mealLabel} value={hero.mealValue} divider />
        <StatItem label={hero.callLabel} value={hero.callValue} divider />
      </Box>
      );
}
