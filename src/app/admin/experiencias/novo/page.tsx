import { AdminHeader } from "@/features/admin/components/admin-header";
import { ExperienceForm } from "@/features/admin/components/experience-form";
import { createExperience } from "@/app/actions/experiences";

export default function NewExperiencePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Nova Experiência" backHref="/admin/experiencias" />
      <main className="p-6 max-w-6xl mx-auto">
        <ExperienceForm action={createExperience} submitLabel="Salvar Experiência" />
      </main>
    </div>
  );
}
