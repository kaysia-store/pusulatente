import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { AdminBack } from "@/components/admin/ui";
import { getProjectById, listProjectImages } from "@/lib/data";

export default async function IsDuzenlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();
  const images = await listProjectImages(project.id);

  return (
    <div className="grid gap-4">
      <AdminBack href="/admin/isler" title="İş düzenle" />
      <ProjectForm project={project} images={images} />
    </div>
  );
}
