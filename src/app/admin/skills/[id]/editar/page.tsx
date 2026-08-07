import { notFound } from "next/navigation";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { SkillForm } from "@/features/admin/components/skill-form";
import { getSkill, updateSkill } from "@/app/actions/skills";

interface EditSkillPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditSkillPage({ params }: EditSkillPageProps) {
  const { id } = await params;
  const skill = await getSkill(id);

  if (!skill) notFound();

  const updateAction = updateSkill.bind(null, id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Editar Skill" backHref="/admin/skills" />
      <main className="p-6 max-w-6xl mx-auto">
        <SkillForm
          action={updateAction}
          defaultValues={{
            name: skill.name,
            category: skill.category,
            level: skill.level,
            iconName: skill.iconName,
          }}
          submitLabel="Atualizar Skill"
        />
      </main>
    </div>
  );
}
