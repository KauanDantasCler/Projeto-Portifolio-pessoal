import { useState } from "react";
import { createEducation } from "@/app/actions/education";

export function EducationForm() {
  const [error, setError] = useState<string | null>(null);

  async function action(formData: FormData) {
    const res = await createEducation(formData);
    if (res?.error) setError(res.error);
  }

  return (
    <form action={action} className="space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <input name="institution" placeholder="Instituição" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2" />
      <input name="degree" placeholder="Grau (ex: Bacharelado)" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2" />
      <input name="field" placeholder="Área de estudo" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2" />
      <input name="startDate" type="date" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2" />
      <input name="endDate" type="date" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2" />
      <button type="submit" className="w-full bg-violet-600 text-white rounded-lg py-2">Salvar</button>
    </form>
  );
}
