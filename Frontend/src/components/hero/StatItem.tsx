import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface Props { top?: ReactNode; label?: string; value: string; divider?: boolean }

/** Small footer fact on the hero: optional top node, optional small label, bold value. */
export default function StatItem({ top, label, value, divider }: Props) {
  return (
    <Box sx={{ px: { md: 4 }, borderLeft: { md: divider ? '1px solid rgba(255,255,255,.25)' : 'none' }, '&:first-of-type': { pl: 0 } }}>
      {top}
      {label && <Typography variant="body2" sx={{ opacity: 0.9 }}>{label}</Typography>}
      <Typography variant="h6" component="p" fontWeight={600} sx={{ whiteSpace: 'pre-line', lineHeight: 1.25 }}>
        {value}
      </Typography>
    </Box>
  );
}
