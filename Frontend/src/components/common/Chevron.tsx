import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';

/** Thin chevron that matches the banner design (points down, or up when `up`). */
export default function Chevron({ up, ...props }: SvgIconProps & { up?: boolean }) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props} sx={{ fontSize: 16, ...props.sx }}>
      <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        transform={up ? 'rotate(180 12 12)' : undefined} />
    </SvgIcon>
  );
}
