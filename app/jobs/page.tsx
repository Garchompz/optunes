"use client"

import { Navbar } from "@/components/navbar"
import { JobCard } from "@/components/job-card"
import { SidebarWidget } from "@/components/sidebar-widget"
import { Search, Sliders } from "lucide-react"

export default function JobsPage() {
  const jobs = [
    {
      id: 1,
      title: "Senior Product Designer",
      company: "Tech Corp",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$150K - $180K",
      description:
        "We are looking for an experienced Product Designer to lead our design system and create beautiful user experiences.",
      logo: "/placeholder.svg?key=design1",
      posted: "2 days ago",
      applicants: 342,
    },
    {
      id: 2,
      title: "Full Stack Engineer",
      company: "StartupXYZ",
      location: "Remote",
      type: "Full-time",
      salary: "$120K - $160K",
      description:
        "Join our fast-growing startup and help us build the next generation of AI-powered tools. Experience with React and Node.js required.",
      logo: "/placeholder.svg?key=startup1",
      posted: "1 day ago",
      applicants: 521,
    },
    {
      id: 3,
      title: "Product Manager",
      company: "InnovateCo",
      location: "New York, NY",
      type: "Full-time",
      salary: "$140K - $170K",
      description:
        "Lead product strategy and roadmap for our flagship platform. We need someone with 5+ years of PM experience.",
      logo: "/placeholder.svg?key=innovate1",
      posted: "3 days ago",
      applicants: 289,
    },
    {
      id: 4,
      title: "UX Researcher",
      company: "Design Studio",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$110K - $140K",
      description:
        "Conduct user research and usability testing to inform product decisions. Help us understand our users better.",
      logo: "/placeholder.svg?key=research1",
      posted: "1 week ago",
      applicants: 156,
    },
    {
      id: 5,
      title: "DevOps Engineer",
      company: "CloudTech",
      location: "Remote",
      type: "Full-time",
      salary: "$130K - $165K",
      description:
        "Manage and optimize our cloud infrastructure. Experience with AWS, Docker, and Kubernetes required.",
      logo: "/placeholder.svg?key=cloud1",
      posted: "4 days ago",
      applicants: 198,
    },
    {
      id: 6,
      title: "Data Scientist",
      company: "Analytics Pro",
      location: "Boston, MA",
      type: "Full-time",
      salary: "$135K - $175K",
      description: "Build machine learning models to drive business insights. Python and SQL expertise required.",
      logo: "/placeholder.svg?key=data1",
      posted: "5 days ago",
      applicants: 412,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex pt-16">
        {/* Main Content */}
        <div className="flex-1 max-w-3xl mx-auto px-4 py-6">
          {/* Search and Filter */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-sm">
            <div className="flex gap-3 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Search jobs by title, company, or skills"
                  className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg hover:bg-accent transition">
                <Sliders size={18} />
                <span className="text-sm">Filters</span>
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium hover:bg-primary/20 transition">
                Full-time
              </button>
              <button className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium hover:bg-accent transition">
                Remote
              </button>
              <button className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium hover:bg-accent transition">
                Entry Level
              </button>
              <button className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium hover:bg-accent transition">
                Mid Level
              </button>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block w-80 px-4 py-6">
          <SidebarWidget
            title="Popular searches"
            items={[
              { label: "Product Designer", count: "2.3K jobs" },
              { label: "Full Stack Engineer", count: "5.1K jobs" },
              { label: "Product Manager", count: "1.8K jobs" },
              { label: "Data Scientist", count: "3.2K jobs" },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
