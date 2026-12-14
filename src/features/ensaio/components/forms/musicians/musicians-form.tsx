"use client"

{/* UI COMPONENTS */}
import { Card, CardContent } from "@/components/ui/card"

{/* ICONS */}
import { Music2 } from "lucide-react"

{/* TYPES */}
import type { MusiciansInfo, SetMusiciansInfo } from "@/features/ensaio/schemas"

{/* FIELDS */}
import { InstrumentsField } from "./fields/InstrumentsField"
import { OrganistsField } from "./fields/OrganistsField"

{/* HOOKS */}
import { useOrganistCount } from "@/features/ensaio/hooks/use-organist-count"
import { useInstrumentCount } from "@/features/ensaio/hooks/use-instrument-count"

interface MusiciansFormProps {
  formData: MusiciansInfo
  setFormData: SetMusiciansInfo
}


export default function MusiciansField({ formData, setFormData }: MusiciansFormProps) {
  const instrumentCount = useInstrumentCount(formData, setFormData)
  const organistCount = useOrganistCount(formData, setFormData)

  // Calcular totais apenas para este formulário
  const totalMusicos = Object.values(formData.instrumentos).reduce((sum, v) => sum + v, 0)
  const totalOrquestra = totalMusicos + formData.organistas


  return (
    <div className="space-y-4">
      <Card className="transition-all duration-700">
        <CardContent>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10">
              <Music2 className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold">Músicos</h2>
          </div>

          <div className="space-y-6">
            {Object.entries(instrumentCount.groupedInstruments).map(([category, categoryInstruments]) => (
              <InstrumentsField
                key={category}
                formData={formData}
                category={category}
                categoryInstruments={categoryInstruments}
                increment={instrumentCount.increment}
                decrement={instrumentCount.decrement}
                updateInstrument={instrumentCount.updateInstrument}
              />
            ))}

            <OrganistsField
              organistas={organistCount.organistas}
              increment={organistCount.increment}
              decrement={organistCount.decrement}
              updateOrganistas={organistCount.updateOrganistas}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="transition-all duration-700 bg-primary/5 border-primary/20">
        <CardContent>
          <h3 className="text-base font-semibold mb-4">Conferência</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-background/50">
              <span className="text-sm text-muted-foreground">Total de Músicos</span>
              <span className="text-lg font-bold text-foreground">{totalMusicos}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-background/50">
              <span className="text-sm text-muted-foreground">Total de Organistas</span>
              <span className="text-lg font-bold text-foreground">{formData.organistas}</span>
            </div>
            <div className="flex justify-between items-center p-4 rounded-lg bg-primary/10 border border-primary/20">
              <span className="text-base font-semibold text-foreground">Total Geral</span>
              <span className="text-2xl font-bold text-primary">{totalOrquestra}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
