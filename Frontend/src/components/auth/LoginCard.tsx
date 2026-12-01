'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { useAuth } from '@/context/AuthContext';
import type { User } from '@/types/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

  export default function LoginCard({
    onSuccess,
    replaceLinks = false,
  }: {
    onSuccess?: (user: User) => void;
    replaceLinks?: boolean;
  }) {
    const { login } = useAuth();
    const [emailOrUsername, setEmailOrUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
        const identifier = emailOrUsername.trim();
        if (!identifier || !password) {
          setError('Please enter your email/username and password.');
          return;
        }

        setLoading(true);
        setError(null);

        const isEmail = identifier.includes('@');
        const payload = isEmail
      ?{ email: identifier.toLowerCase(), password }
      : { username: identifier.toLowerCase(), password };

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      const loggedInUser = data.data.user as User;
      login(loggedInUser, { redirect: !onSuccess });
      if (onSuccess) onSuccess(loggedInUser);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontWeight: 700, fontSize: { xs: '1.65rem', sm: '1.85rem' }, color: '#111827', mb: 0.5 }}
        >
          Sign in Turie.
        </Typography>
        <Typography variant="body2" sx={{ color: '#6B7280' }}>
          Don’t have an account?{' '}
          <Link
            href="/register"
            replace={replaceLinks}
            style={{ color: '#111827', fontWeight: 600, textDecoration: 'none' }}
          >
            Sign Up
          </Link>
        </Typography>
      </Box>

      {/* Social Login Buttons */}
      <Stack direction="row" spacing={1.5} sx={{ mb: 2.5 }}>
        {/* Google */}
        <Button
          fullWidth
          variant="outlined"
          sx={{
            py: 1.1,
            borderRadius: '10px',
            borderColor: '#E5E7EB',
            color: '#374151',
            textTransform: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flex: 2,
            '&:hover': {
              borderColor: '#D1D5DB',
              bgcolor: '#F9FAFB',
            },
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Sign in with google
        </Button>

        {/* Facebook */}
        <Button
          variant="outlined"
          sx={{
            minWidth: 48,
            width: 48,
            height: 44,
            borderRadius: '10px',
            borderColor: '#E5E7EB',
            p: 0,
            '&:hover': { borderColor: '#D1D5DB', bgcolor: '#F9FAFB' },
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </Button>

        {/* Apple */}
        <Button
          variant="outlined"
          sx={{
            minWidth: 48,
            width: 48,
            height: 44,
            borderRadius: '10px',
            borderColor: '#E5E7EB',
            p: 0,
            '&:hover': { borderColor: '#D1D5DB', bgcolor: '#F9FAFB' },
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#111827">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.66-.8 1.11-1.92.99-3.04-.96.04-2.12.64-2.8 1.44-.59.69-1.11 1.83-.97 2.92 1.07.08 2.16-.54 2.78-1.32z" />
          </svg>
        </Button>
      </Stack>

      {/* Divider */}
      <Box sx={{ display: 'flex', alignItems: 'center', my: 2.5 }}>
        <Box sx={{ flex: 1, height: '1px', bgcolor: '#E5E7EB' }} />
        <Typography variant="caption" sx={{ px: 1.5, color: '#6B7280', fontSize: '0.8rem' }}>
          or Sign in with <span style={{ fontWeight: 600, color: '#111827' }}>Email</span>
        </Typography>
        <Box sx={{ flex: 1, height: '1px', bgcolor: '#E5E7EB' }} />
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: '10px', fontSize: '0.85rem' }}>
          {error}
        </Alert>
      )}

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {/* Email or Username */}
        <Box sx={{ mb: 2 }}>
          <Typography
            component="label"
            htmlFor="login-identifier"
            sx={{ display: 'block', mb: 0.75, fontWeight: 500, fontSize: '0.875rem', color: '#374151' }}
          >
            Email or Username
          </Typography>
          <TextField
            id="login-identifier"
            fullWidth
            placeholder="turie@mail.com"
            value={emailOrUsername}
            onChange={(e) => setEmailOrUsername(e.target.value)}
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                bgcolor: '#FFFFFF',
                '& fieldset': { borderColor: '#E5E7EB' },
                '&:hover fieldset': { borderColor: '#D1D5DB' },
                '&.Mui-focused fieldset': { borderColor: '#FF4A1C' },
              },
              '& .MuiOutlinedInput-input': {
                py: 1.2,
                px: 1.5,
                fontSize: '0.9rem',
              },
            }}
          />
        </Box>

        {/* Password */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
            <Typography
              component="label"
              htmlFor="login-password"
              sx={{ fontWeight: 500, fontSize: '0.875rem', color: '#374151' }}
            >
              Password
            </Typography>
          </Box>
          <TextField
            id="login-password"
            fullWidth
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 6 character"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                    sx={{ color: '#6B7280', borderRadius: '10px' }}
                  >
                    {showPassword ? (
                      <VisibilityOffOutlinedIcon sx={{ fontSize: 20 }} />
                    ) : (
                      <VisibilityOutlinedIcon sx={{ fontSize: 20 }} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                bgcolor: '#FFFFFF',
                '& fieldset': { borderColor: '#E5E7EB' },
                '&:hover fieldset': { borderColor: '#D1D5DB' },
                '&.Mui-focused fieldset': { borderColor: '#FF4A1C' },
              },
              '& .MuiOutlinedInput-input': {
                py: 1.2,
                px: 1.5,
                fontSize: '0.9rem',
              },
            }}
          />
        </Box>

        {/* Submit Button */}
        <Button
          fullWidth
          type="submit"
          disabled={loading}
          variant="contained"
          sx={{
            mt: 1.5,
            py: 1.4,
            borderRadius: '10px',
            bgcolor: '#FF4A1C',
            color: '#FFFFFF',
            fontSize: '0.95rem',
            fontWeight: 600,
            textTransform: 'none',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: '#E03D12',
              boxShadow: '0 4px 12px rgba(255, 74, 28, 0.25)',
            },
            '&:disabled': {
              bgcolor: '#FCA5A5',
              color: '#FFFFFF',
            },
          }}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </Box>
    </Box>
  );
}
