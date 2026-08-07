import { z } from "zod";

export const educationSchema = z.object({
  institution: z.string().min(2, "Nome da instituição muito curto"),
  degree: z.string().min(2, "Tipo de formação muito curto"),
  field: z.string().min(2, "Área de estudo muito curto"),
  startDate: z.string().transform((val) => new Date(val)),
  endDate: z.string().optional().nullable().transform((val) => (val ? new Date(val) : null)),
});
