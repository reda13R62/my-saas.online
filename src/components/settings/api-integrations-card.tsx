"use client"

import { useState } from "react"
import { Plug, Webhook, KeyRound, Copy, RefreshCw, Check, ExternalLink } from "lucide-react"
import {
  SettingsCard,
  CardHeader,
  CardContent,
  StatusBadge,
  CardDivider,
} from "./settings-card"

const integrations = [
  { name: "MetaTrader 5", description: "Sync trades automatically from your MT5 account", connected: true },
  { name: "TradingView", description: "Import charts and alerts directly into PropPulse", connected: true },
  { name: "Discord", description: "Send trade alerts to a Discord channel", connected: false },
  { name: "Zapier", description: "Connect PropPulse to 5,000+ apps", connected: false },
]

function maskKey(key: string) {
  return `${key.slice(0, 8)}${"•".repeat(20)}${key.slice(-4)}`
}

export function ApiIntegrationsCard() {
  const [apiKey] = useState("pp_live_9f8a2e7c4b1d6f3a0e5c8b7d2f4a1e6c9d3b")
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)
  const [webhookCopied, setWebhookCopied] = useState(false)

  const webhookUrl = "https://api.proppulse.com/webhooks/inbound/usr_4f2a9c"

  const copyKey = async () => {
    await navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyWebhook = async () => {
    await navigator.clipboard.writeText(webhookUrl)
    setWebhookCopied(true)
    setTimeout(() => setWebhookCopied(false), 2000)
  }

  return (
    <SettingsCard>
      <CardHeader icon={<Plug className="h-4 w-4" />} title="API & Integrations" />

      <CardContent className="space-y-6">
        {/* Connected integrations */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Connected Apps
          </p>
          <div className="space-y-3">
            {integrations.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/20 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{item.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {item.connected ? (
                    <>
                      <StatusBadge label="Connected" tone="success" dot />
                      <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive">
                        Disconnect
                      </button>
                    </>
                  ) : (
                    <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <CardDivider />

        {/* API key */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              API Key
            </p>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80">
              <RefreshCw className="h-3.5 w-3.5" />
              Regenerate
            </button>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-input px-3 py-3">
            <KeyRound className="h-4 w-4 shrink-0 text-muted-foreground" />
            <code className="min-w-0 flex-1 truncate text-xs text-foreground">
              {revealed ? apiKey : maskKey(apiKey)}
            </code>
            <button
              onClick={() => setRevealed((r) => !r)}
              className="shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              {revealed ? "Hide" : "Show"}
            </button>
            <button onClick={copyKey} className="shrink-0 text-muted-foreground hover:text-foreground">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Keep this key secret. Anyone with it can access your account data.
          </p>
        </div>

        <CardDivider />

        {/* Webhook */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Webhook URL
          </p>
          <div className="flex items-center gap-2 rounded-xl border border-border bg-input px-3 py-3">
            <Webhook className="h-4 w-4 shrink-0 text-muted-foreground" />
            <code className="min-w-0 flex-1 truncate text-xs text-foreground">{webhookUrl}</code>
            <button onClick={copyWebhook} className="shrink-0 text-muted-foreground hover:text-foreground">
              {webhookCopied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>1,000 requests / hour rate limit</span>
            <a href="#" className="flex items-center gap-1 font-semibold text-primary hover:opacity-80">
              View API Docs
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </CardContent>
    </SettingsCard>
  )
}