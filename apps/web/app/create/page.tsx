"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PostComposer } from "@/components/post-composer"

export default function CreatePage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Create Post</h1>
            <p className="text-muted-foreground">Compose and schedule your LinkedIn content</p>
          </div>
          <PostComposer />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
