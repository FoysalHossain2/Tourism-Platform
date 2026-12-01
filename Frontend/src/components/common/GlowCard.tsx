import type { ReactNode } from 'react';
import Image from 'next/image';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

interface Props {
  src: string;
  alt: string;
  aspectRatio?: string;
  radius?: string | Record<string, string>;
  sizes?: string;
  sx?: SxProps<Theme>;
  /** Overlay content. Anything with className="glow-overlay" slides in on hover. */
  children?: ReactNode;
}

/** Rounded image card: lift + orange glow + zoom + light sweep on hover. */
  export default function GlowCard({ src, alt, aspectRatio = '1 / 1', radius = '10px', sizes = '(max-width:600px) 80vw, 460px', sx, children }: Props) {
    return (
      <Box
        sx={[
          {
            position: 'relative', aspectRatio, borderRadius: radius, overflow: 'hidden', isolation: 'isolate', cursor: 'pointer',
            transition: 'transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease',
            '& .glow-img': { transition: 'transform .9s cubic-bezier(.2,.8,.2,1)' },
            '&::after': {
              content: '""', position: 'absolute', top: 0, left: '-80%', width: '50%', height: '100%', zIndex: 1, pointerEvents: 'none',
              background: 'linear-gradient(120deg, transparent, rgba(255,255,255,.4), transparent)',
              transform: 'skewX(-20deg)', transition: 'left .9s ease',
            },
            '&:hover, &:focus-within': {
              transform: 'translateY(-8px)',
              boxShadow: '0 0 0 2px rgba(255,74,28,.55), 0 0 22px 4px rgba(255,74,28,.35), 0 24px 48px rgba(0,0,0,.22)',
            },
            '&:hover .glow-img, &:focus-within .glow-img': { transform: 'scale(1.08)' },
            '&:hover::after': { left: '140%' },
            '&:hover .glow-overlay, &:focus-within .glow-overlay': { transform: 'translateY(0)', opacity: 1 },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        <Image className="glow-img" src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover' }} />
        {children}
      </Box>
    );
  }
