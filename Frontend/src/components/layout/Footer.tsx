'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import TwitterIcon from '@mui/icons-material/Twitter';
import LanguageIcon from '@mui/icons-material/Language';
import InstagramIcon from '@mui/icons-material/Instagram';
import Logo from '@/components/common/Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#FAF7F2',
        color: '#111827',
        pt: { xs: 8, md: 12 },
        pb: 4,
        px: { xs: 2.5, sm: 4, md: 6 },
        position: 'relative',
      }}
    >
        <Box sx={{ maxWidth: 1630, mx: 'auto' }}>
          {/* Top Links Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: '1.4fr 1fr 1fr 1fr 1.2fr',
              },
              gap: { xs: 4, md: 3, lg: 4 },
              mb: { xs: 6, md: 8 },
            }}
          >
            {/* Brand Info */}
            <Box>
              <Box sx={{ mb: 2 }}>
                <Logo text="Turie*" />
              </Box>
              <Typography sx={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.6, mb: 3, maxWidth: 280 }}>
                This service has taken my business to a whole new level. The design and functionality and user friendly.
              </Typography>

              {/* Social Icons */}
              <Stack direction="row" spacing={1.5}>
                {[
                  { icon: <FacebookOutlinedIcon sx={{ fontSize: 18 }} />, label: 'Facebook' },
                  { icon: <TwitterIcon sx={{ fontSize: 18 }} />, label: 'Twitter' },
                  { icon: <LanguageIcon sx={{ fontSize: 18 }} />, label: 'Website' },
                  { icon: <InstagramIcon sx={{ fontSize: 18 }} />, label: 'Instagram' },
                ].map((s, idx) => (
                  <IconButton
                    key={idx}
                    aria-label={s.label}
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      bgcolor: '#FFFFFF',
                      color: '#4B5563',
                      border: '1px solid #ECECEC',
                      transition: 'all 0.2s',
                      '&:hover': {
                        bgcolor: '#FF4A1C',
                        color: '#FFFFFF',
                        borderColor: '#FF4A1C',
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                ))}
              </Stack>
            </Box>

            {/* Company */}
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', mb: 2.5, color: '#111827' }}>
                Company
              </Typography>
              <Stack spacing={1.5}>
                {['About us', 'Carrer', 'Blog', 'Partner'].map((item) => (
                  <Typography
                    key={item}
                    component={Link}
                    href="#"
                    sx={{
                      color: '#6B7280',
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      transition: 'color 0.15s',
                      '&:hover': { color: '#FF4A1C' },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>

            {/* Useful Links */}
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', mb: 2.5, color: '#111827' }}>
                Useful Links
              </Typography>
              <Stack spacing={1.5}>
                {['Privacy Policy', 'Terms & Conditions', 'Register', 'Stories'].map((item) => (
                  <Typography
                    key={item}
                    component={Link}
                    href={item === 'Register' ? '/register' : '#'}
                    sx={{
                      color: '#6B7280',
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      transition: 'color 0.15s',
                      '&:hover': { color: '#FF4A1C' },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>

            {/* Services */}
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', mb: 2.5, color: '#111827' }}>
                Services
              </Typography>
              <Stack spacing={1.5}>
                {['Tour Packages', 'Travel Guides & Tips', 'Local Experiences', 'Travel Insurance'].map((item) => (
                  <Typography
                    key={item}
                    component={Link}
                    href="#"
                    sx={{
                      color: '#6B7280',
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      transition: 'color 0.15s',
                      '&:hover': { color: '#FF4A1C' },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>

            {/* Contact */}
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', mb: 2.5, color: '#111827' }}>
                Contact
              </Typography>
              <Typography sx={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.6, mb: 2 }}>
                4140 Parker Rd. Allentown <br />
                New Mexico 31134
              </Typography>
              <Typography sx={{ color: '#6B7280', fontSize: '0.85rem', mb: 0.5 }}>
                Supporter :
              </Typography>
              <Typography
                component="a"
                href="tel:+7045550127"
                sx={{
                  color: '#FF4A1C',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  textDecoration: 'none',
                }}
              >
                +(704) 555-0127
              </Typography>
            </Box>
          </Box>

          {/* Middle Newsletter & Payment Card */}
          <Box
            sx={{
              bgcolor: '#FFFFFF',
              borderRadius: '10px',
              border: '1px solid #ECECEC',
              p: { xs: 3, sm: 4, md: 5 },
              mb: 4,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
            }}
          >
            {/* Upper row: Testimonial note + Newsletter input */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', md: 'center' },
                gap: 4,
                pb: 4,
                borderBottom: '1px solid #F3F4F6',
              }}
            >
              <Typography
                sx={{
                  color: '#4B5563',
                  fontSize: { xs: '0.92rem', md: '0.98rem' },
                  lineHeight: 1.6,
                  maxWidth: 480,
                }}
              >
                This service has taken my business to a whole new level. The design and functionality are both outstanding and user friendly.
              </Typography>

              <Box sx={{ width: { xs: '100%', md: 380 } }}>
                <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', mb: 1.5, color: '#111827' }}>
                  Your Newsletter
                </Typography>
                <Box
                  component="form"
                  onSubmit={handleSubscribe}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <TextField
                    fullWidth
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    size="small"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                        bgcolor: '#F9FAFB',
                        pr: 6,
                        '& fieldset': { borderColor: '#E5E7EB' },
                        '&:hover fieldset': { borderColor: '#D1D5DB' },
                        '&.Mui-focused fieldset': { borderColor: '#FF4A1C' },
                      },
                      '& .MuiOutlinedInput-input': {
                        py: 1.2,
                        fontSize: '0.9rem',
                      },
                    }}
                  />
                  <IconButton
                    type="submit"
                    aria-label="Subscribe"
                    sx={{
                      position: 'absolute',
                      right: 6,
                      bgcolor: '#FF4A1C',
                      color: '#FFFFFF',
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      '&:hover': {
                        bgcolor: '#E03D12',
                      },
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Box>
                {subscribed && (
                  <Typography sx={{ color: '#10B981', fontSize: '0.8rem', mt: 1, fontWeight: 500 }}>
                    Thank you for subscribing!
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Lower row: Payment Channels and Policies */}
            <Box
              sx={{
                pt: 3,
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              {/* Payment Channels */}
              <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
                <Typography sx={{ color: '#4B5563', fontSize: '0.85rem', fontWeight: 600 }}>
                  Payment Channels :
                </Typography>
                {['VISA', 'Diners', 'DISCOVER', 'Mastercard', 'G Pay'].map((channel) => (
                  <Box
                    key={channel}
                    sx={{
                      px: 1.2,
                      py: 0.4,
                      border: '1px solid #E5E7EB',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#374151',
                      bgcolor: '#FAFAFA',
                    }}
                  >
                    {channel}
                  </Box>
                ))}
              </Stack>

              {/* Bottom Links */}
              <Stack direction="row" spacing={3} flexWrap="wrap">
                {['Terms of USA', 'Privacy and cookies', 'How the site works'].map((item) => (
                  <Typography
                    key={item}
                    component={Link}
                    href="#"
                    sx={{
                      color: '#6B7280',
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                      '&:hover': { color: '#FF4A1C' },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Box>

          {/* Bottom Bar: Copyright */}
          <Box
            sx={{
              textAlign: 'center',
              pt: 2,
              color: '#6B7280',
              fontSize: '0.85rem',
            }}
          >
            2026{' '}
            <span style={{ color: '#FF4A1C', fontWeight: 600 }}>Themepure</span>{' '}
            © All rights reserved
          </Box>
        </Box>

        {/* Floating Scroll-to-Top Button */}
        <IconButton
          onClick={scrollToTop}
          aria-label="Scroll to top"
          sx={{
            position: 'fixed',
            bottom: 28,
            right: 28,
            zIndex: 1000,
            bgcolor: '#FFFFFF',
            color: '#111827',
            width: 44,
            height: 44,
            borderRadius: '50%',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
            border: '1px solid #ECECEC',
            transition: 'all 0.25s ease',
            '&:hover': {
              bgcolor: '#FF4A1C',
              color: '#FFFFFF',
              borderColor: '#FF4A1C',
              transform: 'translateY(-3px)',
            },
          }}
        >
          <KeyboardArrowUpIcon sx={{ fontSize: 24 }} />
        </IconButton>
      </Box>
      );
}
