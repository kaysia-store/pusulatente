"use client";

import { useState } from "react";
import { saveSlide } from "@/app/admin/actions";
import { ImageField } from "@/components/admin/fields";
import { Field, fieldClass, ToggleRow } from "@/components/admin/ui";

export function SlideAdder({ sortOrder }: { sortOrder: number }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-[#d6cec1] bg-[#faf7f2] text-sm text-[#3d4b5e] hover:border-[#8a5a32] hover:text-[#8a5a32]"
      >
        Fotoğraf ekle
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#142033]/30 p-0 lg:items-center lg:p-6">
          <form
            action={saveSlide}
            className="grid max-h-[90vh] w-full max-w-lg gap-3 overflow-y-auto rounded-t-3xl bg-[#faf7f2] p-4 lg:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-title text-xl font-semibold">Fotoğraf ekle</h2>
              <button type="button" onClick={() => setOpen(false)} className="h-9 rounded-full bg-[#ebe4d8] px-3 text-sm">
                Kapat
              </button>
            </div>
            <ImageField name="image_url" label="Fotoğraf" wide />
            <Field label="Başlık">
              <input name="title" className={fieldClass} placeholder="Örn. Lara kafe tentesi" />
            </Field>
            <Field label="Açıklama">
              <textarea name="alt" rows={2} className={fieldClass} placeholder="Kısa not" />
            </Field>
            <input type="hidden" name="sort_order" value={sortOrder} />
            <ToggleRow name="published" label="Yayında" defaultChecked />
            <button className="flex h-14 items-center justify-center rounded-2xl bg-[#142033] font-title text-[15px] font-semibold text-[#faf7f2]">
              Ekle
            </button>
          </form>
        </div>
      )}
    </>
  );
}
