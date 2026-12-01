'use client';

import React from 'react';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Marquee from '@/components/common/Marquee';

const moments = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80',
    alt: 'Traveler on beach',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=600&q=80',
    alt: 'Hikers in mountains',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    alt: 'Road trip van',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    alt: 'Camping vintage van',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
    alt: 'Scenic valley travel',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
    alt: 'Hiking adventure',
  },
];

export default function MomentsMarquee() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 4, md: 6 },
        overflow: 'hidden',
        bgcolor: '#FFFFFF',
      }}
    >
      <Marquee direction="left" duration={45}>
        {moments.map((item, idx) => (
          <Box
            key={`${item.id}-${idx}`}
            sx={{
              position: 'relative',
              width: { xs: 220, sm: 280, md: 320 },
              height: { xs: 200, sm: 240, md: 270 },
              borderRadius: '10px',
              overflow: 'hidden',
              flexShrink: 0,
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.03)',
              },
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 600px) 220px, 320px"
              style={{ objectFit: 'cover' }}
            />
          </Box>
        ))}
      </Marquee>
    </Box>
  );
}
