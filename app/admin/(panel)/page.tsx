import Link from "next/link";
import { Icon } from "@/components/admin/icon";
import { getSettings, listProjects, listReferences, listServices } from "@/lib/data";

export default async function AdminHomePage({
  searchParams,
}: {
  searchParams: Promise<{ kayit?: string }>;
}) {
  const { kayit } = await searchParams;
  const [settings, services, projects, references] = await Promise.all([
    getSettings(),
    listServices(false),
    listProjects(false),
    listReferences(false),
  ]);

  const cards = [
    {
      label: "WhatsApp numarası",
      value: settings.whatsapp ? "Tamam" : "Eksik",
      href: "/admin/ayarlar",
      missing: !settings.whatsapp,
    },
    {
      label: "Adres",
      value: settings.address ? "Tamam" : "Eksik",
      href: "/admin/ayarlar",
      missing: !settings.address,
    },
    {
      label: "Hakkımızda metni",
      value: settings.about ? "Tamam" : "Eksik",
      href: "/admin/ayarlar#hakkimizda",
      missing: !settings.about,
    },
    {
      label: "Yayında hizmet",
      value: String(services.items.filter((item) => item.published).length),
      href: "/admin/hizmetler",
      missing: false,
    },
    {
      label: "Yayında iş",
      value: String(projects.items.filter((item) => item.published).length),
      href: "/admin/isler",
      missing: false,
    },
    {
      label: "Yayında referans",
      value: String(references.items.filter((item) => item.published).length),
      href: "/admin/referanslar",
      missing: false,
    },
  ];

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-title text-3xl font-bold tracking-tight">Özet</h1>
        <p className="mt-1 text-[15px] leading-6 text-[#3d4b5e]">Sitede görünen her şey burada.</p>
      </div>
      {kayit === "yok" && (
        <p className="rounded-2xl border border-[#8a5a32] bg-[#f5ebe0] px-4 py-3 text-sm text-[#673d17]">
          Bu önizlemede kayıt yazılmaz. Supabase bağlanınca kaydet ve sil çalışır.
        </p>
      )}
      <ul className="grid gap-3 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.label}>
            <Link
              href={card.href}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[#faf7f2] px-4 py-3 hover:bg-[#ebe4d8] ${card.missing ? "border-2 border-[#8a5a32]" : "border border-[#e5dfd4]"}`}
            >
              <span className="font-title text-base font-semibold">{card.label}</span>
              <span className="flex items-center gap-1">
                <span className={`text-sm tabular-nums ${card.missing ? "font-semibold text-[#8a5a32]" : "text-[#3d4b5e]"}`}>
                  {card.value}
                </span>
                <Icon name="chevron_right" className={card.missing ? "text-[#8a5a32]" : "text-[#3d4b5e]"} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
