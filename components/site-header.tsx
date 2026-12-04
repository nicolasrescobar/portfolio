import { Download } from "lucide-react"
import { CommandPalette } from "@/components/command-palette"
import { profile } from "@/lib/data"

const links = [
  { href: "#mapa", label: "Mapa" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#reclutador", label: "Modo 30s" },
  { href: "#contacto", label: "Contacto" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#inicio" className="flex items-center gap-2 font-mono text-sm font-medium">
          <span aria-hidden="true" className="size-3 rounded-full border-2 border-primary bg-card" />
          nicolas.escobar
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CommandPalette />
          <a
            href={profile.cv}
            download
            className="hidden items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:flex"
          >
            <Download className="size-4" aria-hidden="true" />
            CV
          </a>
        </div>
      </div>
    </header>
  )
}
