import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/* ──────────────────────────────────────
 *  SettingsCard system — premium fintech
 *  Linear / Stripe inspired card variants
 * ────────────────────────────────────── */

interface SettingsCardProps {
  children: ReactNode
  className?: string
  variant?: "default" | "primary" | "danger" | "glass"
}

export function SettingsCard({ children, className, variant = "default" }: SettingsCardProps) {
  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-300 sm:p-6 md:p-8",
        /* variant styles */
        variant === "default" &&
          "border-border bg-card shadow-black/5 hover:shadow-md hover:shadow-black/10",
        variant === "primary" &&
          "border-primary/20 bg-gradient-to-br from-card via-card to-primary/[0.03] shadow-primary/5 hover:shadow-md hover:shadow-primary/10",
        variant === "danger" &&
          "border-destructive/20 bg-destructive/[0.02] shadow-destructive/5 hover:shadow-md hover:shadow-destructive/10",
        variant === "glass" &&
          "border-border/60 bg-background/80 shadow-lg shadow-black/5 backdrop-blur-xl hover:shadow-xl hover:shadow-black/10",
        className,
      )}
    >
      {/* Hover glow overlay */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/5" />
      </div>
      {children}
    </div>
  )
}

/* ─── Header ─────────────────────────── */

interface CardHeaderProps {
  icon?: ReactNode
  title: string
  action?: ReactNode
  className?: string
}

export function CardHeader({ icon, title, action, className }: CardHeaderProps) {
  return (
    <div className={cn("mb-4 flex items-center justify-between gap-2 sm:gap-3 sm:mb-6", className)}>
      <div className="flex items-center gap-2.5 min-w-0">
        {icon && (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-7 sm:w-7">
            {icon}
          </span>
        )}
        <h3 className="text-sm font-semibold tracking-tight text-foreground truncate">{title}</h3>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/* ─── Content ────────────────────────── */

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("", className)}>{children}</div>
}

/* ─── Metric display ─────────────────── */

interface CardMetricProps {
  label: string
  value: string
  trend?: { value: string; positive: boolean }
  className?: string
}

export function CardMetric({ label, value, trend, className }: CardMetricProps) {
  return (
    <div className={cn("", className)}>
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{value}</p>
      {trend && (
        <p className={cn("mt-0.5 text-xs font-medium", trend.positive ? "text-success" : "text-destructive")}>
          {trend.value}
        </p>
      )}
    </div>
  )
}

/* ─── Progress bar ───────────────────── */

interface ProgressStatProps {
  value: number
  label?: string
  sublabel?: string
  barColor?: string
  className?: string
  showLabel?: boolean
}

export function ProgressStat({
  value,
  label,
  sublabel,
  barColor = "bg-primary",
  className,
  showLabel = true,
}: ProgressStatProps) {
  const clamped = Math.min(Math.max(value, 0), 100)
  return (
    <div className={cn("", className)}>
      {(label || showLabel) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showLabel && (
            <span className="text-xs font-semibold tabular-nums text-muted-foreground">{clamped}%</span>
          )}
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className={cn("h-full rounded-full transition-all duration-700 ease-out", barColor)}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <p className="mt-1 text-xs text-muted-foreground">{sublabel}</p>}
    </div>
  )
}

/* ─── Status badge ───────────────────── */

type BadgeTone = "primary" | "success" | "warning" | "danger" | "neutral"

interface StatusBadgeProps {
  label: string
  tone?: BadgeTone
  dot?: boolean
  className?: string
}

const badgeStyles: Record<BadgeTone, string> = {
  primary: "bg-primary/10 text-primary ring-1 ring-primary/20",
  success: "bg-success/10 text-success ring-1 ring-success/20",
  warning: "bg-warning/10 text-warning ring-1 ring-warning/20",
  danger: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
  neutral: "bg-secondary text-muted-foreground ring-1 ring-border",
}

export function StatusBadge({ label, tone = "neutral", dot, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        badgeStyles[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {label}
    </span>
  )
}

/* ─── Divider ────────────────────────── */

export function CardDivider({ className }: { className?: string }) {
  return <div className={cn("my-6 h-px bg-border/60", className)} />
}

/* ─── Toggle row ─────────────────────── */

export function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description?: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0 flex-1">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2",
          checked ? "bg-primary" : "bg-input",
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200",
            checked ? "translate-x-4" : "translate-x-0",
          )}
        />
      </button>
    </div>
  )
}