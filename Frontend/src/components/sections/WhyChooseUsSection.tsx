'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function WhyChooseUsSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2.5, sm: 4, md: 6 },
        maxWidth: 1630,
        mx: 'auto',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'flex-end' },
          mb: { xs: 5, md: 7 },
          gap: 3,
        }}
      >
        <Box>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 0.7,
              bgcolor: 'rgba(255, 74, 28, 0.08)',
              borderRadius: '10px',
              color: '#FF4A1C',
              fontSize: '0.85rem',
              fontWeight: 600,
              mb: 2,
            }}
          >
            <ExploreOutlinedIcon sx={{ fontSize: 18, color: '#FF4A1C' }} />
            <span>Why Choose Us</span>
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
              fontWeight: 700,
              color: '#111827',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Why travelers <br />
            choose Turisom
          </Typography>
          {/* Curved swoosh underline */}
          <Box sx={{ mt: 1 }}>
            <svg width="140" height="14" viewBox="0 0 140 14" fill="none">
              <path d="M2 12C45 2 95 2 138 12" stroke="#FF4A1C" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </Box>
        </Box>

        <Box sx={{ maxWidth: 380 }}>
          <Typography
            sx={{
              color: '#4B5563',
              fontSize: { xs: '0.98rem', md: '1.05rem' },
              lineHeight: 1.6,
              mb: 1,
            }}
          >
            Every journey we organize is built on trust, comfort, and unforgettable experiences.
          </Typography>
          <svg width="80" height="8" viewBox="0 0 80 8" fill="none">
            <path d="M2 6C25 1 55 1 78 6" stroke="#FF4A1C" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Box>
      </Box>

      {/* Bento Grid (Exact layout from screenshot) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: '1fr 1fr 1.05fr' },
          gap: 3,
          alignItems: 'stretch',
        }}
      >
        {/* Card 1 (Left): Mountain Hiker image + Local Expertise */}
        <Box
          sx={{
            bgcolor: '#FFFFFF',
            borderRadius: '10px',
            border: '1px solid #ECECEC',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: { xs: 380, md: 470 },
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
            },
          }}
        >
          {/* Top Hiker Photo */}
          <Box sx={{ position: 'relative', width: '100%', height: 260, overflow: 'hidden', borderRadius: '10px 10px 0 0' }}>
            <Image
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"
              alt="Hiker overlooking turquoise lake"
              fill
              sizes="(max-width: 1200px) 100vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
            {/* Soft gradient into body */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, transparent 65%, #FFFFFF 100%)',
              }}
            />
          </Box>

          {/* Bottom Content */}
          <Box sx={{ p: { xs: 3, sm: 3.5 }, pt: 1 }}>
            {/* Round Icon Badge */}
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'rgba(255, 74, 28, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2,
              }}
            >
              <LocationOnOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 24 }} />
            </Box>

            <Typography
              variant="h5"
              sx={{ fontWeight: 700, fontSize: { xs: '1.25rem', sm: '1.35rem' }, color: '#111827', mb: 1 }}
            >
              Local Expertise
            </Typography>
            <Typography sx={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.6 }}>
              Discover destinations through people who know them best.
            </Typography>
          </Box>
        </Box>

        {/* Middle Column: Two Cards (Trusted Travel Guides & Community & Partnerships) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Card 2: Trusted Travel Guides */}
          <Box
            sx={{
              flex: 1,
              bgcolor: '#FFFFFF',
              borderRadius: '10px',
              border: '1px solid #ECECEC',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
              p: { xs: 3.5, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
              },
            }}
          >
            {/* Round Icon Badge */}
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'rgba(255, 74, 28, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2.5,
              }}
            >
              <GroupsOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 24 }} />
            </Box>

            <Typography
              variant="h5"
              sx={{ fontWeight: 700, fontSize: { xs: '1.2rem', sm: '1.35rem' }, color: '#111827', mb: 1.2 }}
            >
              Trusted Travel Guides
            </Typography>
            <Typography sx={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.6 }}>
              Travel with experienced guides and reliable travel partners.
            </Typography>
          </Box>

          {/* Card 3: Community & Partnerships */}
          <Box
            sx={{
              flex: 1,
              bgcolor: '#FFFFFF',
              borderRadius: '10px',
              border: '1px solid #ECECEC',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
              p: { xs: 3.5, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
              },
            }}
          >
            {/* Handshake Icon Badge */}
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'rgba(255, 74, 28, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2.5,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M19 11L15.5 7.5L14 9L15 10L10.5 14.5L9.5 13.5L8 15L10 17L12 15L16 11H19Z"
                  fill="#FF4A1C"
                />
                <path
                  d="M5 11L8.5 7.5L10 9L9 10L13.5 14.5L14.5 13.5L16 15L14 17L12 15L8 11H5Z"
                  fill="#FF4A1C"
                />
                <circle cx="7" cy="17" r="2" fill="#FF4A1C" opacity="0.6" />
                <circle cx="17" cy="17" r="2" fill="#FF4A1C" opacity="0.6" />
              </svg>
            </Box>

            <Typography
              variant="h5"
              sx={{ fontWeight: 700, fontSize: { xs: '1.2rem', sm: '1.35rem' }, color: '#111827', mb: 1.2 }}
            >
              Community & Partnerships
            </Typography>
            <Typography sx={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.6 }}>
              We work with local communities to create meaningful travel experiences.
            </Typography>
          </Box>
        </Box>

        {/* Card 4 (Right - Tall): Coastal lodge & sea view with Every journey has a story */}
        <Box
          sx={{
            gridColumn: { xs: '1 / -1', md: '1 / -1', lg: 'auto' },
            position: 'relative',
            borderRadius: '10px',
            overflow: 'hidden',
            minHeight: { xs: 380, lg: 470 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            p: { xs: 3, sm: 4 },
            color: '#FFFFFF',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
              '& .action-arrow-btn': {
                bgcolor: '#FF4A1C',
                color: '#FFFFFF',
                transform: 'scale(1.08)',
              },
            },
          }}
        >
          {/* Background Image: Ocean Cliff with Wooden Lodge */}
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
            alt="Every journey has a story"
            fill
            sizes="(max-width: 1200px) 100vw, 33vw"
            style={{ objectFit: 'cover' }}
            priority
          />

          {/* Dark Gradient Overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
            }}
          />

          {/* Bottom Content with Floating Arrow Button */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.65rem', sm: '1.9rem' },
                  lineHeight: 1.25,
                  color: '#FFFFFF',
                  mb: 2.5,
                  letterSpacing: '-0.01em',
                }}
              >
                Every journey <br />
                has a story.
              </Typography>

              <Button
                component={Link}
                href="/stories"
                endIcon={<ArrowForwardIcon sx={{ fontSize: '15px !important' }} />}
                sx={{
                  color: '#FFFFFF',
                  borderColor: 'rgba(255, 255, 255, 0.7)',
                  border: '1px solid',
                  borderRadius: 999,
                  px: 2.5,
                  py: 0.9,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  backdropFilter: 'blur(4px)',
                  bgcolor: 'rgba(0, 0, 0, 0.25)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#FF4A1C',
                    borderColor: '#FF4A1C',
                    color: '#FFFFFF',
                  },
                }}
              >
                Explore Travel Stories
              </Button>
            </Box>

            <IconButton
              className="action-arrow-btn"
              sx={{
                bgcolor: '#FFFFFF',
                color: '#111827',
                width: 48,
                height: 48,
                borderRadius: '50%',
                transition: 'all 0.25s ease',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                '&:hover': {
                  bgcolor: '#FF4A1C',
                  color: '#FFFFFF',
                  transform: 'scale(1.08)',
                },
              }}
            >
              <ArrowOutwardIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
