"use client";

import { useActionState, useState } from "react";
import { deleteProject, saveProject } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { GalleryField, ImageField } from "@/components/admin/fields";
import { Field, fieldClass, FormCard, SaveBar, ToggleRow } from "@/components/admin/ui";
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
    <div className="grid gap-4">
      <form id="project-form" action={action} className="grid gap-4 lg:grid-cols-2">
        {project && <input type="hidden" name="id" value={project.id} />}
        <FormCard title="Kapak fotoğrafı">
          <ImageField name="cover_url" label="Kapak" defaultUrl={project?.cover_url} wide />
        </FormCard>
        <FormCard title="İş">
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
          <p className="font-path text-xs text-[#3d4b5e]">/isler/{slug || "adres"}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Yer">
              <input name="location" defaultValue={project?.location} className={fieldClass} />
            </Field>
            <Field label="Yıl">
              <input name="year" defaultValue={project?.year} className={fieldClass} />
            </Field>
          </div>
          <Field label="Sıra">
            <input name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} className={fieldClass} />
          </Field>
        </FormCard>
        <FormCard title="Metin">
          <Field label="Kısa açıklama">
            <textarea name="excerpt" rows={3} defaultValue={project?.excerpt} className={fieldClass} />
          </Field>
          <Field label="Metin">
            <textarea name="content" rows={10} defaultValue={project?.content} className={fieldClass} />
          </Field>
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
              <input name="seo_title" defaultValue={project?.seo_title} className={fieldClass} />
            </Field>
            <Field label="SEO açıklaması">
              <textarea name="seo_description" rows={3} defaultValue={project?.seo_description} className={fieldClass} />
            </Field>
          </div>
        </details>
        <div className="grid gap-3 lg:col-span-2">
          <ToggleRow name="published" label="Yayında" defaultChecked={project?.published} />
          <ToggleRow name="featured" label="Ana sayfada öne çıkar" defaultChecked={project?.featured} />
        </div>
      </form>
      <SaveBar pending={pending} error={state.error} ok={state.ok} form="project-form" />
      {project && (
        <div className="flex justify-center">
          <DeleteButton action={deleteProject} id={project.id} />
        </div>
      )}
    </div>
  );
}
