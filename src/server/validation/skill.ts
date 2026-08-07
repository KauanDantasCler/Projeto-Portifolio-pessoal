import { z } from 'zod'

export const skillSchema = z.object({
  name: z.string().min(2, 'Nome muito curto'),
  category: z.string().min(2, 'Categoria obrigatória'),
  level: z.coerce.number().int().min(1).max(5).optional().nullable(),
  iconName: z.string().optional().nullable(),
})

export type SkillFormData = z.infer<typeof skillSchema>
