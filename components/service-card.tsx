import Link from "next/link";
import { CompassMark } from "@/components/compass-mark";
import { MediaImage } from "@/components/media-image";
import type { Service } from "@/lib/types";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="flex flex-col border border-line bg-paper">
      <div className="relative aspect-[4/3] bg-sand">
        {service.cover_url ? (
          <MediaImage src={service.cover_url} alt="" sizes="(min-width: 1024px) 30vw, 100vw" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <CompassMark className="h-16 w-16" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs tracking-[0.18em] text-brass">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="mt-2 font-serif text-2xl">{service.title}</h2>
        {service.excerpt && <p className="mt-3 text-sm leading-6 text-ink-soft">{service.excerpt}</p>}
        <Link href={`/hizmetler/${service.slug}`} className="mt-5 text-sm">
          İncele
        </Link>
      </div>
    </article>
  );
}
