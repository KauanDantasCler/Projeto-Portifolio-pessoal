import Link from "next/link";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { getProjects, deleteProject, toggleProjectPublished } from "@/app/actions/projects";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Projetos" />

      <main className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <p className="text-zinc-400 text-sm">{projects.length} projeto(s) cadastrado(s)</p>
          <Link
            href="/admin/projetos/novo"
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> Novo Projeto
          </Link>
        </div>

        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold truncate">{project.title}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      project.published
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {project.published ? "Publicado" : "Rascunho"}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mt-1 truncate">{project.shortDesc}</p>
                <p className="text-xs text-zinc-500 mt-1 font-mono">/{project.slug}</p>
              </div>

              <div className="flex items-center gap-2">
                <form
                  action={async () => {
                    "use server";
                    await toggleProjectPublished(project.id, !project.published);
                  }}
                >
                  <button
                    type="submit"
                    className="p-2 text-zinc-400 hover:text-zinc-50 transition-colors"
                    title={project.published ? "Despublicar" : "Publicar"}
                  >
                    {project.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </form>
                <Link
                  href={`/admin/projetos/${project.id}/editar`}
                  className="p-2 text-zinc-400 hover:text-violet-400 transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await deleteProject(project.id);
                  }}
                >
                  <button
                    type="submit"
                    className="p-2 text-zinc-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          ))}

          {projects.length === 0 && (
            <p className="text-center text-zinc-500 py-12">Nenhum projeto cadastrado ainda.</p>
          )}
        </div>
      </main>
    </div>
  );
}
