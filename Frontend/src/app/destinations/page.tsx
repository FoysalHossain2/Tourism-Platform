'use client';

import { useState, useEffect, useCallback, useRef, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import InteractiveMapView from '@/components/destinations/InteractiveMapView';
import PlaceCard from '@/components/destinations/PlaceCard';
import type { CountryRegions, MapBounds, MapPlace, MapTarget } from '@/components/destinations/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const FALLBACK_PLACES: MapPlace[] = [
  {
    _id: 'fallback-1',
    name: "Cox's Bazar Sea Beach",
    country: 'Bangladesh',
    region: 'Chattogram',
    category: 'beach',
    description:
      "Relax on the world's longest natural sandy beach, enjoy fresh seafood, and take in the Bay of Bengal sunsets.",
    image: '/travel/island.jpg',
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
    description:
      'Explore misty mountain trails, indigenous culture, and sweeping views across the cloud-covered hills.',
    image: '/travel/river.jpg',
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
    description:
      'Glide through a tranquil freshwater swamp forest, shaded by trees and surrounded by the waterways of Sylhet.',
    image: '/travel/lake-park.jpg',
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
    description:
      "Discover northern Thailand's mountain scenery, local hill communities, and peaceful countryside trails.",
    image: '/travel/red-bridge.jpg',
    days: 2,
    people: '1-8',
    price: 420,
    reviewCount: 410,
    rating: 4.9,
    location: { type: 'Point', coordinates: [98.9853, 18.7883] },
  },
];

type SortKey = 'recommended' | 'rating' | 'price';

/* ---------- icons ---------- */

const iconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...iconProps} aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...iconProps} strokeWidth={2.2} aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* ---------- page ---------- */

