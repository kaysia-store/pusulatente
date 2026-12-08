"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAllowedEmail } from "@/lib/admin-email";
import { cleanUrl } from "@/lib/site";
import { slugify } from "@/lib/slug";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";

async function mustUser() {
  const supabase = await createClient();
  if (!supabase) redirect("/admin?kayit=yok");
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAllowedEmail(user.email)) redirect("/admin/giris?hata=yetki");
  return supabase;
}

function field(formData: FormData, key: string, max = 4000) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

function checked(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function sortOrder(formData: FormData) {
  const value = Number(formData.get("sort_order"));
  return Number.isFinite(value) ? Math.round(value) : 0;
}

function readGallery(formData: FormData) {
  try {
    const parsed = JSON.parse(String(formData.get("gallery") || "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const record = item as { url?: unknown; alt?: unknown };
        const url = cleanUrl(String(record.url ?? ""));
        if (!url) return [];
        return [{ url, alt: String(record.alt ?? "").trim().slice(0, 180) }];
      })
      .slice(0, 24);
  } catch {
    return [];
  }
}

function refresh() {
  revalidatePath("/", "layout");
}

async function availableSlug(
  supabase: Awaited<ReturnType<typeof mustUser>>,
  table: "services" | "projects",
  base: string,
  ignoreId?: string,
) {
  let slug = base;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const { data, error } = await supabase.from(table).select("id").eq("slug", slug);
    if (error) return { slug, error: error.message };
    const taken = (data ?? []).some((row) => (row as { id: string }).id !== ignoreId);
    if (!taken) return { slug, error: null };
    slug = `${base}-${attempt + 2}`;
  }
  return { slug: `${base}-${Date.now()}`, error: null };
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin/giris");
}

export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await mustUser();
  const payload = {
    id: 1,
    company_name: field(formData, "company_name", 120) || "Pusula Tente",
    tagline: field(formData, "tagline", 180),
    phone: field(formData, "phone", 40),
    whatsapp: field(formData, "whatsapp", 40),
    email: field(formData, "email", 120),
    address: field(formData, "address", 240),
    city: field(formData, "city", 80),
    hours: field(formData, "hours", 400),
    about: field(formData, "about", 8000),
    logo_url: cleanUrl(field(formData, "logo_url", 500)),
    hero_title: field(formData, "hero_title", 160),
    hero_text: field(formData, "hero_text", 500),
    hero_image_url: cleanUrl(field(formData, "hero_image_url", 500)),
    seo_title: field(formData, "seo_title", 180),
    seo_description: field(formData, "seo_description", 320),
    instagram: cleanUrl(field(formData, "instagram", 300)),
    facebook: cleanUrl(field(formData, "facebook", 300)),
    maps_url: cleanUrl(field(formData, "maps_url", 500)),
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase.from("site_settings").upsert(payload);
  if (error) return { error: error.message };
  refresh();
  return { error: "", ok: "Kaydedildi." };
}

function servicePayload(formData: FormData, slug: string) {
  return {
    title: field(formData, "title", 140),
    slug,
    excerpt: field(formData, "excerpt", 300),
    content: field(formData, "content", 20000),
    cover_url: cleanUrl(field(formData, "cover_url", 500)),
    seo_title: field(formData, "seo_title", 180),
    seo_description: field(formData, "seo_description", 320),
    sort_order: sortOrder(formData),
    published: checked(formData, "published"),
    updated_at: new Date().toISOString(),
  };
}

async function writeServiceImages(
  supabase: Awaited<ReturnType<typeof mustUser>>,
  serviceId: string,
  formData: FormData,
) {
  const images = readGallery(formData);
  const { error: deleteError } = await supabase
    .from("service_images")
    .delete()
    .eq("service_id", serviceId);
  if (deleteError) return deleteError.message;
  if (!images.length) return null;
  const { error } = await supabase.from("service_images").insert(
    images.map((image, index) => ({
      service_id: serviceId,
      url: image.url,
      alt: image.alt,
      sort_order: index,
    })),
  );
  return error?.message ?? null;
}

export async function saveService(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await mustUser();
  const title = field(formData, "title", 140);
  if (!title) return { error: "Başlık gerekli." };
  const id = field(formData, "id", 80);
  const base = slugify(field(formData, "slug", 120) || title);
  if (!base) return { error: "Sayfa adresi gerekli." };

  const { slug, error: slugError } = await availableSlug(supabase, "services", base, id || undefined);
  if (slugError) return { error: slugError };

  const payload = servicePayload(formData, slug);

  if (!id) {
    const { data, error } = await supabase.from("services").insert(payload).select("id").single();
    if (error || !data) return { error: error?.message || "Kayıt açılamadı." };
    const imageError = await writeServiceImages(supabase, (data as { id: string }).id, formData);
    refresh();
    if (imageError) return { error: imageError };
    redirect("/admin/hizmetler");
  }

  const { error } = await supabase.from("services").update(payload).eq("id", id);
  if (error) return { error: error.message };
  const imageError = await writeServiceImages(supabase, id, formData);
  refresh();
  if (imageError) return { error: imageError };
  return { error: "", ok: "Kaydedildi." };
}

