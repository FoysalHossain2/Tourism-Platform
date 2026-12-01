import Box from '@mui/material/Box';
import { getIcon } from './icons';

interface Props { icon: string; size?: number; highlighted?: boolean; variant?: 'soft' | 'outlined' }

export default function IconCircle({ icon, size = 62, highlighted, variant = 'soft' }: Props) {
  const Icon = getIcon(icon);
  return (
    <Box
      className="icon-circle"
      sx={{
        width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0,
        bgcolor: highlighted ? 'primary.main' : variant === 'outlined' ? '#fff' : '#F1F1F1',
        color: highlighted ? '#fff' : 'text.primary',
        border: variant === 'outlined' ? '1px solid #E6E6E6' : '1px solid transparent',
        transition: 'all .35s ease',
      }}
    >
      <Icon sx={{ fontSize: size * 0.42 }} />
    </Box>
  );
}
