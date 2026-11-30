export function MediaImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "object-cover",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      fetchPriority={priority ? "high" : undefined}
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}
