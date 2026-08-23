import type { LucideIcon } from "lucide-react"
import { SettingsCard, CardHeader, CardContent } from "./settings-card"

export function ComingSoonCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon
  title: string
  description: string
}) {
  return (
    <SettingsCard>
      <CardHeader icon={<Icon className="h-4 w-4" />} title={title} />

      <CardContent>
        <div className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/40 text-muted-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <p className="text-base font-semibold text-foreground">Coming Soon</p>
          <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </SettingsCard>
  )
}