import { deleteSlide, saveSlide } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageField } from "@/components/admin/fields";
import { SlideAdder } from "@/components/admin/slide-adder";
import { Field, fieldClass, ToggleRow } from "@/components/admin/ui";
import { listSlides } from "@/lib/data";

export default async function GorsellerPage({
  searchParams,
}: {
  searchParams: Promise<{ hata?: string }>;
}) {
  const { hata } = await searchParams;
  const { items, error } = await listSlides(false);

  return (
    <div className="grid gap-5">
      <div>
        <h1 className="font-title text-3xl font-bold tracking-tight">Görseller</h1>
        <p className="mt-1 max-w-xl text-[15px] leading-6 text-[#3d4b5e]">
          Ana sayfadaki fotoğraf şeridi. Logo ve kapak Ayarlar’da.
        </p>
      </div>
      {(hata || error) && (
        <p className="text-sm text-red-800">{hata === "gorsel" ? "Önce bir fotoğraf seçin." : hata || error}</p>
      )}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        <SlideAdder sortOrder={items.length} />
        {items.map((slide) => (
          <details key={slide.id} className="rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-2">
            <summary className="cursor-pointer list-none">
              <img src={slide.image_url} alt="" className="aspect-square w-full rounded-xl object-cover" />
              <span className="mt-2 block truncate px-1 text-sm font-medium">{slide.title || "Görsel"}</span>
            </summary>
            <form action={saveSlide} className="mt-3 grid gap-3 border-t border-[#e5dfd4] pt-3">
              <input type="hidden" name="id" value={slide.id} />
              <ImageField name="image_url" label="Fotoğraf" defaultUrl={slide.image_url} />
              <Field label="Başlık">
                <input name="title" defaultValue={slide.title} className={fieldClass} />
              </Field>
              <Field label="Açıklama">
                <input name="alt" defaultValue={slide.alt} className={fieldClass} />
              </Field>
              <Field label="Sıra">
                <input name="sort_order" type="number" defaultValue={slide.sort_order} className={fieldClass} />
              </Field>
              <ToggleRow name="published" label="Yayında" defaultChecked={slide.published} />
              <button className="flex h-12 items-center justify-center rounded-2xl bg-[#142033] font-title text-sm font-semibold text-[#faf7f2]">
                Kaydet
              </button>
            </form>
            <div className="flex justify-center">
              <DeleteButton action={deleteSlide} id={slide.id} />
            </div>
          </details>
        ))}
      </div>
      {items.length === 0 && <p className="text-sm text-[#3d4b5e]">Henüz görsel yok.</p>}
    </div>
  );
}
