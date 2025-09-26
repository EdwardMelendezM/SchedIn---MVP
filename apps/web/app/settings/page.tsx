"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { LinkedInAccountSettings } from "@/components/linkedin-account-settings"

export default function SettingsPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Settings</h1>
            <p className="text-muted-foreground">Manage your LinkedIn accounts and preferences</p>
          </div>
          <LinkedInAccountSettings />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
