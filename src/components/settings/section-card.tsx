import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionCardProps {
  children: ReactNode
  className?: string
}

// Glassmorphism card used across the settings page
export function SectionCard({ children, className }: SectionCardProps) {
  return (
    <div
      className={cn(
        "glass overflow-hidden rounded-2xl border border-border p-5 shadow-lg shadow-black/20 transition-shadow duration-300 hover:shadow-black/40 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  )
}

interface SectionTitleProps {
  icon: ReactNode
  children: ReactNode
}

export function SectionTitle({ icon, children }: SectionTitleProps) {
  return (
    <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
      <span className="text-primary">{icon}</span>
      {children}
    </div>
  )
}