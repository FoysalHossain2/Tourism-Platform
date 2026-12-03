'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import Logo from '@/components/common/Logo';
import Typography from '@mui/material/Typography';
import UserNavDropdown from './UserNavDropdown';
import MobileNav from './MobileNav';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact', href: '/#contact' },
];

export default function StickyNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const pathname = usePathname();
  const isVisible = pathname !== '/' || scrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (pathname.startsWith('/add-place')) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        bgcolor: '#FFFFFF',
        borderBottom: '1px solid #ECECEC',
        boxShadow: isVisible ? '0 4px 20px rgba(0, 0, 0, 0.08)' : 'none',
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
        visibility: isVisible ? 'visible' : 'hidden',
      }}
    >
      <Box
        sx={{
          maxWidth: 1630,
          mx: 'auto',
          height: 70,
          px: { xs: 2, sm: 3, md: 4 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr auto', md: '1fr auto 1fr' },
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <MobileNav items={navItems} />
          </Box>
          <Logo height={46} />
        </Box>

        <Stack
          component="nav"
          direction="row"
          spacing={3.5}
          sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifySelf: 'center' }}
        >
          {navItems.map((item) => {
            const isCurrent = pathname === item.href;
            return (
              <Typography
                key={item.label}
                component={Link}
                href={item.href}
                sx={{
                  color: isCurrent ? '#FF4A1C' : '#111827',
                  fontWeight: isCurrent ? 600 : 500,
                  fontSize: 15,
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                  '&:hover': { color: '#FF4A1C' },
                }}
              >
                {item.label}
              </Typography>
            );
          })}
        </Stack>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: { xs: 1, sm: 2 } }}>
          <Box
            sx={{
              display: { xs: 'none', lg: 'flex' },
              alignItems: 'center',
              bgcolor: '#F5F6F8',
              borderRadius: 999,
              px: 2,
              py: 0.8,
              width: 240,
              border: '1px solid #ECECEC',
            }}
          >
            <SearchIcon sx={{ color: '#9CA3AF', fontSize: 19, mr: 1 }} />
            <InputBase
              placeholder="Search for Thail..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              sx={{
                fontSize: '0.88rem',
                color: '#111827',
                width: '100%',
                '& input': { p: 0 },
              }}
            />
          </Box>

          <Button
            component={Link}
            href="/add-place"
            sx={{
              bgcolor: '#FF4A1C',
              color: '#FFFFFF',
              borderRadius: 999,
              px: { xs: 2, sm: 2.5 },
              py: 0.9,
              fontSize: { xs: '0.85rem', sm: '0.92rem' },
              fontWeight: 600,
              textTransform: 'none',
              whiteSpace: 'nowrap',
              boxShadow: 'none',
              '&:hover': {
                bgcolor: '#E03D12',
                color: '#FFFFFF',
              },
            }}
          >
            {isVisible ? 'Book a Tour' : 'Explore & Share'}
          </Button>

          <UserNavDropdown />
        </Box>
      </Box>
    </Box>
  );
}
