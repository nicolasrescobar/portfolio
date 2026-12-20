"use client"

import { ArrowUpRight, MapPin } from "lucide-react"
import { type ProjectStatus } from "@/lib/data"
import { useLanguage } from "@/lib/i18n"

const statusStyle: Record<ProjectStatus, string> = {
  produccion: "bg-primary text-primary-foreground",
  prototipo: "bg-foreground text-background",
  desarrollo: "bg-accent text-accent-foreground",
}

export function Projects() {
  const { t } = useLanguage()
  const { projects, projectsSection, statusLabel } = t

  return (
    <section id="proyectos" className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6">
        <div className="flex flex-col gap-3 md:max-w-2xl">
          <p className="font-mono text-sm text-primary">{projectsSection.eyebrow}</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{projectsSection.title}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={`proyecto-${project.id}`}
              className={`flex flex-col gap-6 rounded-lg border border-border bg-background p-6 md:p-8 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                  <p className="text-muted-foreground">{project.tagline}</p>
                </div>
                <span
                  className={`rounded px-2 py-1 font-mono text-xs uppercase tracking-wider ${statusStyle[project.status]}`}
                >
                  {statusLabel[project.status]}
                </span>
              </div>

              <dl className={`grid gap-4 ${index === 0 ? "md:grid-cols-2" : ""}`}>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {projectsSection.problemLabel}
                  </dt>
                  <dd className="text-pretty leading-relaxed">{project.problem}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {projectsSection.solutionLabel}
                  </dt>
                  <dd className="text-pretty leading-relaxed">{project.solution}</dd>
                </div>
              </dl>

              <ul className="flex flex-wrap gap-1.5" aria-label={projectsSection.stackAriaLabel}>
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    {project.link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
                {project.stationId && (
                  <a
                    href={`#estacion-${project.stationId}`}
                    className="flex items-center gap-1 font-medium hover:underline"
                  >
                    <MapPin className="size-4" aria-hidden="true" />
                    {projectsSection.learnedLink}
                  </a>
                )}
                {project.note && <span className="ml-auto font-mono text-xs text-muted-foreground">{project.note}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
