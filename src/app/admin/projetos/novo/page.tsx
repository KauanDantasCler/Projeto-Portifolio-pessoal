import { AdminHeader } from "@/features/admin/components/admin-header";
import { ProjectForm } from "@/features/admin/components/project-form";
import { createProject } from "@/app/actions/projects";

export default function NewProjectPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Novo Projeto" backHref="/admin/projetos" />
      <main className="p-6 max-w-6xl mx-auto">
        <ProjectForm action={createProject} submitLabel="Salvar e Publicar" />
      </main>
    </div>
  );
}