export async function deleteService(formData: FormData) {
  const supabase = await mustUser();
  const id = field(formData, "id", 80);
  if (id) await supabase.from("services").delete().eq("id", id);
  refresh();
  redirect("/admin/hizmetler");
}

function projectPayload(formData: FormData, slug: string) {
  return {
    title: field(formData, "title", 140),
    slug,
    excerpt: field(formData, "excerpt", 300),
    content: field(formData, "content", 20000),
    cover_url: cleanUrl(field(formData, "cover_url", 500)),
    location: field(formData, "location", 120),
    year: field(formData, "year", 12),
    seo_title: field(formData, "seo_title", 180),
    seo_description: field(formData, "seo_description", 320),
    sort_order: sortOrder(formData),
    published: checked(formData, "published"),
    featured: checked(formData, "featured"),
    updated_at: new Date().toISOString(),
  };
}

async function writeProjectImages(
  supabase: Awaited<ReturnType<typeof mustUser>>,
  projectId: string,
  formData: FormData,
) {
  const images = readGallery(formData);
  const { error: deleteError } = await supabase
    .from("project_images")
    .delete()
    .eq("project_id", projectId);
  if (deleteError) return deleteError.message;
  if (!images.length) return null;
  const { error } = await supabase.from("project_images").insert(
    images.map((image, index) => ({
      project_id: projectId,
      url: image.url,
      alt: image.alt,
      sort_order: index,
    })),
  );
  return error?.message ?? null;
}

export async function saveProject(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await mustUser();
  const title = field(formData, "title", 140);
  if (!title) return { error: "Başlık gerekli." };
  const id = field(formData, "id", 80);
  const base = slugify(field(formData, "slug", 120) || title);
  if (!base) return { error: "Sayfa adresi gerekli." };
  const { slug, error: slugError } = await availableSlug(supabase, "projects", base, id || undefined);
  if (slugError) return { error: slugError };
  const payload = projectPayload(formData, slug);

  if (!id) {
    const { data, error } = await supabase.from("projects").insert(payload).select("id").single();
    if (error || !data) return { error: error?.message || "Kayıt açılamadı." };
    const imageError = await writeProjectImages(supabase, (data as { id: string }).id, formData);
    refresh();
    if (imageError) return { error: imageError };
    redirect("/admin/isler");
  }

  const { error } = await supabase.from("projects").update(payload).eq("id", id);
  if (error) return { error: error.message };
  const imageError = await writeProjectImages(supabase, id, formData);
  refresh();
  if (imageError) return { error: imageError };
  return { error: "", ok: "Kaydedildi." };
}

export async function deleteProject(formData: FormData) {
  const supabase = await mustUser();
  const id = field(formData, "id", 80);
  if (id) await supabase.from("projects").delete().eq("id", id);
  refresh();
  redirect("/admin/isler");
}

export async function saveReference(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await mustUser();
  const name = field(formData, "name", 140);
  if (!name) return { error: "İsim gerekli." };
  const id = field(formData, "id", 80);
  const payload = {
    name,
    note: field(formData, "note", 240),
    logo_url: cleanUrl(field(formData, "logo_url", 500)),
    sort_order: sortOrder(formData),
    published: checked(formData, "published"),
  };

  if (!id) {
    const { error } = await supabase.from("client_references").insert(payload);
    if (error) return { error: error.message };
    refresh();
    redirect("/admin/referanslar");
  }

  const { data, error } = await supabase
    .from("client_references")
    .update(payload)
    .eq("id", id)
    .select("id");
  if (error) return { error: error.message };
  if (!data?.length) {
    const inserted = await supabase.from("client_references").insert({ id, ...payload });
    if (inserted.error) return { error: inserted.error.message };
  }
  refresh();
  return { error: "", ok: "Kaydedildi." };
}

export async function deleteReference(formData: FormData) {
  const supabase = await mustUser();
  const id = field(formData, "id", 80);
  if (id) await supabase.from("client_references").delete().eq("id", id);
  refresh();
  redirect("/admin/referanslar");
}

export async function saveSlide(formData: FormData) {
  const supabase = await mustUser();
  const image = cleanUrl(field(formData, "image_url", 500));
  if (!image) redirect("/admin/gorseller?hata=gorsel");
  const id = field(formData, "id", 80);
  const payload = {
    image_url: image,
    alt: field(formData, "alt", 180),
    title: field(formData, "title", 140),
    sort_order: sortOrder(formData),
    published: checked(formData, "published"),
  };

  const { error } = id
    ? await supabase.from("slides").update(payload).eq("id", id)
    : await supabase.from("slides").insert(payload);
  refresh();
  redirect(error ? `/admin/gorseller?hata=${encodeURIComponent(error.message)}` : "/admin/gorseller");
}

export async function deleteSlide(formData: FormData) {
  const supabase = await mustUser();
  const id = field(formData, "id", 80);
  if (id) await supabase.from("slides").delete().eq("id", id);
  refresh();
  redirect("/admin/gorseller");
}
