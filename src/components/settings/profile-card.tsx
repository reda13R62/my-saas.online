import { User, Camera, Pencil, CalendarDays, ShieldCheck } from "lucide-react"
import {
  SettingsCard,
  CardHeader,
  CardContent,
  StatusBadge,
} from "./settings-card"

export function ProfileCard() {
  return (
    <SettingsCard>
      <CardHeader
        icon={<User className="h-4 w-4" />}
        title="Profile"
      />

      <CardContent>

        {/*
          NOTE: This card lives inside a 2-column grid (xl:grid-cols-2) next to
          AccountTierCard, so its real rendered width is much narrower than the
          viewport. Using viewport breakpoints here (lg:flex-row, sm:grid-cols-2)
          caused the row layout / 2-col stats to switch on based on screen size
          even though the card itself never had the room — hence the squished
          name/email and overlapping stat boxes. Keeping this stacked at every
          breakpoint makes it correct regardless of grid width or device.
        */}

        <div className="flex flex-col items-center gap-6 text-center">

          {/* Avatar */}

          <div className="relative shrink-0">

            <div
              className="
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-gradient-to-br
                from-primary
                via-primary/90
                to-primary/60
                text-3xl
                font-bold
                text-primary-foreground
                shadow-xl
                shadow-primary/20
                ring-4
                ring-primary/15
              "
            >
              AM
            </div>

            <button
              className="
                absolute
                bottom-1
                right-1
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border-2
                border-background
                bg-card
                shadow-lg
                transition-all
                hover:bg-primary
                hover:text-primary-foreground
                active:scale-95
              "
            >
              <Camera className="h-4 w-4" />
            </button>

          </div>

          {/* Profile Info */}

          <div className="w-full min-w-0">

            <h2 className="truncate text-2xl font-bold tracking-tight text-foreground">
              Alex Morgan
            </h2>

            <p className="mt-1 truncate text-sm text-muted-foreground">
              alex@proppulse.com
            </p>

            {/* Badges */}

            <div className="mt-4 flex flex-wrap justify-center gap-2">

              <StatusBadge
                label="Elite Trader"
                tone="primary"
                dot
              />

              <StatusBadge
                label="Verified"
                tone="success"
                dot
              />

            </div>

            {/* Stats */}

            <div className="mt-6 grid grid-cols-1 gap-3">

              <div className="rounded-xl border border-border bg-secondary/20 p-4">

                <div className="flex items-center justify-center gap-2">

                  <CalendarDays className="h-4 w-4 shrink-0 text-primary" />

                  <span className="text-sm font-medium">
                    Member since
                  </span>

                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  May 2024
                </p>

              </div>

              <div className="rounded-xl border border-border bg-secondary/20 p-4">

                <div className="flex items-center justify-center gap-2">

                  <ShieldCheck className="h-4 w-4 shrink-0 text-success" />

                  <span className="text-sm font-medium">
                    Account Status
                  </span>

                </div>

                <p className="mt-2 text-sm font-semibold text-success">
                  Verified
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Button */}

        <button
          className="
            mt-8
            flex
            h-12
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-primary
            to-primary/90
            text-sm
            font-semibold
            text-primary-foreground
            shadow-lg
            shadow-primary/20
            transition-all
            duration-200
            hover:scale-[1.02]
            hover:shadow-xl
            active:scale-[0.98]
          "
        >
          <Pencil className="h-4 w-4" />
          Edit Profile
        </button>

      </CardContent>
    </SettingsCard>
  )
}