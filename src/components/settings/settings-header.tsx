import { Clock } from "lucide-react"

// Page header with title and system status
export function SettingsHeader() {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between min-w-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground text-balance">Settings &amp; Preferences</h1>
        <p className="mt-1 text-sm text-muted-foreground">Customize your PropPulse experience</p>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          All Systems Operational
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          Last Updated: 2 hours ago
        </div>
      </div>
    </header>
  )
}
