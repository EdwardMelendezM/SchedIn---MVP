"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Textarea } from "@workspace/ui/components/textarea"
import { Label } from "@workspace/ui/components/label"
import { Input } from "@workspace/ui/components/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select"
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { useAuth } from "@/components/auth-guard"
import { Calendar, Clock, ImageIcon, Send, X, FileVideo, Save } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

interface PostComposerProps {
  postId?: string
}

interface LinkedInAccount {
  id: string
  name: string
  avatar: string
  type: "personal" | "company"
  followers?: number
}

// Mock LinkedIn accounts
const mockAccounts: LinkedInAccount[] = [
  {
    id: "personal",
    name: "Demo User",
    avatar: "/professional-headshot.png",
    type: "personal",
    followers: 1250,
  },
  {
    id: "company",
    name: "Demo Company",
    avatar: "/company-logo.jpg",
    type: "company",
    followers: 5400,
  },
]

export function PostComposer({ postId }: PostComposerProps) {
  const [content, setContent] = useState("")
  const [selectedAccount, setSelectedAccount] = useState<string>("personal")
  const [scheduledDate, setScheduledDate] = useState("")
  const [scheduledTime, setScheduledTime] = useState("")
  const [media, setMedia] = useState<File | null>(null)
  const [mediaPreview, setMediaPreview] = useState<string | null>(null)
  const [isScheduled, setIsScheduled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { user } = useAuth()

  const CHARACTER_LIMIT = 3000
  const characterCount = content.length
  const isOverLimit = characterCount > CHARACTER_LIMIT

  // Load existing post data if editing
  useEffect(() => {
    if (postId) {
      // In a real app, this would fetch the post data
      // For now, we'll just set some mock data
      setContent("This is an existing post being edited...")
      setSelectedAccount("personal")
    }
  }, [postId])

  const handleMediaUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setMedia(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setMediaPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeMedia = () => {
    setMedia(null)
    setMediaPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleScheduleToggle = () => {
    setIsScheduled(!isScheduled)
    if (!isScheduled) {
      // Set default to tomorrow at 9 AM
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(9, 0, 0, 0)

      setScheduledDate(tomorrow.toISOString().split("T")[0] ?? "")
      setScheduledTime("09:00")
    } else {
      setScheduledDate("")
      setScheduledTime("")
    }
  }

  const handleSaveDraft = async () => {
    setIsLoading(true)
    // Mock save draft
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 1000)
  }

  const handlePublish = async () => {
    if (isOverLimit) return

    setIsLoading(true)
    // Mock publish/schedule
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 1500)
  }

  const selectedAccountData = mockAccounts.find((acc) => acc.id === selectedAccount)

  const getScheduledDateTime = () => {
    if (!scheduledDate || !scheduledTime) return null
    return new Date(`${scheduledDate}T${scheduledTime}:00`)
  }

  const isValidSchedule = () => {
    const scheduleTime = getScheduledDateTime()
    return scheduleTime && scheduleTime > new Date()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Account Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Post As</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedAccount} onValueChange={setSelectedAccount}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mockAccounts.map((account) => (
                <SelectItem key={account.id} value={account.id}>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={account.avatar || "/placeholder.svg"} alt={account.name} />
                      <AvatarFallback>{account.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">{account.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {account.type === "personal" ? "Personal" : "Company"} • {account.followers?.toLocaleString()}{" "}
                        followers
                      </span>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Post Composer */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Compose Post</CardTitle>
            <div className="flex items-center gap-2">
              <span className={cn("text-sm", isOverLimit ? "text-destructive" : "text-muted-foreground")}>
                {characterCount}/{CHARACTER_LIMIT}
              </span>
              {isOverLimit && (
                <Badge variant="destructive" className="text-xs">
                  Over limit
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Selected Account Preview */}
          {selectedAccountData && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Avatar className="h-8 w-8">
                <AvatarImage src={selectedAccountData.avatar || "/placeholder.svg"} alt={selectedAccountData.name} />
                <AvatarFallback>{selectedAccountData.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{selectedAccountData.name}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedAccountData.followers?.toLocaleString()} followers
                </p>
              </div>
            </div>
          )}

          {/* Content Textarea */}
          <div className="space-y-2">
            <Label htmlFor="content">Post Content</Label>
            <Textarea
              id="content"
              placeholder="What's on your mind? Share your thoughts, insights, or updates with your network..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={cn(
                "min-h-[120px] resize-none",
                isOverLimit && "border-destructive focus-visible:ring-destructive",
              )}
            />
          </div>

          {/* Media Upload */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={!!media}
              >
                <ImageIcon className="mr-2 h-4 w-4" />
                Add Image
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={!!media}
              >
                <FileVideo className="mr-2 h-4 w-4" />
                Add Video
              </Button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleMediaUpload}
              className="hidden"
            />

            {mediaPreview && (
              <div className="relative">
                <div className="relative rounded-lg overflow-hidden border">
                  {media?.type.startsWith("image/") ? (
                    <img
                      src={mediaPreview || "/placeholder.svg"}
                      alt="Upload preview"
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <video src={mediaPreview} className="w-full h-48 object-cover" controls />
                  )}
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={removeMedia}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {media?.name} ({(media?.size || 0 / 1024 / 1024).toFixed(1)} MB)
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scheduling */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Publishing Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant={isScheduled ? "outline" : "default"}
              size="sm"
              onClick={() => setIsScheduled(false)}
            >
              <Send className="mr-2 h-4 w-4" />
              Publish Now
            </Button>
            <Button
              type="button"
              variant={isScheduled ? "default" : "outline"}
              size="sm"
              onClick={handleScheduleToggle}
            >
              <Clock className="mr-2 h-4 w-4" />
              Schedule
            </Button>
          </div>

          {isScheduled && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input id="time" type="time" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
              </div>
            </div>
          )}

          {isScheduled && scheduledDate && scheduledTime && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>
                Will be published on{" "}
                {getScheduledDateTime()?.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={handleSaveDraft} disabled={isLoading || !content.trim()}>
          <Save className="mr-2 h-4 w-4" />
          Save Draft
        </Button>
        <Button
          onClick={handlePublish}
          disabled={isLoading || !content.trim() || isOverLimit || (isScheduled && !isValidSchedule())}
          className="flex-1"
        >
          {isLoading ? (
            "Processing..."
          ) : isScheduled ? (
            <>
              <Clock className="mr-2 h-4 w-4" />
              Schedule Post
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Publish Now
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
