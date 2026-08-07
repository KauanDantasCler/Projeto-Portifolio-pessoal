import { z } from 'zod'

export const experienceSchema = z.object({
  company: z.string().min(2, 'Nome da empresa muito curto'),
  role: z.string().min(2, 'Cargo muito curto'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  isCurrent: z.coerce.boolean().default(false),
  description: z.string().min(10, 'Descrição muito curta'),
  technologies: z.string().transform((val) => val.split(',').map((t) => t.trim()).filter(Boolean)),
})

export type ExperienceFormData = z.infer<typeof experienceSchema>
