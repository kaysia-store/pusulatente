"use client";

import { useActionState, useState } from "react";
import { saveProject } from "@/app/admin/actions";
import { GalleryField, ImageField } from "@/components/admin/fields";
import { slugify } from "@/lib/slug";
import type { ActionState, GalleryImage, Project } from "@/lib/types";

const initial: ActionState = { error: "" };

export function ProjectForm({
  project,
  images,
}: {
  project?: Project;
  images: GalleryImage[];
}) {
  const [state, action, pending] = useActionState(saveProject, initial);
  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(project));

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      {project && <input type="hidden" name="id" value={project.id} />}
      <div className="grid gap-4">
        <label className="label">
          Başlık
          <input
            name="title"
            required
            value={title}
            className="field"
            onChange={(event) => {
              const value = event.target.value;
              setTitle(value);
              if (!slugEdited) setSlug(slugify(value));
            }}
          />
        </label>
        <label className="label">
          Sayfa adresi
          <input
            name="slug"
            required
            value={slug}
            className="field"
            onChange={(event) => {
              setSlugEdited(true);
              setSlug(slugify(event.target.value));
            }}
          />
        </label>
        <p className="text-sm text-ink-soft">/isler/{slug || "adres"}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            Yer
            <input name="location" defaultValue={project?.location} className="field" />
          </label>
          <label className="label">
            Yıl
            <input name="year" defaultValue={project?.year} className="field" />
          </label>
        </div>
        <label className="label">
          Kısa açıklama
          <textarea name="excerpt" rows={3} defaultValue={project?.excerpt} className="field" />
        </label>
        <label className="label">
          Metin
          <textarea name="content" rows={12} defaultValue={project?.content} className="field" />
        </label>
        <label className="label">
          SEO başlığı
          <input name="seo_title" defaultValue={project?.seo_title} className="field" />
        </label>
        <label className="label">
          SEO açıklaması
          <textarea
            name="seo_description"
            rows={3}
            defaultValue={project?.seo_description}
            className="field"
          />
        </label>
        <GalleryField initial={images} />
      </div>
      <aside className="grid h-fit gap-4 border border-line bg-paper p-4">
        <ImageField name="cover_url" label="Kapak" defaultUrl={project?.cover_url} />
        <label className="label">
          Sıra
          <input
            name="sort_order"
            type="number"
            defaultValue={project?.sort_order ?? 0}
            className="field"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked={project?.published} />
          Yayında
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="featured" defaultChecked={project?.featured} />
          Ana sayfada göster
        </label>
        {state.error && <p className="text-sm text-red-800">{state.error}</p>}
        {state.ok && <p className="text-sm text-brass">{state.ok}</p>}
        <button className="btn" disabled={pending}>
          {pending ? "Kaydediliyor…" : "Kaydet"}
        </button>
      </aside>
    </form>
  );
}
