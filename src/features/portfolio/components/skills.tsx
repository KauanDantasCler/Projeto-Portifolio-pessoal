import { portfolioService } from "@/server/services/portfolio.service";

export async function Skills() {
  const skills = await portfolioService.getSkills().catch(() => []);
  if (!skills.length) return <p className="text-center text-zinc-500">Competências em breve.</p>;
  return <div className="flex flex-wrap justify-center gap-3">{skills.map((skill) => <span key={skill.id} className="rounded-full border border-white/15 bg-white/3 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-white/35 hover:bg-white/7 hover:text-white">{skill.name}</span>)}</div>;
}
