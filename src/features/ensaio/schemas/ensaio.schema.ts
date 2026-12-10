import type { Dispatch, SetStateAction } from "react"
import { z } from "zod"

import { STEP_ORDER } from "@/features/ensaio/constants/ensaio-steps"
import { comparecimentoSchema } from "./attendance.schema"
import { complementosInfoSchema } from "./complements.schema"
import { generalInfoSchema, generalSchema, type GeneralInfo } from "./general.schema"
import { musiciansSchema } from "./musicians.schema"

export * from "./attendance.schema"
export * from "./complements.schema"
export * from "./general.schema"
export * from "./musicians.schema"

export const formStepSchema = z.enum(STEP_ORDER)

export const formDataSchema = generalInfoSchema
  .extend(musiciansSchema.shape)
  .extend(comparecimentoSchema.shape)
  .extend(complementosInfoSchema.shape)

export const pdfGenerationSchema = formDataSchema
  .extend(generalSchema.shape)
  .refine(
    (data) => {
      const total =
        Object.values(data.instrumentos).reduce((sum, count) => sum + count, 0) +
        data.organistas
      return total <= 26973
    },
    {
      message: "Total de músicos não pode exceder 26973",
      path: ["instrumentos"],
    },
  )
  .refine(
    (data) =>
      Object.values(data.ministerio).reduce((sum, count) => sum + count, 0) <=
      6993,
    {
      message: "Total de ministério não pode exceder 6993",
      path: ["ministerio"],
    },
  )
  .refine((data) => data.irmandade.irmas + data.irmandade.irmaos <= 19998, {
    message: "Total de irmandade não pode exceder 19998",
    path: ["irmandade"],
  })

export type FormDataType = z.infer<typeof formDataSchema>
export type FormStep = z.infer<typeof formStepSchema>

type StateSetter<T> = Dispatch<SetStateAction<T>>

export type SetMusiciansInfo = StateSetter<z.infer<typeof musiciansSchema>>
export type SetComplementosInfo = StateSetter<
  z.infer<typeof complementosInfoSchema>
>
export type SetComparecimentoInfo = StateSetter<
  z.infer<typeof comparecimentoSchema>
>
export type SetGeneralInfo = StateSetter<GeneralInfo>
export type SetFormDataType = StateSetter<FormDataType>

export type ValidationResult = {
  success: boolean
  data?: FormDataType
  errors: Record<string, string[]>
}

export function validatePDFData(data: unknown): ValidationResult {
  const result = pdfGenerationSchema.safeParse(data)

  if (!result.success) {
    const errors: Record<string, string[]> = {}

    for (const issue of result.error.issues) {
      const path = issue.path.join(".")
      errors[path] ??= []
      errors[path].push(issue.message)
    }

    return { success: false, errors }
  }

  return { success: true, data: result.data, errors: {} }
}

export function validatePDFDataAsArray(
  data: unknown,
): { valid: boolean; errors: string[] } {
  const result = pdfGenerationSchema.safeParse(data)

  if (!result.success) {
    return {
      valid: false,
      errors: result.error.issues.map((issue) => {
        const path = issue.path.length > 0 ? issue.path.join(".") : "dados"
        return `${path}: ${issue.message}`
      }),
    }
  }

  return { valid: true, errors: [] }
}
