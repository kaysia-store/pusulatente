"use client";

import { useActionState, useState } from "react";
import { saveService } from "@/app/admin/actions";
import { GalleryField, ImageField } from "@/components/admin/fields";
import { slugify } from "@/lib/slug";
import type { ActionState, GalleryImage, Service } from "@/lib/types";

const initial: ActionState = { error: "" };

export function ServiceForm({
  service,
  images,
}: {
  service?: Service;
  images: GalleryImage[];
}) {
  const [state, action, pending] = useActionState(saveService, initial);
  const [title, setTitle] = useState(service?.title ?? "");
  const [slug, setSlug] = useState(service?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(service));

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      {service && <input type="hidden" name="id" value={service.id} />}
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
        <p className="text-sm text-ink-soft">/hizmetler/{slug || "adres"}</p>
        <label className="label">
          Kısa açıklama
          <textarea name="excerpt" rows={3} defaultValue={service?.excerpt} className="field" />
        </label>
        <label className="label">
          Metin
          <textarea name="content" rows={14} defaultValue={service?.content} className="field" />
        </label>
        <p className="text-sm leading-6 text-ink-soft">
          Paragraflar arasına boş satır bırakın. Alt başlık için satırı ## ile, madde için - ile
          başlatın.
        </p>
        <label className="label">
          SEO başlığı
          <input name="seo_title" defaultValue={service?.seo_title} className="field" />
        </label>
        <label className="label">
          SEO açıklaması
          <textarea
            name="seo_description"
            rows={3}
            defaultValue={service?.seo_description}
            className="field"
          />
        </label>
        <GalleryField initial={images} />
      </div>
      <aside className="grid h-fit gap-4 border border-line bg-paper p-4">
        <ImageField name="cover_url" label="Kapak" defaultUrl={service?.cover_url} />
        <label className="label">
          Sıra
          <input
            name="sort_order"
            type="number"
            defaultValue={service?.sort_order ?? 0}
            className="field"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked={service?.published} />
          Yayında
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
