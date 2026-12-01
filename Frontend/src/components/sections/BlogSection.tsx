'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

interface BlogPost {
  id: string;
  image: string;
  tag: string;
  date: string;
  author: string;
  title: string;
  href: string;
}

const posts: BlogPost[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80',
    tag: 'Adventure',
    date: 'Dec 12,2025',
    author: 'Admin',
    title: 'Discover ancient temples and charming modern Japanese cities',
    href: '#',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=700&q=80',
    tag: 'Adventure',
    date: 'Dec 12,2025',
    author: 'Admin',
    title: 'Explore ancient pyramids and thrilling desert experiences',
    href: '#',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=700&q=80',
    tag: 'Adventure',
    date: 'Dec 12,2025',
    author: 'Admin',
    title: 'Enjoy Parisian culture wine regions and art.',
    href: '#',
  },
];

export default function BlogSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2.5, sm: 4, md: 6 },
        maxWidth: 1630,
        mx: 'auto',
        position: 'relative',
      }}
    >
      {/* Hot air balloon subtle decorative vector */}
      <Box
        sx={{
          position: 'absolute',
          top: 40,
          right: { xs: 16, lg: 80 },
          opacity: 0.25,
          pointerEvents: 'none',
          display: { xs: 'none', sm: 'block' },
        }}
      >
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
          <ellipse cx="30" cy="30" rx="28" ry="28" stroke="#111827" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M22 58 L24 72 H36 L38 58" stroke="#111827" strokeWidth="1.5" />
          <rect x="23" y="72" width="14" height="6" rx="2" stroke="#111827" strokeWidth="1.5" />
          <path d="M12 24 C18 42 24 58 24 58 M48 24 C42 42 36 58 36 58" stroke="#111827" strokeWidth="1.5" />
        </svg>
      </Box>

      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
        <Typography
          sx={{
            color: '#FF4A1C',
            fontSize: '0.82rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            mb: 1,
          }}
        >
          OUR LATEST BLOG
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.1rem' },
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            maxWidth: 680,
            mx: 'auto',
          }}
        >
          Stay up to date with our latest articles travel tips
        </Typography>
      </Box>

      {/* 3 Blog Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 4, lg: 3.5 },
        }}
      >
        {
            posts.map((post) => (
              <Box
                key={post.id}
                sx={{
                  position: 'relative',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  height: 440,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  p: 2.5,
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    '& .blog-img': { transform: 'scale(1.05)' },
                  },
                }}
              >
                {/* Background Image */}
                <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    className="blog-img"
                  />
                </Box>

                {/* Top Tag */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 18,
                    left: 18,
                    zIndex: 2,
                    bgcolor: '#FFFFFF',
                    color: '#111827',
                    px: 1.6,
                    py: 0.5,
                    borderRadius: '10px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}
                >
                  {post.tag}
                </Box>

                {/* Overlapping Info Card at Bottom */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    bgcolor: '#FFFFFF',
                    borderRadius: '10px',
                    p: { xs: 2.5, sm: 3 },
                    boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                  }}
                >
                  <Typography sx={{ color: '#6B7280', fontSize: '0.78rem', mb: 1, fontWeight: 500 }}>
                    {post.date} • {post.author}
                  </Typography>

                  <Typography
                    component={Link}
                    href={post.href}
                    sx={{
                      color: '#111827',
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      lineHeight: 1.35,
                      mb: 2,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textDecoration: 'none',
                      transition: 'color 0.15s ease',
                      '&:hover': { color: '#FF4A1C' },
                    }}
                  >
                    {post.title}
                  </Typography>

                  <Box
                    component={Link}
                    href={post.href}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      color: '#111827',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'color 0.15s ease',
                      '&:hover': {
                        color: '#FF4A1C',
                        '& svg': { transform: 'translateX(3px)' },
                      },
                    }}
                  >
                    <span>Learn more</span>
                    <ArrowForwardIcon sx={{ fontSize: 14, transition: 'transform 0.2s' }} />
                  </Box>
                </Box>
              </Box>
            ))
          }
      </Box>
    </Box>
  );
}
