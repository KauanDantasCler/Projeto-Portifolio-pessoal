"use client";

import { useState } from "react";
import { slugify } from "@/server/validation/project";

interface ProjectFormProps {
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  defaultValues?: {
    title?: string;
    slug?: string;
    shortDesc?: string;
    contentMdx?: string;
    tags?: string[];
    githubUrl?: string | null;
    liveUrl?: string | null;
    coverImage?: string | null;
    displayOrder?: number;
    published?: boolean;
  };
  submitLabel?: string;
}

export function ProjectForm({ action, defaultValues, submitLabel = "Salvar" }: ProjectFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [slug, setSlug] = useState(defaultValues?.slug || "");
  const [pending, setPending] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!defaultValues?.slug) {
      setSlug(slugify(e.target.value));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = await action(formData);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Título</label>
          <input
            name="title"
            required
            defaultValue={defaultValues?.title}
            onChange={handleTitleChange}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Slug</label>
          <input
            name="slug"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500 font-mono text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Descrição Curta</label>
        <input
          name="shortDesc"
          required
          defaultValue={defaultValues?.shortDesc}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Conteúdo (Markdown)</label>
        <textarea
          name="contentMdx"
          required
          rows={8}
          defaultValue={defaultValues?.contentMdx}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500 font-mono text-sm resize-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">Tags (separadas por vírgula)</label>
        <input
          name="tags"
          required
          defaultValue={defaultValues?.tags?.join(", ")}
          placeholder="Next.js, TypeScript, Tailwind"
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">GitHub URL</label>
          <input
            name="githubUrl"
            type="url"
            defaultValue={defaultValues?.githubUrl || ""}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Live Demo URL</label>
          <input
            name="liveUrl"
            type="url"
            defaultValue={defaultValues?.liveUrl || ""}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300">URL da Imagem de Capa</label>
        <input
          name="coverImage"
          type="url"
          defaultValue={defaultValues?.coverImage || ""}
          placeholder="https://..."
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Ordem de Exibição</label>
          <input
            name="displayOrder"
            type="number"
            min={0}
            defaultValue={defaultValues?.displayOrder ?? 0}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            name="published"
            type="checkbox"
            defaultChecked={defaultValues?.published}
            className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-violet-600 focus:ring-violet-500"
          />
          <span className="text-sm font-medium text-zinc-300">Publicar imediatamente</span>
        </label>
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
