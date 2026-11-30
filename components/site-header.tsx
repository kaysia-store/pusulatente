"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CompassMark } from "@/components/compass-mark";
import { LiveCompass } from "@/components/live-compass";
import { MediaImage } from "@/components/media-image";
import { headerLinks } from "@/lib/site";

export function SiteHeader({
  name,
  logoUrl,
  whatsappHref,
}: {
  name: string;
  logoUrl: string;
  whatsappHref: string;
}) {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center gap-2 rounded-full border border-line/80 bg-paper/80 px-2.5 shadow-[0_10px_30px_rgba(20,32,51,0.08)] backdrop-blur-md md:h-16 md:gap-4 md:px-4">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
          <LiveCompass className={logoUrl ? "relative h-8 w-8 md:h-10 md:w-10" : ""}>
            {logoUrl ? (
              <MediaImage src={logoUrl} alt="" sizes="40px" className="object-contain" />
            ) : (
              <CompassMark className="h-8 w-8 md:h-9 md:w-9" />
            )}
          </LiveCompass>
          <span className="sr-only font-serif md:not-sr-only md:truncate md:text-lg md:leading-none">
            {name}
          </span>
        </Link>

        <nav className="ml-auto flex min-w-0 items-center gap-2.5 text-[11px] whitespace-nowrap sm:gap-4 sm:text-sm md:gap-6">
          {headerLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "text-brass" : "text-ink"}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          {whatsappHref && (
            <a
              href={whatsappHref}
              className="btn hidden md:inline-flex"
              target="_blank"
              rel="noopener noreferrer"
            >
              Keşif iste
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
