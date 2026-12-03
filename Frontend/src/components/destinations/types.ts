export interface MapPlace {
  _id: string;
  name: string;
  slug?: string;
  country: string;
  region?: string;
  division?: string;
  category?: string;
  shortBio?: string;
  address?: string;
  description?: string;
  image?: string;
  images?: { url: string; alt?: string }[];
  rating?: number;
  reviewCount?: number;
  price?: number;
  days?: number;
  people?: string;
  location?: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
  };
}

export interface RegionItem {
  name: string;
  count: number;
  lat: number;
  lng: number;
}

export interface CountryRegions {
  _id: string;
  regions: RegionItem[];
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface MapTarget {
  lat: number;
  lng: number;
  zoom: number;
  placeId?: string;
}
