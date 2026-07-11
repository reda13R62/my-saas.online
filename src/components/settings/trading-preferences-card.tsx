"use client"

import { useState } from "react"
import { SlidersHorizontal, ChevronDown } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, ToggleRow, StatusBadge } from "./settings-card"
import { cn } from "@/lib/utils"

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{children}</label>
}

function Select({ value, options }: { value: string; options: string[] }) {
  return (
    <div className="relative">
      <select
        defaultValue={value}
        className="w-full appearance-none rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-popover">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  )
}

function MoneyInput({ defaultValue }: { defaultValue: string }) {
  return (
    <div className="flex items-center rounded-lg border border-border bg-input px-3 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
      <span className="text-sm text-muted-foreground">$</span>
      <input
        type="text"
        defaultValue={defaultValue}
        className="w-full bg-transparent px-2 py-2.5 text-sm text-foreground focus:outline-none"
      />
    </div>
  )
}

function RangeSlider({
  label,
  min,
  max,
  value,
  onChange,
  markers,
}: {
  label: string
  min: number
  max: number
  value: number
  onChange: (v: number) => void
  markers?: string[]
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="pp-slider w-full"
      />
      {markers && (
        <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
          {markers.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export function TradingPreferencesCard() {
  const [risk, setRisk] = useState(50)
  const [positionSize, setPositionSize] = useState(5)
  const [customHours, setCustomHours] = useState(true)

  return (
    <SettingsCard>
      <CardHeader icon={<SlidersHorizontal className="h-3.5 w-3.5" />} title="Trading Preferences" />

      <CardContent>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left column */}
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Currency</Label>
                <Select value="USD" options={["USD", "EUR", "GBP", "JPY"]} />
              </div>
              <div>
                <Label>Account Size</Label>
                <MoneyInput defaultValue="50,000" />
              </div>
            </div>

            <RangeSlider
              label="Risk Tolerance"
              min={0}
              max={100}
              value={risk}
              onChange={setRisk}
              markers={["Conservative", "Balanced", "Aggressive"]}
            />

            <div>
              <Label>Daily Loss Limit</Label>
              <MoneyInput defaultValue="2,500" />
            </div>

            <div>
              <Label>Max Position Size</Label>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{positionSize}%</span>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={positionSize}
                  onChange={(e) => setPositionSize(Number(e.target.value))}
                  className="pp-slider flex-1"
                />
                <StatusBadge label={`${positionSize}%`} tone="primary" />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <div>
              <Label>Notifications</Label>
              <Select value="Daily" options={["Real-time", "Hourly", "Daily", "Weekly"]} />
            </div>

            <div>
              <Label>Timezone</Label>
              <Select
                value="UTC-5 (Eastern Time)"
                options={["UTC-5 (Eastern Time)", "UTC-6 (Central Time)", "UTC-8 (Pacific Time)", "UTC+0 (London)"]}
              />
            </div>

            <div className="rounded-xl bg-secondary/30 p-4">
              <ToggleRow
                label="Custom Trading Hours"
                description="Set your own trading schedule"
                checked={customHours}
                onChange={setCustomHours}
              />
              <div className={cn("mt-3 grid grid-cols-2 gap-3 transition-opacity", customHours ? "opacity-100" : "pointer-events-none opacity-40")}>
                <div>
                  <Label>Start</Label>
                  <input
                    type="time"
                    defaultValue="09:00"
                    disabled={!customHours}
                    className="w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                  />
                </div>
                <div>
                  <Label>End</Label>
                  <input
                    type="time"
                    defaultValue="17:00"
                    disabled={!customHours}
                    className="w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </SettingsCard>
  )
}