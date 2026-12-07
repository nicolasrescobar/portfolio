"use client"

import { Command } from "cmdk"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useSkillFilter } from "@/components/skill-filter"
import { profile, projects, skillGroups } from "@/lib/data"

const sections = [
  { id: "mapa", label: "Mapa de conocimiento" },
  { id: "proyectos", label: "Proyectos destacados" },
  { id: "reclutador", label: "Modo reclutador (30 segundos)" },
  { id: "contacto", label: "Contacto" },
]

const itemClass = "flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm"
const groupHeadingClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { setSkill } = useSkillFilter()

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
        className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Buscar</span>
        <kbd className="hidden rounded border border-border px-1.5 font-mono text-xs sm:inline">Ctrl K</kbd>
      </button>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Buscar en el portfolio"
        className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <Command.Input
            placeholder="Proyecto, tecnología o sección..."
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
            Sin resultados.
          </Command.Empty>
          <Command.Group heading="Secciones" className={groupHeadingClass}>
            {sections.map((section) => (
              <Command.Item key={section.id} onSelect={() => goTo(section.id)} className={itemClass}>
                {section.label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Proyectos" className={groupHeadingClass}>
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
          <Command.Group heading="Ver en el mapa por tecnología" className={groupHeadingClass}>
            {skillGroups.flatMap((group) =>
              group.skills.map((skill) => (
                <Command.Item
                  key={skill}
                  value={`skill ${skill}`}
                  onSelect={() => {
                    setSkill(skill)
                    goTo("mapa")
                  }}
                  className={itemClass}
                >
                  {skill}
                  <span className="font-mono text-xs text-muted-foreground">{group.label}</span>
                </Command.Item>
              )),
            )}
          </Command.Group>
          <Command.Group heading="Enlaces" className={groupHeadingClass}>
            <Command.Item onSelect={() => openExternal(profile.linkedin)} className={itemClass}>
              LinkedIn
            </Command.Item>
            <Command.Item onSelect={() => openExternal(profile.cv)} className={itemClass}>
              Abrir CV (PDF)
            </Command.Item>
            <Command.Item onSelect={() => openExternal("https://freeclub.com.ar")} className={itemClass}>
              FreeClub
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  )
}
