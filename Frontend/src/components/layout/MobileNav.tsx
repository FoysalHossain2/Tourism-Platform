'use client';
import { useState } from 'react';
import Link from 'next/link';
import Collapse from '@mui/material/Collapse';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import type { NavItem } from '@/types';

export default function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <IconButton aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}>
        <MenuIcon />
      </IconButton>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 280 } } }}>
        <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ alignSelf: 'flex-end', m: 1 }}>
          <CloseIcon />
        </IconButton>
        <List>
          {items.map((item) => (
            <div key={item.label}>
              <ListItemButton onClick={() => setExpanded(expanded === item.label ? null : item.label)}>
                <ListItemText primary={item.label} />
                {item.children?.length ? (expanded === item.label ? <ExpandLess /> : <ExpandMore />) : null}
              </ListItemButton>
              <Collapse in={expanded === item.label} unmountOnExit>
                <List disablePadding>
                  {item.children?.map((c) => (
                    <ListItemButton key={c.label} component={Link} href={c.href ?? '#'} sx={{ pl: 4 }} onClick={() => setOpen(false)}>
                      <ListItemText primary={c.label} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </div>
          ))}
        </List>
      </Drawer>
    </>
  );
}
