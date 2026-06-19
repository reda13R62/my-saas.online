"use client"

import { useState } from "react"
import { ShieldCheck, Monitor, Smartphone, Tablet, LogOut, MoreVertical } from "lucide-react"
import { SectionCard, SectionTitle } from "./section-card"
import { Toggle } from "./toggle"

const sessions = [
  { icon: Monitor, device: "Desktop", browser: "Chrome", location: "New York", active: "2 hours ago" },
  { icon: Smartphone, device: "Mobile", browser: "Safari", location: "New York", active: "30 minutes ago" },
  { icon: Tablet, device: "Tablet", browser: "Chrome", location: "New York", active: "1 day ago" },
]

// Security settings: 2FA, sessions, backup codes
export function SecuritySettingsCard() {
  const [twoFactor, setTwoFactor] = useState(true)

  return (
    <SectionCard>
      <SectionTitle icon={<ShieldCheck className="h-4 w-4" />}>Security Settings</SectionTitle>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Two-Factor Authentication</span>
          <Toggle checked={twoFactor} onChange={setTwoFactor} label="Two-factor authentication" />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Authenticator App</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground">Google Authenticator</span>
            <span className="rounded-md bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">Verified</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Backup Codes</span>
          <span className="text-sm font-semibold text-primary">5 remaining</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Last Password Change</span>
          <span className="text-sm font-semibold text-success">30 days ago</span>
        </div>
      </div>

      {/* Active sessions */}
      <div className="mt-5 rounded-xl border border-border bg-secondary/40 p-4">
        <p className="mb-3 text-sm font-semibold text-foreground">Active Sessions (3 devices)</p>
        <div className="space-y-3">
          {sessions.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.device} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {s.device} <span className="text-muted-foreground">- {s.browser} - {s.location}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">Last active: {s.active}</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <button aria-label="Session options" className="text-muted-foreground hover:text-foreground">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-destructive/40 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10 active:scale-[0.98]">
          <LogOut className="h-4 w-4" />
          Sign Out All Devices
        </button>
      </div>
    </SectionCard>
  )
}
