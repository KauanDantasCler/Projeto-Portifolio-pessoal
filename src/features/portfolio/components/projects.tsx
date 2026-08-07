import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { portfolioService } from "@/server/services/portfolio.service";

export async function Projects() {
  const projects = await portfolioService.getPublishedProjects().catch(() => []);
  if (!projects.length) return <p className="border border-dashed border-white/15 px-6 py-12 text-center text-zinc-500">Projetos em breve.</p>;

  return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => (
    <article key={project.id} className="group overflow-hidden rounded-[28px] border border-white/15 bg-[#0d0d0e] transition hover:-translate-y-1 hover:border-white/30">
      <div className="relative flex h-56 items-center justify-center overflow-hidden border-b border-white/10 bg-[#f5f5f5]">
        {project.coverImage ? <Image src={project.coverImage} alt={project.title} fill className="object-cover transition duration-500 group-hover:scale-105" /> : <div className="relative text-center"><Code2 className="mx-auto h-10 w-10 text-black/60" /><p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-black/60">Projeto full stack</p></div>}
      </div>
      <div className="p-6"><div className="flex items-start justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[0.26em] text-zinc-500">{project.tags.slice(0, 2).join(" · ")}</p><Link href={`/projetos/${project.slug}`}><h3 className="mt-3 text-2xl font-semibold text-white transition group-hover:text-zinc-300">{project.title}</h3></Link></div><ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-zinc-500 transition group-hover:text-white" /></div><p className="mt-5 line-clamp-3 leading-7 text-zinc-400">{project.shortDesc}</p><p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.26em] text-zinc-500">Tecnologias</p><div className="mt-3 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-lg border border-white/15 bg-white/4 px-3 py-2 text-xs font-medium text-zinc-300">{tag}</span>)}</div><div className="mt-7 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm text-zinc-400"><Link href={`/projetos/${project.slug}`} className="transition hover:text-white">Detalhes</Link>{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white"><Code2 className="h-4 w-4" /> GitHub</a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white"><ExternalLink className="h-4 w-4" /> Demo</a>}</div></div>
    </article>
  ))}</div>;
}
