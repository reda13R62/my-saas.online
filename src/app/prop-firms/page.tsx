'use client'

import { useState } from "react"
import Sidebar from '@/components/sidebar'
import { Activity, ChevronDown, Plus, LayoutGrid, List, Lightbulb } from "lucide-react"
import { SummaryBar } from "@/components/dashboard/summary-bar"
import { AccountCard } from "@/components/dashboard/account-card"
import AddAccountModal from "@/components/prop-firms/AddAccountModal"
import { accounts as initialAccounts, type Account } from "@/lib/dashboard-data"

export default function Page() {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
  const [modalOpen, setModalOpen] = useState(false)

  const handleAddAccount = (account: Account) => {
    setAccounts((prev) => [account, ...prev])
  }

  return (
<div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 overflow-x-visible px-8 py-7 ml-[232px] w-[calc(100%-232px)]">
        {/* Header */}
        
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-3xl font-bold text-foreground">
              Welcome back, Trader
              <Activity className="h-6 w-6 text-primary" strokeWidth={2.5} />
            </h1>
            <p className="mt-1 text-muted-foreground">Here&apos;s your prop firm overview</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-between gap-8 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground">
              All Accounts
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              Add Account
            </button>
          </div>
        </div>

        {/* Add Account Modal */}
        <AddAccountModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleAddAccount}
        />

        {/* Summary */}
        <div className="mt-6">
          <SummaryBar />
        </div>

        {/* Accounts header */}
        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Your Accounts ({accounts.length})</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
              <button
                className="rounded-lg border border-primary/50 bg-primary/10 p-2 text-primary"
                aria-label="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-muted-foreground hover:text-foreground" aria-label="List view">
                <List className="h-4 w-4" />
              </button>
            </div>
            <button className="flex items-center gap-8 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground">
              Sort by: Status
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Account grid */}
        <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>


        {/* Tip */}
        <div
          className="mt-10 flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm"
          style={{
            background:
              "linear-gradient(135deg, rgba(249,115,22,0.14) 0%, rgba(13,17,23,1) 40%, rgba(13,17,23,1) 100%)",
            borderColor: "rgba(148,163,184,0.18)",
            boxShadow:
              "0 0 0 1px rgba(249,115,22,0.20), 0 0 22px rgba(249,115,22,0.16), 0 10px 35px rgba(0,0,0,0.45)",
          }}
        >
          <Lightbulb
            className="h-4 w-4"
            style={{
              color: "#f97316",
              filter: "drop-shadow(0 0 12px rgba(249,115,22,0.45))",
            }}
          />

          <span className="text-white">
            <span
              className="font-extrabold text-[#f97316]"
              style={{ letterSpacing: "0.12em" }}
            >
              Tip:
            </span>{" "}
            <span className="font-semibold text-white leading-tight">
              Stay disciplined and protect your capital. Consistency is the key to long-term success.
            </span>
          </span>
        </div>


        {/* Alerts (safe/danger) */}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            className="flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(13,17,23,1) 55%, rgba(13,17,23,1) 100%)",
              borderColor: "rgba(34,197,94,0.35)",
              boxShadow:
                "0 0 0 1px rgba(34,197,94,0.22), 0 0 20px rgba(34,197,94,0.18), 0 10px 35px rgba(0,0,0,0.35)",
            }}
          >
            <Lightbulb
              className="h-4 w-4"
              style={{ color: "#22c55e", filter: "drop-shadow(0 0 10px rgba(34,197,94,0.35))" }}
            />
            <span className="text-white">
              <span
                className="font-bold"
                style={{ color: "#22c55e", letterSpacing: "0.10em" }}
              >
                Safe
              </span>{" "}
              <span className="font-semibold text-white leading-tight">
                Continue the plan with disciplined risk control.
              </span>
            </span>
          </div>

          <div
            className="flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm"
            style={{
              background:
                "linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(13,17,23,1) 55%, rgba(13,17,23,1) 100%)",
              borderColor: "rgba(239,68,68,0.35)",
              boxShadow:
                "0 0 0 1px rgba(239,68,68,0.22), 0 0 20px rgba(239,68,68,0.18), 0 10px 35px rgba(0,0,0,0.35)",
            }}
          >
            <Lightbulb
              className="h-4 w-4"
              style={{ color: "#ef4444", filter: "drop-shadow(0 0 10px rgba(239,68,68,0.35))" }}
            />
            <span className="text-white">
              <span
                className="font-bold"
                style={{ color: "#ef4444", letterSpacing: "0.10em" }}
              >
                Danger
              </span>{" "}
              <span className="font-semibold text-white leading-tight">
                Avoid overexposure—protect capital before continuing.
              </span>
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}

