import { ServiceForm } from "@/components/admin/service-form";
import { AdminBack } from "@/components/admin/ui";

export default function YeniHizmetPage() {
  return (
    <div className="grid gap-4">
      <AdminBack href="/admin/hizmetler" title="Yeni sayfa" />
      <ServiceForm images={[]} />
    </div>
  );
}
