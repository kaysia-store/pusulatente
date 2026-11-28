import Link from "next/link";
import { deleteReference } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { listReferences } from "@/lib/data";

export default async function ReferanslarAdminPage() {
  const { items, error } = await listReferences(false);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-4xl">Referanslar</h1>
        <Link href="/admin/referanslar/yeni" className="btn">
          Yeni referans
        </Link>
      </div>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
        Yayınlanan logolar ana sayfanın altındaki şeritte kayar. İsimler şimdilik yazı işaretidir.
        Elinizdeki logo dosyasını kayda yüklerseniz şeritte o görünür. Not ziyaretçiye çıkmaz.
      </p>
      {error && <p className="mt-4 text-sm text-red-800">{error}</p>}
      <ul className="mt-6 divide-y divide-line border border-line bg-paper">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <Link href={`/admin/referanslar/${item.id}`} className="font-medium">
                {item.name}
              </Link>
              <p className="text-sm text-ink-soft">{item.published ? "Yayında" : "Taslak"}</p>
            </div>
            <DeleteButton action={deleteReference} id={item.id} />
          </li>
        ))}
        {items.length === 0 && (
          <li className="px-4 py-8 text-sm text-ink-soft">Henüz referans yok.</li>
        )}
      </ul>
    </div>
  );
}
