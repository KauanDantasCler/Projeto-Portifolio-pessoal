import { z } from 'zod'

export const projectSchema = z.object({
  title: z.string().min(2, 'Título muito curto'),
  slug: z.string().min(2, 'Slug inválido').regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
  shortDesc: z.string().min(10, 'Descrição curta muito curta'),
  contentMdx: z.string().min(10, 'Conteúdo muito curto'),
  tags: z.string().transform((val) => val.split(',').map((t) => t.trim()).filter(Boolean)),
  githubUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  liveUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  coverImage: z.string().url('URL inválida').optional().or(z.literal('')),
  displayOrder: z.coerce.number().int().min(0).default(0),
  published: z.coerce.boolean().default(false),
})

export type ProjectFormData = z.infer<typeof projectSchema>

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
