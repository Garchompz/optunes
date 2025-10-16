"use client"

import { Navbar } from "@/components/navbar"
import { FeedPost } from "@/components/feed-post"
import { SidebarWidget } from "@/components/sidebar-widget"

export default function HomePage() {
  const feedPosts = [
    {
      id: 1,
      author: "Sarah Chen",
      role: "Product Designer at Tech Corp",
      avatar: "/professional-woman-avatar.jpg",
      timestamp: "2 hours ago",
      content:
        "Just launched our new design system! Excited to share how we improved our component library by 40% and reduced design-to-dev handoff time.",
      image: "/design-system-showcase.jpg",
      likes: 342,
      comments: 28,
      shares: 15,
    },
    {
      id: 2,
      author: "Marcus Johnson",
      role: "Senior Engineer at StartupXYZ",
      avatar: "/professional-man-avatar.jpg",
      timestamp: "4 hours ago",
      content:
        "Thoughts on the future of AI in software development? I believe the next wave will focus on developer experience and reducing cognitive load.",
      likes: 521,
      comments: 67,
      shares: 42,
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      role: "Product Manager at InnovateCo",
      avatar: "/professional-woman-avatar-2.jpg",
      timestamp: "6 hours ago",
      content:
        "Celebrating a milestone: our team just shipped the biggest feature release of the year! Grateful for the amazing collaboration across design, engineering, and marketing.",
      image: "/team-celebration-office.jpg",
      likes: 892,
      comments: 104,
      shares: 89,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex pt-16">
        {/* Main Feed */}
        <div className="flex-1 max-w-2xl mx-auto px-4 py-6">
          {/* Create Post Card */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-sm">
            <div className="flex gap-4">
              <img src="/user-avatar.jpg" alt="Your avatar" className="w-12 h-12 rounded-full" />
              <input
                type="text"
                placeholder="Start a post, try writing with AI"
                className="flex-1 bg-background border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:bg-background rounded py-2 transition">
                <span>📷</span> Photo
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:bg-background rounded py-2 transition">
                <span>🎥</span> Video
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:bg-background rounded py-2 transition">
                <span>📝</span> Article
              </button>
            </div>
          </div>

          {/* Feed Posts */}
          <div className="space-y-4">
            {feedPosts.map((post) => (
              <FeedPost key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block w-80 px-4 py-6">
          <SidebarWidget
            title="Trending now"
            items={[
              { label: "#WebDevelopment", count: "45.2K posts" },
              { label: "#AI", count: "128.5K posts" },
              { label: "#ProductDesign", count: "32.1K posts" },
              { label: "#StartupLife", count: "89.3K posts" },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
