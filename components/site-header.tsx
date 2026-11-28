"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CompassMark } from "@/components/compass-mark";
import { MediaImage } from "@/components/media-image";
import { navLinks } from "@/lib/site";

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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          {logoUrl ? (
            <span className="relative h-9 w-9 shrink-0">
              <MediaImage src={logoUrl} alt="" sizes="36px" className="object-contain" />
            </span>
          ) : (
            <CompassMark className="h-9 w-9 shrink-0" />
          )}
          <span className="truncate font-serif text-lg leading-none">{name}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => {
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
            <a href={whatsappHref} className="btn" target="_blank" rel="noopener noreferrer">
              Keşif iste
            </a>
          )}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobil-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Menüyü kapat" : "Menüyü aç"}</span>
          <span aria-hidden="true" className="grid gap-1.5">
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobil-menu" className="border-t border-line bg-paper md:hidden">
          <div className="mx-auto grid max-w-6xl px-5 py-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="border-b border-line py-4 text-lg">
                {link.label}
              </Link>
            ))}
            {whatsappHref && (
              <a
                href={whatsappHref}
                className="btn mt-4 mb-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ile keşif iste
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
