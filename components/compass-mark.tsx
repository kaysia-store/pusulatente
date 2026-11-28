export function CompassMark({
  className = "h-9 w-9",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ring = light ? "#d7b899" : "#8a5a32";
  const north = light ? "#f3eee6" : "#142033";
  const east = light ? "#d7b899" : "#8a5a32";
  const hub = light ? "#142033" : "#faf7f2";

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke={ring} strokeWidth="1.5" />
      <path d="M32 6 L37 32 L32 58 L27 32 Z" fill={north} />
      <path d="M6 32 L32 27 L58 32 L32 37 Z" fill={east} />
      <circle cx="32" cy="32" r="2.4" fill={hub} />
    </svg>
  );
}
