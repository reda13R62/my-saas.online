"use client"

import { useState } from "react"
import { SlidersHorizontal, ChevronDown } from "lucide-react"
import { SectionCard, SectionTitle } from "./section-card"
import { Toggle } from "./toggle"
import { cn } from "@/lib/utils"

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{children}</label>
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

// Trading preferences: currency, account size, risk sliders, hours
export function TradingPreferencesCard() {
  const [risk, setRisk] = useState(50)
  const [positionSize, setPositionSize] = useState(5)
  const [customHours, setCustomHours] = useState(true)

  return (
    <SectionCard>
      <SectionTitle icon={<SlidersHorizontal className="h-4 w-4" />}>Trading Preferences</SectionTitle>

      <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
        {/* Left column */}
        <div className="space-y-5">
          <div>
            <Label>Default Currency</Label>
            <Select value="USD" options={["USD", "EUR", "GBP", "JPY"]} />
          </div>

          <div>
            <Label>Base Account Size</Label>
            <MoneyInput defaultValue="50,000" />
          </div>

          <div>
            <Label>Risk Tolerance</Label>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Conservative</span>
              <span className="font-semibold text-primary">
                {risk < 33 ? "Conservative" : risk < 66 ? "Medium" : "Aggressive"}
              </span>
              <span className="text-muted-foreground">Aggressive</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={risk}
              onChange={(e) => setRisk(Number(e.target.value))}
              className="pp-slider w-full"
            />
          </div>

          <div>
            <Label>Max Daily Loss Limit</Label>
            <MoneyInput defaultValue="2,500" />
          </div>

          <div>
            <Label>Max Position Size</Label>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{positionSize}%</span>
              <span className="font-semibold text-primary">{positionSize}%</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={positionSize}
              onChange={(e) => setPositionSize(Number(e.target.value))}
              className="pp-slider w-full"
            />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <div>
            <Label>Notification Frequency</Label>
            <Select value="Daily" options={["Real-time", "Hourly", "Daily", "Weekly"]} />
          </div>

          <div>
            <Label>Timezone</Label>
            <Select
              value="UTC-5 (Eastern Time)"
              options={["UTC-5 (Eastern Time)", "UTC-6 (Central Time)", "UTC-8 (Pacific Time)", "UTC+0 (London)"]}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label>Trading Hours</Label>
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-semibold", customHours ? "text-success" : "text-muted-foreground")}>
                Custom
              </span>
              <Toggle checked={customHours} onChange={setCustomHours} label="Custom trading hours" />
            </div>
          </div>

          <div className={cn("space-y-3 transition-opacity", customHours ? "opacity-100" : "opacity-40")}>
            <div>
              <Label>Start Time</Label>
              <input
                type="time"
                defaultValue="09:00"
                disabled={!customHours}
                className="w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <Label>End Time</Label>
              <input
                type="time"
                defaultValue="17:00"
                disabled={!customHours}
                className="w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
