"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Plus } from "lucide-react"
import { AddProjectModal } from "./add-project-modal"
import { ProjectDetailModal } from "./project-detail-modal"

const initialProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management and payment processing.",
    detailedDescription:
      "A comprehensive e-commerce platform built with Next.js and Stripe. Features include real-time inventory management, secure payment processing, user authentication, and an admin dashboard for managing products and orders.",
    image: "/modern-ecommerce-dashboard.png",
    thumbnail: "/modern-ecommerce-dashboard.png",
    images: [],
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    type: "code",
    year: "2024",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates and team collaboration features.",
    detailedDescription:
      "A real-time collaborative task management application. Built with React and Node.js, it features WebSocket integration for live updates, team collaboration tools, and a beautiful Kanban board interface.",
    image: "/clean-task-management-interface-with-kanban-board.jpg",
    thumbnail: "/clean-task-management-interface-with-kanban-board.jpg",
    images: [],
    tags: ["React", "Node.js", "Socket.io"],
    type: "code",
    year: "2024",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 3,
    title: "Weather Analytics Dashboard",
    description: "Data visualization platform for weather patterns with interactive charts and forecasting.",
    detailedDescription:
      "An advanced weather analytics platform with interactive data visualization. Uses D3.js for charts, Python for backend processing, and Vue.js for the frontend interface.",
    image: "/weather-analytics-dashboard-with-charts-and-maps.jpg",
    thumbnail: "/weather-analytics-dashboard-with-charts-and-maps.jpg",
    images: [],
    tags: ["Vue.js", "D3.js", "Python"],
    type: "code",
    year: "2023",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 4,
    title: "Social Media Scheduler",
    description: "Content scheduling platform for multiple social media platforms with analytics tracking.",
    detailedDescription:
      "A powerful social media management tool that allows scheduling posts across multiple platforms. Includes analytics tracking, content calendar, and team collaboration features.",
    image: "/social-media-scheduling-interface-with-calendar-vi.jpg",
    thumbnail: "/social-media-scheduling-interface-with-calendar-vi.jpg",
    images: [],
    tags: ["React", "Express", "MongoDB"],
    type: "code",
    year: "2023",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 5,
    title: "AI Chat Interface",
    description: "Conversational AI interface with natural language processing and context awareness.",
    detailedDescription:
      "A modern AI chat interface powered by OpenAI. Features include context awareness, conversation history, and a beautiful responsive design.",
    image: "/modern-ai-chat-interface-with-message-bubbles.jpg",
    thumbnail: "/modern-ai-chat-interface-with-message-bubbles.jpg",
    images: [],
    tags: ["Next.js", "OpenAI", "Tailwind"],
    type: "code",
    year: "2024",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "Personal portfolio website with dynamic content management and blog functionality.",
    detailedDescription:
      "A modern portfolio website built with Gatsby and GraphQL. Features include dynamic content management, blog functionality, and optimized performance.",
    image: "/minimalist-portfolio-website.png",
    thumbnail: "/minimalist-portfolio-website.png",
    images: [],
    tags: ["Gatsby", "GraphQL", "Netlify"],
    type: "code",
    year: "2023",
    demoLink: "#",
    links: {
      demo: "#",
      github: "#",
    },
  },
]

export function ProjectGrid() {
  const [projects, setProjects] = useState(initialProjects)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  const handleAddProject = (newProject: any) => {
    setProjects([newProject, ...projects])
  }

  const handleProjectClick = (project: any) => {
    setSelectedProject(project)
    setIsDetailModalOpen(true)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-l-2 border-primary pl-4">
        <div>
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Selected Work</h2>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="group overflow-hidden border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => handleProjectClick(project)}
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={project.thumbnail || project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <h3 className="font-semibold text-lg text-balance">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
                <span className="text-xs text-muted-foreground ml-4">{project.year}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string, tagIndex: number) => (
                  <Badge key={tagIndex} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                {project.demoLink && project.demoLink !== "#" && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Demo
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddProjectModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddProject} />

      <ProjectDetailModal
        project={selectedProject}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />
    </div>
  )
}
