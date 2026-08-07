import "server-only";

import { prisma } from "@/server/database/prisma";

export const portfolioRepository = {
  findPublishedProjects: () =>
    prisma.project.findMany({
      where: { published: true },
      orderBy: { displayOrder: "asc" },
    }),

  findPublishedProjectSlugs: () =>
    prisma.project.findMany({
      where: { published: true },
      select: { slug: true },
    }),

  findPublishedProjectBySlug: (slug: string) =>
    prisma.project.findFirst({
      where: { slug, published: true },
    }),

  findSkills: () => prisma.skill.findMany({ orderBy: { name: "asc" } }),

  findExperiences: () =>
    prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
};
