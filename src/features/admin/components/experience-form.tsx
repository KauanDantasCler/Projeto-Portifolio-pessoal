"use client";

import { useState } from "react";

interface ExperienceFormProps {
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  defaultValues?: {
    company?: string;
    role?: string;
    startDate?: Date;
    endDate?: Date | null;
    description?: string;
    technologies?: string[];
  };
  submitLabel?: string;
}

function formatDate(date?: Date | null) {
  if (!date) return "";
  return date.toISOString().split("T")[0];
}

export function ExperienceForm({ action, defaultValues, submitLabel = "Salvar" }: ExperienceFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isCurrent, setIsCurrent] = useState(!defaultValues?.endDate);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setError(null);
    const result = await action(new FormData(e.currentTarget));
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Empresa</label>
          <input
            name="company"
            required
            defaultValue={defaultValues?.company}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Cargo</label>
          <input
            name="role"
            required
            defaultValue={defaultValues?.role}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Data de Início</label>
          <input
            name="startDate"
            type="date"
            required
            defaultValue={formatDate(defaultValues?.startDate)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Data de Término</label>
          <input
            name="endDate"
            type="date"
            disabled={isCurrent}
            defaultValue={formatDate(defaultValues?.endDate)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50"
          />
        </div>
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          name="isCurrent"
          type="checkbox"
          checked={isCurrent}
          onChange={(e) => setIsCurrent(e.target.checked)}
          className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-violet-600 focus:ring-violet-500"
        />
        <span className="text-sm font-medium text-zinc-300">Trabalho atual</span>
      </label>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Descrição</label>
        <textarea
          name="description"
          required
          rows={5}
          defaultValue={defaultValues?.description}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Tecnologias (separadas por vírgula)</label>
        <input
          name="technologies"
          required
          defaultValue={defaultValues?.technologies?.join(", ")}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
      >
        {pending ? "Salvando..." : submitLabel}
      </button>
    </form>
  );
}
