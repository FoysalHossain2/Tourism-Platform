'use client';

import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface Props {
  placeholder: string;
  start: string;
  end: string;
  onChange: (start: string, end: string) => void;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDisplay(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

interface CalendarCell {
  date: Date;
  iso: string;
  inMonth: boolean;
}

function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const cells: CalendarCell[] = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMonthDays - i);
    cells.push({ date: d, iso: toIso(d), inMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    cells.push({ date: d, iso: toIso(d), inMonth: true });
  }
  const remaining = 42 - cells.length;
  for (let day = 1; day <= remaining; day++) {
    const d = new Date(year, month + 1, day);
    cells.push({ date: d, iso: toIso(d), inMonth: false });
  }
  return cells;
}

export default function DateRangeField({ placeholder, start, end, onChange }: Props) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [draftStart, setDraftStart] = useState<string>(start || toIso(new Date()));
  const [draftEnd, setDraftEnd] = useState<string>(end || toIso(new Date()));
  const [baseDate, setBaseDate] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    const fallback = toIso(new Date());
    setDraftStart(start || fallback);
    setDraftEnd(end || start || fallback);
    setAnchor(e.currentTarget);
  };

  const handleDayClick = (iso: string) => {
    if (!draftStart || (draftStart && draftEnd && draftStart !== draftEnd)) {
      setDraftStart(iso);
      setDraftEnd(iso);
    } else if (iso < draftStart) {
      setDraftEnd(draftStart);
      setDraftStart(iso);
    } else {
      setDraftEnd(iso);
    }
  };

  const leftYear = baseDate.getFullYear();
  const leftMonth = baseDate.getMonth();
  const rightDate = new Date(leftYear, leftMonth + 1, 1);
  const rightYear = rightDate.getFullYear();
  const rightMonth = rightDate.getMonth();

  const leftGrid = useMemo(() => buildMonthGrid(leftYear, leftMonth), [leftYear, leftMonth]);
  const rightGrid = useMemo(() => buildMonthGrid(rightYear, rightMonth), [rightYear, rightMonth]);

  const label =
    start && end
      ? start === end
        ? formatDisplay(start)
        : `${formatDisplay(start)} - ${formatDisplay(end)}`
      : start
        ? formatDisplay(start)
        : placeholder;

  const renderMonth = (year: number, month: number, cells: CalendarCell[], showPrev: boolean, showNext: boolean) => (
    <Box sx={{ flex: 1, px: { xs: 2, sm: 2.5 }, py: 2.5, minWidth: 270 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ width: 28 }}>
          {showPrev && (
            <IconButton
              size="small"
              aria-label="Previous month"
              onClick={() => setBaseDate(new Date(leftYear, leftMonth - 1, 1))}
              sx={{ color: '#111827', p: 0.5 }}
            >
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
        <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827' }}>
          {MONTHS[month]} {year}
        </Typography>
        <Box sx={{ width: 28, display: 'flex', justifyContent: 'flex-end' }}>
          {showNext && (
            <IconButton
              size="small"
              aria-label="Next month"
              onClick={() => setBaseDate(new Date(leftYear, leftMonth + 1, 1))}
              sx={{ color: '#111827', p: 0.5 }}
            >
              <ChevronRightIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* Weekday headers */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', mb: 1, textAlign: 'center' }}>
        {WEEKDAYS.map((w) => (
          <Typography key={w} sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#111827', py: 0.5 }}>
            {w}
          </Typography>
        ))}
      </Box>

      {/* Days grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 0.5, textAlign: 'center' }}>
        {cells.map((cell) => {
          const isStart = cell.iso === draftStart;
          const isEnd = cell.iso === draftEnd;
          const isSelected = isStart || isEnd;
          const isInRange = draftStart && draftEnd && cell.iso > draftStart && cell.iso < draftEnd;

          return (
            <ButtonBase
              key={cell.iso}
              onClick={() => handleDayClick(cell.iso)}
              sx={{
                height: 36,
                width: '100%',
                borderRadius: isSelected ? '6px' : isInRange ? 0 : '6px',
                bgcolor: isSelected ? '#FF4A1C' : isInRange ? 'rgba(255, 74, 28, 0.12)' : 'transparent',
                color: isSelected ? '#FFFFFF' : cell.inMonth ? '#111827' : '#9CA3AF',
                fontWeight: isSelected ? 600 : 400,
                fontSize: '0.85rem',
                fontFamily: 'inherit',
                transition: 'background-color 0.15s ease',
                '&:hover': {
                  bgcolor: isSelected ? '#E03D12' : 'rgba(255, 74, 28, 0.12)',
                },
              }}
            >
              {cell.date.getDate()}
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );

  return (
    <>
      <ButtonBase
        onClick={handleOpen}
        sx={{
          gap: 1,
          px: 2,
          height: 50,
          justifyContent: 'flex-start',
          color: start ? 'text.primary' : 'text.secondary',
          width: '100%',
          fontSize: 15,
          fontWeight: start ? 500 : 400,
          fontFamily: 'inherit',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        <CalendarMonthOutlinedIcon fontSize="small" sx={{ color: 'text.secondary', shrink: 0 }} />
        <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {label}
        </Box>
      </ButtonBase>

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.5,
              borderRadius: '20px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.14)',
              border: '1px solid #ECECEC',
              overflow: 'hidden',
              maxWidth: '95vw',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' } }}>
          {renderMonth(leftYear, leftMonth, leftGrid, true, false)}
          <Box
            sx={{
              display: { xs: 'none', sm: 'block' },
              width: '1px',
              bgcolor: '#ECECEC',
            }}
          />
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {renderMonth(rightYear, rightMonth, rightGrid, false, true)}
          </Box>
        </Box>

        {/* Bottom bar matching screenshot */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 2,
            px: 2.5,
            py: 1.5,
            borderTop: '1px solid #ECECEC',
            bgcolor: '#FFFFFF',
          }}
        >
          <Typography sx={{ fontSize: '0.84rem', color: '#374151', fontWeight: 500 }}>
            {formatDisplay(draftStart)} - {formatDisplay(draftEnd)}
          </Typography>
          <Button
            size="small"
            onClick={() => setAnchor(null)}
            sx={{
              bgcolor: '#0F1B1D',
              color: '#FFFFFF',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.82rem',
              px: 2,
              py: 0.7,
              borderRadius: '6px',
              '&:hover': { bgcolor: '#1F2937' },
            }}
          >
            Cancel
          </Button>
          <Button
            size="small"
            onClick={() => {
              onChange(draftStart, draftEnd);
              setAnchor(null);
            }}
            sx={{
              bgcolor: '#FF4A1C',
              color: '#FFFFFF',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.82rem',
              px: 2.2,
              py: 0.7,
              borderRadius: '6px',
              '&:hover': { bgcolor: '#E03D12' },
            }}
          >
            Apply
          </Button>
        </Box>
      </Popover>
    </>
  );
}
