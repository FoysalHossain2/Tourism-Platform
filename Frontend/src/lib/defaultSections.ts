import type { AboutData, FeaturesData, GalleryData, DestinationItem } from '@/types';

const desc = 'Join unforgettable festivals concerts local celebrations.';

export const defaultAbout: AboutData = {
  eyebrow: "LAST'S GO TOGETHER",
  heading: 'Travel smarter\nand safer with us',
  description: "Since our journey began, we've inspired countless travelers explore breath taking destinations.",
  features: [
    { icon: 'boat', title: 'Bike Adventures', description: desc },
    { icon: 'sailing', title: 'Outdoor Camping', description: desc },
  ],
  buttonLabel: 'More About Us',
  buttonHref: '#',
  imageOne: '/images/about-1.jpg',
  imageTwo: '/images/about-2.jpg',
};

export const defaultFeatures: FeaturesData = {
  items: [
    { icon: 'boat', title: 'Boat Tours & Fishing', description: 'Enjoy world-class travel experiences without breaking your budget.' },
    { icon: 'jetski', title: 'Bike Adventures', description: desc },
    { icon: 'camping', title: 'Outdoor Camping', description: desc },
    { icon: 'shield', title: 'Complete Safety', description: desc, highlighted: true },
  ],
};

const d = (image: string, title: string, tours: number): DestinationItem => ({ image: `/images/${image}.jpg`, title, tours, href: '#' });
const tea = d('dest-tea', 'Morocco', 3), elephant = d('dest-elephant', 'Thailand', 5), temple = d('dest-temple', 'China', 4);
const lantern = d('dest-lantern', 'Malaysia', 2), positano = d('dest-positano', 'Italy', 6), dragon = d('dest-dragon', 'Taiwan', 4);

export const defaultGallery: GalleryData = {
  topRow: [tea, elephant, temple, lantern, positano, dragon],
  bottomRow: [positano, dragon, lantern, temple, tea, elephant],
};
