"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/server/database/prisma";
import { requireAdmin } from "@/server/auth/require-admin";
import { skillSchema } from "@/server/validation/skill";
import { z } from "zod";

function parseSkillForm(formData: FormData) {
  const level = formData.get("level");
  return skillSchema.parse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: level ? Number(level) : null,
    iconName: formData.get("iconName") || null,
  });
}

export async function getSkills() {
  await requireAdmin();
  return prisma.skill.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
}

export async function getSkill(id: string) {
  await requireAdmin();
  return prisma.skill.findUnique({ where: { id } });
}

export async function createSkill(formData: FormData) {
  await requireAdmin();
  try {
    const data = parseSkillForm(formData);
    await prisma.skill.create({ data });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    redirect("/admin/skills");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao criar skill." };
  }
}

export async function updateSkill(id: string, formData: FormData) {
  await requireAdmin();
  try {
    const data = parseSkillForm(formData);
    await prisma.skill.update({ where: { id }, data });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    redirect("/admin/skills");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao atualizar skill." };
  }
}

export async function deleteSkill(id: string) {
  await requireAdmin();
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/skills");
}
