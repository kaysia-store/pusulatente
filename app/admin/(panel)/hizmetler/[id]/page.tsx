import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/service-form";
import { AdminBack } from "@/components/admin/ui";
import { getServiceById, listServiceImages } from "@/lib/data";

export default async function HizmetDuzenlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) notFound();
  const images = await listServiceImages(service.id);

  return (
    <div className="grid gap-4">
      <AdminBack href="/admin/hizmetler" title="Hizmet düzenle" />
      <ServiceForm service={service} images={images} />
    </div>
  );
}
