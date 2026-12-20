"use client"

import { Download, Globe } from "lucide-react"
import { CommandPalette } from "@/components/command-palette"
import { useLanguage } from "@/lib/i18n"

export function SiteHeader() {
  const { locale, toggleLocale, t } = useLanguage()
  const { profile, nav } = t

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#inicio" className="flex items-center gap-2 font-mono text-sm font-medium">
          <span aria-hidden="true" className="size-3 rounded-full border-2 border-primary bg-card" />
          nicolas.escobar
        </a>
        <nav aria-label={nav.ariaLabel} className="hidden items-center gap-6 md:flex">
          {nav.links.map((link) => (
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
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={nav.toggleAriaLabel}
            aria-pressed={locale === "en"}
            title={nav.toggleTitle}
            className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          >
            <Globe className="size-4" aria-hidden="true" />
            <span className="flex items-center gap-1 font-mono text-xs uppercase" aria-hidden="true">
              <span className={locale === "es" ? "font-semibold text-foreground" : "opacity-55"}>ES</span>
              <span className="opacity-35">/</span>
              <span className={locale === "en" ? "font-semibold text-foreground" : "opacity-55"}>EN</span>
            </span>
          </button>
          <a
            href={profile.cv}
            download
            className="hidden items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:flex"
          >
            <Download className="size-4" aria-hidden="true" />
            {nav.cvLabel}
          </a>
        </div>
      </div>
    </header>
  )
}
