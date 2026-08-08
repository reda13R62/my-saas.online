import { Save, RotateCcw, Download } from "lucide-react"

export function ActionButtons() {
  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {/* Save */}
        <button
          className="
            flex h-12 w-full items-center justify-center gap-2
            rounded-xl
            bg-gradient-to-r from-primary to-primary/90
            text-sm font-semibold text-primary-foreground
            shadow-lg shadow-primary/20
            transition-all duration-200
            hover:scale-[1.02]
            hover:shadow-xl
            active:scale-[0.98]
          "
        >
          <Save className="h-4 w-4" />
          Save Changes
        </button>

        {/* Reset */}
        <button
          className="
            flex h-12 w-full items-center justify-center gap-2
            rounded-xl
            border border-border
            bg-card
            text-sm font-semibold text-foreground
            transition-all duration-200
            hover:bg-secondary
            hover:border-primary/30
            active:scale-[0.98]
          "
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Default
        </button>

        {/* Export */}
        <button
          className="
            flex h-12 w-full items-center justify-center gap-2
            rounded-xl
            border border-border
            bg-card
            text-sm font-semibold text-foreground
            transition-all duration-200
            hover:bg-secondary
            hover:border-primary/30
            active:scale-[0.98]
          "
        >
          <Download className="h-4 w-4" />
          Export Settings
        </button>
      </div>
    </div>
  )
}