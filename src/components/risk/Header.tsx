import { Calendar, ChevronDown, Shield } from 'lucide-react'
import { ProfileMenu } from '@/components/profile-menu'
import { NotificationDropdown } from '@/components/notification-dropdown'

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-black">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card">
          <Shield size={20} className="text-orange" />
        </div>
        <div>
          <h1 className="text-[15px] font-bold text-foreground leading-tight">Risk Management</h1>
          <p className="text-[11px] text-muted-foreground leading-tight">
            Advanced risk analytics and position management system
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Date Range */}
        <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-[13px] text-foreground hover:bg-accent transition-colors">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>May 18 – May 24, 2025</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground ml-1" />
        </button>

        {/* Notifications */}
        <NotificationDropdown />

        {/* User */}
        <ProfileMenu />
      </div>
    </header>
  )
}