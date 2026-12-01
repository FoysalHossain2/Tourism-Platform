import Link from 'next/link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function Mark() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden>
      {/* suitcase */}
      <rect x="10" y="8" width="17" height="22" rx="3.5" fill="#FF4A1C" transform="rotate(8 18 19)" />
      <path d="M15 8V5.5a2 2 0 012-2h3a2 2 0 012 2V9" fill="none" stroke="#1A1A1A" strokeWidth="1.6" transform="rotate(8 18 19)" />
      <rect x="13" y="12" width="2" height="14" rx="1" fill="#fff" opacity=".45" transform="rotate(8 18 19)" />
      <rect x="21" y="12" width="2" height="14" rx="1" fill="#fff" opacity=".45" transform="rotate(8 18 19)" />
      {/* orbit */}
      <path d="M3 27c4 6 17 7 27 1" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Plane() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden style={{ alignSelf: 'flex-start', marginLeft: 1, marginTop: 8 }}>
      <path d="M2 14l20-10-6 18-5-7-9-1zM11 15l11-11" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ text }: { text: string }) {
  return (
    <Stack component={Link} href="/" direction="row" alignItems="center" sx={{ color: 'text.primary', textDecoration: 'none' }}>
      <Mark />
      <Typography component="span" sx={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1, ml: 0.25 }}>
        {text}
      </Typography>
      <Plane />
    </Stack>
  );
}
