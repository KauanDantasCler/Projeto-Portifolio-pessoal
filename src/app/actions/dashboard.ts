"use server";

import { prisma } from "@/server/database/prisma";
import { requireAdmin } from "@/server/auth/require-admin";

export async function getDashboardStats() {
  await requireAdmin();

  const [projectCount, publishedCount, draftCount, experienceCount, skillCount, messageCount, totalViews] =
    await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { published: true } }),
      prisma.project.count({ where: { published: false } }),
      prisma.experience.count(),
      prisma.skill.count(),
      prisma.contactMessage.count(),
      prisma.project.aggregate({ _sum: { views: true } }),
    ]);

  return {
    projectCount,
    publishedCount,
    draftCount,
    experienceCount,
    skillCount,
    messageCount,
    totalViews: totalViews._sum.views ?? 0,
  };
}

export async function getRecentMessages() {
  await requireAdmin();
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });
}
