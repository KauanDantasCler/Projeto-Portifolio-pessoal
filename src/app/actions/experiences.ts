"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/server/database/prisma";
import { requireAdmin } from "@/server/auth/require-admin";
import { experienceSchema } from "@/server/validation/experience";
import { z } from "zod";

function parseExperienceForm(formData: FormData) {
  const isCurrent = formData.get("isCurrent") === "on";
  const parsed = experienceSchema.parse({
    company: formData.get("company"),
    role: formData.get("role"),
    startDate: formData.get("startDate"),
    endDate: isCurrent ? null : formData.get("endDate") || null,
    isCurrent,
    description: formData.get("description"),
    technologies: formData.get("technologies"),
  });
  return { ...parsed, endDate: isCurrent ? null : parsed.endDate ?? null };
}

export async function getExperiences() {
  await requireAdmin();
  return prisma.experience.findMany({ orderBy: { startDate: "desc" } });
}

export async function getExperience(id: string) {
  await requireAdmin();
  return prisma.experience.findUnique({ where: { id } });
}

export async function createExperience(formData: FormData) {
  await requireAdmin();
  try {
    const data = parseExperienceForm(formData);
    await prisma.experience.create({
      data: {
        company: data.company,
        role: data.role,
        startDate: data.startDate,
        endDate: data.endDate,
        description: data.description,
        technologies: data.technologies,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/experiencias");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao criar experiência." };
  }
  redirect("/admin/experiencias");
}

export async function updateExperience(id: string, formData: FormData) {
  await requireAdmin();
  try {
    const data = parseExperienceForm(formData);
    await prisma.experience.update({
      where: { id },
      data: {
        company: data.company,
        role: data.role,
        startDate: data.startDate,
        endDate: data.endDate,
        description: data.description,
        technologies: data.technologies,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/experiencias");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao atualizar experiência." };
  }
  redirect("/admin/experiencias");
}

export async function deleteExperience(id: string) {
  await requireAdmin();
  await prisma.experience.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/experiencias");
}
