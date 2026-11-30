import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { MediaImage } from "@/components/media-image";
import { RichText } from "@/components/rich-text";
import { getServiceBySlug, getSettings, listServiceImages } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { relatedSlugs } from "@/lib/seed";
import { whatsappHref } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Hizmet bulunamadı" };
  const title = service.seo_title || service.title;
  const description = service.seo_description || service.excerpt || `${service.title} hizmeti.`;
  return {
    ...pageMeta(title, description, `/hizmetler/${service.slug}`),
    openGraph: {
      title,
      description,
      url: `/hizmetler/${service.slug}`,
      images: service.cover_url ? [service.cover_url] : undefined,
    },
  };
}

export default async function HizmetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, settings] = await Promise.all([getServiceBySlug(slug), getSettings()]);
  if (!service) notFound();
  const images = await listServiceImages(service.id);
  const related = (
    await Promise.all((relatedSlugs[service.slug] ?? []).map((item) => getServiceBySlug(item)))
  ).filter((item) => item !== null);
  const whatsapp = whatsappHref(settings.whatsapp, service.title);

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <JsonLd data={serviceJsonLd(service, settings)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", path: "/" },
          { name: "Hizmetler", path: "/hizmetler" },
          { name: service.title, path: `/hizmetler/${service.slug}` },
        ])}
      />
      <nav className="text-sm text-ink-soft" aria-label="Konum">
        <Link href="/">Ana sayfa</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/hizmetler">Hizmetler</Link>
        <span aria-hidden="true"> / </span>
        <span>{service.title}</span>
      </nav>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">{service.title}</h1>
        {whatsapp && (
          <a href={whatsapp} className="btn shrink-0" target="_blank" rel="noopener noreferrer">
            Bu sistem için keşif iste
          </a>
        )}
      </div>
      {service.excerpt && (
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{service.excerpt}</p>
      )}
      {service.cover_url && (
        <div className="relative mt-8 aspect-[16/9] bg-sand">
          <MediaImage
            src={service.cover_url}
            alt={service.title}
            sizes="(min-width: 1152px) 1100px, 100vw"
            priority
          />
        </div>
      )}
      <div className="mt-10">
        <RichText text={service.content} />
      </div>
      {images.length > 0 && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {images.map((image, index) => (
            <li key={`${image.url}-${index}`} className="relative aspect-[4/3] bg-sand">
              <MediaImage
                src={image.url}
                alt={image.alt || service.title}
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      )}
      {related.length > 0 && (
        <aside className="mt-12 border-t border-line pt-8">
          <h2 className="font-serif text-2xl">İlgili hizmetler</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/hizmetler/${item.slug}`} className="block border border-line px-4 py-4">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {whatsapp && (
        <a
          href={whatsapp}
          className="btn mt-12"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bu sistem için keşif iste
        </a>
      )}
    </article>
  );
}
