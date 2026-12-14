import { Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { validateNumber } from "@/lib/validation"

interface QuantityControlProps {
  value: number
  onChange: (value: number) => void
  onIncrement: () => void
  onDecrement: () => void
  min?: number
  max?: number
  inputWidth?: "compact" | "standard"
  buttonSize?: "small" | "standard"
  inputId?: string
}

export function QuantityControl({
  value,
  onChange,
  onIncrement,
  onDecrement,
  min = 0,
  max = 999,
  inputWidth = "compact",
  buttonSize = "small",
  inputId,
}: QuantityControlProps) {
  const buttonClassName =
    buttonSize === "standard"
      ? "h-10 w-10 rounded-full shrink-0 bg-transparent"
      : "h-8 w-8 rounded-full bg-transparent"
  const inputClassName =
    inputWidth === "standard"
      ? "h-10 text-center text-base font-semibold"
      : "w-16 h-8 text-center"

  return (
    <div className="flex items-center gap-2 shrink-0">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className={buttonClassName}
        onClick={onDecrement}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        id={inputId}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) =>
          onChange(validateNumber(event.target.value, min, max))
        }
        className={`${inputClassName} [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&]:appearance-none`}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        className={buttonClassName}
        onClick={onIncrement}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
