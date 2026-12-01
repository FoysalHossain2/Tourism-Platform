import type { ElementType } from 'react';
import DirectionsBoatOutlined from '@mui/icons-material/DirectionsBoatOutlined';
import KayakingOutlined from '@mui/icons-material/KayakingOutlined';
import CabinOutlined from '@mui/icons-material/CabinOutlined';
import SailingOutlined from '@mui/icons-material/SailingOutlined';
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined';

const icons: Record<string, ElementType> = {
  boat: DirectionsBoatOutlined,
  jetski: KayakingOutlined,
  camping: CabinOutlined,
  sailing: SailingOutlined,
  shield: VerifiedUserOutlined,
};

export const getIcon = (name: string): ElementType => icons[name] ?? DirectionsBoatOutlined;
