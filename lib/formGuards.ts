import type { GeneralInfo } from "@/lib/types"
import type { FormStep } from "@/lib/types"

export function canProceedToNextStep(
  step: FormStep,
  formData: GeneralInfo,
) {
  if (step === "geral-localidade") {
    return formData.localidade.trim() !== ""
  }

  if (step === "geral-detalhes") {
    return (
      formData.tipoEvento.trim() !== "" &&
      formData.eventoData !== "" &&
      formData.eventoHorario !== ""
    )
  }

  return true
}
