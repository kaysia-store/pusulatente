import Link from "next/link";
import { AdminFab, StatusPill } from "@/components/admin/ui";
import { ensureReferenceSeeds, listReferences } from "@/lib/data";

export default async function ReferanslarAdminPage() {
  await ensureReferenceSeeds();
  const { items, error } = await listReferences(false);

  return (
    <div className="grid gap-5">
      <div>
        <h1 className="font-title text-3xl font-bold tracking-tight">Referanslar</h1>
        <p className="mt-1 max-w-xl text-[15px] leading-6 text-[#3d4b5e]">
          Logolar ana sayfada kayar. Not ziyaretçiye çıkmaz.
        </p>
      </div>
      {error && <p className="text-sm text-red-800">{error}</p>}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/admin/referanslar/${item.id}`}
              className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-3 hover:bg-[#ebe4d8]"
            >
              {item.logo_url ? (
                <img src={item.logo_url} alt="" className="h-12 w-16 shrink-0 object-contain" />
              ) : (
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ebe4d8] font-title">
                  {item.name.slice(0, 1)}
                </span>
              )}
              <span className="min-w-0 flex-1 font-title text-base font-semibold">{item.name}</span>
              <StatusPill>{item.published ? "Yayında" : "Taslak"}</StatusPill>
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="text-sm text-[#3d4b5e]">Henüz referans yok.</li>}
      </ul>
      <AdminFab href="/admin/referanslar/yeni" label="Yeni referans" />
    </div>
  );
}
