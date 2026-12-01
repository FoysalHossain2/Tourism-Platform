import Link from 'next/link';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import SearchIcon from '@mui/icons-material/Search';
import DropdownButton from '@/components/common/DropdownButton';
import Logo from '@/components/common/Logo';
import MobileNav from './MobileNav';
import UserNavDropdown from './UserNavDropdown';
import type { SiteSettings } from '@/types';

export default function Header({ settings }: { settings: SiteSettings }) {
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
        <MobileNav items={settings.navItems} />
        <Stack component="nav" direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
          {settings.navItems.map((item, i) => (
            <DropdownButton key={item.label} label={item.label} active={i === 0} options={item.children ?? []} />
          ))}
        </Stack>
      </Box>

      <Box sx={{ justifySelf: 'center' }}>
        <Logo text={settings.logoText} />
      </Box>

      <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={{ xs: 0.5, md: 1.5 }}>
        <IconButton aria-label="Cart" sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: 'text.primary' }}>
          <Badge
            badgeContent={2}
            color="primary"
            sx={{ '& .MuiBadge-badge': { minWidth: 20, height: 20, fontSize: 12, fontWeight: 600, top: -4, right: -4, border: '2px solid #fff', boxSizing: 'content-box' } }}
          >
            <ShoppingCartOutlinedIcon sx={{ fontSize: 26 }} />
          </Badge>
        </IconButton>
        <UserNavDropdown />
        <Button component={Link} href={settings.ctaHref} variant="contained" sx={{ px: { xs: 2, md: 3 }, height: 40, fontSize: 16, whiteSpace: 'nowrap' }}>
          {settings.ctaLabel}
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
