"use client";

import { Music } from "lucide-react";

import ComparecimentoForm from "./forms/attendance/attendance-form";
import ComplementosForm from "./forms/complements/complements-form";
import GeneralForm from "./forms/general/general-form";
import MusiciansForm from "./forms/musicians/musicians-form";
import PreviewField from "./preview/preview-container";
import PreviousNextButton from "./navigation/step-navigation";

import { useEnsaioWizard } from "../hooks/use-ensaio-wizard";
import { useEnsaioForm } from "../hooks/use-ensaio-form";
import { canProceedToNextStep } from "@/lib/formGuards";
import ErrorAlert from "@/components/alerts/errorAlert";

export function EnsaioWizard() {
  const { currentStep, goToNextStep, goToPreviousStep, goToInitialStep } =
    useEnsaioWizard();
  const ensaioForm = useEnsaioForm();

  const handleReset = () => {
    ensaioForm.resetForm();
    goToInitialStep();
  };
  

  const canContinue =
    currentStep === "geral-localidade" || currentStep === "geral-detalhes"
      ? canProceedToNextStep(currentStep, ensaioForm.general.formData)
      : true;

  if (!ensaioForm.isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Carregando dados do ensaio...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Music className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Controle de Ensaios
              </h1>
              <p className="text-sm text-muted-foreground">
                Registre as informações do ensaio musical
              </p>
            </div>
          </div>
        </header>

        {ensaioForm.persistenceError && (
          <div className="mb-4">
            <ErrorAlert message={ensaioForm.persistenceError} />
          </div>
        )}

        {currentStep === "geral-localidade" && (
          <div className="space-y-4">
            <GeneralForm
              currentStep={currentStep}
              formData={ensaioForm.general.formData}
              setFormData={ensaioForm.general.setFormData}
              onReset={handleReset}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "geral-detalhes" && (
          <div className="space-y-4">
            <GeneralForm
              currentStep={currentStep}
              formData={ensaioForm.general.formData}
              setFormData={ensaioForm.general.setFormData}
              onReset={handleReset}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "atendimento" && (
          <div className="space-y-4">
            <GeneralForm
              currentStep={currentStep}
              formData={ensaioForm.general.formData}
              setFormData={ensaioForm.general.setFormData}
              onReset={handleReset}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "musicians" && (
          <div className="space-y-4">
            <MusiciansForm
              formData={ensaioForm.musicians.formData}
              setFormData={ensaioForm.musicians.setFormData}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "comparecimento" && (
          <div className="space-y-4">
            <ComparecimentoForm
              formData={ensaioForm.attendance.formData}
              setFormData={ensaioForm.attendance.setFormData}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "complementos" && (
          <div className="space-y-4">
            <ComplementosForm
              formData={ensaioForm.complements.formData}
              setFormData={ensaioForm.complements.setFormData}
            />
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
          </div>
        )}

        {currentStep === "preview" && (
          <div className="space-y-4">
            <PreviousNextButton
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              currentStep={currentStep}
              canContinue={canContinue}
            />
            <PreviewField
              formData={ensaioForm.formData}
              onReset={handleReset}
            />
          </div>
        )}
      </div>
    </main>
  );
}
