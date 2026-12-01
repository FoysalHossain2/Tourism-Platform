export interface NavChild { label: string; href?: string }
export interface NavItem { label: string; href?: string; children?: NavChild[] }

export interface SiteSettings {
  logoText: string;
  phone: string;
  email: string;
  promo: string;
  languages: string[];
  currencies: string[];
  ctaLabel: string;
  ctaHref: string;
  navItems: NavItem[];
}

export interface HeroData {
  heading: string;
  subheading: string;
  background?: string | null;
  stripImage?: string | null;
  destinationPlaceholder: string;
  datePlaceholder: string;
  awardText: string;
  ratingLabel: string;
  rating: number;
  mealLabel: string;
  mealValue: string;
  callLabel: string;
  callValue: string;
}

export interface FeatureItemData { icon: string; title: string; description: string; highlighted?: boolean }

export interface AboutData {
  eyebrow: string;
  heading: string;
  description: string;
  features: FeatureItemData[];
  buttonLabel: string;
  buttonHref: string;
  imageOne?: string | null;
  imageTwo?: string | null;
}

export interface FeaturesData { items: FeatureItemData[] }

export interface DestinationItem { image: string; title: string; tours: number; href?: string }
export interface GalleryData { topRow: DestinationItem[]; bottomRow: DestinationItem[] }
