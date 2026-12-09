import { isAllowedEmail } from "@/lib/admin-email";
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

function withServiceCover(item: Service): Service {
  if (item.cover_url) return item;
  const seeded = seedServices.find((service) => service.slug === item.slug);
  return seeded?.cover_url ? { ...item, cover_url: seeded.cover_url } : item;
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
  const items = ((data ?? []) as Record<string, unknown>[]).map(asService).map(withServiceCover);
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

function referenceKey(name: string) {
  return name.toLocaleLowerCase("tr").replace(/[\s.]+/g, "");
}

function sortReferences(items: ReferenceItem[]) {
  return [...items].sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name, "tr"));
}

function publicReferences() {
  return sortReferences(seedReferences.filter((item) => item.published));
}

function withSeedLogos(items: ReferenceItem[]) {
  return items.map((item) => {
    if (item.logo_url) return item;
    const seed = seedReferences.find((entry) => referenceKey(entry.name) === referenceKey(item.name));
    return seed?.logo_url ? { ...item, logo_url: seed.logo_url } : item;
  });
}

function missingSeedReferences(
  rows: { id: string; name: string }[],
  publishedOnly: boolean,
) {
  const ids = new Set(rows.map((item) => item.id));
  const names = new Set(rows.map((item) => referenceKey(item.name)));
  return seedReferences.filter((item) => {
    if (publishedOnly && !item.published) return false;
    if (ids.has(item.id)) return false;
    return !names.has(referenceKey(item.name));
  });
}

export async function listReferences(publishedOnly: boolean) {
  const supabase = await db();
  if (!supabase) {
    const items = publishedOnly ? publicReferences() : sortReferences(seedReferences);
    return { items: withSeedLogos(items), error: null as string | null };
  }
  let query = supabase.from("client_references").select("*").order("sort_order").order("name");
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  const items = ((data ?? []) as Record<string, unknown>[]).map(asReference);
  if (error && items.length === 0) return { items: withSeedLogos(publicReferences()), error: null };

  let known = items.map((item) => ({ id: item.id, name: item.name }));
  if (publishedOnly && !error) {
    const named = await supabase.rpc("reference_names");
    const source = named.error
      ? (await supabase.from("client_references").select("id,name")).data
      : named.data;
    known = ((source ?? []) as Record<string, unknown>[]).map((row) => ({
      id: str(row.id),
      name: str(row.name),
    }));
  }

  return {
    items: withSeedLogos(sortReferences([...items, ...missingSeedReferences(known, publishedOnly)])),
    error: error?.message ?? null,
  };
}

export async function ensureReferenceSeeds() {
  const supabase = await db();
  if (!supabase) return;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAllowedEmail(user.email)) return;

  const { data } = await supabase.from("client_references").select("id,name,logo_url");
  const rows = ((data ?? []) as Record<string, unknown>[]).map((row) => ({
    id: str(row.id),
    name: str(row.name),
    logo_url: str(row.logo_url),
  }));
  for (const row of rows) {
    if (row.logo_url) continue;
    const seed = seedReferences.find((entry) => referenceKey(entry.name) === referenceKey(row.name));
    if (!seed?.logo_url) continue;
    await supabase.from("client_references").update({ logo_url: seed.logo_url }).eq("id", row.id);
  }
  const missing = missingSeedReferences(rows, false);
  if (!missing.length) return;

  await supabase.from("client_references").insert(
    missing.map((item) => ({
      id: item.id,
      name: item.name,
      logo_url: item.logo_url,
      note: item.note,
      sort_order: item.sort_order,
      published: item.published,
    })),
  );
}

export async function getReferenceById(id: string) {
  const supabase = await db();
  if (!supabase) return seedReferences.find((item) => item.id === id) ?? null;
  const { data } = await supabase
    .from("client_references")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (data) return asReference(data as Record<string, unknown>);
  return seedReferences.find((item) => item.id === id) ?? null;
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
