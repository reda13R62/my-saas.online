import { Wallet, TrendingUp, Shield, Target, Lightbulb } from "lucide-react"
import { summaryStats } from "@/lib/dashboard-data"

const icons = {
  wallet: Wallet,
  trending: TrendingUp,
  shield: Shield,
  target: Target,
}

// Nouveau composant PremiumTip
function PremiumTip() {
  return (
    <div
      className="mt-6 rounded-2xl border p-5 flex items-center gap-4"
      style={{
        background:
          "linear-gradient(135deg, rgba(249,115,22,0.10) 0%, rgba(13,17,23,1) 40%, rgba(13,17,23,1) 100%)",
        borderColor: "rgba(148,163,184,0.22)",
        boxShadow:
          "0 0 0 1px rgba(249,115,22,0.10), 0 0 24px rgba(249,115,22,0.10), 0 10px 30px rgba(0,0,0,0.35)",
      }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ background: "rgba(249,115,22,0.12)" }}
      >
        <Lightbulb className="h-5 w-5" style={{ color: "#f97316" }} strokeWidth={1.75} />
      </div>

      <p className="text-sm font-semibold text-white">
        <span
          className="font-bold text-[#f97316]"
          style={{ letterSpacing: "0.08em" }}
        >
          Conseil :
        </span>{" "}
        Restez discipliné et protégez votre capital. La cohérence est la clé du succès à long terme.
      </p>
    </div>
  )
}

export function SummaryBar() {
  return (
    <div
      className="rounded-2xl border px-6 py-5"
      style={{ background: "#0B0F19", borderColor: "#1f2937" }}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:divide-x xl:divide-border">
        {summaryStats.map((stat) => {
          const Icon = icons[stat.icon]
          const isPositive = stat.deltaTone === "positive"

          return (
            <div key={stat.key} className="flex items-center gap-4 xl:px-6 xl:first:pl-0">
              {/* Icon */}
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ background: "rgba(249,115,22,0.15)" }}
              >
                <Icon className="h-5 w-5" style={{ color: "#f97316" }} strokeWidth={1.75} />
              </div>

              {/* Text */}
              <div className="min-w-0 flex flex-col justify-center gap-0.5">
                <p className="text-xs font-medium" style={{ color: "#6b7280" }}>
                  {stat.label}
                </p>
                {stat.value && (
                  <p
                    className="font-bold leading-tight"
                    style={{
                      color: "#ffffff",
                      fontSize: stat.value.length > 8 ? "1.25rem" : "1.5rem",
                    }}
                  >
                    {stat.value}
                  </p>
                )}
                <p
                  className="text-xs font-medium leading-tight"
                  style={{ color: isPositive ? "#22c55e" : "#ef4444" }}
                >
                  {stat.delta}
                </p>
              </div>
            </div>
          )
        })}
      </div>
      {/* Intégration du composant PremiumTip */}
      <PremiumTip />
    </div>
  )
}
