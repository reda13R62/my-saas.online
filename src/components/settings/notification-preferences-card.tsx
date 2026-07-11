"use client"

import { useState } from "react"
import { Bell, Mail, ChevronDown } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, ToggleRow, CardDivider } from "./settings-card"

const initial = {
  "Market Alerts": true,
  "Trade Confirmations": true,
  "Performance Reports": true,
  "Risk Warnings": true,
  "System Updates": false,
  "Promotional Emails": false,
}

type Prefs = typeof initial

export function NotificationPreferencesCard() {
  const [prefs, setPrefs] = useState<Prefs>(initial)
  const setPref = (key: keyof Prefs, value: boolean) => setPrefs((p) => ({ ...p, [key]: value }))

  return (
    <SettingsCard>
      <CardHeader icon={<Bell className="h-3.5 w-3.5" />} title="Notifications" />

      <CardContent>
        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
          <div>
            {(["Market Alerts", "Trade Confirmations", "Performance Reports"] as const).map((key) => (
              <ToggleRow key={key} label={key} checked={prefs[key]} onChange={(v) => setPref(key, v)} />
            ))}
          </div>
          <div>
            {(["Risk Warnings", "System Updates", "Promotional Emails"] as const).map((key) => (
              <ToggleRow key={key} label={key} checked={prefs[key]} onChange={(v) => setPref(key, v)} />
            ))}
          </div>
        </div>

        <CardDivider />

        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Email Frequency
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <select
            defaultValue="Daily digest"
            className="w-full appearance-none rounded-lg border border-border bg-input py-2.5 pl-9 pr-9 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {["Real-time", "Daily digest", "Weekly digest", "Never"].map((o) => (
              <option key={o} className="bg-popover">
                {o}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </CardContent>
    </SettingsCard>
  )
}