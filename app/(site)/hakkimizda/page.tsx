import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/media-image";
import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import { steps, whatsappHref } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Atölyesi",
  "Pusula Tente, Antalya Muratpaşa’da ölçüye göre tente ve gölgelendirme yapar. Keşif, imalat ve montaj aynı ekipte yürür.",
  "/hakkimizda",
);

const notes = [
  { title: "Aynı ekip", text: "Keşif, ölçü, imalat ve montaj ayrı ellere bölünmez." },
  { title: "Muratpaşa", text: "Atölye Kızılarık’ta. İşin hazırlığı buradan çıkar." },
  { title: "Yerinde ölçü", text: "Genişlik ve çıkıntı masada değil, mekânda alınır." },
  { title: "Kurulum günü", text: "Montaj bitince açılıp toplanması yerinde gösterilir." },
];

export default async function HakkimizdaPage() {
  const settings = await getSettings();
  const whatsapp = whatsappHref(settings.whatsapp);

  return (
    <>
      <PageHero kicker="Hakkımızda" title={settings.company_name} text={settings.tagline} />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <figure className="relative aspect-[16/9] overflow-hidden border border-line bg-sand">
          <MediaImage
            src="/images/hakkimizda-yapim.jpg"
            alt="Atölyede tente kumaşı, metre ve alüminyum kasanın hazırlanışı"
            sizes="(min-width: 1152px) 72rem, 100vw"
          />
        </figure>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="max-w-xl">
            {settings.about ? (
              <RichText text={settings.about} />
            ) : (
              <div className="grid gap-5 leading-7 text-ink-soft">
                <p>
                  Pusula Tente, Antalya Muratpaşa’da tente ve gölgelendirme işi yapar. Teras, balkon,
                  kafe önü ve branda işlerinde sistemi mekâna göre seçer, kumaşı ve kasayı atölyede hazırlarız.
                </p>
                <p>
                  İş dört adımdan ibarettir ve dördü de aynı ekipte kalır. Önce yer görülür, sonra ölçü alınır,
                  tente atölyede hazırlanır, kararlaştırılan günde kurulur.
                </p>
              </div>
            )}
            {whatsapp && (
              <a href={whatsapp} className="btn mt-8" target="_blank" rel="noopener noreferrer">
                Keşif için yazın
              </a>
            )}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {notes.map((note) => (
              <li key={note.title} className="border border-line bg-paper p-5">
                <h2 className="font-serif text-2xl">{note.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{note.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step.n}>
              <figure className="relative aspect-[4/3] overflow-hidden border border-line bg-sand">
                <MediaImage src={step.image} alt={step.alt} sizes="(min-width: 640px) 36rem, 100vw" />
              </figure>
              <p className="mt-4 text-xs tracking-[0.18em] text-brass">{step.n}</p>
              <h2 className="mt-2 font-serif text-3xl">{step.title}</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 text-sm text-ink-soft">
          Hangi sistemin uyacağını görmek için{" "}
          <Link href="/hizmetler" className="text-ink">
            hizmetlere
          </Link>{" "}
          bakabilir veya keşif isteyebilirsiniz.
        </p>
      </div>
    </>
  );
}
