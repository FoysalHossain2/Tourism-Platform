'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

interface TourPackage {
  id: string;
  image: string;
  discountBadge?: string;
  tagBadge?: string;
  rating: number;
  reviewCount: number;
  title: string;
  location: string;
  duration: string;
  groupSize: string;
  originalPrice?: string;
  price: number;
  href: string;
}

const packages: TourPackage[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
    discountBadge: '- 25% OFF',
    rating: 5,
    reviewCount: 5,
    title: 'Chiang mai mountain eco adventure tour.',
    location: 'Bangkok',
    duration: '2 days',
    groupSize: '1-8 user',
    originalPrice: '$21,165',
    price: 420,
    href: '#',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=600&q=80',
    discountBadge: '- 25% OFF',
    tagBadge: 'FEATURED',
    rating: 5,
    reviewCount: 5,
    title: 'Jungle walking tour with an authentic cultural lunch',
    location: 'Bangkok',
    duration: '2 days',
    groupSize: '1-8 user',
    price: 520,
    href: '#',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    reviewCount: 5,
    title: 'Desert adventure safari with a Sunset dinner package',
    location: 'Bangkok',
    duration: '2 days',
    groupSize: '1-8 user',
    price: 340,
    href: '#',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    tagBadge: 'TRENDING',
    rating: 5,
    reviewCount: 5,
    title: 'Scenic nature journey with a delicious lunch basket',
    location: 'Bangkok',
    duration: '2 days',
    groupSize: '1-8 user',
    price: 220,
    href: '#',
  },
];

