"use client"

import { useCallback } from "react"

import { usePersistedForm } from "@/hooks/usePersistedForm"
import {
  INITIAL_COMPARECIMENTO,
  INITIAL_COMPLEMENTOS,
  INITIAL_GENERAL,
  INITIAL_MUSICIANS,
} from "@/lib/constants"

export function useEnsaioForm() {
  const general = usePersistedForm("general", INITIAL_GENERAL)
  const musicians = usePersistedForm("musicians", INITIAL_MUSICIANS)
  const attendance = usePersistedForm("comparecimento", INITIAL_COMPARECIMENTO)
  const complements = usePersistedForm("complementos", INITIAL_COMPLEMENTOS)

  const resetForm = useCallback(() => {
    general.resetForm()
    musicians.resetForm()
    attendance.resetForm()
    complements.resetForm()
  }, [
    general.resetForm,
    musicians.resetForm,
    attendance.resetForm,
    complements.resetForm,
  ])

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
  }
}
