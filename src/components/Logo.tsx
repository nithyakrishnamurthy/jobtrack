interface Props { iconOnly?: boolean; height?: number }

/** A "J" drawn as a trail that ends in a coral waypoint, plus the JobTrack wordmark. */
export default function Logo({ iconOnly = false, height = 40 }: Props) {
  const symbol = (
    <>
      <rect width="48" height="48" rx="14" fill="#123524" />
      <path d="M30 9v17c0 8-9 11-14 5" fill="none" stroke="#FBF6E9" strokeWidth="5" strokeLinecap="round" />
      <circle cx="13" cy="33" r="4.5" fill="#FF5A36" />
    </>
  );
  if (iconOnly)
    return (
      <svg viewBox="0 0 48 48" height={height} role="img" aria-label="JobTrack">{symbol}</svg>
    );
  return (
    <svg viewBox="0 0 190 48" height={height} role="img" aria-label="JobTrack">
      {symbol}
      <text x="58" y="34" fontFamily="Fraunces, Georgia, serif" fontSize="29" fill="#123524">
        <tspan fontWeight="700">Job</tspan>
        <tspan fontStyle="italic" fontWeight="600" fill="#FF5A36">Track</tspan>
      </text>
    </svg>
  );
}
