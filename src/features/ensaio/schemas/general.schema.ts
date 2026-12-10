import { z } from "zod"

export const eventTypeIdSchema = z.enum([
  "ensaio-local",
  "ensaio-regional",
  "pratica-gem",
])

export const eventTypeSchema = z.object({
  id: eventTypeIdSchema,
  label: z.string(),
})

export const generalInfoSchema = z.object({
  localidade: z.string(),
  eventoData: z.string(),
  eventoHorario: z.string(),
  tipoEvento: z.string(),
  atendimentoPresidencia: z.string().optional().default(""),
  atendimentoRegencia: z.array(z.string()).optional().default([]),
})

export const generalSchema = generalInfoSchema.extend({
  localidade: z
    .string()
    .trim()
    .min(1, "Informe a localidade")
    .max(100, "A localidade é muito longa"),
  eventoData: z
    .string()
    .min(1, "Informe a data do evento")
    .refine((date) => !Number.isNaN(new Date(date).getTime()), "Data do evento é inválida"),
  eventoHorario: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Informe um horário válido"),
  tipoEvento: eventTypeIdSchema,
  atendimentoPresidencia: z.string().max(100).optional().default(""),
  atendimentoRegencia: z
    .array(z.string().max(100))
    .optional()
    .default([]),
})

export type GeneralInfo = z.infer<typeof generalInfoSchema>
export type GeneralFormData = z.infer<typeof generalSchema>
export type EventType = z.infer<typeof eventTypeSchema>[]
