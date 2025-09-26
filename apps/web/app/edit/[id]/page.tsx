"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PostComposer } from "@/components/post-composer"

export default function EditPage({ params }: { params: { id: string } }) {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Edit Post</h1>
            <p className="text-muted-foreground">Update your LinkedIn content</p>
          </div>
          <PostComposer postId={params.id} />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
