'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import SearchIcon from '@mui/icons-material/Search';
import DateRangeField from './DateRangeField';
import { useDebounce } from '@/hooks/useDebounce';
import type { NormalizedLocation } from '@/types/location';

interface Props {
  destinationPlaceholder: string;
  datePlaceholder: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface PresetPlace {
  id: string;
  title: string;
  subtitle: string;
  lat: number;
  lon: number;
  bg: string;
  color: string;
  icon: 'temple' | 'tower' | 'bridge' | 'monument' | 'mountain' | 'city';
}

const POPULAR_PLACES: PresetPlace[] = [
  {
    id: 'bangkok',
    title: 'Bangkok, Thailand',
    subtitle: 'For its bustling nightlife',
    lat: 13.7563,
    lon: 100.5018,
    bg: '#F0F7F1',
    color: '#16A34A',
    icon: 'temple',
  },
  {
    id: 'london',
    title: 'London, United Kingdom',
    subtitle: 'For its stunning architecture',
    lat: 51.5072,
    lon: -0.1276,
    bg: '#F8F5F2',
    color: '#92400E',
    icon: 'tower',
  },
  {
    id: 'vancouver',
    title: 'Vancouver, Canada',
    subtitle: 'For sights like Stanley Park',
    lat: 49.2827,
    lon: -123.1207,
    bg: '#F6F4F2',
    color: '#78350F',
    icon: 'bridge',
  },
  {
    id: 'kolkata',
    title: 'Kolkata, India',
    subtitle: 'For its top-notch dining',
    lat: 22.5726,
    lon: 88.3639,
    bg: '#F0F7F2',
    color: '#15803D',
    icon: 'monument',
  },

];

function LandmarkIcon({ type, color }: { type: PresetPlace['icon']; color: string }) {
  switch (type) {
    case 'temple':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L8 7h8l-4-5zM6 7v3h12V7M4 15h16M5 10v5m4-5v5m6-5v5m4-5v5M3 20h18M7 15v5m10-5v5" />
        </svg>
      );
    case 'tower':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 20V8l2-4 2 4v12M15 20V8l2-4 2 4v12M9 12h6M9 16h6M3 20h18" />
        </svg>
      );
    case 'bridge':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 16h16M6 6v14M18 6v14M6 7c3 4 9 4 12 0M10 10v6M14 10v6" />
        </svg>
      );
    case 'monument':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l2 4v10h-4V7l2-4zM6 17h12M4 20h16M8 17v3m8-3v3" />
        </svg>
      );
    case 'mountain':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 19l6-10 4 6 3-4 5 8H3z" />
          <circle cx="17" cy="6" r="2" />
        </svg>
      );
    case 'city':
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V9l4-2v13M8 20V5l5 2v13M13 20v-8l7 2v6M2 20h20" />
        </svg>
      );
  }
}

