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
import DropdownButton from '@/components/common/DropdownButton';
import UserNavDropdown from './UserNavDropdown';
import MobileNav from './MobileNav';

const navItems = [
  {
    label: 'Home',
    href: '/',
    children: [
      { label: 'Home One', href: '/' },
      { label: 'Home Two', href: '/' },
    ],
  },
  {
    label: 'Detonations',
    href: '/destinations',
    children: [
      { label: 'All Destinations', href: '/destinations' },
      { label: 'Asia', href: '/destinations' },
      { label: 'Europe', href: '/destinations' },
      { label: 'Africa', href: '/destinations' },
    ],
  },
  {
    label: 'Tour Listing',
    href: '/destinations',
    active: true,
    children: [
      { label: 'Tour Grid', href: '/destinations' },
      { label: 'Tour List', href: '/destinations' },
    ],
  },
  {
    label: 'Blog',
    href: '#',
    children: [
      { label: 'Blog Grid', href: '#' },
      { label: 'Blog Details', href: '#' },
    ],
  },
  {
    label: 'Page',
    href: '#',
    children: [
      { label: 'About Us', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Left: Mobile Nav + Logo + Nav Links */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, md: 4 } }}>
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <MobileNav items={navItems} />
          </Box>

          <Logo text="Turie*" />

          <Stack
            component="nav"
            direction="row"
            spacing={3}
            sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}
          >
            {navItems.map((item) => {
              const isCurrent =
                (item.label === 'Detonations' && pathname === '/destinations') ||
                item.active;
              return (
                <DropdownButton
                  key={item.label}
                  label={item.label}
                  active={isCurrent}
                  options={item.children ?? []}
                  sx={{
                    color: isCurrent ? '#FF4A1C !important' : '#111827',
                    fontWeight: isCurrent ? 600 : 500,
                    fontSize: 15,
                  }}
                />
              );
            })}
          </Stack>
        </Box>

        {/* Right: Search Pill + Phone Call Button + User Icon */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          {/* Search Pill Input */}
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

          {/* Phone Call Button */}
          <Button
            component="a"
            href="tel:+14065550120"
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
            (406) 555-0120
          </Button>

          {/* User Nav Dropdown */}
          <UserNavDropdown />
        </Box>
      </Box>
    </Box>
  );
}
