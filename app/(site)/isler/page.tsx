import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { listProjects } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "Antalya Tente Uygulamaları",
  "Antalya’da tamamlanan tente ve branda uygulamaları. Yerinde kurulan işlerin kısa notları.",
  "/isler",
);

export default async function IslerPage() {
  const { items } = await listProjects(true);

  return (
    <>
      <PageHero
        kicker="İşler"
        title="Antalya tente uygulamaları"
        text="Yerinde kurulan tente ve branda işlerinin fotoğrafları ve kısa notları."
      />
      <div className="mx-auto max-w-6xl px-5 py-14">
        {items.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="max-w-xl text-ink-soft">Tamamlanan işler buraya eklenecek.</p>
        )}
      </div>
    </>
  );
}
