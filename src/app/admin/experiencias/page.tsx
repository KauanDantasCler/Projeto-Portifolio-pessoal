import Link from "next/link";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { getExperiences, deleteExperience } from "@/app/actions/experiences";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default async function ExperiencesPage() {
  const experiences = await getExperiences();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Experiências" />

      <main className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <p className="text-zinc-400 text-sm">{experiences.length} registro(s)</p>
          <Link
            href="/admin/experiencias/novo"
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> Nova Experiência
          </Link>
        </div>

        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl"
            >
              <div>
                <h3 className="font-bold">{exp.role}</h3>
                <p className="text-sm text-violet-400">{exp.company}</p>
                <p className="text-xs text-zinc-500 mt-1">
                  {format(exp.startDate, "MMM yyyy", { locale: ptBR })} —{" "}
                  {exp.endDate ? format(exp.endDate, "MMM yyyy", { locale: ptBR }) : "Atual"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/experiencias/${exp.id}/editar`}
                  className="p-2 text-zinc-400 hover:text-violet-400 transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await deleteExperience(exp.id);
                  }}
                >
                  <button type="submit" className="p-2 text-zinc-400 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          ))}

          {experiences.length === 0 && (
            <p className="text-center text-zinc-500 py-12">Nenhuma experiência cadastrada.</p>
          )}
        </div>
      </main>
    </div>
  );
}
