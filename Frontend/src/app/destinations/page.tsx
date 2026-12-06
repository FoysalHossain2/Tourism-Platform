'use client';

import { useState, useEffect, useCallback, useRef, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import './destinations.css';
import { Outfit } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import InteractiveMapView from '@/components/destinations/InteractiveMapView';
import type { CountryRegions, MapBounds, MapPlace, MapTarget } from '@/components/destinations/types';

const outfit = Outfit({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const BACKEND_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');

function resolveImageUrl(url?: string): string {
  if (!url) return 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80';
  if (url.startsWith('/temp/') || url.startsWith('/uploads/')) return `${BACKEND_ORIGIN}${url}`;
  return url;
}

const FALLBACK_PLACES: MapPlace[] = [
  {
    _id: 'fallback-1',
    name: "Cox's Bazar Sea Beach",
    country: 'Bangladesh',
    region: 'Chattogram',
    category: 'beach',
    description: "Relax on the world's longest natural sandy beach, enjoy fresh seafood, and take in the Bay of Bengal sunsets.",
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    days: 3,
    people: '1-8',
    price: 220,
    reviewCount: 1280,
    rating: 4.8,
    location: { type: 'Point', coordinates: [91.981, 21.4272] },
  },
  {
    _id: 'fallback-2',
    name: 'Sajek Valley',
    country: 'Bangladesh',
    region: 'Chattogram',
    category: 'hill',
    description: 'Explore misty mountain trails, indigenous culture, and sweeping views across the cloud-covered hills.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    days: 2,
    people: '1-6',
    price: 260,
    reviewCount: 940,
    rating: 4.9,
    location: { type: 'Point', coordinates: [92.2947, 23.3818] },
  },
  {
    _id: 'fallback-3',
    name: 'Ratargul Swamp Forest',
    country: 'Bangladesh',
    region: 'Sylhet',
    category: 'forest',
    description: 'Glide through a tranquil freshwater swamp forest, shaded by trees and surrounded by the waterways of Sylhet.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    days: 2,
    people: '1-8',
    price: 180,
    reviewCount: 620,
    rating: 4.7,
    location: { type: 'Point', coordinates: [91.9255, 25.0029] },
  },
  {
    _id: 'fallback-4',
    name: 'Chiang Mai Mountain Eco Tour',
    country: 'Thailand',
    region: 'Chiang Mai',
    category: 'hill',
    description: "Discover northern Thailand's mountain scenery, local hill communities, and peaceful countryside trails.",
    image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80',
    days: 2,
    people: '1-8',
    price: 420,
    reviewCount: 410,
    rating: 4.9,
    location: { type: 'Point', coordinates: [98.9853, 18.7883] },
  },
];


const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B">
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
);

const Icon = ({ d, size = 16, fill = 'none' }: { d: React.ReactNode; size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const PinIcon = () => (
  <Icon d={<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>} />
);
const CalendarIcon = () => (
  <Icon d={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>} />
);
const UserIcon = () => (
  <Icon d={<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>} />
);
const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Icon
    size={19}
    fill={filled ? 'currentColor' : 'none'}
    d={<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />}
  />
);

const NavChevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
  </svg>
);

function SearchBar() {
  return (
    <div className="flex items-center rounded-full border border-gray-200 bg-white py-[10px] pl-6 pr-[10px] shadow-sm">
      <div className="flex flex-1 items-center gap-2 text-[16px] text-gray-600">
        <PinIcon />
        <span>Where to ?</span>
      </div>
      <div className="mx-4 h-7 w-px bg-gray-200" />
      <div className="flex flex-1 items-center gap-2 text-[16px] text-gray-600">
        <CalendarIcon />
        <span>Select dates</span>
      </div>
      <div className="mx-4 h-7 w-px bg-gray-200" />
      <div className="flex flex-1 items-center gap-2 whitespace-nowrap text-[16px] text-gray-600">
        <UserIcon />
        <span>2 adults, 1 children</span>
      </div>
      <button
        aria-label="Search"
        className="ml-3 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#F4491E] text-white transition hover:bg-[#dc3e16]"
      >
        <Icon size={20} d={<><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>} />
      </button>
    </div>
  );
}


function TourCard({
  place,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: {
  place: MapPlace;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const images = useMemo(() => {
    const urls = [place.image, ...(place.images?.map((i) => i.url) ?? [])]
      .filter((u): u is string => Boolean(u))
      .map(resolveImageUrl);
    return Array.from(new Set(urls)).slice(0, 7);
  }, [place]);

  const [slide, setSlide] = useState(0);
  const [saved, setSaved] = useState(false);

  const photos = images.length ? images : [resolveImageUrl()];
  const total = photos.length;
  const active = Math.min(slide, total - 1);
  const hasCarousel = total > 1;

  const regionLabel = place.region || place.division || place.country;
  const rating = place.rating ?? 4.8;
  const reviewCount = place.reviewCount ?? 5;
  const href = `/destinations/${place.slug || place._id}`;

  const step = (e: React.MouseEvent, dir: number) => {
    e.preventDefault();
    e.stopPropagation();
    setSlide((s) => (s + dir + total) % total);
  };

  return (
    <article
      id={place.slug}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`tour-card ${isHovered ? 'tour-card--active' : ''}`}
    >
      <div className="tour-card__media">
        {photos.map((src, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={`${src}-${i}`}
            src={src}
            alt={`${place.name} photo ${i + 1}`}
            className={`tour-card__img ${i === active ? 'is-active' : ''}`}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <span className="tour-card__shade" />

        {/* Whole photo opens the destination; controls sit above it */}
        <Link href={href} className="tour-card__link" aria-label={`View ${place.name}`} />

        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          className={`tour-card__heart ${saved ? 'is-saved' : ''}`}
        >
          <HeartIcon filled={saved} />
        </button>

        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={(e) => step(e, -1)}
              aria-label="Previous photo"
              className="tour-card__nav tour-card__nav--prev"
            >
              <NavChevron dir="left" />
            </button>
            <button
              type="button"
              onClick={(e) => step(e, 1)}
              aria-label="Next photo"
              className="tour-card__nav tour-card__nav--next"
            >
              <NavChevron dir="right" />
            </button>
          </>
        )}

        <div className="tour-card__content">
          <div className="tour-card__rating">
            <span className="tour-card__stars">
              {Array.from({ length: Math.round(rating) }).map((_, i) => (
                <Star key={i} />
              ))}
            </span>
            <span>
              {rating.toFixed(1)} ({String(reviewCount).padStart(2, '0')} Reviews)
            </span>
          </div>

          <h3 className="tour-card__title">{place.name}</h3>

          <p className="tour-card__where">
            <PinIcon />
            <span>
              {regionLabel}, {place.country}
            </span>
          </p>
        </div>

        {hasCarousel && (
          <div className="tour-card__dots" aria-hidden>
            {photos.map((src, i) => (
              <span key={`${src}-dot-${i}`} className={`tour-card__dot ${i === active ? 'is-active' : ''}`} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function DestinationContent() {
  const searchParams = useSearchParams();
  const destinationQuery = searchParams.get('q') ?? '';
  const [places, setPlaces] = useState<MapPlace[]>(FALLBACK_PLACES);
  const [tree, setTree] = useState<CountryRegions[]>([]);
  const [openCountry, setOpenCountry] = useState<string | null>('Bangladesh');
  const [loading, setLoading] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mapTarget, setMapTarget] = useState<MapTarget | null>(() => {
    const lat = Number(searchParams.get('lat'));
    const lon = Number(searchParams.get('lon'));
    if (Number.isFinite(lat) && Number.isFinite(lon) && lat !== 0 && lon !== 0) {
      return { lat, lng: lon, zoom: 10, placeId: searchParams.get('placeId') ?? undefined };
    }
    return null;
  });
  const abortRef = useRef<AbortController | null>(null);

  // Load Country -> Region tree once + initial destinations
  useEffect(() => {
    fetch(`${API_URL}/destinations/regions`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setTree(json.data);
          setOpenCountry(json.data[0]._id);
        }
      })
      .catch(() => { });

    const query = destinationQuery ? `&q=${encodeURIComponent(destinationQuery)}` : '';
    fetch(`${API_URL}/destinations?limit=60${query}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setPlaces(json.data.length > 0 || destinationQuery ? json.data : FALLBACK_PLACES);
        }
      })
      .catch(() => { });
  }, [destinationQuery]);

  // Fetch places within map bounds (debounced in InteractiveMapView)
  const fetchByBounds = useCallback(async (bounds: MapBounds) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    try {
      const qs = new URLSearchParams({
        north: String(bounds.north),
        south: String(bounds.south),
        east: String(bounds.east),
        west: String(bounds.west),
        limit: '60',
      }).toString();

      const res = await fetch(`${API_URL}/destinations?${qs}`, {
        signal: controller.signal,
      });
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json?.data)) {
        setPlaces(json.data);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        console.error('Failed to fetch destinations by bounds:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Group visible places by Country -> Region
  const grouped = useMemo(() => {
    const g: Record<string, Record<string, MapPlace[]>> = {};
    for (const p of places) {
      const country = p.country || 'Other';
      const region = p.region || p.division || 'Other';
      g[country] ??= {};
      (g[country][region] ??= []).push(p);
    }
    return g;
  }, [places]);

  return (
    <>
      <main className={`${outfit.className} min-h-screen bg-white pt-[70px] text-gray-900`}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT: scrolls with the page */}
          <section className="px-5 pb-16 pt-14 sm:px-8 lg:pl-[97px] lg:pr-[60px]">
            <h1 className="text-[40px] font-semibold leading-tight tracking-tight sm:text-[48px]">
              Travellers&apos; picks
            </h1>

            <div className="mt-10">
              <SearchBar />
            </div>

            {/* Country -> Region Quick Navigation */}
            {tree.length > 0 && (
              <div className="mt-6 rounded-[10px] border border-gray-200 bg-[#F9FAFB] p-4">
                <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-gray-500">
                  Explore by Country &amp; Region
                </p>
                <div className="space-y-2">
                  {tree.map((c) => {
                    const isOpen = openCountry === c._id;
                    return (
                      <div key={c._id}>
                        <button
                          type="button"
                          onClick={() => setOpenCountry(isOpen ? null : c._id)}
                          className="flex items-center gap-2 text-[15px] font-semibold text-gray-900 hover:text-[#F4491E]"
                        >
                          <span>{c._id}</span>
                          <span className="text-[12px] text-gray-500">{isOpen ? '▾' : '▸'}</span>
                        </button>
                        {isOpen && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {c.regions.map((r) => (
                              <button
                                key={r.name}
                                type="button"
                                onClick={() => setMapTarget({ lat: r.lat, lng: r.lng, zoom: 9 })}
                                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-[13px] font-medium text-gray-700 transition hover:border-[#F4491E] hover:text-[#F4491E]"
                              >
                                {r.name} ({r.count})
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <hr className="my-8 border-gray-200" />


            <div className="mt-6 flex items-center justify-between">
              <p className="text-[15px] font-medium text-gray-600">
                {places.length} destinations within map area {loading ? '…' : ''}
              </p>
            </div>

            {/* Grouped Country -> Region Destination Cards */}
            <div className="mt-6 space-y-8">
              {
                Object.entries(grouped).map(([country, regions]) => (
                  <div key={country}>
                    <h2 className="mb-3 text-[20px] font-semibold text-gray-900">{country}</h2>
                    {Object.entries(regions).map(([region, items]) => (
                      <div key={region} className="mb-6">
                        <h3 className="mb-3 text-[15px] font-medium text-gray-600">{region}</h3>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                          {items.map((place) => (
                            <TourCard
                              key={place._id}
                              place={place}
                              isHovered={hoveredId === place._id}
                              onHoverStart={() => setHoveredId(place._id)}
                              onHoverEnd={() => setHoveredId(null)}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          </section>

          {/* RIGHT: pinned interactive Google Map */}
          <aside className="relative hidden h-screen lg:sticky lg:top-[70px] lg:h-[calc(100vh-70px)] lg:block">
            <InteractiveMapView
              places={places}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              onBoundsChange={fetchByBounds}
              target={mapTarget}
            />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function DestinationPage() {
  return (
    <Suspense fallback={null}>
      <DestinationContent />
    </Suspense>
  );
}
