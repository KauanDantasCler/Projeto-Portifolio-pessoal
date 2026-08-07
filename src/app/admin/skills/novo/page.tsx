import { AdminHeader } from "@/features/admin/components/admin-header";
import { SkillForm } from "@/features/admin/components/skill-form";
import { createSkill } from "@/app/actions/skills";

export default function NewSkillPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Nova Skill" backHref="/admin/skills" />
      <main className="p-6 max-w-6xl mx-auto">
        <SkillForm action={createSkill} submitLabel="Salvar Skill" />
      </main>
    </div>
  );
}
