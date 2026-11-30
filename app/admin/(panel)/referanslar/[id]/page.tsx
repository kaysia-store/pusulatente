import { notFound } from "next/navigation";
import { ReferenceForm } from "@/components/admin/reference-form";
import { AdminBack } from "@/components/admin/ui";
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
    <div className="grid gap-4">
      <AdminBack href="/admin/referanslar" title="Referans düzenle" />
      <ReferenceForm reference={reference} />
    </div>
  );
}
