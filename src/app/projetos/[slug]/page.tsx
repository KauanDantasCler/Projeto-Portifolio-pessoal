import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Code2, ArrowLeft } from "lucide-react";
import { portfolioService } from "@/server/services/portfolio.service";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const projects = await portfolioService.getPublishedProjectSlugs();
    return projects.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await portfolioService.getPublishedProjectBySlug(slug).catch(() => null);

  if (!project) return { title: "Projeto não encontrado" };

  return {
    title: project.title,
    description: project.shortDesc,
    openGraph: project.coverImage ? { images: [{ url: project.coverImage }] } : undefined,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  let project;
  try {
    project = await portfolioService.getPublishedProjectBySlug(slug);
  } catch {
    notFound();
  }

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-50 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar aos projetos
        </Link>

        {project.coverImage && (
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mb-8 border border-zinc-800">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <p className="text-xl text-zinc-400 mb-6">{project.shortDesc}</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-12">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm hover:border-violet-500/50 transition-colors"
            >
              <Code2 className="w-4 h-4" /> Ver Código
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-linear-to-r from-zinc-100 to-white px-4 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
        </div>

        <article className="prose prose-invert prose-zinc max-w-none">
          <div className="whitespace-pre-wrap text-zinc-300 leading-relaxed">
            {project.contentMdx}
          </div>
        </article>
      </div>
    </main>
  );
}
