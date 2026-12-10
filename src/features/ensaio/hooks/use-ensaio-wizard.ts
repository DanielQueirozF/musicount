"use client"

import { useCallback, useEffect, useState } from "react"

import { STEP_ORDER } from "@/features/ensaio/constants/ensaio-steps"
import type { FormStep } from "@/features/ensaio/schemas"

export function useEnsaioWizard(initialStep: FormStep = "geral-localidade") {
  const [currentStep, setCurrentStep] = useState<FormStep>(initialStep)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentStep])

  const currentStepIndex = STEP_ORDER.indexOf(currentStep)

  const goToNextStep = useCallback(() => {
    const nextIndex = currentStepIndex + 1

    if (nextIndex < STEP_ORDER.length) {
      setCurrentStep(STEP_ORDER[nextIndex])
    }
  }, [currentStepIndex])

  const goToPreviousStep = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStep(STEP_ORDER[currentStepIndex - 1])
    }
  }, [currentStepIndex])

  const goToInitialStep = useCallback(() => {
    setCurrentStep("geral-localidade")
  }, [])

  return {
    currentStep,
    goToNextStep,
    goToPreviousStep,
    goToInitialStep,
  }
}
