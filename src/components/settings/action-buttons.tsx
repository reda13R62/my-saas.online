import { Save, RotateCcw, Download } from "lucide-react"
import { SettingsCard } from "./settings-card"

export function ActionButtons() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98]">
        <Save className="h-4 w-4" />
        Save Changes
      </button>
      <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary active:scale-[0.98]">
        <RotateCcw className="h-4 w-4" />
        Reset to Default
      </button>
      <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary active:scale-[0.98]">
        <Download className="h-4 w-4" />
        Export
      </button>
    </div>
  )
}