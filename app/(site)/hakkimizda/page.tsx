import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import { steps } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Atölyesi",
  "Pusula Tente, Antalya Muratpaşa’da ölçüye göre tente ve gölgelendirme yapar. Keşif, imalat ve montaj aynı ekipte yürür.",
  "/hakkimizda",
);

export default async function HakkimizdaPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero kicker="Hakkımızda" title={settings.company_name} text={settings.tagline} />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {settings.about ? (
            <RichText text={settings.about} />
          ) : (
            <p className="max-w-xl leading-7 text-ink-soft">
              Pusula Tente, Antalya Muratpaşa’da tente ve gölgelendirme işi yapar. Keşif, ölçü,
              imalat ve montaj aynı ekip tarafından yürütülür.
            </p>
          )}
        </div>
        <ol className="grid gap-4">
          {steps.map((step) => (
            <li key={step.n} className="border border-line p-5">
              <p className="text-xs tracking-[0.18em] text-brass">{step.n}</p>
              <h2 className="mt-2 font-serif text-2xl">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
