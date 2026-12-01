import Box from '@mui/material/Box';

/** Bottom edge of the banner – uses /public/shape.webp (1920×69, white). */
export default function TornEdge() {
  return (
    <Box
      component="img"
      src="/shape.webp"
      alt=""
      aria-hidden
      sx={{
        position: 'absolute',
        left: 0,
        bottom: -1,
        width: '100%',
        height: 'auto',
        minHeight: { xs: 24, md: 0 },
        objectFit: 'fill',
        display: 'block',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  );
}
