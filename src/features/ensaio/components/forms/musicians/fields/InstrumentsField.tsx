{/* UI COMPONENTS */}
import { Label } from "@/components/ui/label"
import { QuantityControl } from "@/components/ui/quantity-control"
import Image from "next/image"

{/* ICONS */}

{/* TYPES */}
import type { MusiciansInfo } from "@/features/ensaio/schemas"

{/* CONSTANTS */}
import { instruments } from "@/features/ensaio/constants/instruments"


interface InstrumentsFieldProps {
  formData: MusiciansInfo
  category: string
  categoryInstruments: typeof instruments
  increment: (id: string) => void
  decrement: (id: string) => void
  updateInstrument: (id: string, value: number) => void
}

export function InstrumentsField({
  formData,
  category,
  categoryInstruments,
  increment,
  decrement,
  updateInstrument,
}: InstrumentsFieldProps) {
  return (
    <div key={category} className="space-y-3">
      <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">
        {category}
      </h3>
      <div className="space-y-2">
        {categoryInstruments.map((instrument) => {
          const count = formData.instrumentos[instrument.id] || 0
          return (
            <div
              key={instrument.id}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/30 transition-colors gap-3"
            >
              {/* Quadrado para imagem do instrumento */}
              <div className="relative w-16 h-16 rounded-md bg-muted shrink-0 overflow-hidden border border-border/50">
                <Image
                  src={`/instruments/${instrument.id}.webp`}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </div>

              {/* Label do instrumento */}
              <Label className="text-sm font-normal flex-1 cursor-default min-w-0">
                {instrument.label}
              </Label>

              <QuantityControl
                value={count}
                onChange={(value) => updateInstrument(instrument.id, value)}
                onIncrement={() => increment(instrument.id)}
                onDecrement={() => decrement(instrument.id)}
                max={999}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}