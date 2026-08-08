'use client'

import { useState } from 'react'
import { X, Building2, DollarSign, Target, ShieldAlert, ChevronDown } from 'lucide-react'
import type { Account, Status } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'

const PROP_FIRMS = ['FTMO', 'FundedNext', 'MyForexFunds', 'The5ers', 'Apex Trader Funding', 'Other']
const ACCOUNT_TYPES = ['Challenge', 'Evaluation', 'Verification', 'Funded']
const STATUS_OPTIONS: { value: Exclude<Status, 'expired'>; label: string; color: string }[] = [
  { value: 'safe', label: 'Safe', color: '#22c55e' },
  { value: 'warning', label: 'Warning', color: '#f97316' },
  { value: 'danger', label: 'Danger', color: '#ef4444' },
]

// Reuse the exact dashboard tokens (globals.css) — no invented colors.
const inputBase =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary/70 focus:ring-1 focus:ring-primary/40'
const labelBase = 'mb-2 block text-sm font-medium text-muted-foreground'
const errorBase = 'mt-1.5 text-xs text-destructive'

type Props = {
  open: boolean
  onClose: () => void
  onSubmit: (account: Account) => void
}

export default function AddAccountModal({ open, onClose, onSubmit }: Props) {
  const emptyForm = {
    firm: PROP_FIRMS[0],
    customFirm: '',
    accountType: ACCOUNT_TYPES[0],
    size: '',
    profitTarget: '',
    maxDrawdown: '',
    status: 'safe' as Exclude<Status, 'expired'>,
    startDate: '',
  }

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})

  if (!open) return null

  const update =
    (key: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    }

  const validate = () => {
    const next: Record<string, string> = {}
    if (form.firm === 'Other' && !form.customFirm.trim()) next.customFirm = 'Enter the prop firm name'
    if (!form.size || Number(form.size) <= 0) next.size = 'Enter a valid account size'
    if (!form.profitTarget || Number(form.profitTarget) <= 0) next.profitTarget = 'Enter a valid profit target %'
    if (!form.maxDrawdown || Number(form.maxDrawdown) <= 0) next.maxDrawdown = 'Enter a valid max drawdown %'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const sizeNum = Number(form.size)
    const profitPct = Number(form.profitTarget)
    const ddPct = Number(form.maxDrawdown)
    const usdWhole = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
    const usdCents = (n: number) =>
      '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    const account: Account = {
      id: String(Date.now()),
      firm: form.firm === 'Other' ? form.customFirm.trim() : form.firm,
      status: form.status,
      type: form.accountType,
      size: usdWhole(sizeNum),
      profitTargetLabel: `${usdWhole((sizeNum * profitPct) / 100)} (${profitPct}%)`,
      profitTargetPct: profitPct,
      progressPct: 0,
      currentProfit: '$0.00',
      drawdown: usdCents((sizeNum * ddPct) / 100),
      drawdownPct: `(${ddPct}%)`,
      remainingDays: 30,
      totalDays: 30,
      startedDate: form.startDate
        ? new Date(form.startDate + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Just started',
      phase: form.accountType === 'Funded' ? 'Funded' : 'Phase 1',
    }

    onSubmit?.(account)
    setForm(emptyForm)
    setErrors({})
    onClose?.()
  }

  const handleClose = () => {
    setForm(emptyForm)
    setErrors({})
    onClose?.()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-account-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
              <Building2 size={18} className="text-primary" />
            </div>
            <div>
              <h2 id="add-account-title" className="text-lg font-bold text-foreground">
                Add Account
              </h2>
              <p className="text-xs text-muted-foreground">Track a new prop firm challenge or account</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>


        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          {/* Prop Firm */}
          <div>
            <label className={labelBase}>Prop Firm</label>
            <div className="relative">
              <select
                value={form.firm}
                onChange={update('firm')}
                className={cn(inputBase, 'appearance-none pr-10')}
              >
                {PROP_FIRMS.map((f) => (
                  <option key={f} value={f} className="bg-background">
                    {f}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {/* Custom firm when Other */}
          {form.firm === 'Other' && (
            <div>
              <label className={labelBase}>Firm Name</label>
              <input
                type="text"
                value={form.customFirm}
                onChange={update('customFirm')}
                placeholder="e.g. Fidelcrest"
                className={inputBase}
              />
              {errors.customFirm && <p className={errorBase}>{errors.customFirm}</p>}
            </div>
          )}

          {/* Account Type / Phase */}
          <div>
            <label className={labelBase}>Account Type / Phase</label>
            <div className="grid grid-cols-4 gap-2">
              {ACCOUNT_TYPES.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, accountType: t }))}
                  className={cn(
                    'rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors',
                    form.accountType === t
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:border-input hover:text-foreground',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Account Size */}
          <div>
            <label className={labelBase}>Account Size ($)</label>
            <div className="relative">
              <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="number"
                min="0"
                value={form.size}
                onChange={update('size')}
                placeholder="100000"
                className={cn(inputBase, 'pl-10')}
              />
            </div>
            {errors.size && <p className={errorBase}>{errors.size}</p>}
          </div>

          {/* Profit Target + Max Drawdown */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelBase}>Profit Target (%)</label>
              <div className="relative">
                <Target size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.profitTarget}
                  onChange={update('profitTarget')}
                  placeholder="10"
                  className={cn(inputBase, 'pl-10')}
                />
              </div>
              {errors.profitTarget && <p className={errorBase}>{errors.profitTarget}</p>}
            </div>

            <div>
              <label className={labelBase}>Max Drawdown (%)</label>
              <div className="relative">
                <ShieldAlert size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.maxDrawdown}
                  onChange={update('maxDrawdown')}
                  placeholder="10"
                  className={cn(inputBase, 'pl-10')}
                />
              </div>
              {errors.maxDrawdown && <p className={errorBase}>{errors.maxDrawdown}</p>}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className={labelBase}>Status</label>
            <div className="grid grid-cols-3 gap-2">
              {STATUS_OPTIONS.map((s) => (
                <button
                  type="button"
                  key={s.value}
                  onClick={() => setForm((f) => ({ ...f, status: s.value }))}
                  className="rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors"
                  style={
                    form.status === s.value
                      ? { background: `${s.color}22`, borderColor: s.color, color: s.color }
                      : { background: '#000000', borderColor: 'var(--border)', color: 'var(--muted-foreground)' }
                  }
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Start Date */}
          <div>
            <label className={labelBase}>Start Date (optional)</label>
            <input type="date" value={form.startDate} onChange={update('startDate')} className={inputBase} />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Add Account
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

