"use client"

{/* HOOKS */}
import { usePDFGenerator } from "@/features/ensaio/hooks/use-pdf-generator"
import { usePDFPreview } from "@/features/ensaio/hooks/use-pdf-preview"
import type { FormDataType } from "@/features/ensaio/schemas"

{/* FIELDS */}
import { PreviewCard } from "./fields/previewCard"
import { PDFViewer } from "./fields/pdfViewer"
import { GeneratePDFButton } from "./fields/generatePDFButton"

{/* ALERTS */}
import { FeedbackAlert } from "@/components/feedback/feedback-alert"
import { PDFOfflineWarning } from "@/components/pwa/PDFOfflineWarning"

{/* CONSTANTS */}
interface PreviewFieldProps {
  formData: FormDataType
  onReset: () => void
}

export default function PreviewField({ formData, onReset }: PreviewFieldProps) {
  const { pdfUrl, error, validationErrors, generate, close } = usePDFPreview(formData)
  const { getTipoEventoLabel, getInstrumentLabel, getMinisterioLabel } = usePDFGenerator(formData)

  return (
    <div className="space-y-6">
      
      {/* Avisos de status offline */}
      <PDFOfflineWarning />
      
      {/* Error Alert */}
      {error && <FeedbackAlert message={error} />}
      {validationErrors.length > 0 && (
        <FeedbackAlert
          tone="warning"
          title="Erros de Validação"
          message="Corrija os itens abaixo:"
          items={validationErrors}
        />
      )}

      {/* Preview Card */}
      <PreviewCard
        formData={formData}
        getTipoEventoLabel={getTipoEventoLabel}
        getInstrumentLabel={getInstrumentLabel}
        getMinisterioLabel={getMinisterioLabel}
        onReset={onReset}
      />

      {/* PDF Viewer */}

      {pdfUrl ? (
        <PDFViewer 
          pdfUrl={pdfUrl} 
          onClose={close}
          eventDate={formData.eventoData}
          eventLocation={formData.localidade}
          eventType={formData.tipoEvento}
        />
      ) : (
        <GeneratePDFButton onClick={generate} />
      )}
    </div>
  )
}
