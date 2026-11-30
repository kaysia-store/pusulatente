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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center gap-2 px-3 pt-3">
      <div className="pointer-events-auto flex h-16 w-full max-w-6xl items-center gap-2 rounded-full border border-line/80 bg-paper/80 px-3 shadow-[0_10px_30px_rgba(20,32,51,0.08)] backdrop-blur-md md:h-20 md:gap-4 md:px-4">
        <Link href="/" aria-label={name} className="flex shrink-0 items-center">
          <LiveCompass className={logoUrl ? "relative h-12 w-12 md:h-[3.75rem] md:w-[3.75rem]" : ""}>
            {logoUrl ? (
              <MediaImage src={logoUrl} alt="" sizes="60px" className="object-contain" />
            ) : (
              <CompassMark className="h-12 w-12 md:h-[3.75rem] md:w-[3.75rem]" />
            )}
          </LiveCompass>
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-evenly text-[13px] whitespace-nowrap sm:text-[17px]">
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
        </nav>
        {whatsappHref && (
          <a
            href={whatsappHref}
            className="btn hidden shrink-0 text-[1.14rem] md:inline-flex"
            target="_blank"
            rel="noopener noreferrer"
          >
            Keşif iste
          </a>
        )}
      </div>
      <Link
        href="/"
        className="pointer-events-auto w-fit rounded-full border border-line/80 bg-paper/80 px-4 py-1.5 font-serif text-lg leading-none shadow-[0_10px_30px_rgba(20,32,51,0.08)] backdrop-blur-md md:text-[1.35rem]"
      >
        {name}
      </Link>
    </header>
  );
}
