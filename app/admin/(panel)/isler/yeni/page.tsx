import { ProjectForm } from "@/components/admin/project-form";
import { AdminBack } from "@/components/admin/ui";

export default function YeniIsPage() {
  return (
    <div className="grid gap-4">
      <AdminBack href="/admin/isler" title="Yeni iş" />
      <ProjectForm images={[]} />
    </div>
  );
}
