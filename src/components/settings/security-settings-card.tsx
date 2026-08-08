"use client"

import { useState } from "react"
import { ShieldCheck, Monitor, Smartphone, Tablet, LogOut, MoreVertical } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, ToggleRow, StatusBadge, CardDivider } from "./settings-card"

const sessions = [
  { icon: Monitor, device: "Desktop", browser: "Chrome", location: "New York", active: "2 hours ago" },
  { icon: Smartphone, device: "Mobile", browser: "Safari", location: "New York", active: "30 min ago" },
  { icon: Tablet, device: "Tablet", browser: "Chrome", location: "New York", active: "1 day ago" },
]

export function SecuritySettingsCard() {
  const [twoFactor, setTwoFactor] = useState(true)

  return (
    <SettingsCard>
      <CardHeader icon={<ShieldCheck className="h-3.5 w-3.5" />} title="Security" />

      <CardContent>
        <ToggleRow
          label="Two-Factor Authentication"
          description="Extra layer of account security"
          checked={twoFactor}
          onChange={setTwoFactor}
        />

        {/*
          FIX: these rows used sm:flex-row, which switches to horizontal layout at a
          640px *viewport* width — but this card is squeezed into an xl:grid-cols-2
          grid, so its real width is much narrower. The label+value+badge together
          didn't fit, clipping the "Verified" badge at the card edge. Keeping these
          stacked (label above value) at every breakpoint guarantees nothing gets cut
          off regardless of grid width or device.
        */}

        <div className="flex flex-col gap-1.5 py-2">
          <span className="text-sm text-muted-foreground">Authenticator App</span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-foreground">Google Authenticator</span>
            <StatusBadge label="Verified" tone="success" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 py-2">
          <span className="text-sm text-muted-foreground">Backup Codes</span>
          <span className="text-sm font-semibold text-primary">5 remaining</span>
        </div>

        <div className="flex flex-col gap-1.5 py-2">
          <span className="text-sm text-muted-foreground">Password changed</span>
          <span className="text-sm font-semibold text-success">30 days ago</span>
        </div>

        <CardDivider />

        <p className="mb-3 text-sm font-semibold text-foreground">Active Sessions</p>
        <div className="space-y-3">
          {sessions.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.device} className="flex items-center gap-3 rounded-lg bg-secondary/30 px-3 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {s.device}{" "}
                    <span className="text-muted-foreground">
                      &middot; {s.browser} &middot; {s.location}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">Last active: {s.active}</p>
                </div>
                <span className="h-2 w-2 shrink-0 rounded-full bg-success shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
                <button aria-label="Session options" className="shrink-0 text-muted-foreground hover:text-foreground">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-destructive/30 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/5">
          <LogOut className="h-4 w-4" />
          Sign Out All Devices
        </button>
      </CardContent>
    </SettingsCard>
  )
}