"use client"

import { MapPin, Briefcase, Users } from "lucide-react"

interface JobCardProps {
  job: {
    id: number
    title: string
    company: string
    location: string
    type: string
    salary: string
    description: string
    logo: string
    posted: string
    applicants: number
  }
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition cursor-pointer">
      <div className="flex gap-4 mb-4">
        <img src={job.logo || "/placeholder.svg"} alt={job.company} className="w-16 h-16 rounded-lg object-cover" />
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground">{job.title}</h3>
          <p className="text-sm text-muted-foreground">{job.company}</p>
          <p className="text-xs text-muted-foreground mt-1">{job.posted}</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition">
          Apply
        </button>
      </div>

      <p className="text-foreground text-sm mb-4 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <MapPin size={16} />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Briefcase size={16} />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={16} />
          <span>{job.applicants} applicants</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-sm font-medium text-foreground">{job.salary}</p>
      </div>
    </div>
  )
}
