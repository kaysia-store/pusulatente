import Link from "next/link";
import { navLinks, telHref } from "@/lib/site";

export function SiteFooter({
  name,
  phone,
  address,
  city,
  email,
  instagram,
  facebook,
}: {
  name: string;
  phone: string;
  address: string;
  city: string;
  email: string;
  instagram: string;
  facebook: string;
}) {
  const phoneLink = telHref(phone);

  return (
    <footer className="border-t border-line bg-sand pb-24">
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
      <div className="mx-auto max-w-6xl px-5 pb-8 text-sm text-ink-soft">
        © {new Date().getFullYear()} {name}
      </div>
    </footer>
  );
}
