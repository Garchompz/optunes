"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  const navItems = [
    { label: "Home", href: "/home" },
    { label: "Jobs", href: "/jobs" },
    { label: "Network", href: "/network" },
    { label: "Profile", href: "/profile" },
  ]

  const isActive = (href: string) => {
    if (href === "/home") {
      return pathname === "/home" || pathname === "/"
    }
    return pathname === href
  }

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/home" className="flex items-center gap-2 flex-shrink-0">
            <Image src="/optunes-logo.svg" alt="Optunes" width={32} height={32} className="w-8 h-8" />
            <span className="text-xl font-bold text-foreground hidden sm:inline">Optunes</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-lg transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
