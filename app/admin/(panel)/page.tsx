import Link from "next/link";
import { getSettings, listProjects, listReferences, listServices, probeDatabase } from "@/lib/data";

export default async function AdminHomePage() {
  const [settings, services, projects, references, dbError] = await Promise.all([
    getSettings(),
    listServices(false),
    listProjects(false),
    listReferences(false),
    probeDatabase(),
  ]);

  const checks = [
    { ok: Boolean(settings.whatsapp), label: "WhatsApp numarası", href: "/admin/ayarlar" },
    { ok: Boolean(settings.address), label: "Adres", href: "/admin/ayarlar" },
    { ok: Boolean(settings.about), label: "Hakkımızda metni", href: "/admin/ayarlar" },
    { ok: services.items.some((item) => item.published), label: "Yayında bir hizmet", href: "/admin/hizmetler" },
    { ok: projects.items.some((item) => item.published), label: "Yayında bir iş", href: "/admin/isler" },
    { ok: references.items.some((item) => item.published), label: "Yayında bir referans", href: "/admin/referanslar" },
  ];

  return (
    <div>
      <h1 className="font-serif text-4xl">Özet</h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        Firma bilgisi, hizmet sayfaları, işler ve referanslar buradan yönetilir. Yeni bir tente
        tipi, yeni bir hizmet sayfası açar.
      </p>
      {dbError && dbError !== "Supabase ortam değişkenleri yok." && (
        <p className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Veritabanı: {dbError}. SQL dosyasını Supabase SQL Editor&apos;de çalıştırın.
        </p>
      )}
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {checks.map((check) => (
          <li key={check.label} className="border border-line bg-paper">
            <Link href={check.href} className="flex items-center justify-between gap-3 px-4 py-4">
              <span>{check.label}</span>
              <span className={check.ok ? "text-brass" : "text-ink-soft"}>
                {check.ok ? "Tamam" : "Eksik"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/hizmetler/yeni" className="btn">
          Hizmet sayfası aç
        </Link>
        <Link href="/admin/isler/yeni" className="btn-line">
          İş ekle
        </Link>
      </div>
    </div>
  );
}
