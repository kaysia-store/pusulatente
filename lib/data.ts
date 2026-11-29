import { createClient } from "@/lib/supabase/server";
import { seedProjects, seedReferences, seedServices } from "@/lib/seed";
import { displaySettings, fallbackSettings } from "@/lib/site";
import type {
  GalleryImage,
  Project,
  ReferenceItem,
  Service,
  SiteSettings,
  Slide,
} from "@/lib/types";

function str(value: unknown) {
  return typeof value === "string" ? value : "";
}

function num(value: unknown) {
  return typeof value === "number" ? value : Number(value) || 0;
}

function flag(value: unknown) {
  return value === true;
}

function asSettings(row: Record<string, unknown>): SiteSettings {
  return displaySettings({
    company_name: str(row.company_name),
    tagline: str(row.tagline),
    phone: str(row.phone),
    whatsapp: str(row.whatsapp),
    email: str(row.email),
    address: str(row.address),
    city: str(row.city),
    hours: str(row.hours),
    about: str(row.about),
    logo_url: str(row.logo_url),
    hero_title: str(row.hero_title),
    hero_text: str(row.hero_text),
    hero_image_url: str(row.hero_image_url),
    seo_title: str(row.seo_title),
    seo_description: str(row.seo_description),
    instagram: str(row.instagram),
    facebook: str(row.facebook),
    maps_url: str(row.maps_url),
  });
}

function asService(row: Record<string, unknown>): Service {
  return {
    id: str(row.id),
    title: str(row.title),
    slug: str(row.slug),
    excerpt: str(row.excerpt),
    content: str(row.content),
    cover_url: str(row.cover_url),
    seo_title: str(row.seo_title),
    seo_description: str(row.seo_description),
    sort_order: num(row.sort_order),
    published: flag(row.published),
  };
}

function asProject(row: Record<string, unknown>): Project {
  return {
    id: str(row.id),
    title: str(row.title),
    slug: str(row.slug),
    excerpt: str(row.excerpt),
    content: str(row.content),
    cover_url: str(row.cover_url),
    location: str(row.location),
    year: str(row.year),
    seo_title: str(row.seo_title),
    seo_description: str(row.seo_description),
    sort_order: num(row.sort_order),
    published: flag(row.published),
    featured: flag(row.featured),
  };
}

function asImage(row: Record<string, unknown>): GalleryImage {
  return { url: str(row.url), alt: str(row.alt) };
}

function asReference(row: Record<string, unknown>): ReferenceItem {
  return {
    id: str(row.id),
    name: str(row.name),
    logo_url: str(row.logo_url),
    note: str(row.note),
    sort_order: num(row.sort_order),
    published: flag(row.published),
  };
}

function asSlide(row: Record<string, unknown>): Slide {
  return {
    id: str(row.id),
    image_url: str(row.image_url),
    alt: str(row.alt),
    title: str(row.title),
    sort_order: num(row.sort_order),
    published: flag(row.published),
  };
}

async function db() {
  return createClient();
}

function publicServices() {
  return seedServices
    .filter((item) => item.published)
    .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "tr"));
}

function publicProjects() {
  return seedProjects
    .filter((item) => item.published)
    .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "tr"));
}

export async function getSettings() {
  const supabase = await db();
  if (!supabase) return fallbackSettings;
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error || !data) return fallbackSettings;
  return asSettings(data as Record<string, unknown>);
}

export async function probeDatabase() {
  const supabase = await db();
  if (!supabase) return "Supabase ortam değişkenleri yok.";
  const { error } = await supabase
    .from("site_settings")
    .select("id")
    .eq("id", 1)
    .maybeSingle();
  return error?.message ?? null;
}

export async function listServices(publishedOnly: boolean) {
  const supabase = await db();
  if (!supabase) {
    const items = publishedOnly
      ? publicServices()
      : [...seedServices].sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "tr"));
    return { items, error: null as string | null };
  }
  let query = supabase.from("services").select("*").order("sort_order").order("title");
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  const items = ((data ?? []) as Record<string, unknown>[]).map(asService);
  if (publishedOnly && (error || items.length === 0)) {
    return { items: publicServices(), error: null };
  }
  return { items, error: error?.message ?? null };
}

export async function getServiceBySlug(slug: string) {
  const { items } = await listServices(true);
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getServiceById(id: string) {
  const supabase = await db();
  if (!supabase) return seedServices.find((item) => item.id === id) ?? null;
  const { data } = await supabase.from("services").select("*").eq("id", id).maybeSingle();
  return data ? asService(data as Record<string, unknown>) : null;
}

export async function listServiceImages(serviceId: string) {
  const supabase = await db();
  if (!supabase) return [] as GalleryImage[];
  const { data } = await supabase
    .from("service_images")
    .select("url, alt, sort_order")
    .eq("service_id", serviceId)
    .order("sort_order");
  return ((data ?? []) as Record<string, unknown>[]).map(asImage);
}

export async function listProjects(publishedOnly: boolean) {
  const supabase = await db();
  if (!supabase) {
    const items = publishedOnly
      ? publicProjects()
      : [...seedProjects].sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "tr"));
    return { items, error: null as string | null };
  }
  let query = supabase.from("projects").select("*").order("sort_order").order("title");
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  const items = ((data ?? []) as Record<string, unknown>[]).map(asProject);
  if (publishedOnly && (error || items.length === 0)) {
    return { items: publicProjects(), error: null };
  }
  return { items, error: error?.message ?? null };
}

export async function listFeaturedProjects() {
  const { items } = await listProjects(true);
  const featured = items.filter((item) => item.featured);
  return (featured.length ? featured : items).slice(0, 3);
}

export async function getProjectBySlug(slug: string) {
  const { items } = await listProjects(true);
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getProjectById(id: string) {
  const supabase = await db();
  if (!supabase) return seedProjects.find((item) => item.id === id) ?? null;
  const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  return data ? asProject(data as Record<string, unknown>) : null;
}

export async function listProjectImages(projectId: string) {
  const supabase = await db();
  if (!supabase) return [] as GalleryImage[];
  const { data } = await supabase
    .from("project_images")
    .select("url, alt, sort_order")
    .eq("project_id", projectId)
    .order("sort_order");
  return ((data ?? []) as Record<string, unknown>[]).map(asImage);
}

function publicReferences() {
  return seedReferences
    .filter((item) => item.published)
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name, "tr"));
}

export async function listReferences(publishedOnly: boolean) {
  const supabase = await db();
  if (!supabase) {
    const items = publishedOnly
      ? publicReferences()
      : [...seedReferences].sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name, "tr"));
    return { items, error: null as string | null };
  }
  let query = supabase.from("client_references").select("*").order("sort_order").order("name");
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  const items = ((data ?? []) as Record<string, unknown>[]).map(asReference);
  if (publishedOnly && (error || items.length === 0)) {
    return { items: publicReferences(), error: null };
  }
  return { items, error: error?.message ?? null };
}

export async function getReferenceById(id: string) {
  const supabase = await db();
  if (!supabase) return seedReferences.find((item) => item.id === id) ?? null;
  const { data } = await supabase
    .from("client_references")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  return data ? asReference(data as Record<string, unknown>) : null;
}

export async function listSlides(publishedOnly: boolean) {
  const supabase = await db();
  if (!supabase) return { items: [] as Slide[], error: null as string | null };
  let query = supabase.from("slides").select("*").order("sort_order");
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  return {
    items: ((data ?? []) as Record<string, unknown>[]).map(asSlide),
    error: error?.message ?? null,
  };
}
