'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

interface Pin {
  id: string;
  price: string;
  title: string;
  top: string;
  left: string;
}

const mapPins: Pin[] = [
  { id: '1', price: '$420', title: 'Chiang mai mountain tour', top: '48%', left: '35%' },
  { id: '2', price: '$520', title: 'Jungle walking tour', top: '38%', left: '55%' },
  { id: '3', price: '$340', title: 'Desert adventure safari', top: '62%', left: '45%' },
  { id: '4', price: '$220', title: 'Scenic nature journey', top: '70%', left: '72%' },
  { id: '5', price: '$180', title: 'Cultural market tour', top: '28%', left: '78%' },
];

export default function DestinationsMap({
  activeId,
  onPinSelect,
}: {
  activeId?: string;
  onPinSelect?: (id: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  const handleOpenMaps = () => {
    window.open('https://maps.google.com?q=Bangkok', '_blank');
  };

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 90,
        height: { xs: 450, lg: 'calc(100vh - 120px)' },
        minHeight: { xs: 450, lg: 580 },
        maxHeight: 780,
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #ECECEC',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
        bgcolor: '#E8ECEF',
      }}
    >
      {/* Top Left "Open in Maps" button */}
      <Button
        onClick={handleOpenMaps}
        size="small"
        endIcon={<OpenInNewIcon sx={{ fontSize: '13px !important' }} />}
        sx={{
          position: 'absolute',
          top: 14,
          left: 14,
          zIndex: 10,
          bgcolor: '#FFFFFF',
          color: '#2563EB',
          border: '1px solid #D1D5DB',
          borderRadius: '6px',
          px: 1.5,
          py: 0.5,
          fontSize: '0.78rem',
          fontWeight: 600,
          textTransform: 'none',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          '&:hover': {
            bgcolor: '#F9FAFB',
            color: '#1D4ED8',
          },
        }}
      >
        Open in Maps
      </Button>

      {/* Styled Vector Map Canvas matching the exact screenshot visual */}
      <Box
        sx={{
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'grab',
          userSelect: 'none',
          transform: `scale(${zoom})`,
          transition: 'transform 0.3s ease',
          transformOrigin: 'center center',
        }}
      >
        {/* SVG map background matching the screenshot waterways, roads, landmarks */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 900"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%' }}
        >
          {/* Base ground */}
          <rect width="1000" height="900" fill="#EBF0F3" />

          {/* Green parks and vegetation */}
          <path
            d="M50 480 Q100 460 140 500 T180 580 T100 680 T40 620 Z"
            fill="#D9EBD9"
          />
          <path
            d="M620 180 Q680 150 740 180 T780 260 T700 320 T600 280 Z"
            fill="#D9EBD9"
          />
          <path
            d="M520 70 Q560 50 600 70 T640 120 T580 150 Z"
            fill="#D9EBD9"
          />
          <path
            d="M800 600 Q860 580 920 620 T940 720 T860 760 T780 700 Z"
            fill="#D9EBD9"
          />

          {/* Blue Lake & River Network (Mirpur/River style like screenshot) */}
          <path
            d="M0 0 L240 0 C250 80 200 120 220 180 C240 240 310 260 300 340 C290 400 230 420 250 500 C270 560 340 570 360 640 C380 710 320 780 340 900 L0 900 Z"
            fill="#C2E0F5"
          />
          <path
            d="M240 120 Q320 100 420 140 T580 120 T700 160 T780 220"
            fill="none"
            stroke="#B5D7F0"
            strokeWidth="18"
          />
          <path
            d="M300 340 Q400 320 500 360 T680 380 T850 420"
            fill="none"
            stroke="#C2E0F5"
            strokeWidth="14"
          />

          {/* Road Network (Major highways in grey/white) */}
          <path
            d="M480 0 L480 900"
            stroke="#FFFFFF"
            strokeWidth="10"
          />
          <path
            d="M480 0 L480 900"
            stroke="#CCD3DC"
            strokeWidth="12"
            opacity="0.3"
          />

          {/* Metro Blue Line */}
          <path
            d="M495 0 L500 350 L530 540 L545 900"
            stroke="#2563EB"
            strokeWidth="5"
          />

          {/* East-West Arterial Roads */}
          <path d="M0 160 L1000 180" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M0 320 L1000 350" stroke="#FFFFFF" strokeWidth="9" />
          <path d="M0 540 L1000 560" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M0 720 L1000 740" stroke="#FFFFFF" strokeWidth="8" />

          {/* Secondary streets */}
          <path d="M360 0 L360 900" stroke="#FFFFFF" strokeWidth="5" opacity="0.8" />
          <path d="M680 0 L680 900" stroke="#FFFFFF" strokeWidth="6" opacity="0.8" />
          <path d="M820 0 L820 900" stroke="#FFFFFF" strokeWidth="6" opacity="0.8" />
          <path d="M500 350 L850 350" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M530 540 L900 680" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M680 180 L950 180" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M680 380 L1000 380" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M545 680 L950 680" stroke="#FFFFFF" strokeWidth="6" />

          {/* Neighborhood Labels */}
          <text x="320" y="80" fill="#6B7280" fontSize="12" fontFamily="sans-serif" fontWeight="600">
            UTTARA SOUTH
          </text>
          <text x="760" y="60" fill="#6B7280" fontSize="12" fontFamily="sans-serif" fontWeight="600">
            SECTOR 17
          </text>
          <text x="340" y="240" fill="#6B7280" fontSize="13" fontFamily="sans-serif" fontWeight="600">
            EASTERN HOUSING
          </text>
          <text x="650" y="340" fill="#4B5563" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            MIRPUR DOHS
          </text>
          <text x="370" y="530" fill="#6B7280" fontSize="12" fontFamily="sans-serif" fontWeight="600">
            DUARIPARA
          </text>
          <text x="470" y="630" fill="#2563EB" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            PALLABI METRO
          </text>
          <text x="760" y="670" fill="#6B7280" fontSize="12" fontFamily="sans-serif" fontWeight="600">
            KALSHI ROAD
          </text>
          <text x="820" y="780" fill="#6B7280" fontSize="12" fontFamily="sans-serif" fontWeight="600">
            BAUNIABADH
          </text>

          {/* Metro Stations Icons */}
          <circle cx="500" cy="220" r="8" fill="#2563EB" />
          <text x="496" y="224" fill="#FFFFFF" fontSize="9" fontWeight="bold">M</text>

          <circle cx="515" cy="420" r="8" fill="#2563EB" />
          <text x="511" y="424" fill="#FFFFFF" fontSize="9" fontWeight="bold">M</text>

          <circle cx="530" cy="620" r="8" fill="#2563EB" />
          <text x="526" y="624" fill="#FFFFFF" fontSize="9" fontWeight="bold">M</text>

          {/* Landmark orange dots */}
          <circle cx="780" cy="360" r="6" fill="#F97316" />
          <circle cx="680" cy="640" r="6" fill="#F97316" />
          <circle cx="850" cy="490" r="6" fill="#10B981" />
        </svg>

        {/* Tour Price Pin Badges */}
        {mapPins.map((pin) => {
          const isActive = activeId === pin.id || hoveredPin === pin.id;
          return (
            <Box
              key={pin.id}
              onClick={() => onPinSelect?.(pin.id)}
              onMouseEnter={() => setHoveredPin(pin.id)}
              onMouseLeave={() => setHoveredPin(null)}
              sx={{
                position: 'absolute',
                top: pin.top,
                left: pin.left,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer',
                zIndex: isActive ? 20 : 5,
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Price Pill Badge */}
              <Box
                sx={{
                  bgcolor: isActive ? '#FF4A1C' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#111827',
                  border: isActive ? '2px solid #FFFFFF' : '1px solid #D1D5DB',
                  borderRadius: 999,
                  px: 1.6,
                  py: 0.5,
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  boxShadow: isActive
                    ? '0 6px 18px rgba(255, 74, 28, 0.4)'
                    : '0 3px 10px rgba(0, 0, 0, 0.12)',
                  whiteSpace: 'nowrap',
                  transform: isActive ? 'scale(1.12)' : 'scale(1)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#FF4A1C',
                    color: '#FFFFFF',
                    transform: 'scale(1.15)',
                  },
                }}
              >
                {pin.price}
              </Box>

              {/* Pin pointer indicator */}
              <Box
                sx={{
                  width: 0,
                  height: 0,
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: `6px solid ${isActive ? '#FF4A1C' : '#FFFFFF'}`,
                  mx: 'auto',
                  mt: '-1px',
                }}
              />
            </Box>
          );
        })}
      </Box>

      {/* Zoom Controls */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#FFFFFF',
          borderRadius: '8px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
          border: '1px solid #ECECEC',
          overflow: 'hidden',
        }}
      >
        <IconButton
          onClick={() => setZoom((z) => Math.min(z + 0.2, 1.8))}
          size="small"
          aria-label="Zoom in"
          sx={{ borderRadius: 0, p: 1, '&:hover': { bgcolor: '#F5F5F5' } }}
        >
          <AddIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <IconButton
          onClick={() => setZoom((z) => Math.max(z - 0.2, 0.8))}
          size="small"
          aria-label="Zoom out"
          sx={{ borderRadius: 0, p: 1, borderTop: '1px solid #ECECEC', '&:hover': { bgcolor: '#F5F5F5' } }}
        >
          <RemoveIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
