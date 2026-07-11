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
    <div className="min-h-screen bg-background lg:flex">
      {/* Left — Sidebar Navigation */}
      <Sidebar />

      {/* Right side: main content + subscription panel */}
      <div className="flex flex-1 flex-col gap-6 p-5 sm:p-6 xl:flex-row xl:gap-8">
        {/* Center — Main Content */}
        <main className="flex flex-1 flex-col gap-6">
          <SettingsHeader />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ProfileCard />
            <AccountTierCard />
            <div className="md:col-span-2">
              <TradingPreferencesCard />
            </div>
            <SecuritySettingsCard />
            <NotificationPreferencesCard />
          </div>

          <ActionButtons />
        </main>

        {/* Right — Subscription Panel */}
        <SubscriptionPanel />
      </div>
    </div>
  )
}