import { ProjectForm } from "@/components/admin/project-form";

export default function YeniIsPage() {
  return (
    <div>
      <h1 className="mb-8 font-serif text-4xl">Yeni iş</h1>
      <ProjectForm images={[]} />
    </div>
  );
}
