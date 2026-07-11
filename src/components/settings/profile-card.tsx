import { User, Camera, Pencil, CalendarDays } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, StatusBadge } from "./settings-card"

export function ProfileCard() {
  return (
    <SettingsCard>
      <CardHeader icon={<User className="h-3.5 w-3.5" />} title="Profile" />

      <CardContent>
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 text-2xl font-bold text-primary-foreground shadow-xl shadow-primary/20 ring-2 ring-primary/20 sm:h-28 sm:w-28 sm:text-3xl">
              AM
            </div>
            <button
              aria-label="Change photo"
              className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-secondary text-primary shadow-lg transition-all hover:bg-primary hover:text-primary-foreground sm:h-8 sm:w-8"
            >
              <Camera className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Alex Morgan</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">alex@proppulse.com</p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <StatusBadge label="Elite Trader" tone="primary" dot />
              <StatusBadge label="Verified" tone="success" dot />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                <span>Member since May 2024</span>
              </div>
              <span className="hidden text-border sm:inline">·</span>
              <span>1 yr 3 mo active</span>
            </div>
          </div>
        </div>

        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98]">
          <Pencil className="h-4 w-4" />
          Edit Profile
        </button>
      </CardContent>
    </SettingsCard>
  )
}