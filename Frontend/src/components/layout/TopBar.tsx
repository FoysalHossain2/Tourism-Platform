import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DropdownButton from '@/components/common/DropdownButton';
import Flag from '@/components/common/Flag';
import type { SiteSettings } from '@/types';

export default function TopBar({ settings }: { settings: SiteSettings }) {
  const toOptions = (items: string[]) => items.map((label) => ({ label }));
  return (
    <Stack direction="row" alignItems="center" justifyContent={{ xs: 'center', md: 'space-between' }} sx={{ height: { xs: 44, md: 54 }, color: '#fff' }}>
      <Stack direction="row" alignItems="center" spacing={2.5} sx={{ display: { xs: 'none', md: 'flex' }, flex: 1 }}>
        <Typography fontWeight={500}>{settings.phone}</Typography>
        <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,.3)', my: 1.75 }} />
        <Typography fontWeight={500}>{settings.email}</Typography>
      </Stack>

      <Typography fontWeight={500} textAlign="center" sx={{ fontSize: { xs: 14, md: 16 } }}>
        {settings.promo}
      </Typography>

      <Box sx={{ display: { xs: 'none', md: 'flex' }, flex: 1, justifyContent: 'flex-end', gap: 3 }}>
        <DropdownButton selectable label={settings.languages[0]} options={toOptions(settings.languages)} />
        <DropdownButton selectable icon={<Flag />} label={settings.currencies[0]} options={toOptions(settings.currencies)} />
      </Box>
    </Stack>
  );
}
