import Link from "next/link";
import { deleteProject } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { listProjects } from "@/lib/data";

export default async function IslerAdminPage() {
  const { items, error } = await listProjects(false);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-4xl">İşler</h1>
        <Link href="/admin/isler/yeni" className="btn">
          Yeni iş
        </Link>
      </div>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
        Öne çıkan iş ana sayfada üstte durur. Veritabanı boşken COP31 metni sitede hazır görünür;
        panelden değiştirmek için supabase/migrations/002_seed.sql dosyasını çalıştırın.
      </p>
      {error && <p className="mt-4 text-sm text-red-800">{error}</p>}
      <ul className="mt-6 divide-y divide-line border border-line bg-paper">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <Link href={`/admin/isler/${item.id}`} className="font-medium">
                {item.title}
              </Link>
              <p className="truncate text-sm text-ink-soft">
                /isler/{item.slug} · {item.published ? "Yayında" : "Taslak"}
                {item.featured ? " · Ana sayfa" : ""}
              </p>
            </div>
            <DeleteButton action={deleteProject} id={item.id} />
          </li>
        ))}
        {items.length === 0 && (
          <li className="px-4 py-8 text-sm text-ink-soft">Henüz iş yok.</li>
        )}
      </ul>
    </div>
  );
}
