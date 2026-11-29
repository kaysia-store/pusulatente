import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSettings } from "@/lib/data";
import { whatsappHref } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const whatsapp = whatsappHref(settings.whatsapp);

  return (
    <>
      <a
        href="#icerik"
        className="absolute top-3 left-3 z-50 -translate-y-24 bg-paper px-3 py-2 focus:translate-y-0"
      >
        İçeriğe geç
      </a>
      <SiteHeader name={settings.company_name} logoUrl={settings.logo_url} whatsappHref={whatsapp} />
      <main id="icerik">{children}</main>
      <SiteFooter
        name={settings.company_name}
        phone={settings.phone}
        address={settings.address}
        city={settings.city}
        email={settings.email}
        instagram={settings.instagram}
        facebook={settings.facebook}
        mapsUrl={settings.maps_url}
      />
      {whatsapp && <WhatsAppButton href={whatsapp} />}
    </>
  );
}
