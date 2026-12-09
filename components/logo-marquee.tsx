import Link from "next/link";
import type { ReferenceItem } from "@/lib/types";

export function LogoMarquee({ items }: { items: ReferenceItem[] }) {
  const logos = items.filter((item) => item.logo_url);
  if (!logos.length) return null;

  const copies = Math.max(1, Math.ceil(6 / logos.length));
  const sequence = Array.from({ length: copies }, () => logos).flat();
  const reverse = [...sequence].reverse();

  const row = (items: typeof sequence, name: string) =>
    [0, 1].map((copy) =>
      items.map((item, index) => {
        const clone = copy === 1 || name === "reverse";
        return (
          <li key={`${name}-${copy}-${item.id}-${index}`} data-clone={clone ? "true" : undefined} aria-hidden={clone}>
            <img src={item.logo_url} alt={clone ? "" : item.name} className="logo-mark" />
          </li>
        );
      }),
    );

  return (
    <section className="overflow-hidden border-b border-line bg-paper py-12" aria-label="Referanslar">
      <p className="text-center text-xs tracking-[0.22em] text-brass uppercase">
        <Link href="/referanslar">Referanslar</Link>
      </p>
      <div className="mt-8 grid gap-8">
        <div className="logo-marquee">
          <ul className="logo-track">{row(sequence, "forward")}</ul>
        </div>
        <div className="logo-marquee logo-marquee-reverse md:hidden" aria-hidden="true">
          <ul className="logo-track logo-track-reverse">{row(reverse, "reverse")}</ul>
        </div>
      </div>
    </section>
  );
}
