import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Antalya Tente İletişim",
  "Antalya’da tente keşfi için Pusula Tente’ye WhatsApp’tan yazın. Atölye Muratpaşa’dadır.",
  "/iletisim",
);

export default async function IletisimPage() {
  const settings = await getSettings();
  const whatsapp = whatsappHref(settings.whatsapp);
  const phone = telHref(settings.phone);
  const place = [settings.address, settings.city].filter(Boolean).join(", ");

  return (
    <>
      <PageHero
        kicker="İletişim"
        title="Antalya’da keşif için yazın"
        text="Ölçü ve tente sistemini yerinde konuşuruz. Atölye Muratpaşa’dadır."
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2">
        <div className="grid content-start gap-5">
          {whatsapp ? (
            <a href={whatsapp} className="btn w-fit" target="_blank" rel="noopener noreferrer">
              WhatsApp ile yazın
            </a>
          ) : (
            <p className="text-ink-soft">WhatsApp hattı yakında açılacak.</p>
          )}
          {phone && (
            <p>
              <span className="block text-sm text-ink-soft">Telefon</span>
              <a href={phone} className="text-lg">
                {settings.phone}
              </a>
            </p>
          )}
          {settings.email && (
            <p>
              <span className="block text-sm text-ink-soft">E-posta</span>
              <a href={`mailto:${settings.email}`} className="text-lg">
                {settings.email}
              </a>
            </p>
          )}
          {place && (
            <p>
              <span className="block text-sm text-ink-soft">Adres</span>
              <span className="text-lg">{place}</span>
            </p>
          )}
          {settings.hours && (
            <p>
              <span className="block text-sm text-ink-soft">Çalışma saatleri</span>
              <span className="text-lg whitespace-pre-line">{settings.hours}</span>
            </p>
          )}
          {settings.maps_url && (
            <a href={settings.maps_url} className="text-sm" target="_blank" rel="noopener noreferrer">
              Haritada aç
            </a>
          )}
        </div>
        <div className="border border-line bg-sand p-8">
          <p className="font-serif text-3xl">{settings.company_name}</p>
          <p className="mt-4 leading-7 text-ink-soft">{settings.tagline}</p>
        </div>
      </div>
    </>
  );
}
