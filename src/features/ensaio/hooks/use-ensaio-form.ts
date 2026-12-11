"use client"

import { useCallback } from "react"

import { useEnsaioPersistence } from "@/features/ensaio/hooks/use-ensaio-persistence"
import {
  INITIAL_COMPARECIMENTO,
  INITIAL_COMPLEMENTOS,
  INITIAL_GENERAL,
  INITIAL_MUSICIANS,
} from "@/features/ensaio/constants/initial-form-data"
import {
  comparecimentoSchema,
  complementosInfoSchema,
  generalInfoSchema,
  musiciansSchema,
} from "@/features/ensaio/schemas"

export function useEnsaioForm() {
  const general = useEnsaioPersistence("general", INITIAL_GENERAL, generalInfoSchema)
  const musicians = useEnsaioPersistence("musicians", INITIAL_MUSICIANS, musiciansSchema)
  const attendance = useEnsaioPersistence(
    "comparecimento",
    INITIAL_COMPARECIMENTO,
    comparecimentoSchema,
  )
  const complements = useEnsaioPersistence(
    "complementos",
    INITIAL_COMPLEMENTOS,
    complementosInfoSchema,
  )

  const persistenceErrors = [
    general.persistenceError,
    musicians.persistenceError,
    attendance.persistenceError,
    complements.persistenceError,
  ].filter((error): error is string => error !== null)
  const persistenceError = Array.from(new Set(persistenceErrors)).join(" ")

  const isReady =
    general.isReady &&
    musicians.isReady &&
    attendance.isReady &&
    complements.isReady;

  const resetForm = useCallback(() => {
    general.resetForm();
    musicians.resetForm();
    attendance.resetForm();
    complements.resetForm();
  }, [
    general.resetForm,
    musicians.resetForm,
    attendance.resetForm,
    complements.resetForm,
  ]);

  return {
    general,
    musicians,
    attendance,
    complements,
    formData: {
      ...general.formData,
      ...musicians.formData,
      ...attendance.formData,
      ...complements.formData,
    },
    resetForm,
    isReady,
    persistenceError: persistenceError || null,
  }
}
