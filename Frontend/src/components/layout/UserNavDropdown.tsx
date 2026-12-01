'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useAuth } from '@/context/AuthContext';

export default function UserNavDropdown() {
  const { user, isAuthenticated, logout, role } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const getDashboardHref = () => {
    switch (role) {
      case 'admin':
        return '/admin/dashboard';
      case 'agency':
        return '/dashboard/agency';
      case 'guide':
        return '/dashboard/guide';
      case 'tourist':
      default:
        return '/';
    }
  };

  return (
    <Box ref={containerRef} sx={{ position: 'relative', display: { xs: 'none', sm: 'inline-block' } }}>
      <IconButton
        onClick={toggleDropdown}
        aria-label="Account"
        aria-expanded={open}
        sx={{
          color: open ? '#FF4A1C' : 'text.primary',
          borderRadius: '10px',
          p: 0.8,
          transition: 'all 0.2s ease',
          bgcolor: open ? 'rgba(255, 74, 28, 0.08)' : 'transparent',
          '&:hover': {
            bgcolor: 'rgba(0, 0, 0, 0.04)',
          },
        }}
      >
        <AccountCircleOutlinedIcon sx={{ fontSize: 28 }} />
      </IconButton>

      {/* Popover matching Image 2 with smooth popup animation */}
      <Fade in={open} timeout={200}>
        <Paper
          elevation={4}
          sx={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            zIndex: 1300,
            minWidth: 175,
            bgcolor: '#FFFFFF',
            borderRadius: '10px',
            border: '1px solid #ECECEC',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            p: 1,
            transformOrigin: 'top right',
            animation: open ? 'dropdownPop 0.2s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
            '@keyframes dropdownPop': {
              '0%': { opacity: 0, transform: 'scale(0.92) translateY(-6px)' },
              '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
            },
          }}
        >
          {isAuthenticated && user ? (
            <Stack spacing={0.5}>
              <Box sx={{ px: 1.5, py: 1 }}>
                <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: '#111827' }} noWrap>
                  {user.fullname || user.username}
                </Typography>
                <Chip
                  label={user.role.toUpperCase()}
                  size="small"
                  sx={{
                    mt: 0.5,
                    height: 20,
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    bgcolor: 'rgba(255, 74, 28, 0.1)',
                    color: '#FF4A1C',
                    borderRadius: '10px',
                  }}
                />
              </Box>
              <Divider sx={{ my: 0.5 }} />

              <Box
                component={Link}
                href={getDashboardHref()}
                onClick={handleClose}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 1.5,
                  py: 1,
                  borderRadius: '10px',
                  color: '#111827',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'background-color 0.15s ease',
                  '&:hover': {
                    bgcolor: '#F5F5F5',
                    color: '#FF4A1C',
                  },
                }}
              >
                <DashboardOutlinedIcon sx={{ fontSize: 20 }} />
                <span>Dashboard</span>
              </Box>

              <Box
                component="button"
                onClick={() => {
                  handleClose();
                  logout();
                }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  width: '100%',
                  px: 1.5,
                  py: 1,
                  border: 'none',
                  bgcolor: 'transparent',
                  borderRadius: '10px',
                  color: '#EF4444',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  textAlign: 'left',
                  transition: 'background-color 0.15s ease',
                  '&:hover': {
                    bgcolor: '#FEF2F2',
                  },
                }}
              >
                <LogoutOutlinedIcon sx={{ fontSize: 20 }} />
                <span>Logout</span>
              </Box>
            </Stack>
          ) : (
            /* Matches Image 2: Login and Register items */
            <Stack spacing={0.5}>
              <Box
                component={Link}
                href="/login"
                onClick={handleClose}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 1.5,
                  py: 1.1,
                  borderRadius: '10px',
                  color: '#111827',
                  textDecoration: 'none',
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    bgcolor: '#F3F4F6',
                    color: '#FF4A1C',
                  },
                }}
              >
                <PersonOutlineIcon sx={{ fontSize: 22, color: 'inherit' }} />
                <span>Login</span>
              </Box>

              <Box
                component={Link}
                href="/register"
                onClick={handleClose}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 1.5,
                  py: 1.1,
                  borderRadius: '10px',
                  color: '#111827',
                  textDecoration: 'none',
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    bgcolor: '#F3F4F6',
                    color: '#FF4A1C',
                  },
                }}
              >
                <PersonAddAlt1OutlinedIcon sx={{ fontSize: 22, color: 'inherit' }} />
                <span>Register</span>
              </Box>
            </Stack>
          )}
        </Paper>
      </Fade>
    </Box>
  );
}
