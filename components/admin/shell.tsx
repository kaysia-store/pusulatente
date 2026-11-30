"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { LiveCompass } from "@/components/live-compass";
import { Icon } from "@/components/admin/icon";
import { InstallButton } from "@/components/admin/install-button";

const tabs = [
  { href: "/admin", label: "Özet", icon: "dashboard", exact: true },
  { href: "/admin/hizmetler", label: "Hizmetler", icon: "storefront" },
  { href: "/admin/isler", label: "İşler", icon: "architecture" },
  { href: "/admin/referanslar", label: "Referanslar", icon: "verified" },
  { href: "/admin/gorseller", label: "Görseller", icon: "photo_library" },
];

function active(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  children,
  preview = false,
}: {
  email: string;
  children: ReactNode;
  preview?: boolean;
}) {
  const pathname = usePathname();
  const settingsOn = pathname.startsWith("/admin/ayarlar");

  return (
    <div className="admin-app min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col border-r border-[#e5dfd4] bg-[#faf7f2] px-3 py-5 lg:flex">
          <Link href="/admin" className="flex items-center gap-2 px-2">
            <LiveCompass className="relative h-9 w-9">
              <img src="/images/logo.png" alt="" className="h-9 w-9 object-contain" />
            </LiveCompass>
            <span className="font-title text-base font-semibold">Pusula</span>
          </Link>
          <nav className="mt-6 grid gap-1" aria-label="Yönetim">
            {tabs.map((tab) => {
              const on = active(pathname, tab.href, tab.exact);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`flex min-h-12 items-center gap-3 rounded-2xl px-3 text-sm ${on ? "bg-[#f5ebe0] font-semibold text-[#8a5a32]" : "text-[#3d4b5e] hover:bg-[#ebe4d8]"}`}
                >
                  <Icon name={tab.icon} className="text-[22px]" />
                  {tab.label}
                </Link>
              );
            })}
            <Link
              href="/admin/ayarlar"
              className={`flex min-h-12 items-center gap-3 rounded-2xl px-3 text-sm ${settingsOn ? "bg-[#f5ebe0] font-semibold text-[#8a5a32]" : "text-[#3d4b5e] hover:bg-[#ebe4d8]"}`}
            >
              <Icon name="settings" />
              Ayarlar
            </Link>
          </nav>
          <div className="mt-auto grid gap-2 px-2 pt-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href="/" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm">
                <Icon name="open_in_new" className="text-[18px]" />
                Siteyi aç
              </a>
              <InstallButton />
            </div>
            {!preview && (
              <form action={signOut}>
                <button type="submit" className="text-sm text-[#3d4b5e]">
                  Çıkış
                </button>
              </form>
            )}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#e5dfd4] bg-[#f3eee6] px-4 lg:hidden">
            <Link href="/admin" className="flex items-center gap-2">
              <LiveCompass className="relative h-9 w-9">
                <img src="/images/logo.png" alt="" className="h-9 w-9 object-contain" />
              </LiveCompass>
              <span className="font-title text-base font-semibold">Pusula</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link
                href="/admin/ayarlar"
                aria-label="Ayarlar"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${settingsOn ? "text-[#8a5a32]" : ""}`}
              >
                <Icon name="settings" />
              </Link>
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-[#d6cec1] bg-[#faf7f2] px-3 text-[13px]"
              >
                <Icon name="open_in_new" className="text-[16px]" />
                Siteyi aç
              </a>
              <InstallButton compact />
            </div>
          </header>

          <main className="flex-1 px-4 pt-6 pb-28 lg:px-8 lg:pt-8 lg:pb-10">{children}</main>

          <nav
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e5dfd4] bg-[#faf7f2] px-1 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
            aria-label="Ana menü"
          >
            <div className="mx-auto grid max-w-lg grid-cols-5">
              {tabs.map((tab) => {
                const on = active(pathname, tab.href, tab.exact);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`flex flex-col items-center gap-1 py-1 text-[11px] ${on ? "text-[#8a5a32]" : "text-[#3d4b5e]"}`}
                  >
                    <Icon name={tab.icon} />
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
