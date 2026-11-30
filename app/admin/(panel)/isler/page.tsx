import Link from "next/link";
import { AdminFab, StatusPill } from "@/components/admin/ui";
import { listProjects } from "@/lib/data";

export default async function IslerAdminPage() {
  const { items, error } = await listProjects(false);

  return (
    <div className="grid gap-5">
      <h1 className="font-title text-3xl font-bold tracking-tight">İşler</h1>
      {error && <p className="text-sm text-red-800">{error}</p>}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/admin/isler/${item.id}`}
              className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-3 hover:bg-[#ebe4d8]"
            >
              {item.cover_url ? (
                <img src={item.cover_url} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
              ) : (
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ebe4d8] text-center text-[10px] leading-tight text-[#3d4b5e]">
                  Fotoğraf eklenecek
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-title text-base font-semibold leading-snug">{item.title}</span>
                <span className="font-path block truncate text-xs text-[#3d4b5e]">
                  {[item.location, item.year].filter(Boolean).join(" · ") || `/isler/${item.slug}`}
                </span>
              </span>
              <StatusPill>{item.featured ? "Öne çıkan" : item.published ? "Yayında" : "Taslak"}</StatusPill>
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="text-sm text-[#3d4b5e]">Henüz iş yok.</li>}
      </ul>
      <AdminFab href="/admin/isler/yeni" label="Yeni iş" />
    </div>
  );
}
