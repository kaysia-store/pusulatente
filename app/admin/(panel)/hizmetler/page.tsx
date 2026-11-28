import Link from "next/link";
import { deleteService } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { listServices } from "@/lib/data";

export default async function HizmetlerAdminPage() {
  const { items, error } = await listServices(false);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-4xl">Hizmetler</h1>
        <Link href="/admin/hizmetler/yeni" className="btn">
          Yeni sayfa
        </Link>
      </div>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
        Her kayıt sitede /hizmetler/adres şeklinde ayrı bir sayfa açar. Taslaklar ziyaretçiye
        görünmez. Veritabanı boşken sitede hazır metinler durur; onları buradan değiştirmek için
        supabase/migrations/002_seed.sql dosyasını çalıştırın.
      </p>
      {error && <p className="mt-4 text-sm text-red-800">{error}</p>}
      <ul className="mt-6 divide-y divide-line border border-line bg-paper">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <Link href={`/admin/hizmetler/${item.id}`} className="font-medium">
                {item.title}
              </Link>
              <p className="truncate text-sm text-ink-soft">
                /hizmetler/{item.slug} · {item.published ? "Yayında" : "Taslak"}
              </p>
            </div>
            <DeleteButton action={deleteService} id={item.id} />
          </li>
        ))}
        {items.length === 0 && (
          <li className="px-4 py-8 text-sm text-ink-soft">Henüz hizmet sayfası yok.</li>
        )}
      </ul>
    </div>
  );
}
