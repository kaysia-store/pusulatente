import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollTopButton } from "@/components/scroll-top-button";
import { ContactButton } from "@/components/contact-button";
import { SiteAnalytics } from "@/components/site-analytics";
import { getSettings, listProjects, listServices } from "@/lib/data";
import { whatsappHref } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, projects] = await Promise.all([
    getSettings(),
    listServices(true),
    listProjects(true),
  ]);
  const whatsapp = whatsappHref(settings.whatsapp);
  const topics = [
    ...services.items.map((item) => ({ path: `/hizmetler/${item.slug}`, title: item.title })),
    ...projects.items.map((item) => ({ path: `/isler/${item.slug}`, title: item.title })),
  ];

  return (
    <div className="site">
      <a
        href="#icerik"
        className="absolute top-3 left-3 z-50 -translate-y-24 bg-paper px-3 py-2 focus:translate-y-0"
      >
        İçeriğe geç
      </a>
      <SiteHeader name={settings.company_name} logoUrl={settings.logo_url} whatsappHref={whatsapp} />
      <main id="icerik" className="pt-[8.75rem] md:pt-[9.25rem]">
        {children}
      </main>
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
      <ScrollTopButton />
      <ContactButton phone={settings.phone} whatsapp={settings.whatsapp} topics={topics} />
      <SiteAnalytics />
    </div>
  );
}
