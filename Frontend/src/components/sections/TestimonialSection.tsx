'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import WestIcon from '@mui/icons-material/West';
import EastIcon from '@mui/icons-material/East';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

interface Testimonial {
  author: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    author: 'MICHAEL LEWIS',
    quote:
      'This service has taken my business to a whole new level. The design and functionality are both outstanding and user friendly. The team consistently provided timely support and exceeded expectations booking process was simple, clear and stress-free which saved me so much time .',
    rating: 5,
  },
  {
    author: 'SARAH CONNOR',
    quote:
      'Booking our family vacation through Turie was the best decision we made. Every detail was taken care of, from desert guides to seamless transport. Truly an unforgettable experience for all of us!',
    rating: 5,
  },
  {
    author: 'EMILY WATSON',
    quote:
      'The local expertise is genuine. The tour guides were attentive, knowledgeable, and made us feel safe and thrilled at the same time. I will definitely book my next adventure here.',
    rating: 5,
  },
];

const partners = [
  { name: 'trivago', logoText: 'trivago' },
  { name: 'make my trip', logoText: 'make my trip' },
  { name: 'Trip.com', logoText: 'Trip.com' },
  { name: 'Tripadvisor', logoText: 'Tripadvisor' },
  { name: 'Expedia', logoText: 'Expedia' },
  { name: 'hopper', logoText: 'hopper' },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <Box
      component="section"
      sx={{
        bgcolor: '#FF4A1C',
        color: '#FFFFFF',
        pt: { xs: 8, md: 12 },
        pb: { xs: 6, md: 8 },
        px: { xs: 2.5, sm: 4, md: 6, lg: 10 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background ripple graphic overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          right: '5%',
          transform: 'translateY(-50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          pointerEvents: 'none',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 80,
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 160,
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          },
        }}
      />

        <Box sx={{ maxWidth: 1630, mx: 'auto', position: 'relative', zIndex: 2 }}>
          {/* Main Grid: Left heading/nav, Center photo collage, Right quote */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1.3fr 1.5fr' },
              gap: { xs: 5, lg: 6 },
              alignItems: 'center',
              mb: { xs: 8, md: 10 },
            }}
          >
            {/* Left Column: Heading and Arrow Buttons */}
            <Box>
              <Typography
                sx={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.8)',
                  mb: 2,
                }}
              >
                OUR TESTIMONIAL
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  mb: 4,
                }}
              >
                Smiles From Our <br />
                Wonderful Travelers
              </Typography>

              <Stack direction="row" spacing={2}>
                <IconButton
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  sx={{
                    bgcolor: '#FFFFFF',
                    color: '#111827',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: '#FFFFFF',
                      transform: 'scale(1.08)',
                    },
                  }}
                >
                  <WestIcon sx={{ fontSize: 20 }} />
                </IconButton>
                <IconButton
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  sx={{
                    bgcolor: '#FFFFFF',
                    color: '#111827',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: '#FFFFFF',
                      transform: 'scale(1.08)',
                    },
                  }}
                >
                  <EastIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Stack>
            </Box>

            {/* Center Column: 2x2 Collage with Center Smiley Icon */}
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                maxWidth: 360,
                aspectRatio: '1 / 1',
                mx: 'auto',
              }}
            >
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 2,
                  width: '100%',
                  height: '100%',
                }}
              >
                {/* Tile 1: Top-Left with "Amazing" handwritten sticker */}
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    bgcolor: 'rgba(255,255,255,0.2)',
                  }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80"
                    alt="Happy traveler"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      bgcolor: '#FFFFFF',
                      color: '#111827',
                      py: 0.3,
                      fontWeight: 700,
                      fontStyle: 'italic',
                      fontSize: '0.85rem',
                    }}
                  >
                    Amazing
                  </Box>
                </Box>

                {/* Tile 2: Top-Right (Sunglasses portrait) */}
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    bgcolor: 'rgba(255,255,255,0.2)',
                  }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                    alt="Traveler with sunglasses"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </Box>

                {/* Tile 3: Bottom-Left (Portrait in water) */}
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    bgcolor: 'rgba(255,255,255,0.2)',
                  }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80"
                    alt="Traveler moment"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </Box>

                {/* Tile 4: Bottom-Right (Black tile with quote icon) */}
                <Box
                  sx={{
                    borderRadius: '10px',
                    bgcolor: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FormatQuoteIcon sx={{ fontSize: 44, color: '#FFFFFF', transform: 'rotate(180deg)' }} />
                </Box>
              </Box>

              {/* Overlapping Center Smiley Badge */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 60,
                  height: 60,
                  bgcolor: '#FF4A1C',
                  border: '3px solid #FFFFFF',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  zIndex: 3,
                }}
              >
                <SentimentSatisfiedAltIcon sx={{ fontSize: 32, color: '#FFFFFF' }} />
              </Box>
            </Box>

            {/* Right Column: Review Quote & Stars */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 3,
                alignItems: 'flex-start',
              }}
            >
              {/* Vertical Author Tag */}
              <Typography
                sx={{
                  writingMode: { sm: 'vertical-rl' },
                  transform: { sm: 'rotate(180deg)' },
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  fontSize: '0.85rem',
                  color: 'rgba(255, 255, 255, 0.9)',
                  whiteSpace: 'nowrap',
                  py: { sm: 1 },
                }}
              >
                {current.author}
              </Typography>

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: '1.05rem', md: '1.18rem' },
                    lineHeight: 1.8,
                    fontWeight: 400,
                    color: 'rgba(255, 255, 255, 0.95)',
                    mb: 2.5,
                  }}
                >
                  “{current.quote}”
                </Typography>

                <Rating
                  value={current.rating}
                  readOnly
                  sx={{
                    color: '#FFFFFF',
                    fontSize: '1.3rem',
                    '& .MuiRating-iconFilled': { color: '#FFFFFF' },
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Bottom Partner Logos */}
          <Box
            sx={{
              pt: { xs: 5, md: 6 },
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: { xs: 'center', md: 'space-between' },
              gap: { xs: 3, md: 5 },
            }}
          >
            {partners.map((p) => (
              <Typography
                key={p.name}
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.1rem', md: '1.35rem' },
                  color: '#FFFFFF',
                  opacity: 0.85,
                  letterSpacing: '-0.02em',
                  transition: 'opacity 0.2s',
                  '&:hover': { opacity: 1 },
                }}
              >
                {p.logoText}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
      );
}
