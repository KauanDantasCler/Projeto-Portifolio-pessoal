import Link from "next/link";
import { AdminHeader } from "@/features/admin/components/admin-header";
import { getDashboardStats, getRecentMessages } from "@/app/actions/dashboard";
import { FolderGit2, Briefcase, Code2, Eye, Mail, FileText } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default async function DashboardPage() {
  const [stats, messages] = await Promise.all([getDashboardStats(), getRecentMessages()]);

  const cards = [
    {
      href: "/admin/projetos",
      icon: FolderGit2,
      title: "Projetos",
      description: `${stats.publishedCount} publicados · ${stats.draftCount} rascunhos`,
      cta: "Gerenciar Projetos →",
    },
    {
      href: "/admin/experiencias",
      icon: Briefcase,
      title: "Experiências",
      description: `${stats.experienceCount} registros na timeline`,
      cta: "Gerenciar Experiências →",
    },
    {
      href: "/admin/skills",
      icon: Code2,
      title: "Skills",
      description: `${stats.skillCount} habilidades cadastradas`,
      cta: "Gerenciar Skills →",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <AdminHeader title="Painel de Controle" showBack={false} />

      <main className="p-6 max-w-6xl mx-auto space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 text-zinc-400 mb-2">
              <Eye className="w-4 h-4" />
              <span className="text-sm">Visualizações</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalViews}</p>
          </div>
          <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 text-zinc-400 mb-2">
              <Mail className="w-4 h-4" />
              <span className="text-sm">Mensagens</span>
            </div>
            <p className="text-3xl font-bold">{stats.messageCount}</p>
          </div>
          <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 text-zinc-400 mb-2">
              <FileText className="w-4 h-4" />
              <span className="text-sm">Total de Projetos</span>
            </div>
            <p className="text-3xl font-bold">{stats.projectCount}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 hover:border-violet-500/50 transition-colors group"
            >
              <card.icon className="w-8 h-8 text-violet-400 mb-4" />
              <h2 className="text-lg font-bold mb-2">{card.title}</h2>
              <p className="text-zinc-400 text-sm mb-4">{card.description}</p>
              <span className="text-sm font-medium text-violet-400 group-hover:text-violet-300">
                {card.cta}
              </span>
            </Link>
          ))}
        </div>

        {messages.length > 0 && (
          <section className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
            <h2 className="text-lg font-bold mb-4">Mensagens Recentes</h2>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="border-b border-zinc-800 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{msg.name}</p>
                      <p className="text-sm text-zinc-400">{msg.email}</p>
                    </div>
                    <span className="text-xs text-zinc-500 whitespace-nowrap">
                      {format(msg.createdAt, "dd MMM yyyy", { locale: ptBR })}
                    </span>
                  </div>
                  <p className="text-sm text-violet-400 mt-1">{msg.subject}</p>
                  <p className="text-sm text-zinc-400 mt-2 line-clamp-2">{msg.message}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
