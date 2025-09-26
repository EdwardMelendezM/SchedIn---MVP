"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@workspace/ui/components/dropdown-menu"
import { Calendar, Clock, Edit, Eye, MoreHorizontal, Plus, Trash2 } from "lucide-react"
import { useAuth } from "@/components/auth-guard"

interface Post {
  id: string
  content: string
  status: "draft" | "scheduled" | "published"
  scheduledDate?: string
  publishedDate?: string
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

// Mock data for demonstration
const mockPosts: Post[] = [
  {
    id: "1",
    content:
      "Excited to share our latest product update! We've been working hard to improve the user experience and I think you'll love what we've built. Check out the new features and let me know what you think! #ProductUpdate #Innovation",
    status: "scheduled",
    scheduledDate: "2024-01-15T10:00:00Z",
    account: {
      name: "Demo User",
      avatar: "/professional-headshot.png",
      type: "personal",
    },
    media: {
      type: "image",
      url: "/product-update.jpg",
    },
  },
  {
    id: "2",
    content:
      "Just finished an amazing conference on AI and machine learning. The insights shared by industry leaders were incredible. Here are my top 3 takeaways from the event...",
    status: "published",
    publishedDate: "2024-01-10T14:30:00Z",
    account: {
      name: "Demo User",
      avatar: "/professional-headshot.png",
      type: "personal",
    },
  },
  {
    id: "3",
    content:
      "Working on a new blog post about the future of remote work. What are your thoughts on hybrid work models? I'd love to hear your experiences in the comments!",
    status: "draft",
    account: {
      name: "Demo User",
      avatar: "/professional-headshot.png",
      type: "personal",
    },
  },
  {
    id: "4",
    content:
      "Our team is hiring! We're looking for talented developers to join our growing company. If you're passionate about building great products and working with an amazing team, check out our open positions.",
    status: "scheduled",
    scheduledDate: "2024-01-20T09:00:00Z",
    account: {
      name: "Demo Company",
      avatar: "/company-logo.jpg",
      type: "company",
    },
  },
]

export function PostsList() {
  const [posts, setPosts] = useState<Post[]>(mockPosts)
  const [filter, setFilter] = useState<"all" | "draft" | "scheduled" | "published">("all")
  const { user } = useAuth()

  const filteredPosts = posts.filter((post) => filter === "all" || post.status === filter)

  const getStatusBadge = (status: Post["status"]) => {
    switch (status) {
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      case "scheduled":
        return <Badge variant="default">Scheduled</Badge>
      case "published":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Published
          </Badge>
        )
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDelete = (postId: string) => {
    setPosts(posts.filter((post) => post.id !== postId))
  }

  const truncateContent = (content: string, maxLength = 120) => {
    return content.length > maxLength ? content.substring(0, maxLength) + "..." : content
  }

  return (
    <div className="space-y-6">
      {/* Header with filters and create button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            All Posts
          </Button>
          <Button variant={filter === "draft" ? "default" : "outline"} size="sm" onClick={() => setFilter("draft")}>
            Drafts
          </Button>
          <Button
            variant={filter === "scheduled" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("scheduled")}
          >
            Scheduled
          </Button>
          <Button
            variant={filter === "published" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("published")}
          >
            Published
          </Button>
        </div>
        <Link href="/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Post
          </Button>
        </Link>
      </div>

      {/* Posts list */}
      {filteredPosts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Eye className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">No posts found</h3>
                <p className="text-muted-foreground">
                  {filter === "all"
                    ? "You haven't created any posts yet. Create your first post to get started!"
                    : `No ${filter} posts found. Try a different filter or create a new post.`}
                </p>
              </div>
              <Link href="/create">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Post
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Account info and status */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={post.account.avatar || "/placeholder.svg"} alt={post.account.name} />
                          <AvatarFallback>{post.account.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{post.account.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{post.account.type} Account</p>
                        </div>
                      </div>
                      {getStatusBadge(post.status)}
                    </div>

                    {/* Post content */}
                    <div className="space-y-2">
                      <p className="text-sm leading-relaxed">{truncateContent(post.content)}</p>
                      {post.media && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            {post.media.type === "image" ? "📷" : "🎥"}
                            <span className="capitalize">{post.media.type} attached</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Date info */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {post.status === "scheduled" && post.scheduledDate && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Scheduled for {formatDate(post.scheduledDate)}</span>
                        </div>
                      )}
                      {post.status === "published" && post.publishedDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Published {formatDate(post.publishedDate)}</span>
                        </div>
                      )}
                    </div>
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
                        <Link href={`/edit/${post.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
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
