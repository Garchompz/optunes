import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "2024 — Present",
    title: "Senior Frontend Engineer, Accessibility",
    company: "TechCorp",
    description:
      "Build and maintain critical components used to construct TechCorp's frontend, across the whole product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.",
    tags: ["JavaScript", "TypeScript", "React", "Storybook"],
  },
  {
    period: "2022 — 2024",
    title: "Full Stack Developer",
    company: "StartupXYZ",
    description:
      "Developed and maintained web applications using modern JavaScript frameworks. Led the migration from legacy systems to React-based architecture, improving performance by 40%.",
    tags: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
]

export function ExperienceSection() {
  return (
    <div className="space-y-6">
      <div className="border-l-2 border-primary pl-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Experience</h2>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{exp.period}</p>
              <h3 className="font-medium text-sm">{exp.title}</h3>
              <p className="text-sm text-primary">{exp.company}</p>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>

            <div className="flex flex-wrap gap-1">
              {exp.tags.map((tag, tagIndex) => (
                <Badge key={tagIndex} variant="outline" className="text-xs px-2 py-0">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
