import {
  Waves, Leaf, Mountain, Landmark, Droplets, Sailboat, TreePine, Church,
  Sun, Trees, Home, Compass, Hotel, Umbrella, BedDouble,
  type LucideIcon,
} from 'lucide-react';
import { AccommodationType, CategoryId } from './types';

export const STEP_META = [
  { title: 'Tell us about your place', subtitle: 'Name, short bio, description and where it is.' },
  { title: 'Choose place category', subtitle: 'Pick the type that best describes this destination.' },
  { title: 'Add your location', subtitle: 'Search an address, use GPS, or drag the pin.' },
  { title: 'Location visibility', subtitle: 'Choose what travelers see on the map.' },
  { title: 'Upload destination photos', subtitle: 'Add at least 5 photos, including a cover photo.' },
  { title: 'Nearby accommodation', subtitle: 'Optional. Help travelers find a place to stay.' },
] as const;

export const CATEGORY_OPTIONS: { id: CategoryId; label: string; icon: LucideIcon }[] = [
  { id: 'beach', label: 'Beach', icon: Waves },
  { id: 'nature', label: 'Nature', icon: Leaf },
  { id: 'hill', label: 'Hill / Mountain', icon: Mountain },
  { id: 'historical', label: 'Historical place', icon: Landmark },
  { id: 'waterfall', label: 'Waterfall', icon: Droplets },
  { id: 'lake', label: 'Lake / River', icon: Sailboat },
  { id: 'forest', label: 'Forest', icon: TreePine },
  { id: 'religious', label: 'Religious place', icon: Church },
  { id: 'desert', label: 'Desert', icon: Sun },
  { id: 'park', label: 'Park / Garden', icon: Trees },
  { id: 'village', label: 'Village', icon: Home },
  { id: 'other', label: 'Other', icon: Compass },
];

export const ACCOMMODATION_OPTIONS: { id: AccommodationType; label: string; icon: LucideIcon }[] = [
  { id: 'hotel', label: 'Hotel', icon: Hotel },
  { id: 'resort', label: 'Resort', icon: Umbrella },
  { id: 'guesthouse', label: 'Guesthouse', icon: BedDouble },
  { id: 'homestay', label: 'Homestay', icon: Home },
];
