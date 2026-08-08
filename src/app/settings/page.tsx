import { Sidebar } from "@/components/settings/sidebar"
import { SettingsHeader } from "@/components/settings/settings-header"
import { ProfileCard } from "@/components/settings/profile-card"
import { AccountTierCard } from "@/components/settings/account-tier-card"
import { TradingPreferencesCard } from "@/components/settings/trading-preferences-card"
import { SecuritySettingsCard } from "@/components/settings/security-settings-card"
import { NotificationPreferencesCard } from "@/components/settings/notification-preferences-card"
import { ActionButtons } from "@/components/settings/action-buttons"
import { SubscriptionPanel } from "@/components/settings/subscription-panel"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Layout */}
        <div className="flex min-w-0 flex-1 flex-col xl:flex-row">
          {/* Main Content */}
          <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8 xl:pr-6">
            <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">

              <SettingsHeader />

              {/* Cards */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <ProfileCard />

                <AccountTierCard />

                {/* Full Width */}
                <div className="xl:col-span-2">
                  <TradingPreferencesCard />
                </div>

                <SecuritySettingsCard />

                <NotificationPreferencesCard />

              </div>

              <ActionButtons />

            </div>
          </main>

          {/* Right Panel */}
          <aside
            className="
              w-full
              border-t
              border-border
              bg-background
              xl:w-[400px]
              xl:border-l
              xl:border-t-0
              xl:sticky
              xl:top-0
              xl:h-screen
              xl:overflow-y-auto
              xl:shrink-0
            "
          >
            <div className="p-4 sm:p-6">
              <SubscriptionPanel />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}