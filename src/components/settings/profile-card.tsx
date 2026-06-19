import { User, Crown, Camera, CheckCircle2, Pencil } from "lucide-react"
import { SectionCard, SectionTitle } from "./section-card"

// Profile card with avatar, name, tier badge and verification
export function ProfileCard() {
  return (
    <SectionCard>
      <SectionTitle icon={<User className="h-4 w-4" />}>Profile</SectionTitle>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-3xl font-bold text-primary-foreground glow-primary-soft">
            AM
          </div>
          <button
            aria-label="Change photo"
            className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-secondary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>

        {/* Details */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground">Alex Morgan</h2>
          <p className="text-sm text-muted-foreground">alex@proppulse.com</p>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary/15 px-3 py-1.5 text-sm font-semibold text-primary">
            <Crown className="h-4 w-4" />
            Elite Trader
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div>
              <span className="text-muted-foreground">Member since</span>
              <p className="font-medium text-foreground">May 15, 2024 (1 year 3 months)</p>
            </div>
            <div className="flex items-center gap-1.5 font-medium text-success">
              <CheckCircle2 className="h-4 w-4" />
              Verified
            </div>
          </div>
        </div>
      </div>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]">
        <Pencil className="h-4 w-4" />
        Edit Profile
      </button>
    </SectionCard>
  )
}
