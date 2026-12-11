import { z } from "zod"
import { eventTypes } from "@/features/ensaio/constants/event-types"
import { eventTimes } from "@/features/ensaio/constants/event-times"

const eventTypeIds = eventTypes.map(({ id }) => id) as [
  (typeof eventTypes)[number]["id"],
  ...(typeof eventTypes)[number]["id"][],
]

export const eventTypeIdSchema = z.enum(eventTypeIds)

export const eventTimeIdSchema = z.enum(eventTimes)

export const generalInfoSchema = z.object({
  localidade: z.string(),
  eventoData: z.string(),
  eventoHorario: eventTimeIdSchema,
  tipoEvento: eventTypeIdSchema,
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
  eventoHorario: eventTimeIdSchema,
  tipoEvento: eventTypeIdSchema,
  atendimentoPresidencia: z.string().max(100).optional().default(""),
  atendimentoRegencia: z
    .array(z.string().max(100))
    .optional()
    .default([]),
})

export type GeneralInfo = z.infer<typeof generalInfoSchema>
export type GeneralFormData = z.infer<typeof generalSchema>
