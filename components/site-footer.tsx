import { profile } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="border-t border-background/15 bg-foreground text-background/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 font-mono text-xs md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          {profile.fullName} · {profile.location}
        </p>
        <p>
          Presioná <kbd className="rounded border border-background/30 px-1">Ctrl K</kbd> para navegar
        </p>
      </div>
    </footer>
  )
}
