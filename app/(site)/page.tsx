import Link from "next/link";
import { CompassMark } from "@/components/compass-mark";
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
      <section className="relative overflow-hidden bg-ink text-sand">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(215,184,153,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,184,153,0.16) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs tracking-[0.28em] text-brass-soft uppercase">{settings.tagline}</p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.02] md:text-7xl">
              {settings.hero_title}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-sand/80">{settings.hero_text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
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
          <div
            className={`relative border border-brass-soft/40 ${
              settings.hero_image_url ? "aspect-[16/9] md:aspect-[4/5]" : "hidden aspect-[4/5] md:block"
            }`}
          >
            {settings.hero_image_url ? (
              <MediaImage
                src={settings.hero_image_url}
                alt={settings.hero_title}
                sizes="(min-width: 768px) 40vw, 100vw"
                priority
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
                <CompassMark className="h-28 w-28" light />
                <p className="max-w-xs text-sm leading-6 text-sand/75">{settings.company_name}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {featured && (
        <section className="border-b border-line bg-sand">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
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
            ) : (
              <p className="text-sm leading-7 text-ink-soft">
                {featured.location} · {featured.year}. Uygulama fotoğrafları eklenecek.
              </p>
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="font-serif text-4xl">Nasıl ilerler</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="border border-line bg-paper p-5">
              <p className="text-xs tracking-[0.18em] text-brass">{step.n}</p>
              <h3 className="mt-3 font-serif text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl">Hizmetler</h2>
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
            <h2 className="font-serif text-4xl">İşler</h2>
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

      <LogoMarquee items={references} />

      <section className="bg-ink text-sand">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-xl font-serif text-4xl md:text-5xl">Keşif için yazın</h2>
            <p className="mt-4 max-w-lg text-sand/75">
              Ölçü ve sistem seçimini yerinde netleştiririz.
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
