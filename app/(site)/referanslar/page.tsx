import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { listReferences } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Referansları",
  "Antalya’da tente ve branda işi yaptığımız yerler. Sizi de aramızda görmek istiyoruz.",
  "/referanslar",
);

export default async function ReferanslarPage() {
  const { items } = await listReferences(true);

  return (
    <>
      <PageHero
        kicker="Referanslar"
        title="Sizi de aramızda görmek istiyoruz"
        text="Antalya’da tente ve branda işi yaptığımız yerler."
      />
      <div className="mx-auto max-w-6xl px-5 py-14">
        {items.length > 0 ? (
          <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col items-center gap-4 text-center">
                {item.logo_url ? (
                  <img
                    src={item.logo_url}
                    alt=""
                    className="h-20 w-full max-w-[16rem] object-contain"
                  />
                ) : null}
                <p className="text-base text-ink">{item.name}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="max-w-xl text-ink-soft">Referanslar hazırlanıyor.</p>
        )}
      </div>
    </>
  );
}
