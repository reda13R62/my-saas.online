"use client"

export default function AICoachPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <div className="ml-[232px] w-[calc(100%-232px)]">
        <div className="px-6 py-6">
          <h1 className="text-[22px] font-bold text-foreground">AI Coach</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            Get AI coaching insights.
          </p>

          <div className="mt-6 rounded-2xl border border-gray-800 bg-[#0D1117] p-6">
            <p className="text-[13px] text-muted-foreground">No AI coach widgets found in the current repo snapshot.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

