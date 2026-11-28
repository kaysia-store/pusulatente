import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { getProjectById, listProjectImages } from "@/lib/data";

export default async function IsDuzenlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();
  const images = await listProjectImages(project.id);

  return (
    <div>
      <h1 className="mb-8 font-serif text-4xl">İşi düzenle</h1>
      <ProjectForm project={project} images={images} />
    </div>
  );
}
