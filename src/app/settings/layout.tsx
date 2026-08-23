import type { ReactNode } from "react"
import { Sidebar } from "@/components/settings/sidebar"
import { SettingsHeader } from "@/components/settings/settings-header"

// This layout wraps every /settings/* page. Each page below only needs to
// render its own cards — the sidebar and header are shared here so they don't
// get rebuilt (or drift out of sync) per page.
export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8 xl:pr-6">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">
            <SettingsHeader />
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}