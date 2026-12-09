import type { MetadataRoute } from "next";
import { listProjects, listServices } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const paths = ["", "/hakkimizda", "/hizmetler", "/referanslar", "/isler", "/galeri", "/iletisim"];
  const [{ items: services }, { items: projects }] = await Promise.all([
    listServices(true),
    listProjects(true),
  ]);

  return [
    ...paths.map((path) => ({
      url: `${base}${path || "/"}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${base}/hizmetler/${service.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${base}/isler/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
