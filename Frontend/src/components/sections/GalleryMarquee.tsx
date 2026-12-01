import Box from '@mui/material/Box';
import Marquee from '@/components/common/Marquee';
import DestinationCard from './DestinationCard';
import type { DestinationItem, GalleryData } from '@/types';

/** Repeat short lists so one loop is always wider than the screen. */
const fill = (items: DestinationItem[], min = 6) => {
  if (!items.length) return items;
  const out = [...items];
  while (out.length < min) out.push(...items);
  return out;
};

export default function GalleryMarquee({ data }: { data: GalleryData }) {
  const row = (items: DestinationItem[], dir: 'left' | 'right', duration: number) => (
    <Marquee direction={dir} duration={duration}>
      {fill(items).map((d, i) => (
        <DestinationCard key={`${d.title}-${i}`} {...d} />
      ))}
    </Marquee>
  );
  return (
    <Box component="section" aria-label="Destinations" sx={{ py: { xs: 3, md: 6 }, '& > * + *': { mt: -1 } }}>
      {row(data.topRow, 'left', 55)}
      {row(data.bottomRow, 'right', 60)}
    </Box>
  );
}
