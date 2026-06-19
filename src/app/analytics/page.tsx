"use client"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="ml-[232px]">
        <div className="px-6 py-6">
          <h1 className="text-[22px] font-bold text-foreground">Analytics</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            Explore analytics insights.
          </p>

          {/* Content was restored minimally because the referenced analytics components are not present in this repo snapshot. */}
          <div className="mt-6 rounded-2xl border border-gray-800 bg-[#0D1117] p-6">
            <p className="text-[13px] text-muted-foreground">No analytics widgets found.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

