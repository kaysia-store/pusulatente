import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { listServices } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Sistemleri",
  "Antalya’da mafsallı tente, körüklü tente, sabit tente, branda ve gölgelendirme. Her sistemin kendi sayfası vardır.",
  "/hizmetler",
);

export default async function HizmetlerPage() {
  const { items } = await listServices(true);

  return (
    <>
      <PageHero
        kicker="Hizmetler"
        title="Antalya tente sistemleri"
        text="Mafsallı tente, körüklü tente, branda ve diğer sistemler. Her birinin kendi sayfası vardır."
      />
      <div className="mx-auto max-w-6xl px-5 py-14">
        {items.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        ) : (
          <p className="max-w-xl text-ink-soft">Hizmet sayfaları hazırlanıyor.</p>
        )}
      </div>
    </>
  );
}
