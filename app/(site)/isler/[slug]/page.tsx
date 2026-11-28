import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { MediaImage } from "@/components/media-image";
import { RichText } from "@/components/rich-text";
import { getProjectBySlug, getSettings, listProjectImages } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "İş bulunamadı" };
  const title = project.seo_title || project.title;
  const description = project.seo_description || project.excerpt || `${project.title} uygulaması.`;
  return {
    ...pageMeta(title, description, `/isler/${project.slug}`),
    openGraph: {
      title,
      description,
      url: `/isler/${project.slug}`,
      images: project.cover_url ? [project.cover_url] : undefined,
    },
  };
}

export default async function IsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getProjectBySlug(slug), getSettings()]);
  if (!project) notFound();
  const images = await listProjectImages(project.id);
  const meta = [project.location, project.year].filter(Boolean).join(" · ");
  const whatsapp = whatsappHref(settings.whatsapp, project.title);

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <JsonLd data={projectJsonLd(project, settings)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", path: "/" },
          { name: "İşler", path: "/isler" },
          { name: project.title, path: `/isler/${project.slug}` },
        ])}
      />
      <nav className="text-sm text-ink-soft" aria-label="Konum">
        <Link href="/">Ana sayfa</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/isler">İşler</Link>
        <span aria-hidden="true"> / </span>
        <span>{project.title}</span>
      </nav>
      <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">{project.title}</h1>
      {meta && <p className="mt-4 text-sm text-brass">{meta}</p>}
      {project.excerpt && (
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{project.excerpt}</p>
      )}
      {project.cover_url && (
        <div className="relative mt-8 aspect-[16/9] bg-sand">
          <MediaImage
            src={project.cover_url}
            alt={project.title}
            sizes="(min-width: 1152px) 1100px, 100vw"
            priority
          />
        </div>
      )}
      <div className="mt-10">
        <RichText text={project.content} />
      </div>
      {images.length > 0 && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {images.map((image, index) => (
            <li key={`${image.url}-${index}`} className="relative aspect-[4/3] bg-sand">
              <MediaImage
                src={image.url}
                alt={image.alt || project.title}
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      )}
      {whatsapp && (
        <a href={whatsapp} className="btn mt-12" target="_blank" rel="noopener noreferrer">
          Benzer bir iş için yazın
        </a>
      )}
    </article>
  );
}
