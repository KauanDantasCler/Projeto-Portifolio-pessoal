"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/server/database/prisma";
import { requireAdmin } from "@/server/auth/require-admin";
import { projectSchema } from "@/server/validation/project";
import { z } from "zod";

function parseProjectForm(formData: FormData) {
  return projectSchema.parse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    shortDesc: formData.get("shortDesc"),
    contentMdx: formData.get("contentMdx"),
    tags: formData.get("tags"),
    githubUrl: formData.get("githubUrl") || "",
    liveUrl: formData.get("liveUrl") || "",
    coverImage: formData.get("coverImage") || "",
    displayOrder: formData.get("displayOrder") || 0,
    published: formData.get("published") === "on",
  });
}

export async function getProjects() {
  await requireAdmin();
  return prisma.project.findMany({ orderBy: { displayOrder: "asc" } });
}

export async function getProject(id: string) {
  await requireAdmin();
  return prisma.project.findUnique({ where: { id } });
}

export async function createProject(formData: FormData) {
  await requireAdmin();
  try {
    const data = parseProjectForm(formData);
    await prisma.project.create({
      data: {
        ...data,
        githubUrl: data.githubUrl || null,
        liveUrl: data.liveUrl || null,
        coverImage: data.coverImage || null,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/projetos");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao criar projeto." };
  }
  redirect("/admin/projetos");
}

export async function updateProject(id: string, formData: FormData) {
  await requireAdmin();
  try {
    const data = parseProjectForm(formData);
    await prisma.project.update({
      where: { id },
      data: {
        ...data,
        githubUrl: data.githubUrl || null,
        liveUrl: data.liveUrl || null,
        coverImage: data.coverImage || null,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/projetos");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message || "Dados inválidos." };
    }
    console.error(error);
    return { error: "Erro ao atualizar projeto." };
  }
  redirect("/admin/projetos");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/projetos");
}

export async function toggleProjectPublished(id: string, published: boolean) {
  await requireAdmin();
  await prisma.project.update({ where: { id }, data: { published } });
  revalidatePath("/");
  revalidatePath("/admin/projetos");
}
