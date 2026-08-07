import { portfolioService } from "@/server/services/portfolio.service";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export async function Experience() {
  const experiences = await portfolioService.getExperiences().catch(() => []);

  if (experiences.length === 0) {
    return <p className="rounded-2xl border border-dashed border-zinc-800 px-6 py-12 text-center text-zinc-400">Experiências em breve.</p>;
  }

  return (
    <div className="relative border-l border-zinc-800 ml-3 md:ml-6 space-y-12">
      {experiences.map((exp) => (
        <div key={exp.id} className="relative pl-8 md:pl-12">
          {/* Timeline Node */}
          <span className="absolute -left-2.5 top-1.5 h-5 w-5 rounded-full bg-zinc-950 border-2 border-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
            <h3 className="text-xl font-bold text-zinc-50">{exp.role}</h3>
            <span className="text-sm font-medium text-zinc-400 mt-1 md:mt-0">
              {format(exp.startDate, 'MMM yyyy', { locale: ptBR })} - {exp.endDate ? format(exp.endDate, 'MMM yyyy', { locale: ptBR }) : 'O momento'}
            </span>
          </div>
          
          <h4 className="text-lg font-medium text-violet-400 mb-4">{exp.company}</h4>
          
          <p className="text-zinc-400 mb-4 leading-relaxed whitespace-pre-line">
            {exp.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map(tech => (
              <span key={tech} className="px-2.5 py-1 text-xs font-medium bg-zinc-800/50 text-zinc-300 rounded-md">
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
