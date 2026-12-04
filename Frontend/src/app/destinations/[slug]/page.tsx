import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import StarIcon from '@mui/icons-material/Star';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Footer from '@/components/layout/Footer';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface DestinationDetail {
  _id: string;
  name: string;
  slug: string;
  country: string;
  region?: string;
  division?: string;
  category?: string;
  description?: string;
  image?: string;
  images?: { url: string; alt?: string }[];
  highlights?: string[];
  rating?: number;
  reviewCount?: number;
  price?: number;
  days?: number;
  people?: string;
  location?: { type: 'Point'; coordinates: [number, number] };
}

const FALLBACK_GALLERY = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
  'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&q=80',
  'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80',
];

async function getDestination(slug: string): Promise<DestinationDetail | null> {
  try {
    const res = await fetch(`${API_URL}/destinations/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.destination || null;
  } catch {
    return null;
  }
}

export default async function DestinationDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fetched = await getDestination(slug);

  const place: DestinationDetail = fetched ?? {
    _id: slug,
    slug,
    name: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    country: 'Bangladesh',
    region: 'Chattogram',
    category: 'nature',
    description:
      'Discover unforgettable landscapes, authentic local culture, and curated guided experiences. Enjoy scenic viewpoints, comfortable transport, and flexible scheduling.',
    rating: 4.8,
    reviewCount: 120,
    price: 260,
    days: 2,
    people: '1-8',
    highlights: [
      'Guided exploration with experienced local experts',
      'Scenic photo stops and hidden viewpoints',
      'Flexible cancellation up to 24 hours before departure',
    ],
    location: { type: 'Point', coordinates: [91.981, 21.4272] },
  };

  const BACKEND_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');
  const resolveUrl = (u: string) => (u.startsWith('/temp/') || u.startsWith('/uploads/') ? `${BACKEND_ORIGIN}${u}` : u);
  const mainImg = resolveUrl(place.image || place.images?.[0]?.url || FALLBACK_GALLERY[0]);
  const gallery = [
    mainImg,
    ...(place.images?.slice(1).map((i) => resolveUrl(i.url)) ?? []),
    ...FALLBACK_GALLERY,
  ].slice(0, 5);

  const regionLabel = place.region || place.division || place.country;
  const rating = (place.rating ?? 4.8).toFixed(1);
  const reviewCount = place.reviewCount ?? 24;
  const price = place.price && place.price > 0 ? place.price : 260;
  const [lng, lat] = place.location?.coordinates ?? [90.3563, 23.685];

  return (
    <>
      <Box component="main" sx={{ bgcolor: '#FFFFFF', pt: '90px', pb: 10 }}>
        <Box sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 2, sm: 3, md: 4 } }}>
          {/* Breadcrumb */}
          <Typography sx={{ fontSize: '0.82rem', color: '#6B7280', mb: 1.5 }}>
            <Link href="/" style={{ color: '#6B7280', textDecoration: 'none' }}>
              Turie Travel
            </Link>{' '}
            &gt;{' '}
            <Link href="/destinations" style={{ color: '#6B7280', textDecoration: 'none' }}>
              Destinations
            </Link>{' '}
            &gt; <span style={{ color: '#111827', fontWeight: 500 }}>{place.name}</span>
          </Typography>

          {/* Title */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.85rem', sm: '2.4rem', md: '2.75rem' },
              fontWeight: 700,
              color: '#111827',
              lineHeight: 1.15,
              mb: 1.5,
            }}
          >
            {place.name}
          </Typography>

          {/* Meta & Actions Row */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ sm: 'center' }}
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={2}>
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: '#4B5563', fontSize: '0.9rem' }}>
                <LocationOnOutlinedIcon sx={{ fontSize: 18, color: '#FF4A1C' }} />
                <span>
                  {regionLabel}, {place.country}
                </span>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ fontSize: '0.9rem' }}>
                <StarIcon sx={{ fontSize: 18, color: '#F59E0B' }} />
                <Typography component="span" sx={{ fontWeight: 700, color: '#111827' }}>
                  {rating}
                </Typography>
                <Typography component="span" sx={{ color: '#6B7280' }}>
                  ({reviewCount} Reviews)
                </Typography>
              </Stack>
              {place.category && (
                <Chip
                  label={place.category}
                  size="small"
                  sx={{
                    textTransform: 'capitalize',
                    bgcolor: 'rgba(255, 74, 28, 0.08)',
                    color: '#FF4A1C',
                    fontWeight: 600,
                    borderRadius: '10px',
                  }}
                />
              )}
            </Stack>

            <Stack direction="row" spacing={1.5}>
              <Button
                size="small"
                startIcon={<ShareOutlinedIcon fontSize="small" />}
                sx={{ color: '#374151', textTransform: 'none', borderRadius: '10px' }}
              >
                Share
              </Button>
              <Button
                size="small"
                startIcon={<FavoriteBorderIcon fontSize="small" />}
                sx={{ color: '#374151', textTransform: 'none', borderRadius: '10px' }}
              >
                Add to Wishlist
              </Button>
            </Stack>
          </Stack>

          {/* Photo Gallery Grid matching screenshot */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' },
              gap: 1.5,
              mb: 5,
            }}
          >
            <Box
              sx={{
                position: 'relative',
                height: { xs: 260, sm: 360, md: 420 },
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={gallery[0]}
                alt={place.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 1.5,
                height: { xs: 220, md: 420 },
              }}
            >
              {gallery.slice(1, 5).map((imgUrl, idx) => (
                <Box
                  key={idx}
                  sx={{
                    position: 'relative',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    height: '100%',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`${place.name} ${idx + 2}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          {/* 2-Column Details + Sticky Booking Card */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.65fr 1fr' },
              gap: { xs: 4, lg: 6 },
              alignItems: 'start',
            }}
          >
            {/* Left Column */}
            <Box>
              <Typography sx={{ color: '#4B5563', fontSize: '1rem', lineHeight: 1.75, mb: 4 }}>
                {place.description ||
                  'Experience the best of this destination with a curated itinerary, local guides, and comfortable travel arrangements.'}
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827', mb: 2.5 }}>
                About this activity
              </Typography>

              <Stack spacing={2.2} sx={{ mb: 4 }}>
                {[
                  {
                    icon: <EventAvailableOutlinedIcon sx={{ color: '#111827' }} />,
                    title: 'Free cancellation',
                    desc: 'Cancel up to 24 hours in advance for a full refund.',
                  },
                  {
                    icon: <AccessTimeOutlinedIcon sx={{ color: '#111827' }} />,
                    title: `Duration ${place.days ?? 2} days`,
                    desc: 'Check availability to see starting times.',
                  },
                  {
                    icon: <PersonOutlineOutlinedIcon sx={{ color: '#111827' }} />,
                    title: 'Live tour guide',
                    desc: 'Guided in English & local language.',
                  },
                  {
                    icon: <GroupsOutlinedIcon sx={{ color: '#111827' }} />,
                    title: `Group size (${place.people ?? '1-8'} people)`,
                    desc: 'Small-group or private experience available.',
                  },
                ].map((item) => (
                  <Stack key={item.title} direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ mt: 0.3 }}>{item.icon}</Box>
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: '#111827', fontSize: '0.96rem' }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: '#6B7280', fontSize: '0.88rem' }}>{item.desc}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              <Divider sx={{ my: 4 }} />

              {/* Highlights */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, gap: 2, mb: 4 }}>
                <Typography sx={{ fontWeight: 700, color: '#111827' }}>Highlights</Typography>
                <Stack spacing={1}>
                  {(place.highlights && place.highlights.length > 0
                    ? place.highlights
                    : [
                      'Scenic viewpoints and iconic landmarks',
                      'Authentic local cultural experience',
                      'Hassle-free transport and entry coordination',
                    ]
                  ).map((h) => (
                    <Typography key={h} sx={{ color: '#4B5563', fontSize: '0.94rem' }}>
                      • {h}
                    </Typography>
                  ))}
                </Stack>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Includes */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, gap: 2, mb: 4 }}>
                <Typography sx={{ fontWeight: 700, color: '#111827' }}>Includes</Typography>
                <Stack spacing={1}>
                  {[
                    'Professional local guide',
                    'Sightseeing & curated photo stops',
                    'Customer support throughout the trip',
                  ].map((inc) => (
                    <Stack key={inc} direction="row" spacing={1} alignItems="center">
                      <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#16A34A' }} />
                      <Typography sx={{ color: '#4B5563', fontSize: '0.94rem' }}>{inc}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Meeting Point Map */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, gap: 2 }}>
                <Typography sx={{ fontWeight: 700, color: '#111827' }}>Meeting point</Typography>
                <Box>
                  <Typography sx={{ color: '#4B5563', fontSize: '0.92rem', mb: 1.5 }}>
                    {regionLabel}, {place.country} ({lat.toFixed(4)}, {lng.toFixed(4)})
                  </Typography>
                  <Box sx={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #ECECEC', height: 220 }}>
                    <iframe
                      title={`${place.name} map`}
                      style={{ width: '100%', height: '100%', border: 0 }}
                      loading="lazy"
                      src={`https://www.google.com/maps?q=${lat},${lng}&z=12&output=embed`}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Right Column: Sticky Booking Card */}
            <Box sx={{ position: { lg: 'sticky' }, top: { lg: 95 } }}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '10px',
                  border: '1px solid #ECECEC',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.06)',
                }}
              >
                <Typography sx={{ fontSize: '0.88rem', color: '#6B7280', mb: 0.5 }}>
                  From
                </Typography>
                <Typography sx={{ mb: 2.5 }}>
                  <span style={{ fontSize: '2rem', fontWeight: 700, color: '#FF4A1C' }}>${price}</span>
                  <span style={{ fontSize: '0.9rem', color: '#6B7280' }}> /person</span>
                </Typography>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    bgcolor: '#FF4A1C',
                    color: '#FFFFFF',
                    py: 1.4,
                    borderRadius: '10px',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#E03D12' },
                  }}
                >
                  Check Availability
                </Button>

                <Stack spacing={1.5} sx={{ mt: 2.5, pt: 2.5, borderTop: '1px solid #F3F4F6' }}>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#16A34A' }} />
                    <Typography sx={{ fontSize: '0.84rem', color: '#4B5563' }}>
                      Free cancellation up to 24 hours before start
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#16A34A' }} />
                    <Typography sx={{ fontSize: '0.84rem', color: '#4B5563' }}>
                      Reserve now &amp; pay later
                    </Typography>
                  </Stack>
                </Stack>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
}
