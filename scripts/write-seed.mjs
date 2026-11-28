import { writeFileSync } from "node:fs";
import { seedProjects, seedReferences, seedServices } from "../lib/seed.ts";

function quote(value) {
  return `'${String(value ?? "").replaceAll("'", "''")}'`;
}

const services = seedServices
  .map(
    (item) =>
      `insert into public.services (id, title, slug, excerpt, content, cover_url, seo_title, seo_description, sort_order, published)
values (${quote(item.id)}, ${quote(item.title)}, ${quote(item.slug)}, ${quote(item.excerpt)}, ${quote(item.content)}, ${quote(item.cover_url)}, ${quote(item.seo_title)}, ${quote(item.seo_description)}, ${item.sort_order}, true)
on conflict (slug) do nothing;`,
  )
  .join("\n\n");

const projects = seedProjects
  .map(
    (item) =>
      `insert into public.projects (id, title, slug, excerpt, content, cover_url, location, year, seo_title, seo_description, sort_order, published, featured)
values (${quote(item.id)}, ${quote(item.title)}, ${quote(item.slug)}, ${quote(item.excerpt)}, ${quote(item.content)}, ${quote(item.cover_url)}, ${quote(item.location)}, ${quote(item.year)}, ${quote(item.seo_title)}, ${quote(item.seo_description)}, ${item.sort_order}, true, ${item.featured ? "true" : "false"})
on conflict (slug) do nothing;`,
  )
  .join("\n\n");

const references = seedReferences
  .map(
    (item) =>
      `insert into public.client_references (id, name, logo_url, note, sort_order, published)
values (${quote(item.id)}, ${quote(item.name)}, ${quote(item.logo_url)}, ${quote(item.note)}, ${item.sort_order}, true)
on conflict (id) do update set
  name = excluded.name,
  logo_url = excluded.logo_url,
  note = excluded.note,
  sort_order = excluded.sort_order,
  published = excluded.published;`,
  )
  .join("\n\n");

const dropSamples = `delete from public.client_references
where id = '00000000-0000-4000-8000-000000000206'
   or name in ('Kuzey', 'Limon', 'Ada', 'Martı', 'Sera', 'Poyraz');`;

const sql = `-- Hazır hizmet, COP31 ve referanslar. Panelden düzenlemek için SQL Editor'de bir kez çalıştırın.\n\n${services}\n\n${projects}\n\n${dropSamples}\n\n${references}\n`;
writeFileSync(new URL("../supabase/migrations/002_seed.sql", import.meta.url), sql);
console.log("wrote", sql.length);
