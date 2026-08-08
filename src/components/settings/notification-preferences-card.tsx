"use client"

import { useState } from "react"
import { Bell, Mail, ChevronDown } from "lucide-react"
import {
  SettingsCard,
  CardHeader,
  CardContent,
  ToggleRow,
  CardDivider,
} from "./settings-card"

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

  const setPref = (key: keyof Prefs, value: boolean) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const allKeys = [
    "Market Alerts",
    "Trade Confirmations",
    "Performance Reports",
    "Risk Warnings",
    "System Updates",
    "Promotional Emails",
  ] as const

  return (
    <SettingsCard>
      <CardHeader
        icon={<Bell className="h-4 w-4" />}
        title="Notification Preferences"
      />

      <CardContent className="space-y-6">

        {/*
          FIX: this used to be split lg:grid-cols-2 into two columns of 3. That
          switches on at a 1024px *viewport* width, but this card sits inside an
          xl:grid-cols-2 settings grid, so its real width is only ~380px — splitting
          that in half again left ~180px per toggle row, not enough room for the
          label next to the switch. Keeping this a single stacked column at every
          breakpoint guarantees each row has the card's full width to work with.
        */}
        <div className="space-y-3">
          {allKeys.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border bg-secondary/20 p-4 transition-all hover:border-primary/30 hover:bg-secondary/40"
            >
              <ToggleRow
                label={key}
                checked={prefs[key]}
                onChange={(v) => setPref(key, v)}
              />
            </div>
          ))}
        </div>

        <CardDivider />

        {/* Email Frequency */}
        <div className="space-y-2">
          <label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Email Frequency
          </label>

          <div className="relative">

            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <select
              defaultValue="Daily digest"
              className="
                h-11
                w-full
                appearance-none
                rounded-xl
                border
                border-border
                bg-input
                pl-10
                pr-10
                text-sm
                text-foreground
                transition-all
                focus:border-primary
                focus:outline-none
                focus:ring-2
                focus:ring-primary/20
              "
            >
              <option>Real-time</option>
              <option>Daily digest</option>
              <option>Weekly digest</option>
              <option>Never</option>
            </select>

            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          </div>
        </div>

      </CardContent>
    </SettingsCard>
  )
}