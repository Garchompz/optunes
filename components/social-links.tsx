import { Github, Linkedin, Mail, Twitter } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com",
    icon: Github,
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: Linkedin,
  },
  {
    name: "Twitter",
    url: "https://twitter.com",
    icon: Twitter,
  },
  {
    name: "Email",
    url: "mailto:alex@example.com",
    icon: Mail,
  },
]

export function SocialLinks() {
  return (
    <div className="space-y-4">
      <div className="border-l-2 border-primary pl-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Connect</h2>
      </div>

      <div className="flex gap-4">
        {socialLinks.map((link, index) => {
          const Icon = link.icon
          return (
            <a
              key={index}
              href={link.url}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={link.name}
            >
              <Icon className="w-5 h-5" />
            </a>
          )
        })}
      </div>
    </div>
  )
}
