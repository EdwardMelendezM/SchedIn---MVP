"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Alert, AlertDescription } from "@workspace/ui/components/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog"
import { useAuth } from "@/components/auth-guard"
import { Building2, CheckCircle, Linkedin, Plus, Trash2, Users, AlertTriangle } from "lucide-react"

interface LinkedInAccount {
  id: string
  name: string
  avatar: string
  type: "personal" | "company"
  followers: number
  connectedAt: string
  isActive: boolean
  permissions: string[]
}

// Mock LinkedIn accounts data
const mockLinkedInAccounts: LinkedInAccount[] = [
  {
    id: "personal-123",
    name: "Demo User",
    avatar: "/professional-headshot.png",
    type: "personal",
    followers: 1250,
    connectedAt: "2024-01-01T00:00:00Z",
    isActive: true,
    permissions: ["r_liteprofile", "w_member_social"],
  },
  {
    id: "company-456",
    name: "Demo Company",
    avatar: "/company-logo.jpg",
    type: "company",
    followers: 5400,
    connectedAt: "2024-01-05T00:00:00Z",
    isActive: true,
    permissions: ["r_organization_social", "w_organization_social"],
  },
]

export function LinkedInAccountSettings() {
  const [accounts, setAccounts] = useState<LinkedInAccount[]>(mockLinkedInAccounts)
  const [isConnecting, setIsConnecting] = useState(false)
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null)
  const { user } = useAuth()

  const handleConnectAccount = () => {
    setIsConnecting(true)
    // Mock LinkedIn OAuth flow
    setTimeout(() => {
      const newAccount: LinkedInAccount = {
        id: `new-${Date.now()}`,
        name: "New LinkedIn Account",
        avatar: "/placeholder.svg",
        type: "personal",
        followers: 850,
        connectedAt: new Date().toISOString(),
        isActive: true,
        permissions: ["r_liteprofile", "w_member_social"],
      }
      setAccounts([...accounts, newAccount])
      setIsConnecting(false)
    }, 2000)
  }

  const handleDisconnectAccount = (accountId: string) => {
    setDisconnectingId(accountId)
    // Mock disconnect process
    setTimeout(() => {
      setAccounts(accounts.filter((acc) => acc.id !== accountId))
      setDisconnectingId(null)
    }, 1000)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getAccountIcon = (type: "personal" | "company") => {
    return type === "company" ? Building2 : Users
  }

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Alert>
        <CheckCircle className="h-4 w-4" />
        <AlertDescription>
          You have {accounts.length} LinkedIn account{accounts.length !== 1 ? "s" : ""} connected. You can post to any
          of these accounts from the composer.
        </AlertDescription>
      </Alert>

      {/* Connected Accounts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Connected LinkedIn Accounts</CardTitle>
              <CardDescription>Manage your connected LinkedIn personal and company accounts</CardDescription>
            </div>
            <Button onClick={handleConnectAccount} disabled={isConnecting}>
              <Plus className="mr-2 h-4 w-4" />
              {isConnecting ? "Connecting..." : "Connect Account"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {accounts.length === 0 ? (
            <div className="text-center py-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Linkedin className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No accounts connected</h3>
              <p className="mt-2 text-muted-foreground">Connect your LinkedIn account to start managing your content</p>
              <Button className="mt-4" onClick={handleConnectAccount} disabled={isConnecting}>
                <Linkedin className="mr-2 h-4 w-4" />
                {isConnecting ? "Connecting..." : "Connect LinkedIn"}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {accounts.map((account) => {
                const AccountIcon = getAccountIcon(account.type)
                return (
                  <div
                    key={account.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={account.avatar || "/placeholder.svg"} alt={account.name} />
                        <AvatarFallback>{account.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{account.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            <AccountIcon className="mr-1 h-3 w-3" />
                            {account.type === "personal" ? "Personal" : "Company"}
                          </Badge>
                          {account.isActive && (
                            <Badge variant="default" className="text-xs bg-green-100 text-green-800 border-green-200">
                              Active
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{account.followers.toLocaleString()} followers</span>
                          <span>Connected {formatDate(account.connectedAt)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          <span>Publishing permissions granted</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" disabled={disconnectingId === account.id}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            {disconnectingId === account.id ? "Disconnecting..." : "Disconnect"}
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Disconnect LinkedIn Account</DialogTitle>
                            <DialogDescription>
                              Are you sure you want to disconnect "{account.name}"? You won't be able to post to this
                              account until you reconnect it.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                            <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                            <div className="space-y-1">
                              <p className="text-sm font-medium">This will:</p>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Remove this account from your composer options</li>
                                <li>• Cancel any scheduled posts for this account</li>
                                <li>• Revoke publishing permissions</li>
                              </ul>
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogTrigger asChild>
                              <Button variant="outline">Cancel</Button>
                            </DialogTrigger>
                            <DialogTrigger asChild>
                              <Button
                                variant="destructive"
                                onClick={() => handleDisconnectAccount(account.id)}
                                disabled={disconnectingId === account.id}
                              >
                                {disconnectingId === account.id ? "Disconnecting..." : "Disconnect Account"}
                              </Button>
                            </DialogTrigger>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Permissions Info */}
      <Card>
        <CardHeader>
          <CardTitle>Permissions & Privacy</CardTitle>
          <CardDescription>Information about what permissions we request and how we use them</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Profile Information</h4>
                <p className="text-sm text-muted-foreground">
                  We access your basic profile information (name, photo) to display your account in the composer
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Publishing Permissions</h4>
                <p className="text-sm text-muted-foreground">
                  We can create posts on your behalf when you publish or schedule content
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Company Page Access</h4>
                <p className="text-sm text-muted-foreground">
                  For company accounts, we can post to pages you have admin access to
                </p>
              </div>
            </div>
          </div>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              You can revoke these permissions at any time by disconnecting your accounts or through your LinkedIn
              privacy settings.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}
