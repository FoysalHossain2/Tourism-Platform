'use client';

import React, { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Fade from '@mui/material/Fade';

interface AuthModalProps {
  children: React.ReactNode;
}

export default function AuthModal({ children }: AuthModalProps) {
  const router = useRouter();

  const handleClose = useCallback(() => {
    router.back();
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose]);

  return (
    <Fade in timeout={250}>
      <Box
        onClick={handleClose}
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 1400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 3 },
          bgcolor: 'rgba(255, 255, 255, 0.88)',
          backdropFilter: 'blur(10px)',
          overflowY: 'auto',
        }}
      >
        <Box
          onClick={(e) => e.stopPropagation()}
          sx={{
            position: 'relative',
            width: '100%',
            maxWidth: 480,
            bgcolor: '#FFFFFF',
            borderRadius: '10px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), 0 2px 10px rgba(0, 0, 0, 0.04)',
            border: '1px solid #ECECEC',
            p: { xs: 3, sm: 4.5 },
            my: 'auto',
            animation: 'modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            '@keyframes modalSlideIn': {
              '0%': { opacity: 0, transform: 'scale(0.95) translateY(12px)' },
              '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
            },
          }}
        >
          <IconButton
            onClick={handleClose}
            aria-label="Close"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: '#8A8A8A',
              borderRadius: '10px',
              p: 0.75,
              '&:hover': {
                bgcolor: '#F5F5F5',
                color: '#111',
              },
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 22 }} />
          </IconButton>

          {children}
        </Box>
      </Box>
    </Fade>
  );
}
