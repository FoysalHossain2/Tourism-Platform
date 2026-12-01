'use client';

import React from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useAuth } from '@/context/AuthContext';
import type { UserRole } from '@/types/auth';

export default function RoleDashboardView({ expectedRole }: { expectedRole: UserRole }) {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  if (isLoading) {
    return (
      <Box sx={{ minHeight: '100vh', pt: '110px', px: 3, textAlign: 'center' }}>
        <Typography sx={{ color: '#6B7280' }}>Loading dashboard...</Typography>
      </Box>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <Box sx={{ minHeight: '100vh', pt: '110px', px: 3, display: 'flex', justifyContent: 'center' }}>
        <Paper
          elevation={0}
          sx={{
            maxWidth: 460,
            width: '100%',
            height: 'fit-content',
            p: 4,
            borderRadius: '10px',
            border: '1px solid #ECECEC',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            Sign in required
          </Typography>
          <Typography sx={{ color: '#6B7280', mb: 3 }}>
            Please sign in to access the {expectedRole} dashboard.
          </Typography>
          <Button
            component={Link}
            href="/login"
            variant="contained"
            sx={{ bgcolor: '#FF4A1C', borderRadius: '10px', textTransform: 'none', px: 3 }}
          >
            Go to Sign In
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F9FAFB', pt: '110px', pb: 8, px: { xs: 2, sm: 4 } }}>
      <Box sx={{ maxWidth: 960, mx: 'auto' }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: '10px',
            border: '1px solid #ECECEC',
            bgcolor: '#FFFFFF',
          }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
            <Box>
              <Chip
                label={`${user.role.toUpperCase()} DASHBOARD`}
                size="small"
                sx={{
                  mb: 1,
                  bgcolor: 'rgba(255, 74, 28, 0.1)',
                  color: '#FF4A1C',
                  fontWeight: 700,
                  borderRadius: '10px',
                }}
              />
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827' }}>
                Welcome, {user.fullname || user.username}
              </Typography>
              <Typography sx={{ color: '#6B7280', mt: 0.5 }}>{user.email}</Typography>
            </Box>

            <Stack direction="row" spacing={1.5}>
              <Button
                component={Link}
                href="/destinations"
                variant="outlined"
                sx={{ borderRadius: '10px', textTransform: 'none', borderColor: '#E5E7EB', color: '#111827' }}
              >
                Explore Destinations
              </Button>
              <Button
                onClick={logout}
                variant="contained"
                sx={{ bgcolor: '#FF4A1C', borderRadius: '10px', textTransform: 'none', '&:hover': { bgcolor: '#E03D12' } }}
              >
                Logout
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
