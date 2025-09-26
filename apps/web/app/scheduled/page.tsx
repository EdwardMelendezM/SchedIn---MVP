"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PostsList } from "@/components/posts-list"

export default function ScheduledPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Scheduled Posts</h1>
            <p className="text-muted-foreground">View and manage your scheduled LinkedIn content</p>
          </div>
          <div className="space-y-4">
            {/* This would filter to only show scheduled posts */}
            <PostsList />
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
