
{/* UI COMPONENTS */}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QuantityControl } from "@/components/ui/quantity-control"

{/* ICONS */}
import { Users } from "lucide-react"

{/* CONSTANTS */}
import { ministerioTypes } from "@/features/ensaio/constants/attendance"

interface MinisterioFieldProps {
  ministerio: Record<string, number>
  increment: (type: string) => void
  decrement: (type: string) => void
  updateMinisterio: (type: string, value: number) => void
}

export function MinisterioField({ ministerio, increment, decrement, updateMinisterio }: MinisterioFieldProps) {

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Users className="h-5 w-5" />
            Ministério
          </CardTitle>
          <CardDescription>Registre a presença do ministério</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {ministerioTypes.map((tipo) => (
            <div
              key={tipo.id}
              className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/30 hover:border-border/60 transition-all duration-200"
            >
              <span className="text-sm font-medium">{tipo.label}</span>
              <QuantityControl
                value={ministerio[tipo.id] || 0}
                onChange={(value) => updateMinisterio(tipo.id, value)}
                onIncrement={() => increment(tipo.id)}
                onDecrement={() => decrement(tipo.id)}
                max={999}
              />
            </div>
          ))}
        </CardContent>
      </Card>
  )
}