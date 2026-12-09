import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { MediaImage } from "@/components/media-image";
import { LogoMarquee } from "@/components/logo-marquee";
import { ProjectCard } from "@/components/project-card";
import { ServiceCard } from "@/components/service-card";
import {
  getSettings,
  listProjects,
  listReferences,
  listServices,
  listSlides,
} from "@/lib/data";
import { businessJsonLd } from "@/lib/seo";
import { steps, whatsappHref } from "@/lib/site";

export default async function HomePage() {
  const settings = await getSettings();
  const { items: services } = await listServices(true);
  const { items: allProjects } = await listProjects(true);
  const featured = allProjects.find((item) => item.featured) ?? null;
  const projects = allProjects.filter((item) => item.id !== featured?.id).slice(0, 3);
  const { items: references } = await listReferences(true);
  const { items: slides } = await listSlides(true);
  const whatsapp = whatsappHref(settings.whatsapp);

  return (
    <>
      <JsonLd data={businessJsonLd(settings)} />
      <section className="relative -mt-[8.75rem] min-h-svh overflow-hidden text-sand md:-mt-[9.25rem]">
        <MediaImage
          src={settings.hero_image_url}
          alt=""
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink/40 md:bg-gradient-to-r md:from-ink/70 md:via-ink/25 md:to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl items-center px-5 pt-40 pb-16 md:pt-44">
          <div className="[text-shadow:0_2px_18px_rgba(20,32,51,0.45)]">
            <p className="text-xs tracking-[0.28em] text-brass-soft uppercase">{settings.tagline}</p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.02] md:text-7xl">
              {settings.hero_title}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-sand/90">{settings.hero_text}</p>
            <div className="mt-8 flex flex-wrap gap-3 [text-shadow:none]">
              <Link href="/hizmetler" className="btn bg-sand text-ink hover:bg-white">
                Hizmetler
              </Link>
              {whatsapp && (
                <a href={whatsapp} className="btn-line" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {featured && (
        <section className="border-b border-line bg-sand">
          <div
            className={`mx-auto max-w-6xl px-5 py-14 md:py-20 ${
              featured.cover_url ? "grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]" : ""
            }`}
          >
            <div>
              <p className="text-xs tracking-[0.22em] text-brass uppercase">Öne çıkan iş</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">{featured.title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">{featured.excerpt}</p>
              <Link href={`/isler/${featured.slug}`} className="btn mt-8">
                İşi incele
              </Link>
            </div>
            {featured.cover_url ? (
              <div className="relative aspect-[16/9] bg-paper">
                <MediaImage
                  src={featured.cover_url}
                  alt={featured.title}
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              </div>
            ) : null}
          </div>
        </section>
      )}

      <LogoMarquee items={references} />

      <section className="border-b border-line bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/hizmetler/mafsalli-tente", label: "Teras ve balkon", detail: "Mafsallı tente" },
              { href: "/hizmetler/kafe-restoran-tente", label: "Kafe", detail: "Kafe ve restoran tente" },
            ].map((place) => (
              <li key={place.href}>
                <Link href={place.href} className="block h-full rounded-full border border-line bg-paper px-5 py-4">
                  <span className="block font-serif text-2xl">{place.label}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{place.detail}</span>
                </Link>
              </li>
            ))}
            <li>
              <details className="h-full rounded-full border border-line bg-paper px-5 py-4 open:rounded-3xl">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="block font-serif text-2xl">Araç</span>
                  <span className="mt-1 block text-sm text-ink-soft">Dört ayrı iş</span>
                </summary>
                <ul className="mt-4 grid gap-2">
                  {[
                    { href: "/hizmetler/kamyonet-brandasi", label: "Kamyonet brandası" },
                    { href: "/hizmetler/golf-araci-buggy-brandasi", label: "Golf aracı ve buggy brandası" },
                    { href: "/hizmetler/motokurye-sepet-brandasi", label: "Motokurye sepet brandası" },
                    { href: "/hizmetler/otopark-brandasi", label: "Otopark brandası" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="block text-sm leading-6">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            <li>
              <Link href="/hizmetler/tekne-brandasi" className="block h-full rounded-full border border-line bg-paper px-5 py-4">
                <span className="block font-serif text-2xl">Deniz</span>
                <span className="mt-1 block text-sm text-ink-soft">Tekne brandası</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-4xl">Nasıl ilerler</h2>
          <Link href="/hakkimizda" className="text-sm">
            Hakkımızda’da ayrıntı
          </Link>
        </div>
        <ol className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="border border-line bg-paper px-5 py-6">
              <p className="text-xs tracking-[0.18em] text-brass">{step.n}</p>
              <h3 className="mt-3 font-serif text-2xl">{step.title}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl">Antalya tente sistemleri</h2>
            <Link href="/hizmetler" className="text-sm">
              Tüm hizmetler
            </Link>
          </div>
          {services.length > 0 ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 6).map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-8 max-w-xl text-ink-soft">Hizmet sayfaları hazırlanıyor.</p>
          )}
        </div>
      </section>

      {projects.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl">Antalya tente işleri</h2>
            <Link href="/isler" className="text-sm">
              Tüm işler
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {slides.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="font-serif text-4xl">Uygulamalardan</h2>
            <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
              {slides.map((slide) => (
                <li
                  key={slide.id}
                  className="relative aspect-[4/3] w-[80%] shrink-0 snap-start bg-sand md:w-auto"
                >
                  <MediaImage
                    src={slide.image_url}
                    alt={slide.alt || slide.title || settings.company_name}
                    sizes="(min-width: 768px) 33vw, 80vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-ink text-sand">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-xl font-serif text-4xl md:text-5xl">Keşif için yazın</h2>
            <p className="mt-4 max-w-lg text-sand/75">
              Antalya’da ölçü ve tente sistemini yerinde netleştiririz.
            </p>
          </div>
          {whatsapp ? (
            <a href={whatsapp} className="btn bg-sand text-ink hover:bg-white" target="_blank" rel="noopener noreferrer">
              WhatsApp ile yazın
            </a>
          ) : (
            <Link href="/iletisim" className="btn bg-sand text-ink hover:bg-white">
              İletişim
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
