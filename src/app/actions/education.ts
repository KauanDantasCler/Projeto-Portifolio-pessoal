"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/server/database/prisma";
import { requireAdmin } from "@/server/auth/require-admin";
import { educationSchema } from "@/server/validation/education";
import { z } from "zod";

function parseEducationForm(formData: FormData) {
  return educationSchema.parse({
    institution: formData.get("institution"),
    degree: formData.get("degree"),
    field: formData.get("field"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || null,
  });
}

export async function getEducations() {
  return prisma.education.findMany({ orderBy: { startDate: "desc" } });
}

export async function createEducation(formData: FormData) {
  await requireAdmin();
  try {
    const data = parseEducationForm(formData);
    await prisma.education.create({ data });
    revalidatePath("/admin/experiencias");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    return { error: "Erro ao criar formação." };
  }
  redirect("/admin/experiencias");
}

export async function deleteEducation(id: string) {
  await requireAdmin();
  await prisma.education.delete({ where: { id } });
  revalidatePath("/admin/experiencias");
}
