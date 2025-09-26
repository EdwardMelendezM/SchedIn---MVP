"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Linkedin } from "lucide-react"
import type React from "react"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLinkedInConnect = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate LinkedIn OAuth
    setTimeout(() => {
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: "demo@example.com",
          linkedinConnected: true,
          linkedinAccount: {
            name: "Demo User",
            avatar: "/professional-headshot.png",
          },
        }),
      )
      window.location.href = "/dashboard"
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600">
            <Linkedin className="h-7 w-7 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome</CardTitle>
          <CardDescription>Sign in securely with LinkedIn to continue</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLinkedInConnect} className="space-y-4">
            <Button
              type="submit"
              variant="outline"
              className="w-full flex items-center justify-center"
              disabled={isLoading}
              aria-label="Sign in with LinkedIn"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              {isLoading ? "Connecting to LinkedIn..." : "Continue with LinkedIn"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
