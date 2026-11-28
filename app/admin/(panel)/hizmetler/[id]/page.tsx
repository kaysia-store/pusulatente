import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/service-form";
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
    <div>
      <h1 className="mb-8 font-serif text-4xl">Hizmeti düzenle</h1>
      <ServiceForm service={service} images={images} />
    </div>
  );
}
