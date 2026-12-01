import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import FeatureItem from '@/components/common/FeatureItem';
import type { FeaturesData } from '@/types';

export default function FeaturesSection({ data }: { data: FeaturesData }) {
  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 } }}>
      <Container sx={{ maxWidth: '1630px !important', px: { xs: 2, sm: 4, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 5, lg: 6 }, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
          {data.items.map((item) => (
            <FeatureItem key={item.title} {...item} layout="column" />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
