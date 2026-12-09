"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center px-3 pt-3 transition-[gap] duration-300 motion-reduce:transition-none ${compact ? "gap-0" : "gap-2"}`}
    >
      <div
        className={`pointer-events-auto flex w-full max-w-6xl items-center gap-2 rounded-full border border-line/80 bg-paper/80 px-3 shadow-[0_10px_30px_rgba(20,32,51,0.08)] backdrop-blur-md transition-[height] duration-300 motion-reduce:transition-none md:gap-4 md:px-4 ${compact ? "h-12 md:h-14" : "h-16 md:h-20"}`}
      >
        <Link href="/" aria-label={name} className="flex shrink-0 items-center">
          <LiveCompass
            className={
              logoUrl
                ? `relative transition-[width,height] duration-300 motion-reduce:transition-none ${compact ? "h-9 w-9 md:h-10 md:w-10" : "h-12 w-12 md:h-[3.75rem] md:w-[3.75rem]"}`
                : ""
            }
          >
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
        href="/admin"
        tabIndex={compact ? -1 : 0}
        aria-hidden={compact}
        aria-label={name}
        className={`pointer-events-auto w-fit overflow-hidden rounded-full border border-line/80 bg-paper/80 px-4 font-serif text-lg leading-none shadow-[0_10px_30px_rgba(20,32,51,0.08)] backdrop-blur-md transition-all duration-300 motion-reduce:transition-none md:text-[1.35rem] ${compact ? "pointer-events-none max-h-0 border-transparent py-0 opacity-0" : "max-h-14 py-1.5 opacity-100"}`}
      >
        {name}
      </Link>
    </header>
  );
}
