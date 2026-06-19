"use client"

import { useState } from "react"
import { Bell, ChevronDown, Mail } from "lucide-react"
import { SectionCard, SectionTitle } from "./section-card"
import { Toggle } from "./toggle"

const initial = {
  "Market Alerts": true,
  "Trade Confirmations": true,
  "Performance Reports": true,
  "Risk Warnings": true,
  "System Updates": false,
  "Promotional Emails": false,
}

type Prefs = typeof initial

// Notification preferences with toggle grid + email frequency
export function NotificationPreferencesCard() {
  const [prefs, setPrefs] = useState<Prefs>(initial)
  const left = ["Market Alerts", "Trade Confirmations", "Performance Reports"] as const
  const right = ["Risk Warnings", "System Updates", "Promotional Emails"] as const

  const setPref = (key: keyof Prefs, value: boolean) => setPrefs((p) => ({ ...p, [key]: value }))

  return (
    <SectionCard>
      <SectionTitle icon={<Bell className="h-4 w-4" />}>Notification Preferences</SectionTitle>

      <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
        <div className="space-y-4">
          {left.map((key) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{key}</span>
              <Toggle checked={prefs[key]} onChange={(v) => setPref(key, v)} label={key} />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {right.map((key) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{key}</span>
              <Toggle checked={prefs[key]} onChange={(v) => setPref(key, v)} label={key} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email Frequency</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <select
            defaultValue="Daily digest"
            className="w-full appearance-none rounded-lg border border-border bg-input py-2.5 pl-9 pr-9 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {["Real-time", "Daily digest", "Weekly digest", "Never"].map((o) => (
              <option key={o} className="bg-popover">
                {o}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>
    </SectionCard>
  )
}