function DestinationContent() {
  const searchParams = useSearchParams();
  const destinationQuery = searchParams.get('q') ?? '';

  const [places, setPlaces] = useState<MapPlace[]>(FALLBACK_PLACES);
  const [tree, setTree] = useState<CountryRegions[]>([]);
  const [loading, setLoading] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [query, setQuery] = useState(destinationQuery);
  const [activeCountry, setActiveCountry] = useState('All');
  const [sort, setSort] = useState<SortKey>('recommended');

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
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setTree(json.data);
        }
      })
      .catch(() => {});

    const queryParam = destinationQuery ? `&q=${encodeURIComponent(destinationQuery)}` : '';
    fetch(`${API_URL}/destinations?limit=60${queryParam}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setPlaces(json.data.length > 0 || destinationQuery ? json.data : FALLBACK_PLACES);
        }
      })
      .catch(() => {});
  }, [destinationQuery]);

  useEffect(() => {
    setQuery(destinationQuery);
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

      const res = await fetch(`${API_URL}/destinations?${qs}`, { signal: controller.signal });
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json?.data)) setPlaces(json.data);
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        console.error('Failed to fetch destinations by bounds:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Country chips with counts (API tree first, derived from results as a fallback)
  const countries = useMemo(() => {
    if (tree.length) {
      return tree.map((country) => ({
        name: country._id,
        count: country.regions.reduce((sum, region) => sum + region.count, 0),
      }));
    }
    const map = new Map<string, number>();
    for (const place of places) map.set(place.country, (map.get(place.country) ?? 0) + 1);
    return Array.from(map, ([name, count]) => ({ name, count }));
  }, [tree, places]);

  // Region shortcuts for the selected country
  const regions = useMemo(() => {
    const fromTree = tree.find((country) => country._id === activeCountry);
    if (fromTree) return fromTree.regions;
    if (activeCountry === 'All') return [];
    const map = new Map<string, number>();
    for (const place of places) {
      if (place.country !== activeCountry) continue;
      const name = place.region || place.division || 'Other';
      map.set(name, (map.get(name) ?? 0) + 1);
    }
    return Array.from(map, ([name, count]) => ({ name, count, lat: 0, lng: 0 }));
  }, [tree, places, activeCountry]);

  // Search + country filter + sorting, all client side
  const visiblePlaces = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = places.filter((place) => {
      const haystack = [place.name, place.country, place.region, place.division, place.category]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      const matchesQuery = !term || haystack.includes(term);
      const matchesCountry = activeCountry === 'All' || place.country === activeCountry;
      return matchesQuery && matchesCountry;
    });

    if (sort === 'price') return [...filtered].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    if (sort === 'rating') return [...filtered].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return filtered;
  }, [places, query, activeCountry, sort]);

  // Group visible places by Country -> Region
  const grouped = useMemo(() => {
    const groups: Record<string, Record<string, MapPlace[]>> = {};
    for (const place of visiblePlaces) {
      const country = place.country || 'Other';
      const region = place.region || place.division || 'Other';
      groups[country] ??= {};
      (groups[country][region] ??= []).push(place);
    }
    return groups;
  }, [visiblePlaces]);

  const resetFilters = () => {
    setQuery('');
    setActiveCountry('All');
    setSort('recommended');
  };

  const chipClass = (isActive: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? 'border-transparent bg-[#111827] text-white shadow-[0_8px_20px_-12px_rgba(17,24,39,0.8)]'
        : 'border-[#E7E7EA] bg-white text-[#374151] hover:-translate-y-0.5 hover:border-[#FF4A1C]/50 hover:text-[#FF4A1C]'
    }`;

  return (
    <>
      <main className="min-h-screen bg-white pt-[70px] text-[#111827]">
        <div className="mx-auto grid w-full max-w-[1630px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.8fr)]">
          {/* LEFT: content column */}
          <section className="px-5 pb-20 pt-10 sm:px-8 lg:pl-10 lg:pr-10">
            <header>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4A1C]">
                Explore destinations
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-tight sm:text-[46px]">
                Travellers&apos; picks
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#6B7280]">
                Handpicked places from the map. Search a city or region, filter by country, then open a
                card for the full story.
              </p>
            </header>

            {/* search */}
            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-8 flex items-center gap-2 rounded-full border border-[#E7E7EA] bg-white py-2 pl-5 pr-2 shadow-[0_12px_30px_-22px_rgba(17,24,39,0.5)] transition-[border-color,box-shadow] duration-300 focus-within:border-[#FF4A1C]/45 focus-within:shadow-[0_16px_36px_-20px_rgba(255,74,28,0.4)]"
            >
              <span className="text-[#9CA3AF]">
                <SearchIcon />
              </span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a city, region or country"
                aria-label="Search destinations"
                className="min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-[15px] text-[#111827] outline-none ring-0 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="grid h-8 w-8 place-items-center rounded-full text-[#9CA3AF] transition-colors duration-200 hover:bg-[#F5F6F8] hover:text-[#111827]"
                >
                  <CloseIcon />
                </button>
              )}
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-[#FF4A1C] px-6 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#E03D12]"
              >
                Search
              </button>
            </form>

            {/* country chips */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => setActiveCountry('All')} className={chipClass(activeCountry === 'All')}>
                All places
                <span className="text-[11px] font-semibold opacity-70">{places.length}</span>
              </button>
              {countries.map((country) => (
                <button
                  key={country.name}
                  type="button"
                  onClick={() => setActiveCountry(country.name === activeCountry ? 'All' : country.name)}
                  className={chipClass(activeCountry === country.name)}
                >
                  {country.name}
                  <span className="text-[11px] font-semibold opacity-70">{country.count}</span>
                </button>
              ))}
            </div>

            {/* region shortcuts */}
            {regions.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-[#F0F0F3] bg-[#FAFAFB] p-3">
                <span className="pr-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Jump to region
                </span>
                {regions.map((region) => (
                  <button
                    key={region.name}
                    type="button"
                    onClick={() => region.lat !== 0 && setMapTarget({ lat: region.lat, lng: region.lng, zoom: 9 })}
                    className="rounded-full border border-[#E7E7EA] bg-white px-3 py-1 text-[12.5px] font-medium text-[#374151] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4A1C]/50 hover:text-[#FF4A1C]"
                  >
                    {region.name}
                    <span className="ml-1.5 text-[11px] text-[#9CA3AF]">{region.count}</span>
                  </button>
                ))}
              </div>
            )}

            {/* results toolbar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F0F3] pt-5">
              <p className="text-[14px] text-[#6B7280]">
                <span className="font-semibold text-[#111827]">{visiblePlaces.length}</span>{' '}
                {visiblePlaces.length === 1 ? 'destination' : 'destinations'} in this area
                {loading && <span className="ml-2 text-[12.5px] font-medium text-[#FF4A1C]">updating…</span>}
              </p>
              <label className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                Sort by
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="cursor-pointer rounded-full border border-[#E7E7EA] bg-white px-3 py-1.5 pr-2 text-[13px] font-medium text-[#111827] outline-none transition-colors duration-200 hover:border-[#FF4A1C]/50"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Top rated</option>
                  <option value="price">Lowest price</option>
                </select>
              </label>
            </div>

            {/* grouped results */}
            {visiblePlaces.length === 0 ? (
              <div className="mt-8 rounded-[22px] border border-dashed border-[#E7E7EA] bg-[#FAFAFB] px-6 py-16 text-center">
                <p className="text-[16px] font-semibold text-[#111827]">No destinations match your search</p>
                <p className="mt-1.5 text-[14px] text-[#6B7280]">
                  Try another city, pan the map to load more places, or clear the filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-[#111827] px-5 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#FF4A1C]"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-7 space-y-10">
                {Object.entries(grouped).map(([country, regionMap]) => (
                  <div key={country}>
                    <div className="mb-4 flex items-center gap-3">
                      <h2 className="text-[21px] font-semibold tracking-tight">{country}</h2>
                      <span className="h-px flex-1 bg-[#F0F0F3]" />
                      <span className="text-[12px] font-medium text-[#9CA3AF]">
                        {Object.values(regionMap).reduce((sum, items) => sum + items.length, 0)} places
                      </span>
                    </div>

                    {Object.entries(regionMap).map(([region, items]) => (
                      <div key={region} className="mb-7 last:mb-0">
                        <h3 className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                          {region}
                        </h3>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                          {items.map((place) => (
                            <PlaceCard
                              key={place._id}
                              place={place}
                              isActive={hoveredId === place._id}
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
            )}
          </section>

          {/* RIGHT: pinned interactive map */}
          <aside className="hidden lg:sticky lg:top-[70px] lg:block lg:h-[calc(100vh-70px)] lg:self-start lg:py-6 lg:pr-6">
            <div className="h-full overflow-hidden rounded-[26px] border border-[#ECECEC] shadow-[0_22px_60px_-34px_rgba(17,24,39,0.55)]">
              <InteractiveMapView
                places={places}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
                onBoundsChange={fetchByBounds}
                target={mapTarget}
              />
            </div>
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
