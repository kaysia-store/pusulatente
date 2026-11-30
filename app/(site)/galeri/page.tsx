import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/media-image";
import { PageHero } from "@/components/page-hero";
import {
  listProjectImages,
  listProjects,
  listServiceImages,
  listServices,
  listSlides,
} from "@/lib/data";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Fotoğrafları",
  "Antalya tente ve branda uygulamalarından fotoğraflar. Yayındaki hizmet ve iş görselleri bu galeride toplanır.",
  "/galeri",
);

type Shot = { src: string; alt: string; href: string; label: string };

export default async function GaleriPage() {
  const [{ items: services }, { items: projects }, { items: slides }] = await Promise.all([
    listServices(true),
    listProjects(true),
    listSlides(true),
  ]);

  const shots: Shot[] = [];
  const seen = new Set<string>();

  function add(shot: Shot) {
    if (!shot.src || seen.has(shot.src)) return;
    seen.add(shot.src);
    shots.push(shot);
  }

  for (const service of services) {
    add({
      src: service.cover_url,
      alt: service.title,
      href: `/hizmetler/${service.slug}`,
      label: service.title,
    });
    const images = await listServiceImages(service.id);
    for (const image of images) {
      add({
        src: image.url,
        alt: image.alt || service.title,
        href: `/hizmetler/${service.slug}`,
        label: service.title,
      });
    }
  }

  for (const project of projects) {
    add({
      src: project.cover_url,
      alt: project.title,
      href: `/isler/${project.slug}`,
      label: project.title,
    });
    const images = await listProjectImages(project.id);
    for (const image of images) {
      add({
        src: image.url,
        alt: image.alt || project.title,
        href: `/isler/${project.slug}`,
        label: project.title,
      });
    }
  }

  for (const slide of slides) {
    add({
      src: slide.image_url,
      alt: slide.alt || slide.title || "Uygulama görseli",
      href: "/isler",
      label: slide.title || "Uygulama",
    });
  }

  return (
    <>
      <PageHero
        kicker="Galeri"
        title="Antalya tente fotoğrafları"
        text="Yayındaki hizmet ve iş görselleri bir arada. Panelden değiştirilen her kare burada da güncellenir."
      />
      <div className="mx-auto max-w-6xl px-5 py-14">
        {shots.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((shot) => (
              <li key={shot.src}>
                <Link href={shot.href} className="block border border-line bg-paper">
                  <div className="relative aspect-[16/9] bg-sand">
                    <MediaImage src={shot.src} alt={shot.alt} sizes="(min-width: 1024px) 33vw, 100vw" />
                  </div>
                  <p className="px-4 py-3 text-sm">{shot.label}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-xl text-ink-soft">Galeriye henüz görsel eklenmedi.</p>
        )}
      </div>
    </>
  );
}
