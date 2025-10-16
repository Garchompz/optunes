"use client"

import { Heart, MessageCircle, Share2 } from "lucide-react"

interface FeedPostProps {
  post: {
    id: number
    author: string
    role: string
    avatar: string
    timestamp: string
    content: string
    image?: string
    likes: number
    comments: number
    shares: number
  }
}

export function FeedPost({ post }: FeedPostProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <img src={post.avatar || "/placeholder.svg"} alt={post.author} className="w-12 h-12 rounded-full" />
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{post.author}</h3>
          <p className="text-sm text-muted-foreground">{post.role}</p>
          <p className="text-xs text-muted-foreground mt-1">{post.timestamp}</p>
        </div>
        <button className="text-muted-foreground hover:text-foreground">⋯</button>
      </div>

      {/* Content */}
      <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

      {/* Image */}
      {post.image && (
        <img
          src={post.image || "/placeholder.svg"}
          alt="Post content"
          className="w-full rounded-lg mb-4 object-cover max-h-96"
        />
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border text-muted-foreground text-sm">
        <button className="flex items-center gap-2 hover:text-primary transition flex-1 py-2 justify-center">
          <Heart size={18} />
          <span>{post.likes}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-primary transition flex-1 py-2 justify-center">
          <MessageCircle size={18} />
          <span>{post.comments}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-primary transition flex-1 py-2 justify-center">
          <Share2 size={18} />
          <span>{post.shares}</span>
        </button>
      </div>
    </div>
  )
}
