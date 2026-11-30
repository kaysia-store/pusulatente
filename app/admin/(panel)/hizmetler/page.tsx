import { AdminFab } from "@/components/admin/ui";
import { ServiceCards } from "@/components/admin/service-cards";
import { listServices } from "@/lib/data";

export default async function HizmetlerAdminPage() {
  const { items, error } = await listServices(false);

  return (
    <div className="grid gap-5">
      <h1 className="font-title text-3xl font-bold tracking-tight">Hizmetler</h1>
      {error && <p className="text-sm text-red-800">{error}</p>}
      <ServiceCards items={items} />
      <AdminFab href="/admin/hizmetler/yeni" label="Yeni sayfa" />
    </div>
  );
}
