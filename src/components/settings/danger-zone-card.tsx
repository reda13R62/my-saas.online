"use client"

import { useState } from "react"
import { AlertTriangle, UserX, Trash2, Download } from "lucide-react"
import {
  SettingsCard,
  CardHeader,
  CardContent,
  CardDivider,
} from "./settings-card"

export function DangerZoneCard() {
  const [deactivateConfirm, setDeactivateConfirm] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [deleteText, setDeleteText] = useState("")

  const canDelete = deleteText === "DELETE"

  return (
    <SettingsCard className="border-destructive/20">
      <CardHeader icon={<AlertTriangle className="h-4 w-4 text-destructive" />} title="Danger Zone" />

      <CardContent className="space-y-6">
        <div className="flex items-start gap-3 rounded-xl bg-secondary/20 p-4">
          <Download className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">
            We recommend exporting your trade history and journal before making changes below.
            You can do this from <span className="font-semibold text-foreground">Data & Export</span>.
          </p>
        </div>

        <CardDivider />

        {/* Deactivate */}
        <div className="rounded-xl border border-border p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <UserX className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">Deactivate Account</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Temporarily disable your account. You can reactivate anytime by logging back in.
                </p>
              </div>
            </div>
            <button
              onClick={() => setDeactivateConfirm((v) => !v)}
              className="shrink-0 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
            >
              Deactivate
            </button>
          </div>

          {deactivateConfirm && (
            <div className="mt-4 flex flex-col gap-3 rounded-lg bg-secondary/30 p-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">Are you sure? Your dashboard will be hidden until you log back in.</p>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => setDeactivateConfirm(false)}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary/70">
                  Confirm Deactivation
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Delete */}
        <div className="rounded-xl border border-destructive/30 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-destructive">Delete Account</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Permanently delete your account and all data. This cannot be undone.
                </p>
              </div>
            </div>
            <button
              onClick={() => setDeleteConfirm((v) => !v)}
              className="shrink-0 rounded-lg border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
            >
              Delete Account
            </button>
          </div>

          {deleteConfirm && (
            <div className="mt-4 space-y-3 rounded-lg border border-destructive/20 bg-destructive/[0.06] p-4">
              <p className="text-xs text-muted-foreground">
                This will permanently delete your account, trade history, and journal. Type{" "}
                <span className="font-mono font-bold text-destructive">DELETE</span> to confirm.
              </p>
              <input
                type="text"
                value={deleteText}
                onChange={(e) => setDeleteText(e.target.value)}
                placeholder="Type DELETE"
                className="w-full rounded-lg border border-destructive/30 bg-input px-3 py-2.5 text-sm text-foreground outline-none focus:border-destructive focus:ring-1 focus:ring-destructive/40"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => { setDeleteConfirm(false); setDeleteText("") }}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  disabled={!canDelete}
                  className="rounded-lg bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Permanently Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </SettingsCard>
  )
}