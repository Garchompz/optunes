import Image from "next/image"

export function ProfileBanner() {
  return (
    <div className="relative">
      {/* Banner */}
      <div className="relative h-48 md:h-64 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg overflow-hidden">
        <Image src="/professional-banner-background.jpg" alt="Profile banner" fill className="object-cover" />
      </div>

      {/* Profile Picture - Overlapping Banner */}
      <div className="absolute -bottom-16 left-6 md:left-8">
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-background overflow-hidden bg-muted">
          <Image src="/professional-headshot-portrait.png" alt="Profile picture" fill className="object-cover" />
        </div>
      </div>
    </div>
  )
}
