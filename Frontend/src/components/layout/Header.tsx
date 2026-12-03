import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import Logo from '@/components/common/Logo';
import MobileNav from './MobileNav';
import UserNavDropdown from './UserNavDropdown';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        bgcolor: '#fff', color: 'text.primary', borderRadius: 999,
        height: { xs: 60, md: 70 }, px: { xs: 1.5, md: 4.5 },
        display: 'grid', gridTemplateColumns: { xs: 'auto 1fr auto', md: '1fr auto 1fr' }, alignItems: 'center', gap: 1,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <MobileNav items={navLinks} />
        <Stack component="nav" direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
          {
              navLinks.map((item, i) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    color: i === 0 ? '#FF4A1C' : '#111827',
                    fontWeight: i === 0 ? 600 : 500,
                    fontSize: 15,
                    textDecoration: 'none',
                    transition: 'color 0.15s ease',
                    '&:hover': { color: '#FF4A1C' },
                  }}
                >
                  {item.label}
                </Typography>
              ))
            }
        </Stack>
      </Box>

      <Box sx={{ justifySelf: 'center' }}>
        <Logo height={48} />
      </Box>

      <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={{ xs: 0.5, md: 1.5 }}>
        <UserNavDropdown />
        <Button component={Link} href="/add-place" variant="contained" sx={{ px: { xs: 2, md: 3 }, height: 40, fontSize: 16, whiteSpace: 'nowrap' }}>
          Add Beautiful Places
        </Button>
        <Divider orientation="vertical" flexItem sx={{ my: 2.25, ml: '14px !important', display: { xs: 'none', lg: 'block' } }} />
        <Stack direction="row" alignItems="center" spacing={0.75} sx={{ display: { xs: 'none', lg: 'flex' }, color: 'text.secondary', pl: 1 }}>
          <SearchIcon sx={{ fontSize: 18 }} />
          <Typography sx={{ fontSize: 14 }}>Search Hare</Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
