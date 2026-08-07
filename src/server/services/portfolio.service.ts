import "server-only";

import { portfolioRepository } from "@/server/repositories/portfolio.repository";

export const portfolioService = {
  getPublishedProjects: () => portfolioRepository.findPublishedProjects(),
  getPublishedProjectSlugs: () => portfolioRepository.findPublishedProjectSlugs(),
  getPublishedProjectBySlug: (slug: string) => portfolioRepository.findPublishedProjectBySlug(slug),
  getSkills: () => portfolioRepository.findSkills(),
  getExperiences: () => portfolioRepository.findExperiences(),
};
