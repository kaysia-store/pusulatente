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
import { steps, telHref, whatsappHref } from "@/lib/site";

export default async function HomePage() {
  const settings = await getSettings();
  const { items: services } = await listServices(true);
  const { items: allProjects } = await listProjects(true);
  const featured = allProjects.find((item) => item.featured) ?? null;
  const projects = allProjects.filter((item) => item.id !== featured?.id).slice(0, 3);
  const { items: references } = await listReferences(true);
  const { items: slides } = await listSlides(true);
  const whatsapp = whatsappHref(settings.whatsapp);
  const phone = telHref(settings.phone);
  const place = [settings.address, settings.city].filter(Boolean).join(", ");

  return (
    <>
      <JsonLd data={businessJsonLd(settings)} />
      <section className="relative -mt-[4.75rem] overflow-hidden bg-ink text-sand md:-mt-[5.5rem]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(215,184,153,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,184,153,0.16) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-5 pt-28 pb-16 md:grid-cols-[1.15fr_0.85fr] md:pt-32">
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
              settings.hero_image_url
                ? "aspect-[16/9] md:aspect-[4/5]"
                : "aspect-square max-w-sm justify-self-center md:aspect-[4/5] md:max-w-none"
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
                <span className="relative h-40 w-40 md:h-56 md:w-56">
                  <MediaImage
                    src={settings.logo_url}
                    alt=""
                    sizes="(min-width: 768px) 224px, 160px"
                    className="object-contain"
                    priority
                  />
                </span>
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

      <LogoMarquee items={references} />

      <section className="bg-ink text-sand">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-xl font-serif text-4xl md:text-5xl">Keşif için yazın</h2>
            <p className="mt-4 max-w-lg text-sand/75">
              Antalya’da ölçü ve tente sistemini yerinde netleştiririz.
            </p>
            <div className="mt-6 grid gap-3 text-sm">
              {phone && (
                <p>
                  <span className="block text-sand/60">Telefon</span>
                  <a href={phone} className="text-lg">
                    {settings.phone}
                  </a>
                </p>
              )}
              {place && (
                <p>
                  <span className="block text-sand/60">Adres</span>
                  <span className="text-lg">{place}</span>
                </p>
              )}
            </div>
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
