import { notFound } from "next/navigation";
import { ReferenceForm } from "@/components/admin/reference-form";
import { getReferenceById } from "@/lib/data";

export default async function ReferansDuzenlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reference = await getReferenceById(id);
  if (!reference) notFound();

  return (
    <div>
      <h1 className="mb-8 font-serif text-4xl">Referansı düzenle</h1>
      <ReferenceForm reference={reference} />
    </div>
  );
}
