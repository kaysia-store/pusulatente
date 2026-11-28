import { deleteSlide, saveSlide } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageField } from "@/components/admin/fields";
import { listSlides } from "@/lib/data";

export default async function GorsellerPage({
  searchParams,
}: {
  searchParams: Promise<{ hata?: string }>;
}) {
  const { hata } = await searchParams;
  const { items, error } = await listSlides(false);

  return (
    <div>
      <h1 className="font-serif text-4xl">Görseller</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
        Ana sayfadaki uygulama şeridi. Kapak ve logo ayarlar sayfasından yüklenir.
      </p>
      {(hata || error) && <p className="mt-4 text-sm text-red-800">{hata || error}</p>}

      <form action={saveSlide} className="mt-8 grid gap-4 border border-line bg-paper p-4">
        <h2 className="font-serif text-2xl">Yeni görsel</h2>
        <ImageField name="image_url" label="Görsel" />
        <label className="label">
          Başlık
          <input name="title" className="field" />
        </label>
        <label className="label">
          Açıklama
          <input name="alt" className="field" />
        </label>
        <label className="label">
          Sıra
          <input name="sort_order" type="number" defaultValue={items.length} className="field" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked />
          Yayında
        </label>
        <button className="btn w-fit">Ekle</button>
      </form>

      <div className="mt-8 grid gap-4">
        {items.map((slide) => (
          <div key={slide.id} className="grid gap-4 border border-line bg-paper p-4">
            <form action={saveSlide} className="grid gap-4">
              <input type="hidden" name="id" value={slide.id} />
              <ImageField name="image_url" label="Görsel" defaultUrl={slide.image_url} />
              <label className="label">
                Başlık
                <input name="title" defaultValue={slide.title} className="field" />
              </label>
              <label className="label">
                Açıklama
                <input name="alt" defaultValue={slide.alt} className="field" />
              </label>
              <label className="label">
                Sıra
                <input name="sort_order" type="number" defaultValue={slide.sort_order} className="field" />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="published" defaultChecked={slide.published} />
                Yayında
              </label>
              <button className="btn w-fit">Kaydet</button>
            </form>
            <DeleteButton action={deleteSlide} id={slide.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
