'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: '#FF4A1C', contrastText: '#fff' },
    text: { primary: '#1A1A1A', secondary: '#6B6B6B' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'var(--font-outfit), system-ui, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1.12, fontSize: 'clamp(2.4rem, 6.5vw, 5rem)' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', borderRadius: 10, fontWeight: 600 } },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiPaper: {
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          maxWidth: '1630px !important',
        },
      },
    },
  },
});

export default theme;
