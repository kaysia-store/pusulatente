import Link from "next/link";
import { MediaImage } from "@/components/media-image";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  const meta = [project.location, project.year].filter(Boolean).join(" · ");

  return (
    <article className="border border-line bg-paper">
      <Link href={`/isler/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] bg-sand">
          {project.cover_url && (
            <MediaImage
              src={project.cover_url}
              alt={project.title}
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
          )}
        </div>
        <div className="p-5">
          <h2 className="font-serif text-2xl">{project.title}</h2>
          {meta && <p className="mt-2 text-sm text-ink-soft">{meta}</p>}
          {project.excerpt && (
            <p className="mt-3 text-sm leading-6 text-ink-soft">{project.excerpt}</p>
          )}
        </div>
      </Link>
    </article>
  );
}
