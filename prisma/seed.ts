import { config } from "dotenv";
import { PrismaClient } from "../src/generated/prisma/client/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import * as argon2 from "argon2";

config({ path: ".env.local" });
config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@portfolio.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123456";

  if ((await prisma.user.count()) === 0) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: await argon2.hash(adminPassword),
        name: "Kauan Dantas Clemente",
      },
    });
    console.log(`Admin user created: ${adminEmail}`);
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "Sistema Administrativo de Controle de Estoque",
          slug: "controle-de-estoque",
          shortDesc: "Sistema full stack para controle e gerenciamento de estoque.",
          contentMdx: "## Sobre o projeto\n\nDesenvolvimento full stack de um sistema para controle e gerenciamento de estoque.\n\n## Tecnologias e arquitetura\n\nReact no front-end, Node.js e Express para APIs e PostgreSQL com Prisma ORM para modelagem e persistência. A aplicação adota organização em camadas, princípios básicos de Clean Architecture e SOLID, além de middlewares para o tratamento de rotas.",
          tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
          githubUrl: "https://github.com/KauanDantasCler",
          displayOrder: 1,
          published: true,
        },
        {
          title: "BridgeED",
          slug: "bridgeed",
          shortDesc: "Plataforma educacional com painel de acompanhamento e mecanismos de gamificação.",
          contentMdx: "## Sobre o projeto\n\nElaboração do documento SRS e levantamento de requisitos funcionais e não funcionais.\n\n## Produto\n\nImplementação de landing page e painel de acompanhamento. Definição de métricas de estudo e mecanismo de gamificação com streaks para apoiar o engajamento dos usuários.",
          tags: ["Engenharia de Requisitos", "SRS", "Landing Page", "Gamificação"],
          githubUrl: "https://github.com/KauanDantasCler",
          displayOrder: 2,
          published: true,
        },
      ],
    });
    console.log("Portfolio projects seeded.");
  }

  if ((await prisma.skill.count()) === 0) {
    await prisma.skill.createMany({
      data: [
        { name: "React", category: "Frontend", level: 4, iconName: "Layout" },
        { name: "JavaScript", category: "Frontend", level: 4, iconName: "Code2" },
        { name: "Tailwind CSS", category: "Frontend", level: 4, iconName: "Layout" },
        { name: "Node.js", category: "Backend", level: 4, iconName: "Server" },
        { name: "Express", category: "Backend", level: 4, iconName: "Server" },
        { name: "Java", category: "Backend", level: 3, iconName: "Code2" },
        { name: "Spring Boot", category: "Backend", level: 3, iconName: "Server" },
        { name: "PostgreSQL", category: "Banco de Dados", level: 4, iconName: "Database" },
        { name: "Prisma ORM", category: "Banco de Dados", level: 4, iconName: "Database" },
        { name: "Engenharia de Requisitos", category: "Produto", level: 4, iconName: "Wrench" },
        { name: "Git e GitHub", category: "Ferramentas", level: 4, iconName: "Terminal" },
      ],
    });
    console.log("Portfolio skills seeded.");
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
