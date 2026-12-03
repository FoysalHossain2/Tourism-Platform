import type { HeroData, SiteSettings } from '@/types';

export const defaultSettings: SiteSettings = {
  logoText: 'Turie',
  phone: '+00(123)45688',
  email: 'turie@gmail.com',
  promo: '50% Special Offers On all word Tours',
  languages: ['English', 'Español', 'Français'],
  currencies: ['USD', 'EUR', 'GBP'],
  ctaLabel: 'Book a Tour',
  ctaHref: '/add-place',
  navItems: [
    { label: 'Home', href: '/', children: [{ label: 'Home One', href: '/' }, { label: 'Home Two', href: '#' }] },
    { label: 'Detonations', href: '/destinations', children: [{ label: 'Asia', href: '/destinations' }, { label: 'Europe', href: '/destinations' }, { label: 'Africa', href: '/destinations' }] },
    { label: 'Tour Listing', children: [{ label: 'Grid', href: '#' }, { label: 'List', href: '#' }] },
    { label: 'Blog', children: [{ label: 'Blog Grid', href: '#' }, { label: 'Blog Details', href: '#' }] },
    { label: 'Page', children: [{ label: 'About', href: '#' }, { label: 'Contact', href: '#' }] },
  ],
};

export const defaultHero: HeroData = {
  heading: 'Do you more with\ntuire today!',
  subheading: 'Find Amazing Travel Spots Around The Globe',
  background: null,
  stripImage: '/images/dest-positano.jpg',
  destinationPlaceholder: 'Where to ?',
  datePlaceholder: 'Select dates',
  awardText: 'The world travel\nAward',
  ratingLabel: 'Guest Rating',
  rating: 5,
  mealLabel: 'Email Now',
  mealValue: 'Meal Included',
  callLabel: 'Call Us',
  callValue: '+91 526 856 365',
};
