import Link from "next/link"
import { Github, Linkedin, Twitter, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Work" },
    { href: "/experience", label: "Experience" },
    { href: "/contact", label: "Contact" },
  ]

  const social = [
    { icon: Github, href: "https://github.com/rouclec", label: "GitHub", tone: "neutral" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/asonganyi-rouclec-1baaba21b/", label: "LinkedIn", tone: "linkedin" },
    { icon: Mail, href: "mailto:anyahasonganyi97@gmail.com", label: "Email", tone: "neutral" },
  ]

  return (
    <footer className="portfolio-footer border-t">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="portfolio-footer-mark text-2xl font-black tracking-[-0.08em] transition-colors">
              AA
            </Link>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Engineering Manager and backend platform engineer building reliable, secure production systems.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Navigation</h3>
            <div className="space-y-2 flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/60 hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Resources</h3>
            <div className="space-y-2 flex flex-col">
              {[
                { label: "Resume", href: "/api/resume", isExternal: true },
                { label: "Case Studies", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((item) =>
                item.isExternal ? (
                  <a
                    key={item.label}
                    href={item.href}
                    download={item.label === "Resume" ? "Asonganyi Rouclec Forsamp Anyah Resume.pdf" : undefined}
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Connect</h3>
            <div className="flex gap-3">
              {social.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`portfolio-footer-social border bg-background p-2 text-foreground/70 transition-colors ${item.tone === "linkedin" ? "hover:border-[#0A66C2] hover:text-[#0A66C2]" : "hover:border-primary hover:text-foreground"}`}
                    aria-label={item.label}
                  >
                    <Icon className="h-5 w-5 transition-colors" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-foreground/60">
          <p>&copy; {currentYear} All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
