"use client"

import { AttendanceField } from "./fields/AttendanceField"
import { EventTypeField } from "./fields/EventTypeField"
import { LocationField } from "./fields/LocationField"
import type { FormStep, GeneralInfo, SetGeneralInfo } from "@/features/ensaio/schemas"

interface GeneralFormProps {
  currentStep: Extract<FormStep, "geral-localidade" | "geral-detalhes" | "atendimento">
  formData: GeneralInfo
  setFormData: SetGeneralInfo
  onReset: () => void
}

export default function GeneralForm({
  currentStep,
  formData,
  setFormData,
  onReset,
}: GeneralFormProps) {
  return (
    <div className="space-y-6">
      {currentStep === "geral-localidade" && (
        <LocationField
          currentStep={0}
          localidade={formData.localidade}
          setFormData={setFormData}
          onReset={onReset}
        />
      )}

      {currentStep === "geral-detalhes" && (
        <EventTypeField
          eventoData={formData.eventoData}
          eventoHorario={formData.eventoHorario}
          tipoEvento={formData.tipoEvento}
          setFormData={setFormData}
        />
      )}

      {currentStep === "atendimento" && (
        <AttendanceField
          atendimentoPresidencia={formData.atendimentoPresidencia}
          atendimentoRegencia={formData.atendimentoRegencia}
          setFormData={setFormData}
        />
      )}
    </div>
  )
}
