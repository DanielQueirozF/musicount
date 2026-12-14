{/* UI COMPONENTS */}
import { Label } from "@/components/ui/label"
import { QuantityControl } from "@/components/ui/quantity-control"

interface OrganistsFieldProps {
  organistas: number
  increment: () => void
  decrement: () => void
  updateOrganistas: (value: number) => void
}

export function OrganistsField({ organistas, increment, decrement, updateOrganistas}: OrganistsFieldProps) {

  return (
    <div className="pt-4 border-t border-border">
      <div className="space-y-2">
        <Label htmlFor="organistas" className="text-sm font-medium">
          Organistas
        </Label>
        <QuantityControl
          inputId="organistas"
          value={organistas}
          onChange={updateOrganistas}
          onIncrement={increment}
          onDecrement={decrement}
          max={999}
          inputWidth="standard"
          buttonSize="standard"
        />
      </div>
    </div>
  )
}