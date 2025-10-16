"use client"

import { Navbar } from "@/components/navbar"
import { ConnectionCard } from "@/components/connection-card"
import { SidebarWidget } from "@/components/sidebar-widget"
import { Search } from "lucide-react"

export default function NetworkPage() {
  const connections = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Product Designer at Tech Corp",
      avatar: "/placeholder.svg?key=sarah",
      mutualConnections: 12,
      isConnected: true,
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "Senior Engineer at StartupXYZ",
      avatar: "/placeholder.svg?key=marcus",
      mutualConnections: 8,
      isConnected: true,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Product Manager at InnovateCo",
      avatar: "/placeholder.svg?key=emily",
      mutualConnections: 15,
      isConnected: true,
    },
    {
      id: 4,
      name: "David Kim",
      role: "UX Researcher at Design Studio",
      avatar: "/placeholder.svg?key=david",
      mutualConnections: 5,
      isConnected: false,
    },
    {
      id: 5,
      name: "Jessica Lee",
      role: "DevOps Engineer at CloudTech",
      avatar: "/placeholder.svg?key=jessica",
      mutualConnections: 9,
      isConnected: false,
    },
    {
      id: 6,
      name: "Alex Thompson",
      role: "Data Scientist at Analytics Pro",
      avatar: "/placeholder.svg?key=alex",
      mutualConnections: 11,
      isConnected: false,
    },
    {
      id: 7,
      name: "Nina Patel",
      role: "Marketing Manager at BrandCo",
      avatar: "/placeholder.svg?key=nina",
      mutualConnections: 7,
      isConnected: true,
    },
    {
      id: 8,
      name: "Chris Wilson",
      role: "Founder at TechStartup",
      avatar: "/placeholder.svg?key=chris",
      mutualConnections: 20,
      isConnected: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex pt-16">
        {/* Main Content */}
        <div className="flex-1 max-w-3xl mx-auto px-4 py-6">
          {/* Search */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search connections by name or title"
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b border-border">
            <button className="px-4 py-3 text-sm font-medium text-primary border-b-2 border-primary">
              My Connections ({connections.filter((c) => c.isConnected).length})
            </button>
            <button className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
              Pending Requests (2)
            </button>
            <button className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
              People You May Know
            </button>
          </div>

          {/* Connections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {connections.map((connection) => (
              <ConnectionCard key={connection.id} connection={connection} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block w-80 px-4 py-6">
          <SidebarWidget
            title="Suggested connections"
            items={[
              { label: "Tech Industry", count: "2.3K people" },
              { label: "Product Design", count: "1.8K people" },
              { label: "San Francisco", count: "5.2K people" },
              { label: "Startups", count: "3.1K people" },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
