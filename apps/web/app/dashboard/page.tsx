"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PostsList } from "@/components/posts-list"

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Dashboard</h1>
            <p className="text-muted-foreground">Manage your LinkedIn content and schedule posts</p>
          </div>
          <PostsList />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
