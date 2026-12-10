import { z } from "zod"

const countSchema = z.number().int().min(0)

export const ministerioSchema = z
  .record(z.string(), countSchema.max(999))
  .default({})

export const irmandadeSchema = z.object({
  irmas: countSchema.max(9999).default(0),
  irmaos: countSchema.max(9999).default(0),
})

export const comparecimentoSchema = z.object({
  ministerio: ministerioSchema,
  irmandade: irmandadeSchema,
})

export type ComparecimentoInfo = z.infer<typeof comparecimentoSchema>
