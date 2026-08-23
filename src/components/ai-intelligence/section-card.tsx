import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface SectionCardProps {
  title: string
  subtitle?: string
  icon?: LucideIcon
  children: ReactNode
  className?: string
  action?: ReactNode
}

/** Shared card shell for all AI Intelligence sections (same PropPulse language). */
export function SectionCard({ title, subtitle, icon: Icon, children, className, action }: SectionCardProps) {
  return (
    <section
      aria-labelledby={`${title.toLowerCase().replace(/\s+/g, "-")}-heading`}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-200 hover:border-gray-700/70",
        "shadow-[0_1px_0_rgba(255,255,255,0.03)_inset,0_12px_32px_-22px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-border/60 px-5 py-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange/10 text-orange">
              <Icon className="h-4 w-4" />
            </span>
          )}
          <div className="min-w-0">
            <h2
              id={`${title.toLowerCase().replace(/\s+/g, "-")}-heading`}
              className="truncate text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400"
            >
              {title}
            </h2>
            {subtitle && <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  )
}