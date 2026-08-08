import type { ReactNode } from "react"
import { Sidebar } from "@/components/settings/sidebar"
import { SettingsHeader } from "@/components/settings/settings-header"
import { SubscriptionPanel } from "@/components/settings/subscription-panel"

// This layout wraps every /settings/* page. Each page below only needs to
// render its own cards — the sidebar, header, and subscription aside are
// shared here so they don't get rebuilt (or drift out of sync) per page.
export default function SettingsLayout({ children }: { children: ReactNode }) {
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
              {children}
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