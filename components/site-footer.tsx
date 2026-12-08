import Link from "next/link";
import { navLinks, reviewUrl, telHref } from "@/lib/site";

export function SiteFooter({
  name,
  phone,
  address,
  city,
  email,
  instagram,
  facebook,
  mapsUrl,
}: {
  name: string;
  phone: string;
  address: string;
  city: string;
  email: string;
  instagram: string;
  facebook: string;
  mapsUrl: string;
}) {
  const phoneLink = telHref(phone);
  const place = [address, city].filter(Boolean).join(", ");
  const cid = mapsUrl.match(/[?&]cid=(\d+)/)?.[1];
  const mapSrc = cid
    ? `https://maps.google.com/maps?cid=${cid}&hl=tr&z=16&output=embed`
    : place
      ? `https://maps.google.com/maps?q=${encodeURIComponent(place)}&hl=tr&z=16&output=embed`
      : "";

  return (
    <footer className="border-t border-line bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">{name}</p>
          {(address || city) && (
            <p className="mt-3 max-w-sm text-sm leading-6 text-ink-soft">
              {[address, city].filter(Boolean).join(", ")}
            </p>
          )}
        </div>
        <nav className="grid content-start gap-2 text-sm" aria-label="Alt menü">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="grid content-start gap-2 text-sm">
          {phoneLink && <a href={phoneLink}>{phone}</a>}
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 text-sm text-ink-soft">
        <a id="kaysia" href="https://kaysia.co" target="_blank" rel="noopener noreferrer">
          Powered by kaysia.co
        </a>
        <p>© {new Date().getFullYear()} {name}</p>
      </div>
      {mapSrc && (
        <div className="relative">
          <iframe
            title={`${name} harita`}
            src={mapSrc}
            className="h-72 w-full border-0 md:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {place && (
            <a
              href={mapsUrl || mapSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 max-w-[min(24rem,calc(100%-6rem))] bg-paper px-4 py-3 text-sm leading-6 text-ink shadow-lg"
            >
              {place}
            </a>
          )}
        </div>
      )}
      <div className="bg-sand px-5 py-10">
        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto flex w-fit items-center gap-4"
        >
          <img
            src="/images/yorum-qr.svg"
            alt=""
            width={112}
            height={112}
            className="h-28 w-28 bg-paper p-2"
          />
          <span>
            <span className="block font-serif text-xl text-ink">Google’da yorum yazın</span>
            <span className="mt-1 block max-w-xs text-sm leading-6 text-ink-soft">
              Kodu telefonla okutun. Pusula Tente kaydına gider.
            </span>
          </span>
        </a>
      </div>
    </footer>
  );
}
