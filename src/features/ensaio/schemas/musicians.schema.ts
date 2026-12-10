import { z } from "zod"

const countSchema = z.number().int().min(0)

export const instrumentCategorySchema = z.enum([
  "Cordas",
  "Madeiras",
  "Metais",
  "Outros",
])

export const instrumentSchema = z.object({
  id: z.string(),
  label: z.string(),
  category: instrumentCategorySchema,
})

export const instrumentosSchema = z
  .record(z.string(), countSchema.max(999))
  .default({})

export const musiciansSchema = z.object({
  instrumentos: instrumentosSchema,
  organistas: countSchema.max(999).default(0),
})

export type MusiciansInfo = z.infer<typeof musiciansSchema>
export type InstrumentCategory = z.infer<typeof instrumentCategorySchema>
export type Instrument = z.infer<typeof instrumentSchema>