export default function SearchBar({ destinationPlaceholder, datePlaceholder }: Props) {
  const router = useRouter();
  const [destination, setDestination] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  const [dates, setDates] = useState({ start: '', end: '' });
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<NormalizedLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebounce(destination, 350);
  const containerRef = useRef<HTMLDivElement>(null);
  const skipNextSearch = useRef(false);

  // Close dropdown on outside click
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  // Fetch geolocation autocomplete suggestions
  useEffect(() => {
    if (skipNextSearch.current) {
      skipNextSearch.current = false;
      return;
    }
    const q = debouncedQuery.trim();
    if (q.length < 2) {
      setResults([]);
      setError('');
      return;
    }

    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/locations/search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Request failed');
        setResults(data.results ?? []);
        setActiveIndex(-1);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        // Fallback to Photon (OpenStreetMap) if backend is offline/unreachable
        try {
          const photonRes = await fetch(
            `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lang=en`,
            { signal: controller.signal }
          );
          if (photonRes.ok) {
            const photonData = (await photonRes.json()) as {
              features?: {
                geometry: { coordinates: [number, number] };
                properties: {
                  osm_id?: number;
                  name?: string;
                  city?: string;
                  state?: string;
                  country?: string;
                  countrycode?: string;
                };
              }[];
            };
            const fallbackResults: NormalizedLocation[] = (photonData.features ?? []).map((f, idx) => {
              const [lon, lat] = f.geometry.coordinates;
              const p = f.properties;
              const parts = [p.name, p.city, p.state, p.country].filter(Boolean);
              return {
                id: String(p.osm_id ?? `${lat},${lon}-${idx}`),
                formattedAddress: Array.from(new Set(parts)).join(', '),
                name: p.name || '',
                city: p.city || '',
                state: p.state || '',
                country: p.country || '',
                countryCode: (p.countrycode || '').toUpperCase(),
                lat,
                lon,
              };
            });
            setResults(fallbackResults);
            setActiveIndex(-1);
            return;
          }
        } catch {
          // Ignore fallback errors
        }
        setResults([]);
        setError('Unable to reach location service. Make sure the backend server is running.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [debouncedQuery]);

  const handleSelectGeo = (loc: NormalizedLocation) => {
    skipNextSearch.current = true;
    setDestination(loc.destinationId ? loc.name : loc.formattedAddress);
    setSelectedLocation({ lat: loc.lat, lon: loc.lon });
    setSelectedDestinationId(loc.destinationId ?? null);
    setIsOpen(false);
  };

  const handleSelectPreset = (preset: PresetPlace) => {
    skipNextSearch.current = true;
    setDestination(preset.title);
    setSelectedLocation({ lat: preset.lat, lon: preset.lon });
    setSelectedDestinationId(null);
    setIsOpen(false);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      skipNextSearch.current = true;
      setDestination('Nearby my location');
      setSelectedLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      setSelectedDestinationId(null);
      setIsOpen(false);
    });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelectGeo(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    const params = new URLSearchParams();
    if (destination.trim()) params.set('q', destination.trim());
    if (selectedLocation) {
      params.set('lat', String(selectedLocation.lat));
      params.set('lon', String(selectedLocation.lon));
    }
    if (selectedDestinationId) params.set('placeId', selectedDestinationId);
    if (dates.start) params.set('from', dates.start);
    if (dates.end) params.set('to', dates.end);
    const qs = params.toString();
    router.push(qs ? `/destinations?${qs}` : '/destinations');
  };

  const showLiveResults = destination.trim().length >= 2;

  return (
    <Box ref={containerRef} sx={{ position: 'relative', width: '100%', maxWidth: 530 }}>
      <Box
        component="form"
        onSubmit={submit}
        sx={{
          bgcolor: '#fff',
          borderRadius: 999,
          p: 0.75,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          color: 'text.primary',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.14)',
        }}
      >
        {/* Where to ? input */}
        <Box
          onClick={() => setIsOpen(true)}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 2,
            height: 50,
            flex: 1.15,
            minWidth: 0,
            borderRadius: 999,
            bgcolor: isOpen ? '#EEF2F6' : 'transparent',
            transition: 'background-color 0.2s ease',
            cursor: 'text',
          }}
        >
          <PlaceOutlinedIcon fontSize="small" sx={{ color: 'text.secondary', flexShrink: 0 }} />
          <InputBase
            fullWidth
            placeholder={destinationPlaceholder}
            value={destination}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setDestination(e.target.value);
              setSelectedLocation(null);
              setSelectedDestinationId(null);
              setIsOpen(true);
            }}
            onKeyDown={onKeyDown}
            inputProps={{ 'aria-label': 'Destination', autoComplete: 'off' }}
            sx={{ fontSize: 15 }}
          />
        </Box>

        <Divider orientation="vertical" flexItem sx={{ my: 1.25 }} />

        {/* Select dates dual-month picker */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <DateRangeField
            placeholder={datePlaceholder}
            start={dates.start}
            end={dates.end}
            onChange={(start, end) => setDates({ start, end })}
          />
        </Box>

        {/* Orange search button */}
        <IconButton
          type="submit"
          aria-label="Search tours"
          sx={{
            bgcolor: '#FF4A1C',
            color: '#fff',
            width: 50,
            height: 50,
            flexShrink: 0,
            '&:hover': { bgcolor: '#E03D12' },
          }}
        >
          <SearchIcon />
        </IconButton>
      </Box>

      {/* Where to ? Dropdown matching Screenshot 2 */}
      {isOpen && (
        <Paper
          elevation={8}
          sx={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: 0,
            width: { xs: '100%', sm: 410 },
            maxHeight: 390,
            overflowY: 'auto',
            borderRadius: '20px',
            bgcolor: '#FFFFFF',
            border: '1px solid #ECECEC',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.16)',
            p: 1.5,
            zIndex: 40,
            textAlign: 'left',
          }}
        >
          {showLiveResults ? (
            <>
              <Box sx={{ px: 1.5, py: 0.75, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase' }}>
                  Suggested Locations
                </Typography>
                {loading && (
                  <Typography sx={{ fontSize: '0.75rem', color: '#FF4A1C', fontWeight: 600 }}>
                    Searching...
                  </Typography>
                )}
              </Box>
              {
                error ? (
                  <Typography sx={{ px: 1.5, py: 2, fontSize: '0.85rem', color: '#DC2626' }} >
                    {error}
                  </Typography>
                ) : results.length === 0 && !loading ? (
                  <Typography sx={{ px: 1.5, py: 2, fontSize: '0.88rem', color: '#6B7280' }}>
                    No matching places found. Try another city or country.
                  </Typography>
                ) : (
                  results.map((item, idx) => (
                    <Box
                      key={item.id}
                      onClick={() => handleSelectGeo(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1.5,
                        px: 1.5,
                        py: 1.2,
                        borderRadius: '12px',
                        cursor: 'pointer',
                        bgcolor: idx === activeIndex ? '#F5F6F8' : 'transparent',
                        '&:hover': { bgcolor: '#F5F6F8' },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                        <Box
                          sx={{
                            width: 44,
                            height: 44,
                            borderRadius: '12px',
                            bgcolor: '#FFF3EE',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <PlaceOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 22 }} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ fontSize: '0.92rem', fontWeight: 600, color: '#111827' }} noWrap>
                            {item.formattedAddress}
                          </Typography>
                          <Typography sx={{ fontSize: '0.78rem', color: '#6B7280' }} noWrap>
                            {[item.city, item.state, item.country].filter(Boolean).join(', ') || 'Destination'}
                          </Typography>
                        </Box>
                      </Box>
                      {item.countryCode && (
                        <Box
                          component="span"
                          sx={{
                            px: 1,
                            py: 0.3,
                            borderRadius: '6px',
                            bgcolor: '#F3F4F6',
                            color: '#374151',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {item.countryCode}
                        </Box>
                      )}
                    </Box>
                  ))
                )}
            </>
          ) : (
            <>
              {/* Current geolocation option */}
              <Box
                onClick={handleUseCurrentLocation}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.75,
                  px: 1.5,
                  py: 1.2,
                  borderRadius: '14px',
                  cursor: 'pointer',
                  '&:hover': { bgcolor: '#F5F6F8' },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    bgcolor: '#EFF6FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MyLocationIcon sx={{ color: '#2563EB', fontSize: 22 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#111827' }}>
                    Nearby
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: '#6B7280' }}>
                    Find what&apos;s around your current location
                  </Typography>
                </Box>
              </Box>

              {/* Popular Destinations matching screenshot */}
              {POPULAR_PLACES.map((place) => (
                <Box
                  key={place.id}
                  onClick={() => handleSelectPreset(place)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.75,
                    px: 1.5,
                    py: 1.2,
                    borderRadius: '14px',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: '#F5F6F8' },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: place.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <LandmarkIcon type={place.icon} color={place.color} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#111827' }} noWrap>
                      {place.title}
                    </Typography>
                    <Typography sx={{ fontSize: '0.8rem', color: '#6B7280' }} noWrap>
                      {place.subtitle}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </>
          )}
        </Paper>
      )
      }
    </Box >
  );
}
