'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import SearchIcon from '@mui/icons-material/Search';
import DateRangeField from './DateRangeField';

interface Props { destinationPlaceholder: string; datePlaceholder: string }

export default function SearchBar({ destinationPlaceholder, datePlaceholder }: Props) {
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState({ start: '', end: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: route to /tours?destination=...&from=...&to=...
    console.log({ destination, ...dates });
  };

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        bgcolor: '#fff', borderRadius: 999, p: 1, width: '100%', maxWidth: 505,
        display: 'flex', alignItems: 'center', color: 'text.primary',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, flex: 1.1, minWidth: 0 }}>
        <PlaceOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
        <InputBase fullWidth placeholder={destinationPlaceholder} value={destination} onChange={(e) => setDestination(e.target.value)} inputProps={{ 'aria-label': 'Destination' }} />
      </Box>
      <Divider orientation="vertical" flexItem sx={{ my: 1 }} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <DateRangeField placeholder={datePlaceholder} start={dates.start} end={dates.end} onChange={(start, end) => setDates({ start, end })} />
      </Box>
      <IconButton type="submit" aria-label="Search tours" color="primary"
        sx={{ bgcolor: 'primary.main', color: '#fff', width: 50, height: 50, '&:hover': { bgcolor: 'primary.dark' } }}>
        <SearchIcon />
      </IconButton>
    </Box>
  );
}
