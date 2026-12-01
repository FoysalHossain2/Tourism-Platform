'use client';
import { useState } from 'react';
import ButtonBase from '@mui/material/ButtonBase';
import Popover from '@mui/material/Popover';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

interface Props {
  placeholder: string;
  start: string;
  end: string;
  onChange: (start: string, end: string) => void;
}

export default function DateRangeField({ placeholder, start, end, onChange }: Props) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const label = start && end ? `${start} → ${end}` : start || placeholder;

  return (
    <>
      <ButtonBase onClick={(e) => setAnchor(e.currentTarget)} sx={{ gap: 1, px: 2, height: 50, justifyContent: 'flex-start', color: 'text.secondary', width: '100%', fontSize: 16, fontFamily: 'inherit' }}>
        <CalendarMonthOutlinedIcon fontSize="small" />
        {label}
      </ButtonBase>
      <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} slotProps={{ paper: { sx: { mt: 1, p: 2 } } }}>
        <Stack spacing={2}>
          <TextField type="date" label="From" size="small" value={start} onChange={(e) => onChange(e.target.value, end)} slotProps={{ inputLabel: { shrink: true } }} />
          <TextField type="date" label="To" size="small" value={end} onChange={(e) => onChange(start, e.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: start } }} />
        </Stack>
      </Popover>
    </>
  );
}
