"use client"

import { useState } from "react"
import {
  Crown,
  Check,
  Sparkles,
  ArrowRight,
  Gift,
  Copy,
  CheckCheck,
} from "lucide-react"

const features = [
  "Unlimited Trades",
  "AI-Powered Insights",
  "Advanced Analytics",
  "Priority Support (24/7)",
  "Custom Indicators",
  "API Access",
  "Webhook Integration",
  "Data Export",
]

const billing = [
  { date: "June 15, 2024", amount: "$29.00" },
  { date: "May 15, 2024", amount: "$29.00" },
  { date: "April 15, 2024", amount: "$29.00" },
]

function PanelCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass rounded-2xl border border-border p-5 shadow-lg shadow-black/20 ${className}`}>
      {children}
    </div>
  )
}

function PanelTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{children}</p>
}

// Right-hand subscription panel
export function SubscriptionPanel() {
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    navigator.clipboard?.writeText("ALEX2024PRO")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex w-full flex-col gap-5 lg:w-[26rem]">
      {/* Subscription overview */}
      <PanelCard className="relative overflow-hidden glow-primary-soft">
        <div className="flex items-start justify-between">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Subscription
          </p>
          <span className="rounded-md bg-primary/15 px-2 py-1 text-xs font-semibold text-primary">Pro Trader</span>
        </div>

        <div className="mt-2 flex flex-col items-center text-center">
          <Crown className="h-12 w-12 text-chart-4 drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
          <p className="mt-2 text-4xl font-bold text-foreground">
            $29<span className="text-base font-medium text-muted-foreground">/month</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Monthly (<span className="text-success">Save 20% with Annual</span>)
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-secondary/40 p-3">
            <p className="text-xs text-muted-foreground">Renewal date</p>
            <p className="text-sm font-semibold text-success">June 15, 2024</p>
          </div>
          <div className="rounded-xl bg-secondary/40 p-3">
            <p className="text-xs text-muted-foreground">Days remaining</p>
            <p className="text-sm font-semibold text-success">38 days</p>
          </div>
        </div>
      </PanelCard>

      {/* Plan features */}
      <PanelCard>
        <PanelTitle>Plan Features</PanelTitle>
        <div className="grid grid-cols-2 gap-y-3 gap-x-2">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-foreground">
              <Check className="h-4 w-4 shrink-0 text-success" />
              {f}
            </div>
          ))}
        </div>
      </PanelCard>

      {/* Payment + Billing */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <PanelCard>
          <PanelTitle>Payment Method</PanelTitle>
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-12 items-center justify-center rounded-md bg-[#1434CB] text-xs font-bold italic text-white">
              VISA
            </div>
            <span className="text-sm font-medium text-foreground">•••• 4242</span>
          </div>
          <div className="mt-3 flex justify-between text-xs">
            <div>
              <p className="text-muted-foreground">Cardholder</p>
              <p className="font-medium text-foreground">Alex Morgan</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Expiry</p>
              <p className="font-medium text-foreground">12/26</p>
            </div>
          </div>
          <button className="mt-3 text-sm font-medium text-primary hover:underline">Update Payment Method</button>
        </PanelCard>

        <PanelCard>
          <PanelTitle>Billing History</PanelTitle>
          <div className="space-y-2.5">
            {billing.map((b) => (
              <div key={b.date} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{b.date}</span>
                <span className="font-medium text-foreground">{b.amount}</span>
                <span className="flex items-center gap-1 font-medium text-success">
                  <Check className="h-3 w-3" /> Paid
                </span>
              </div>
            ))}
          </div>
          <button className="mt-3 text-sm font-medium text-primary hover:underline">View Full History</button>
        </PanelCard>
      </div>

      {/* Upgrade to Elite */}
      <PanelCard className="border-primary/40 bg-primary/5">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-base font-bold text-foreground">Upgrade to Elite</p>
            <p className="text-sm font-semibold text-primary">
              $79<span className="text-xs font-normal text-muted-foreground">/month</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Everything in Pro + Advanced AI, Priority API, Custom Alerts
            </p>
          </div>
          <button
            aria-label="Upgrade to Elite"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:opacity-90 active:scale-95"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button className="text-sm text-muted-foreground hover:text-foreground">Downgrade</button>
          <button className="rounded-lg border border-destructive/40 px-3 py-1.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10 active:scale-[0.98]">
            Cancel Subscription
          </button>
        </div>
      </PanelCard>

      {/* Refer & Earn */}
      <PanelCard>
        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <Gift className="h-4 w-4 text-primary" />
          Refer & Earn
        </p>
        <p className="text-xs text-muted-foreground">Your referral code</p>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="flex-1 rounded-lg border border-border bg-input px-3 py-2 font-mono text-sm font-semibold text-foreground">
            ALEX2024PRO
          </div>
          <button
            onClick={copyCode}
            aria-label="Copy referral link"
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
          >
            {copied ? <CheckCheck className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy Link"}
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-secondary/40 p-3">
            <p className="text-xs text-muted-foreground">Referrals</p>
            <p className="text-sm font-semibold text-success">5 active</p>
          </div>
          <div className="rounded-xl bg-secondary/40 p-3">
            <p className="text-xs text-muted-foreground">Earned</p>
            <p className="text-sm font-semibold text-success">$145</p>
          </div>
        </div>
      </PanelCard>
    </div>
  )
}
