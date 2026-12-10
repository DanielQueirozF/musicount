import { ministerioTypes } from "@/features/ensaio/constants/attendance"
import { eventTypes } from "@/features/ensaio/constants/event-types"
import { instruments } from "@/features/ensaio/constants/instruments"

export function getTipoEventoLabel(id: string) {
  return eventTypes.find((eventType) => eventType.id === id)?.label || id
}

export function getInstrumentLabel(id: string) {
  return instruments.find((instrument) => instrument.id === id)?.label || id
}

export function getMinisterioLabel(id: string) {
  return ministerioTypes.find((ministerioType) => ministerioType.id === id)?.label || id
}
