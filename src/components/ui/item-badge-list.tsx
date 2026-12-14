import { X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ItemBadgeListProps {
  items: string[]
  onRemove: (index: number) => void
}

export function ItemBadgeList({ items, onRemove }: ItemBadgeListProps) {
  if (items.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 p-3 rounded-lg bg-background/50 border border-border/50">
      {items.map((item, index) => (
        <Badge
          key={`${item}-${index}`}
          variant="secondary"
          className="pl-3 pr-1 py-1.5 text-sm gap-1"
        >
          {item}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-4 w-4 p-0 hover:bg-destructive/20"
            onClick={() => onRemove(index)}
            aria-label={`Remover ${item}`}
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
    </div>
  )
}
