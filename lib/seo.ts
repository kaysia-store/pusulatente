import type { Project, Service, SiteSettings } from "@/lib/types";
import { siteUrl } from "@/lib/site";

export function businessJsonLd(settings: SiteSettings) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: settings.company_name,
    url: siteUrl(),
    description: settings.seo_description,
  };

  if (settings.phone) data.telephone = settings.phone;
  if (settings.email) data.email = settings.email;
  if (settings.logo_url) data.image = settings.logo_url;
  data.areaServed = { "@type": "City", name: "Antalya" };

  if (settings.address || settings.city) {
    const postal = settings.city.match(/\b\d{5}\b/)?.[0];
    const address: Record<string, string> = {
      "@type": "PostalAddress",
      addressLocality: /Muratpaşa/i.test(settings.city) ? "Muratpaşa" : "Antalya",
      addressRegion: "Antalya",
      addressCountry: "TR",
    };
    if (settings.address) address.streetAddress = settings.address;
    if (postal) address.postalCode = postal;
    data.address = address;
  }

  const sameAs = [settings.instagram, settings.facebook].filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;

  return data;
}

export function serviceJsonLd(service: Service, settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo_description || service.excerpt || service.title,
    url: `${siteUrl()}/hizmetler/${service.slug}`,
    image: service.cover_url || undefined,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: settings.company_name,
      url: siteUrl(),
    },
    areaServed: { "@type": "City", name: "Antalya" },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl()}${item.path}`,
    })),
  };
}

export function projectJsonLd(project: Project, settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seo_description || project.excerpt || project.title,
    url: `${siteUrl()}/isler/${project.slug}`,
    image: project.cover_url || undefined,
    dateCreated: project.year || undefined,
    locationCreated: project.location || undefined,
    creator: {
      "@type": "HomeAndConstructionBusiness",
      name: settings.company_name,
    },
  };
}
