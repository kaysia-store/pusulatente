"use client";

import { useActionState, useState } from "react";
import { saveService } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { GalleryField, ImageField } from "@/components/admin/fields";
import { Field, fieldClass, FormCard, SaveBar, ToggleRow } from "@/components/admin/ui";
import { deleteService } from "@/app/admin/actions";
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
    <div className="grid gap-4">
      <form id="service-form" action={action} className="grid gap-4 lg:grid-cols-2">
        {service && <input type="hidden" name="id" value={service.id} />}
        <FormCard title="Kapak fotoğrafı" >
          <ImageField name="cover_url" label="Kapak" defaultUrl={service?.cover_url} wide />
        </FormCard>
        <FormCard title="Başlık">
          <Field label="Başlık">
            <input
              name="title"
              required
              value={title}
              className={fieldClass}
              onChange={(event) => {
                const value = event.target.value;
                setTitle(value);
                if (!slugEdited) setSlug(slugify(value));
              }}
            />
          </Field>
          <Field label="Sayfa adresi">
            <input
              name="slug"
              required
              value={slug}
              className={`${fieldClass} font-path text-sm`}
              onChange={(event) => {
                setSlugEdited(true);
                setSlug(slugify(event.target.value));
              }}
            />
          </Field>
          <p className="font-path text-xs text-[#3d4b5e]">/hizmetler/{slug || "adres"}</p>
          <Field label="Sıra">
            <input name="sort_order" type="number" defaultValue={service?.sort_order ?? 0} className={fieldClass} />
          </Field>
        </FormCard>
        <FormCard title="Metin">
          <Field label="Kısa açıklama">
            <textarea name="excerpt" rows={3} defaultValue={service?.excerpt} className={fieldClass} />
          </Field>
          <Field label="Metin">
            <textarea name="content" rows={10} defaultValue={service?.content} className={fieldClass} />
          </Field>
          <p className="text-[13px] leading-5 text-[#3d4b5e]">
            Boş satır yeni paragraf açar. ## alt başlık, - madde olur.
          </p>
        </FormCard>
        <FormCard title="Galeri">
          <GalleryField initial={images} />
        </FormCard>
        <details className="rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-4 lg:col-span-2">
          <summary className="cursor-pointer list-none font-title text-base font-semibold">
            Google’da görünen
          </summary>
          <div className="mt-3 grid gap-3 border-t border-[#e5dfd4] pt-3 md:grid-cols-2">
            <Field label="SEO başlığı">
              <input name="seo_title" defaultValue={service?.seo_title} className={fieldClass} />
            </Field>
            <Field label="SEO açıklaması">
              <textarea name="seo_description" rows={3} defaultValue={service?.seo_description} className={fieldClass} />
            </Field>
          </div>
        </details>
        <div className="lg:col-span-2">
          <ToggleRow name="published" label="Yayında" defaultChecked={service?.published} />
        </div>
      </form>
      <SaveBar pending={pending} error={state.error} ok={state.ok} form="service-form" />
      {service && (
        <div className="flex justify-center">
          <DeleteButton action={deleteService} id={service.id} />
        </div>
      )}
    </div>
  );
}
