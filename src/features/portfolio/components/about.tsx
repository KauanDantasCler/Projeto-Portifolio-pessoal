export function About() {
  return (
    <section id="sobre" className="relative mx-auto max-w-6xl px-6 py-28 lg:px-10">
      <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <div>
          <span className="rounded-full border border-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-400">Sobre mim</span>
          <h2 className="mt-7 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl">Do problema bem entendido ao produto entregue.</h2>
          <div className="mt-8 max-w-xl space-y-5 text-base leading-8 text-zinc-400">
            <p>Sou Kauan Dantas, estudante de Análise e Desenvolvimento de Sistemas. Gosto de transformar necessidades reais em soluções digitais claras, úteis e bem organizadas.</p>
            <p>Tenho vivência em desenvolvimento full stack com React, Node.js, PostgreSQL e Prisma, além de engenharia de requisitos: histórias de usuário, critérios de aceitação e documentação SRS.</p>
          </div>
        </div>
        <div className="grid content-start gap-4 pt-8 lg:pt-6">
          <article className="rounded-[28px] border border-white/15 bg-white/3.5 p-7"><p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Foco atual</p><p className="mt-5 text-xl font-medium leading-7 text-zinc-100">Criar aplicações web consistentes, acessíveis e fáceis de usar.</p></article>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2"><article className="rounded-[28px] border border-white/15 bg-white/2 p-7"><p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Stack</p><p className="mt-5 text-base font-medium leading-7 text-zinc-100">React, Node.js, Java, PostgreSQL e Prisma.</p></article><article className="rounded-[28px] border border-white/15 bg-white/2 p-7"><p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Interesse</p><p className="mt-5 text-base font-medium leading-7 text-zinc-100">Full stack, produto e segurança da informação.</p></article></div>
          <article className="rounded-[28px] border border-white/15 bg-white/3.5 p-7"><p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Trajetória</p><p className="mt-5 text-lg font-medium text-zinc-100">ADS na UNIFACISA · conclusão prevista para junho de 2027.</p></article>
        </div>
      </div>
    </section>
  );
}
