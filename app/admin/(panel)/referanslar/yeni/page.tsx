import { ReferenceForm } from "@/components/admin/reference-form";
import { AdminBack } from "@/components/admin/ui";

export default function YeniReferansPage() {
  return (
    <div className="grid gap-4">
      <AdminBack href="/admin/referanslar" title="Yeni referans" />
      <ReferenceForm />
    </div>
  );
}
