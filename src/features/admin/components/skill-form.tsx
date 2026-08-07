"use client";

import { useState } from "react";

const CATEGORIES = ["Frontend", "Backend", "DevOps", "Banco de Dados", "Outros"];
const ICONS = ["Layout", "Code2", "Server", "Database", "Terminal", "Wrench"];

interface SkillFormProps {
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  defaultValues?: {
    name?: string;
    category?: string;
    level?: number | null;
    iconName?: string | null;
  };
  submitLabel?: string;
}

export function SkillForm({ action, defaultValues, submitLabel = "Salvar" }: SkillFormProps) {
  const [error, setError] = useState<string | null>(null);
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
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Nome</label>
        <input
          name="name"
          required
          defaultValue={defaultValues?.name}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Categoria</label>
        <select
          name="category"
          required
          defaultValue={defaultValues?.category || "Frontend"}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Nível (1-5)</label>
          <input
            name="level"
            type="number"
            min={1}
            max={5}
            defaultValue={defaultValues?.level ?? ""}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Ícone</label>
          <select
            name="iconName"
            defaultValue={defaultValues?.iconName || "Wrench"}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {ICONS.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </select>
        </div>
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
