import { notFound } from "next/navigation";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { ExperienceForm } from "@/features/admin/components/experience-form";
import { getExperience, updateExperience } from "@/app/actions/experiences";

interface EditExperiencePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditExperiencePage({ params }: EditExperiencePageProps) {
  const { id } = await params;
  const experience = await getExperience(id);

  if (!experience) notFound();

  const updateAction = updateExperience.bind(null, id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Editar Experiência" backHref="/admin/experiencias" />
      <main className="p-6 max-w-6xl mx-auto">
        <ExperienceForm
          action={updateAction}
          defaultValues={{
            company: experience.company,
            role: experience.role,
            startDate: experience.startDate,
            endDate: experience.endDate,
            description: experience.description,
            technologies: experience.technologies,
          }}
          submitLabel="Atualizar Experiência"
        />
      </main>
    </div>
  );
}
