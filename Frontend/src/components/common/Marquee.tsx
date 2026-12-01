'use client';
import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const toLeft = keyframes`from { transform: translateX(0); } to { transform: translateX(-50%); }`;
const toRight = keyframes`from { transform: translateX(-50%); } to { transform: translateX(0); }`;

interface Props {
  children: ReactNode;
  direction?: 'left' | 'right';
  /** Seconds for one full loop. */
  duration?: number;
}

const GAP = 'clamp(12px, 1.4vw, 26px)';

/** Seamless infinite horizontal scroller. Pauses while hovered so cards can be used. */
export default function Marquee({ children, direction = 'left', duration = 50 }: Props) {
  const group = (hidden?: boolean) => (
    <Box aria-hidden={hidden} sx={{ display: 'flex', gap: GAP, pr: GAP, flexShrink: 0 }}>{children}</Box>
  );
  return (
    <Box sx={{ overflow: 'hidden', py: 3, '&:hover .marquee-track': { animationPlayState: 'paused' } }}>
      <Box
        className="marquee-track"
        sx={{
          display: 'flex', width: 'max-content',
          animation: `${direction === 'left' ? toLeft : toRight} ${duration}s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        {group()}
        {group(true)}
      </Box>
    </Box>
  );
}
