/** Round US flag used beside the currency picker. */
export default function Flag({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs><clipPath id="flag-clip"><circle cx="16" cy="16" r="16" /></clipPath></defs>
      <g clipPath="url(#flag-clip)">
        <rect width="32" height="32" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={i * 2.46} width="32" height="2.46" fill="#D9363E" />
        ))}
        <rect width="16" height="17.2" fill="#2B4C9B" />
      </g>
    </svg>
  );
}
