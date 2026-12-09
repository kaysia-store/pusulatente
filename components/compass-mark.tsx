export function CompassMark({
  className = "h-9 w-9",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ring = light ? "#9fd8f2" : "#0e90cc";
  const north = light ? "#e7f7ff" : "#1aa7e6";
  const east = light ? "#d5dde3" : "#b7c0c7";
  const hub = light ? "#071422" : "#e4e7e9";

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke={ring} strokeWidth="1.5" />
      <path d="M32 6 L37 32 L32 58 L27 32 Z" fill={north} />
      <path d="M6 32 L32 27 L58 32 L32 37 Z" fill={east} />
      <circle cx="32" cy="32" r="2.4" fill={hub} />
    </svg>
  );
}
