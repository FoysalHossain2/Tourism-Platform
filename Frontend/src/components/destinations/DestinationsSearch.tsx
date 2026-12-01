'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const filterCategories = [
  { label: 'Durations', options: ['Any duration', '1-2 Days', '3-5 Days', '6+ Days'] },
  { label: 'Price', options: ['Any price', 'Under $200', '$200 - $500', '$500+'] },
  { label: 'Activities', options: ['All activities', 'Sightseeing', 'Adventure', 'Food & Culinary', 'Cruises'] },
  { label: 'Type', options: ['All types', 'Day Tour', 'Multi-day Tour', 'Private Tour'] },
  { label: 'Review', options: ['All ratings', '5 Stars', '4 Stars & up', '3 Stars & up'] },
];

export default function DestinationsSearch({ onSearch }: { onSearch?: (q: string) => void }) {
  const [whereTo, setWhereTo] = useState('Bangkok');
  const [dates, setDates] = useState('Select dates');
  const [guests, setGuests] = useState('2 adults, 1 children');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [filterValues, setFilterValues] = useState<{ [key: string]: string }>({});
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>, label: string) => {
    setActiveFilter(label);
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setActiveFilter(null);
    setAnchorEl(null);
  };

  const handleOptionSelect = (option: string) => {
    if (activeFilter) {
      setFilterValues((prev) => ({ ...prev, [activeFilter]: option }));
    }
    handleFilterClose();
  };

  const currentCategory = filterCategories.find((c) => c.label === activeFilter);

  return (
    <Box sx={{ mb: 4 }}>
      {/* Search Bar matching screenshot */}
      <Box
        sx={{
          bgcolor: '#FFFFFF',
          borderRadius: '10px',
          border: '1px solid #ECECEC',
          boxShadow: '0 2px 14px rgba(0, 0, 0, 0.04)',
          p: { xs: 2, sm: 1.2 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: { xs: 2, sm: 1.5 },
          mb: 3,
        }}
      >
        {/* Where to */}
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', px: 1.5 }}>
          <LocationOnOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 20, mr: 1 }} />
          <InputBase
            value={whereTo}
            onChange={(e) => setWhereTo(e.target.value)}
            placeholder="Where to ?"
            sx={{ fontSize: '0.92rem', color: '#111827', width: '100%', fontWeight: 500 }}
          />
        </Box>

        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', sm: 'block' }, my: 1 }} />

        {/* Dates */}
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', px: 1.5 }}>
          <CalendarMonthOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 20, mr: 1 }} />
          <InputBase
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder="Select dates"
            sx={{ fontSize: '0.92rem', color: '#6B7280', width: '100%' }}
          />
        </Box>

        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', sm: 'block' }, my: 1 }} />

        {/* Guests */}
        <Box sx={{ flex: 1.2, display: 'flex', alignItems: 'center', px: 1.5 }}>
          <PeopleAltOutlinedIcon sx={{ color: '#FF4A1C', fontSize: 20, mr: 1 }} />
          <InputBase
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder="2 adults, 1 children"
            sx={{ fontSize: '0.92rem', color: '#6B7280', width: '100%' }}
          />
        </Box>

        {/* Search Round Button */}
        <IconButton
          onClick={() => onSearch?.(whereTo)}
          aria-label="Search destinations"
          sx={{
            bgcolor: '#FF4A1C',
            color: '#FFFFFF',
            width: 46,
            height: 46,
            borderRadius: '50%',
            flexShrink: 0,
            '&:hover': {
              bgcolor: '#E03D12',
            },
          }}
        >
          <SearchIcon sx={{ fontSize: 22 }} />
        </IconButton>
      </Box>

      {/* Filter Pills Row */}
      <Stack
        direction="row"
        spacing={1.2}
        sx={{
          overflowX: 'auto',
          pb: 1,
          '&::-webkit-scrollbar': { height: 4 },
          '&::-webkit-scrollbar-thumb': { bgcolor: '#E5E7EB', borderRadius: 2 },
        }}
      >
        {filterCategories.map((cat) => {
          const selected = filterValues[cat.label];
          return (
            <Button
              key={cat.label}
              onClick={(e) => handleFilterClick(e, cat.label)}
              endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 18 }} />}
              sx={{
                bgcolor: selected ? 'rgba(255, 74, 28, 0.08)' : '#FFFFFF',
                color: selected ? '#FF4A1C' : '#374151',
                borderColor: selected ? '#FF4A1C' : '#E5E7EB',
                border: '1px solid',
                borderRadius: '10px',
                px: 2,
                py: 0.6,
                fontSize: '0.82rem',
                fontWeight: 500,
                textTransform: 'none',
                whiteSpace: 'nowrap',
                '&:hover': {
                  borderColor: '#FF4A1C',
                  bgcolor: selected ? 'rgba(255, 74, 28, 0.12)' : '#F9FAFB',
                },
              }}
            >
              {selected || cat.label}
            </Button>
          );
        })}
      </Stack>

      {/* Filter Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleFilterClose}
        slotProps={{
          paper: {
            sx: {
              borderRadius: '10px',
              mt: 1,
              minWidth: 160,
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              border: '1px solid #ECECEC',
            },
          },
        }}
      >
        {currentCategory?.options.map((opt) => (
          <MenuItem
            key={opt}
            onClick={() => handleOptionSelect(opt)}
            sx={{
              fontSize: '0.88rem',
              py: 1,
              '&:hover': { bgcolor: '#F5F5F5', color: '#FF4A1C' },
            }}
          >
            {opt}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
