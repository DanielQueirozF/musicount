
{/* UI COMPONENTS */}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QuantityControl } from "@/components/ui/quantity-control"

{/* ICONS */}
import { Users } from "lucide-react"
{/* TYPES */}
import type { ComparecimentoInfo } from "@/features/ensaio/schemas"



interface IrmandadeFieldProps {
  formData: ComparecimentoInfo
  increment: (fields: "irmas" | "irmaos") => void
  decrement: (fields: "irmas" | "irmaos") => void
  setIrmandadeCount: (field: "irmas" | "irmaos", value: number) => void
}

export function IrmandadeField({
  formData,
  increment,
  decrement,
  setIrmandadeCount,
}: IrmandadeFieldProps) {
  
  const irmasInput = formData.irmandade.irmas
  const irmaosInput = formData.irmandade.irmaos

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Users className="h-5 w-5" />
            Irmandade
          </CardTitle>
          <CardDescription>Registre a presença da irmandade</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/30 hover:border-border/60 transition-all duration-200">
            <span className="text-sm font-medium">Irmãs</span>
            <QuantityControl
              value={irmasInput}
              onChange={(value) => setIrmandadeCount("irmas", value)}
              onIncrement={() => increment("irmas")}
              onDecrement={() => decrement("irmas")}
              max={9999}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/30 hover:border-border/60 transition-all duration-200">
            <span className="text-sm font-medium">Irmãos</span>
            <QuantityControl
              value={irmaosInput}
              onChange={(value) => setIrmandadeCount("irmaos", value)}
              onIncrement={() => increment("irmaos")}
              onDecrement={() => decrement("irmaos")}
              max={9999}
            />
          </div>
        </CardContent>
      </Card>
  )
}