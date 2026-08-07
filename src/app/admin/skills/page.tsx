import Link from "next/link";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { getSkills, deleteSkill } from "@/app/actions/skills";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Skills" />

      <main className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <p className="text-zinc-400 text-sm">{skills.length} skill(s) cadastrada(s)</p>
          <Link
            href="/admin/skills/novo"
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> Nova Skill
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl"
            >
              <div>
                <h3 className="font-bold">{skill.name}</h3>
                <p className="text-sm text-zinc-400">{skill.category}</p>
                {skill.level && (
                  <p className="text-xs text-violet-400 mt-1">Nível {skill.level}/5</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/skills/${skill.id}/editar`}
                  className="p-2 text-zinc-400 hover:text-violet-400 transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await deleteSkill(skill.id);
                  }}
                >
                  <button type="submit" className="p-2 text-zinc-400 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>

        {skills.length === 0 && (
          <p className="text-center text-zinc-500 py-12">Nenhuma skill cadastrada.</p>
        )}
      </main>
    </div>
  );
}
