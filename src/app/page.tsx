import { Hero } from "@/features/portfolio/components/hero";
import { Projects } from "@/features/portfolio/components/projects";
import { About } from "@/features/portfolio/components/about";
import { Skills } from "@/features/portfolio/components/skills";
import { Contact } from "@/features/portfolio/components/contact";
import { Footer } from "@/features/portfolio/components/footer";
import { BottomDock } from "@/features/portfolio/components/bottom-dock";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Projetos em Destaque</h2>
        <Projects />
      </section>

      <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Trajetória Profissional</h2>
        <About />
      </section>

      <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Matriz de Skills</h2>
        <Skills />
      </section>

      <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Vamos Conversar</h2>
        <Contact />
      </section>
      
      <Footer />
      <BottomDock />
    </main>
  );
}
