"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@workspace/ui/components/dropdown-menu"
import { Edit, MoreHorizontal, Plus, Trash2, Send } from "lucide-react"
import { useAuth } from "@/components/auth-guard"

interface WallPost {
  id: string
  content: string
  category: "idea" | "ready" | "draft"
  account: {
    name: string
    avatar: string
    type: "personal" | "company"
  }
  media?: {
    type: "image" | "video"
    url: string
  }
}

const mockWallPosts: WallPost[] = [
  {
    id: "w1",
    content: "This is a wall post idea — maybe for next week's campaign.",
    category: "idea",
    account: {
      name: "Demo User",
      avatar: "/professional-headshot.png",
      type: "personal",
    },
  },
  {
    id: "w2",
    content: "Announce our new integration feature. Include product screenshots.",
    category: "ready",
    account: {
      name: "Demo Company",
      avatar: "/company-logo.jpg",
      type: "company",
    },
    media: {
      type: "image",
      url: "/integration.jpg",
    },
  },
]

export function WallsList() {
  const [wallPosts, setWallPosts] = useState<WallPost[]>(mockWallPosts)
  const [filter, setFilter] = useState<"all" | "idea" | "ready" | "draft">("all")
  const { user } = useAuth()

  const filtered = wallPosts.filter((post) => filter === "all" || post.category === filter)

  const handleDelete = (id: string) => {
    setWallPosts(wallPosts.filter((p) => p.id !== id))
  }

  const truncate = (text: string, max = 100) =>
    text.length > max ? text.slice(0, max) + "..." : text

  return (
    <div className="space-y-6">
      {/* Filters and create */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            All
          </Button>
          <Button variant={filter === "idea" ? "default" : "outline"} size="sm" onClick={() => setFilter("idea")}>
            Ideas
          </Button>
          <Button variant={filter === "ready" ? "default" : "outline"} size="sm" onClick={() => setFilter("ready")}>
            Ready
          </Button>
          <Button variant={filter === "draft" ? "default" : "outline"} size="sm" onClick={() => setFilter("draft")}>
            Drafts
          </Button>
        </div>
        <Link href="/walls/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Wall Post
          </Button>
        </Link>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No posts found in this category.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((post) => (
            <Card key={post.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Account info */}
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={post.account.avatar} />
                        <AvatarFallback>{post.account.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{post.account.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{post.account.type} Account</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-sm text-muted-foreground">
                      {truncate(post.content)}
                    </div>

                    {/* Media */}
                    {post.media && (
                      <div className="text-xs text-muted-foreground">
                        {post.media.type === "image" ? "📷" : "🎥"} Media attached
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/walls/edit/${post.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Send className="mr-2 h-4 w-4" />
                        Schedule
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(post.id)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
