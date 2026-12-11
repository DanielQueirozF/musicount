import type { FormDataType } from "@/features/ensaio/schemas"
import { generateEnsaioPdf } from "@/features/ensaio/services/ensaio-pdf.service"
import { getInstrumentLabel, getMinisterioLabel, getTipoEventoLabel } from "@/lib/labels"

export function usePDFGenerator(formData: FormDataType) {
  const generatePDFWithBlob = async (): Promise<Blob | null> =>
    generateEnsaioPdf(formData)

  return {
    generatePDFWithBlob,
    getTipoEventoLabel,
    getInstrumentLabel,
    getMinisterioLabel,
  }
}
