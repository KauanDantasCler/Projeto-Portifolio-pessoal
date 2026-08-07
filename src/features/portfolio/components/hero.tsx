"use client";

import { motion } from "framer-motion";
import { Code2, ExternalLink, Mail, ArrowRight, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden px-6 pt-32 pb-16 lg:py-32">
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.055), transparent 25%)" }} />

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/3 px-5 py-2 text-xs uppercase tracking-[0.28em] text-zinc-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Disponível para estágio em TI
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="space-y-6">
            <p className="font-mono text-sm text-zinc-400">Olá, eu sou Kauan Dantas.</p>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">Desenvolvedor full stack em formação.</h1>
            <p className="max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">Estudante de ADS na UNIFACISA. Transformo requisitos em aplicações web bem estruturadas, do front-end ao banco de dados.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5">Ver projetos <ArrowRight className="h-4 w-4" /></a>
            <a href="mailto:kauandantas789@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/3 px-6 py-4 text-sm text-zinc-100 transition hover:border-white/40"><Mail className="h-4 w-4" /> Contato</a>
            <a href="https://github.com/KauanDantasCler" target="_blank" rel="noreferrer" aria-label="GitHub de Kauan Dantas" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/3 text-zinc-200 transition hover:border-white/40 hover:text-white"><Code2 className="h-5 w-5" /></a>
            <a href="https://linkedin.com/in/kauan-dantas-b1253a3a6" target="_blank" rel="noreferrer" aria-label="LinkedIn de Kauan Dantas" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/3 text-zinc-200 transition hover:border-white/40 hover:text-white"><ExternalLink className="h-5 w-5" /></a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative overflow-hidden rounded-4xl border border-white/15 bg-white/2.5 p-8">
          <div className="relative flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/2.5 p-5"><div><p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Em construção</p><h3 className="mt-3 text-xl font-semibold text-white">Sistema ERP Completo</h3></div><Terminal className="h-5 w-5 text-zinc-300" /></div>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/2.5 p-6"><p className="leading-relaxed text-zinc-400">Experiência prática em aplicações completas: levantamento de requisitos, interface, APIs REST, modelagem de dados e integração entre camadas.</p><div className="flex flex-wrap gap-2">{["React", "Node.js", "PostgreSQL", "Spring Boot", "APIs REST"].map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs uppercase tracking-[0.2em] text-zinc-300">{tech}</span>)}</div></div>
            <div className="grid grid-cols-2 gap-4"><div className="rounded-3xl border border-white/10 bg-white/2.5 p-4"><p className="text-sm uppercase tracking-[0.25em] text-zinc-500">Formação</p><p className="mt-3 text-lg font-semibold text-white">ADS · UNIFACISA</p></div><div className="rounded-3xl border border-white/10 bg-white/2.5 p-4"><p className="text-sm uppercase tracking-[0.25em] text-zinc-500">Conclusão</p><p className="mt-3 text-lg font-semibold text-white">Junho de 2027</p></div></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
