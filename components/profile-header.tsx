import { Badge } from "@/components/ui/badge"
import { ProfileBanner } from "./profile-banner"

export function ProfileHeader() {
  return (
    <div className="space-y-6">
      <ProfileBanner />

      {/* Profile Info - with top padding to account for overlapping picture */}
      <div className="pt-20 md:pt-24 space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-balance mb-2">Alex Chen</h1>
          <p className="text-xl text-muted-foreground mb-4">Full Stack Developer</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            I build accessible, pixel-perfect digital experiences for the web.
          </p>
        </div>

        <div className="space-y-4">
          <div className="border-l-2 border-primary pl-4">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">About</h2>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful
            design with robust engineering. My favorite work lies at the intersection of design and development,
            creating experiences that not only look great but are meticulously built for performance and usability.
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed">
            Currently, I'm a Senior Full-Stack Engineer at <span className="text-primary font-medium">TechCorp</span>,
            specializing in accessibility. I contribute to the creation and maintenance of UI components that power our
            platform's frontend, ensuring our platform meets web accessibility standards and best practices to deliver
            an inclusive user experience.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <Badge variant="secondary" className="text-xs">
              JavaScript
            </Badge>
            <Badge variant="secondary" className="text-xs">
              TypeScript
            </Badge>
            <Badge variant="secondary" className="text-xs">
              React
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Next.js
            </Badge>
          </div>
        </div>
      </div>
    </div>
  )
}
