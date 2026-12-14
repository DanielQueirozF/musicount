import { AlertCircle, TriangleAlert } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface FeedbackAlertProps {
  message: string
  title?: string
  items?: string[]
  tone?: "error" | "warning"
}

export function FeedbackAlert({
  message,
  title,
  items,
  tone = "error",
}: FeedbackAlertProps) {
  const isError = tone === "error"
  const Icon = isError ? AlertCircle : TriangleAlert

  return (
    <Alert
      className={
        isError
          ? "border-red-500/20 bg-red-500/10 text-red-400"
          : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
      }
    >
      <Icon className="h-4 w-4" />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>
        <p>{message}</p>
        {items && items.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm">
            {items.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        )}
      </AlertDescription>
    </Alert>
  )
}
