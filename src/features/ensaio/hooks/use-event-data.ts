import { useCallback } from "react"
import {
  eventTimeIdSchema,
  eventTypeIdSchema,
  type SetGeneralInfo,
} from "@/features/ensaio/schemas"
import { useFormFields } from "./use-form-fields"

export function useEventData(
  setFormData: SetGeneralInfo,
) {
  const { setFieldValue } = useFormFields(setFormData)

  const selectEventDate = useCallback((selectedDate: Date | undefined) => {
    if (!selectedDate) {
      setFieldValue("eventoData", "")
      return
    }
    
    // Construir data em formato ISO (YYYY-MM-DD) sem converter para UTC
    const year = selectedDate.getFullYear()
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0")
    const day = String(selectedDate.getDate()).padStart(2, "0")
    const iso = `${year}-${month}-${day}`
    
    setFieldValue("eventoData", iso)
  }, [setFieldValue])

  const setEventTime = useCallback((value: string) => {
    setFieldValue("eventoHorario", eventTimeIdSchema.parse(value))
  }, [setFieldValue])

  const setEventType = useCallback((value: string) => {
    setFieldValue("tipoEvento", eventTypeIdSchema.parse(value))
  }, [setFieldValue])

  return {
    selectEventDate,
    setEventTime,
    setEventType,
  }
}
