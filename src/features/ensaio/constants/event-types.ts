import type { EventType } from "@/features/ensaio/schemas"

export const eventTypes = [
  { id: "ensaio-local", label: "Ensaio Local" },
  { id: "ensaio-regional", label: "Ensaio Regional" },
  { id: "pratica-gem", label: "Prática em Conjunto (GEM)" },
] satisfies EventType