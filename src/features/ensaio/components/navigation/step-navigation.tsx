
import { Button } from "@/components/ui/button"
import { ArrowBigLeftDash } from "lucide-react"
import { STEP_ORDER } from "@/features/ensaio/constants/ensaio-steps"
import type { FormStep } from "@/features/ensaio/schemas"

interface StepNavigationProps {
  currentStep: FormStep
  onNext: () => void
  onPrevious: () => void
  canContinue?: boolean
}

export default function StepNavigation({
  currentStep,
  onNext,
  onPrevious,
  canContinue = true,
}: StepNavigationProps) {
  const currentStepIndex = STEP_ORDER.indexOf(currentStep)
  const isPreview = currentStep === "preview"
  const isLastFormStep = currentStep === "complementos"

  return (
    <div className="flex items-center mt-4">
      {currentStepIndex > 0 && (
        <Button
          type="button"
          onClick={onPrevious}
          variant="outline"
          className="flex-1 max-w-26 border-zinc-700 text-zinc-100 hover:bg-zinc-800"
        >
          <ArrowBigLeftDash className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      )}
      {!isPreview && (
        <Button
          type="button"
          className="ml-2"
          onClick={onNext}
          disabled={!canContinue}
        >
          {isLastFormStep ? "Visualizar" : "Próximo"}
        </Button>
      )}
    </div>
  )
}