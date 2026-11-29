import Link from "next/link";
import { signOut } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Özet" },
  { href: "/admin/ayarlar", label: "Ayarlar" },
  { href: "/admin/hizmetler", label: "Hizmetler" },
  { href: "/admin/isler", label: "İşler" },
  { href: "/admin/referanslar", label: "Referanslar" },
  { href: "/admin/gorseller", label: "Görseller" },
];

export function AdminShell({
  email,
  children,
  preview = false,
}: {
  email: string;
  children: React.ReactNode;
  preview?: boolean;
}) {
  return (
    <div className="min-h-screen bg-sand">
      <div className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/admin" className="font-serif text-xl">
            Yönetim
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <a href="/" target="_blank" rel="noreferrer">
              Siteyi aç
            </a>
            {!preview && (
              <form action={signOut}>
                <button type="submit">Çıkış</button>
              </form>
            )}
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-5 pb-3" aria-label="Yönetim">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 border border-line px-3 py-2 text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-5xl px-5 py-8">
        {preview ? (
          <p className="mb-6 max-w-xl text-sm leading-6 text-ink-soft">
            Giriş kapalı. Ekranlar sitedeki hazır kayıtlarla açılır. Kaydet ve sil, Supabase
            bağlanınca yazılır.
          </p>
        ) : (
          <p className="mb-6 truncate text-sm text-ink-soft">{email}</p>
        )}
        {children}
      </div>
    </div>
  );
}
