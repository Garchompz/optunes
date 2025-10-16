"use client"

import { UserPlus, UserCheck } from "lucide-react"

interface ConnectionCardProps {
  connection: {
    id: number
    name: string
    role: string
    avatar: string
    mutualConnections: number
    isConnected: boolean
  }
}

export function ConnectionCard({ connection }: ConnectionCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div className="flex flex-col items-center text-center">
        <img
          src={connection.avatar || "/placeholder.svg"}
          alt={connection.name}
          className="w-16 h-16 rounded-full mb-3 object-cover"
        />
        <h3 className="font-semibold text-foreground">{connection.name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{connection.role}</p>
        <p className="text-xs text-muted-foreground mt-2">{connection.mutualConnections} mutual connections</p>
      </div>

      <div className="flex gap-2 mt-4">
        {connection.isConnected ? (
          <>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-accent transition">
              <UserCheck size={16} />
              Connected
            </button>
            <button className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-accent transition">
              Message
            </button>
          </>
        ) : (
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition">
            <UserPlus size={16} />
            Connect
          </button>
        )}
      </div>
    </div>
  )
}
