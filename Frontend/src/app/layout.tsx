import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/theme/theme';
import { AuthProvider } from '@/context/AuthContext';
import StickyNavbar from '@/components/layout/StickyNavbar';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

export const metadata: Metadata = {
  title: 'Torisom – Find Amazing Travel Spots',
  description: 'Find amazing travel spots around the globe.',
  icons: {
    icon: '/images/torisom-logo.png',
  },
};

  export default function RootLayout({
    children,
    modal,
  }: {
    children: React.ReactNode;
    modal: React.ReactNode;
  }) {
    return (
      <html lang="en" className={outfit.variable}>
        <body suppressHydrationWarning>
          <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <AuthProvider>
                <StickyNavbar />
                {children}
                {modal}
              </AuthProvider>
            </ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    );
  }
