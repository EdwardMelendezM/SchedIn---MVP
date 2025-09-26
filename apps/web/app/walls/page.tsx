// app/walls/page.tsx
"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { WallsList } from "@/components/wall-list"

export default function WallsPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Walls</h1>
            <p className="text-muted-foreground">Manage reusable post templates or ideas.</p>
          </div>
          <WallsList />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
