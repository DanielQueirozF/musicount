import { z } from "zod"

export const complementosSchema = z.object({
  hinos: z.array(z.string().max(255)).default([]),
  coros: z.array(z.string().max(255)).default([]),
  visitas: z.array(z.string().max(255)).default([]),
})

export const complementosInfoSchema = z.object({
  complementos: complementosSchema,
})

export type ComplementosInfo = z.infer<typeof complementosInfoSchema>
