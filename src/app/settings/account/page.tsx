import { ProfileCard } from "@/components/settings/profile-card"
import { AccountTierCard } from "@/components/settings/account-tier-card"
import { ActionButtons } from "@/components/settings/action-buttons"

export default function AccountSettingsPage() {
  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ProfileCard />
        <AccountTierCard />
      </div>

      <ActionButtons />
    </>
  )
}