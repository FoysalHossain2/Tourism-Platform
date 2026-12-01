'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Button, { type ButtonProps } from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Chevron from './Chevron';

export interface DropdownOption { label: string; href?: string }

interface Props extends Omit<ButtonProps, 'onSelect'> {
  label: string;
  options: DropdownOption[];
  icon?: ReactNode;
  /** Highlight the label with the primary colour (active nav item). */
  active?: boolean;
  /** Replace the label with the picked option (language / currency). */
  selectable?: boolean;
}

/** One dropdown used for nav links, language and currency pickers. */
export default function DropdownButton({ label, options, icon, active, selectable, sx, ...rest }: Props) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [current, setCurrent] = useState(label);
  const open = Boolean(anchor);

  return (
    <>
      <Button
        color="inherit"
        disableRipple
        startIcon={icon}
        endIcon={<Chevron up={open} />}
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={open}
        sx={{
          color: active ? 'primary.main' : 'inherit', fontWeight: 500, fontSize: 16,
          px: 0, minWidth: 0, borderRadius: 1, '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
          '& .MuiButton-endIcon': { ml: 0.5 }, ...sx,
        }}
        {...rest}
      >
        {selectable ? current : label}
      </Button>
      <Menu anchorEl={anchor} open={open} onClose={() => setAnchor(null)} slotProps={{ paper: { sx: { mt: 1.5, minWidth: 160 } } }}>
        {options.map((o) => (
          <MenuItem
            key={o.label}
            {...(o.href ? { component: Link, href: o.href } : {})}
            onClick={() => {
              if (selectable) setCurrent(o.label);
              setAnchor(null);
            }}
          >
            {o.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
