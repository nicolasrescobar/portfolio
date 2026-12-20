"use client"

import { Command } from "cmdk"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useSkillFilter } from "@/components/skill-filter"
import { useLanguage } from "@/lib/i18n"

const itemClass = "flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm"
const groupHeadingClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { setSkill } = useSkillFilter()
  const { t } = useLanguage()
  const { commandPalette, profile, projects, skillGroups, skillLabels } = t

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const goTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  const openExternal = (href: string) => {
    setOpen(false)
    window.open(href, "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={commandPalette.triggerAriaLabel}
        className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">{commandPalette.triggerLabel}</span>
        <kbd className="hidden rounded border border-border px-1.5 font-mono text-xs sm:inline">Ctrl K</kbd>
      </button>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label={commandPalette.dialogLabel}
        className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <Command.Input
            placeholder={commandPalette.placeholder}
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
            {commandPalette.empty}
          </Command.Empty>
          <Command.Group heading={commandPalette.headings.sections} className={groupHeadingClass}>
            {commandPalette.sections.map((section) => (
              <Command.Item
                key={section.id}
                value={section.label}
                onSelect={() => goTo(section.id)}
                className={itemClass}
              >
                {section.label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading={commandPalette.headings.projects} className={groupHeadingClass}>
            {projects.map((project) => (
              <Command.Item
                key={project.id}
                value={`${project.name} ${project.tagline}`}
                onSelect={() => goTo(`proyecto-${project.id}`)}
                className={itemClass}
              >
                {project.name}
                <span className="text-xs text-muted-foreground">{project.tagline}</span>
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading={commandPalette.headings.skills} className={groupHeadingClass}>
            {skillGroups.flatMap((group) =>
              group.skills.map((skillId) => {
                const label = skillLabels[skillId]
                return (
                  <Command.Item
                    key={skillId}
                    value={`${label} ${group.label}`}
                    onSelect={() => {
                      setSkill(skillId)
                      goTo("mapa")
                    }}
                    className={itemClass}
                  >
                    {label}
                    <span className="font-mono text-xs text-muted-foreground">{group.label}</span>
                  </Command.Item>
                )
              }),
            )}
          </Command.Group>
          <Command.Group heading={commandPalette.headings.links} className={groupHeadingClass}>
            <Command.Item value="LinkedIn" onSelect={() => openExternal(profile.linkedin)} className={itemClass}>
              LinkedIn
            </Command.Item>
            <Command.Item
              value={commandPalette.cvItemLabel}
              onSelect={() => openExternal(profile.cv)}
              className={itemClass}
            >
              {commandPalette.cvItemLabel}
            </Command.Item>
            <Command.Item value="FreeClub" onSelect={() => openExternal("https://freeclub.com.ar")} className={itemClass}>
              FreeClub
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  )
}
