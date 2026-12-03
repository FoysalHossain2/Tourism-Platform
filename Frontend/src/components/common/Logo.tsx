import Link from 'next/link';
import Box from '@mui/material/Box';

export default function Logo({ height = 52 }: { height?: number }) {
  return (
    <Box
      component={Link}
      href="/"
      aria-label="Torisom home"
      sx={{ display: 'inline-flex', alignItems: 'center', lineHeight: 0, textDecoration: 'none' }}
    >
      <Box
        component="img"
        src="/images/torisom-logo.png"
        alt="Torisom"
        sx={{ height, width: 'auto', display: 'block' }}
      />
    </Box>
  );
}
