import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  className?: string
  barClassName?: string
}

// Gradient orange progress bar
export function ProgressBar({ value, className, barClassName }: ProgressBarProps) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-500",
          barClassName,
        )}
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  )
}
