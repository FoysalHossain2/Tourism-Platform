import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconCircle from './IconCircle';
import type { FeatureItemData } from '@/types';

interface Props extends FeatureItemData { layout?: 'row' | 'column'; variant?: 'soft' | 'outlined' }

/** Used by the About list (row) and the Features grid (column). */
export default function FeatureItem({ icon, title, description, highlighted, layout = 'column', variant = 'soft' }: Props) {
  const row = layout === 'row';
  return (
    <Box
      sx={{
        display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: 'flex-start', gap: row ? 2.5 : 2.5,
        '&:hover .icon-circle': {
          bgcolor: 'primary.main', color: '#fff', transform: 'translateY(-3px)',
          boxShadow: '0 0 0 6px rgba(255,74,28,.15), 0 8px 24px rgba(255,74,28,.45)',
        },
      }}
    >
      <IconCircle icon={icon} highlighted={highlighted} variant={variant} />
      <Box>
        <Typography fontWeight={600} sx={{ fontSize: row ? 16 : 20 }}>{title}</Typography>
        <Typography color="text.secondary" sx={{ fontSize: 15, mt: row ? 0.5 : 1, maxWidth: 280, lineHeight: 1.7 }}>
          {description}
        </Typography>
      </Box>
    </Box>
  );
}
