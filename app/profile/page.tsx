import { Navbar } from "@/components/navbar"
import { ProfileHeader } from "@/components/profile-header"
import { ProjectGrid } from "@/components/project-grid"
import { ExperienceSection } from "@/components/experience-section"
import { SocialLinks } from "@/components/social-links"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <ProfileHeader />
            <ExperienceSection />
            <SocialLinks />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <ProjectGrid />
          </div>
        </div>
      </div>
    </div>
  )
}
