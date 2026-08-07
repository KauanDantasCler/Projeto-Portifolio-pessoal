import { notFound } from "next/navigation";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { ProjectForm } from "@/features/admin/components/project-form";
import { getProject, updateProject } from "@/app/actions/projects";

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) notFound();

  const updateAction = updateProject.bind(null, id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Editar Projeto" backHref="/admin/projetos" />
      <main className="p-6 max-w-6xl mx-auto">
        <ProjectForm
          action={updateAction}
          defaultValues={{
            title: project.title,
            slug: project.slug,
            shortDesc: project.shortDesc,
            contentMdx: project.contentMdx,
            tags: project.tags,
            githubUrl: project.githubUrl,
            liveUrl: project.liveUrl,
            coverImage: project.coverImage,
            displayOrder: project.displayOrder,
            published: project.published,
          }}
          submitLabel="Atualizar Projeto"
        />
      </main>
    </div>
  );
}