export default function FreshPicksSection() {
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
      {/* Title Header */}
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
        <Typography
          sx={{
            color: '#FF4A1C',
            fontSize: '0.85rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            mb: 1,
          }}
        >
          FRESH PICKS
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.1rem' },
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            maxWidth: 750,
            mx: 'auto',
          }}
        >
          Incredible travel destinations across the globe.
        </Typography>
      </Box>

      {/* Grid of Tour Packages */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 3,
        }}
      >
        {
            packages.map((pkg) => {
              const isFav = !!favorites[pkg.id];
              return (
                <Box
                  key={pkg.id}
                  sx={{
                    bgcolor: '#FFFFFF',
                    borderRadius: '10px',
                    border: '1px solid #ECECEC',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
                    },
                  }}
                >
                  {/* Image & Badges */}
                  <Box sx={{ position: 'relative', width: '100%', height: 210, overflow: 'hidden', borderRadius: '10px 10px 0 0' }}>
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      style={{ objectFit: 'cover', borderRadius: '10px 10px 0 0' }}
                    />

                    {/* Left Badges */}
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}
                    >
                      {pkg.discountBadge && (
                        <Box
                          sx={{
                            bgcolor: '#FF4A1C',
                            color: '#FFFFFF',
                            px: 1.2,
                            py: 0.4,
                            borderRadius: '10px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                          }}
                        >
                          {pkg.discountBadge}
                        </Box>
                      )}
                      {pkg.tagBadge && (
                        <Box
                          sx={{
                            bgcolor: pkg.tagBadge === 'TRENDING' ? '#FF4A1C' : '#111827',
                            color: '#FFFFFF',
                            px: 1.2,
                            py: 0.4,
                            borderRadius: '10px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                          }}
                        >
                          {pkg.tagBadge}
                        </Box>
                      )}
                    </Stack>

                    {/* Favorite Heart Button */}
                    <IconButton
                      onClick={() => toggleFavorite(pkg.id)}
                      aria-label="Add to favorites"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        zIndex: 2,
                        bgcolor: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(4px)',
                        color: isFav ? '#FF4A1C' : '#4B5563',
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        '&:hover': {
                          bgcolor: '#FFFFFF',
                          color: '#FF4A1C',
                        },
                      }}
                    >
                      {isFav ? (
                        <FavoriteIcon sx={{ fontSize: 18, color: '#FF4A1C' }} />
                      ) : (
                        <FavoriteBorderIcon sx={{ fontSize: 18 }} />
                      )}
                    </IconButton>
                  </Box>

                  {/* Card Body */}
                  <Box sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Rating */}
                    <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mb: 1.2 }}>
                      <Rating value={pkg.rating} readOnly size="small" sx={{ color: '#F59E0B', fontSize: '1rem' }} />
                      <Typography variant="caption" sx={{ color: '#6B7280', fontSize: '0.75rem', fontWeight: 500 }}>
                        ( {String(pkg.reviewCount).padStart(2, '0')} Reviews )
                      </Typography>
                    </Stack>

                    {/* Title */}
                    <Typography
                      component={Link}
                      href={pkg.href}
                      sx={{
                        color: '#111827',
                        fontWeight: 700,
                        fontSize: '1rem',
                        lineHeight: 1.35,
                        mb: 2,
                        textDecoration: 'none',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        height: '2.7em',
                        transition: 'color 0.15s ease',
                        '&:hover': { color: '#FF4A1C' },
                      }}
                    >
                      {pkg.title}
                    </Typography>

                    {/* Metadata Pills */}
                    <Stack
                      direction="row"
                      spacing={1.5}
                      alignItems="center"
                      sx={{
                        color: '#6B7280',
                        fontSize: '0.78rem',
                        mb: 3,
                        flexWrap: 'wrap',
                        gap: 1,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                        <LocationOnOutlinedIcon sx={{ fontSize: 15, color: '#FF4A1C' }} />
                        <span>{pkg.location}</span>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                        <AccessTimeOutlinedIcon sx={{ fontSize: 15, color: '#FF4A1C' }} />
                        <span>{pkg.duration}</span>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                        <PeopleAltOutlinedIcon sx={{ fontSize: 15, color: '#FF4A1C' }} />
                        <span>{pkg.groupSize}</span>
                      </Box>
                    </Stack>

                    {/* Price and CTA */}
                    <Box
                      sx={{
                        mt: 'auto',
                        pt: 2,
                        borderTop: '1px solid #F3F4F6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        {pkg.originalPrice && (
                          <Typography
                            variant="caption"
                            sx={{
                              display: 'block',
                              color: '#9CA3AF',
                              textDecoration: 'line-through',
                              fontSize: '0.75rem',
                              lineHeight: 1,
                            }}
                          >
                            From: {pkg.originalPrice}
                          </Typography>
                        )}
                        <Typography sx={{ color: '#FF4A1C', fontWeight: 700, fontSize: '1.15rem' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#6B7280' }}>From: </span>
                          ${pkg.price}
                          <span style={{ fontSize: '0.78rem', fontWeight: 400, color: '#6B7280' }}>/person</span>
                        </Typography>
                      </Box>

                      <Button
                        component={Link}
                        href={pkg.href}
                        variant="outlined"
                        size="small"
                        sx={{
                          borderRadius: '10px',
                          borderColor: '#E5E7EB',
                          color: '#374151',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          px: 1.6,
                          py: 0.6,
                          textTransform: 'none',
                          '&:hover': {
                            borderColor: '#FF4A1C',
                            bgcolor: '#FF4A1C',
                            color: '#FFFFFF',
                          },
                        }}
                      >
                        Book A tour
                      </Button>
                    </Box>
                  </Box>
                </Box>
              );
            })
          }
            </Box>

      {/* Bottom CTA Link */}
      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Button
          component={Link}
          href="/packages"
          endIcon={<ArrowForwardIcon sx={{ fontSize: '16px !important' }} />}
          sx={{
            color: '#111827',
            fontWeight: 700,
            fontSize: '0.95rem',
            textTransform: 'none',
            borderRadius: '10px',
            '&:hover': {
              color: '#FF4A1C',
              bgcolor: 'transparent',
              '& .MuiButton-endIcon': { transform: 'translateX(4px)', transition: 'transform 0.2s' },
            },
          }}
        >
          View All Deals
        </Button>
      </Box>
    </Box>
  );
}
