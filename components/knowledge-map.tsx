"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { X } from "lucide-react"
import { useRef } from "react"
import { useSkillFilter } from "@/components/skill-filter"
import { stationsWithSkill } from "@/lib/data"
import { useLanguage } from "@/lib/i18n"

export function KnowledgeMap() {
  const { skill, setSkill } = useSkillFilter()
  const { t } = useLanguage()
  const { kindLabel, knowledgeMap: km, nextStation, skillGroups, skillLabels, stations } = t
  const lineRef = useRef<HTMLOListElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ["start 75%", "end 55%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const matches = skill ? stationsWithSkill(stations, skill).length : stations.length
  const stationWord = (count: number) => (count === 1 ? km.stationSingular : km.stationPlural)

  return (
    <section id="mapa" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 md:px-6 lg:flex-row lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:w-80 lg:shrink-0 lg:self-start">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-sm text-primary">{km.eyebrow}</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{km.title}</h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">{km.description}</p>
          </div>

          <div className="flex flex-col gap-4" role="group" aria-label={km.filterAriaLabel}>
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-2">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{group.label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((name) => {
                    const count = stationsWithSkill(stations, name).length
                    const active = skill === name
                    return (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSkill(active ? null : name)}
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-card hover:border-foreground"
                        }`}
                      >
                        {skillLabels[name]}
                        {count > 1 && (
                          <span
                            className={`font-mono ${active ? "text-accent" : "text-primary"}`}
                            aria-label={`${count} ${stationWord(count)}`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div aria-live="polite" className="flex min-h-8 items-center gap-3 text-sm">
            {skill ? (
              <>
                <span className="text-muted-foreground">
                  <strong className="text-foreground">{skillLabels[skill]}</strong> {km.inWord} {matches}{" "}
                  {stationWord(matches)}
                </span>
                <button
                  type="button"
                  onClick={() => setSkill(null)}
                  className="flex items-center gap-1 rounded-full border border-border px-2 py-1 text-xs hover:border-foreground"
                >
                  <X className="size-3" aria-hidden="true" />
                  {km.clear}
                </button>
              </>
            ) : (
              <span className="text-muted-foreground">{km.showingAll}</span>
            )}
          </div>
        </div>

        <ol ref={lineRef} className="relative flex flex-1 flex-col gap-10">
          <span aria-hidden="true" className="absolute bottom-0 left-4 top-2 w-1 -translate-x-1/2 rounded-full bg-muted" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : progress }}
            className="absolute bottom-0 left-4 top-2 w-1 origin-top -translate-x-1/2 rounded-full bg-primary"
          />

          {stations.map((station, index) => {
            const lit = !skill || station.skills.includes(skill)
            const isInterchange = station.skills.length >= 6
            return (
              <motion.li
                key={station.id}
                id={`estacion-${station.id}`}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.03 }}
                className="relative flex gap-6 pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border-4 transition-colors ${
                    lit ? "border-primary bg-card" : "border-muted bg-background"
                  } ${skill && lit ? "ring-4 ring-accent" : ""}`}
                >
                  {isInterchange && <span className={`size-2 rounded-full ${lit ? "bg-primary" : "bg-muted"}`} />}
                </span>

                <article
                  className={`flex flex-1 flex-col gap-4 rounded-lg border bg-card p-5 transition-opacity duration-300 md:p-6 ${
                    lit ? "border-border opacity-100" : "border-border opacity-35"
                  }`}
                >
                  <header className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider">
                      <span className="text-primary">{station.date}</span>
                      <span className="text-muted-foreground">{kindLabel[station.kind]}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{station.title}</h3>
                    {station.org && <p className="text-sm text-muted-foreground">{station.org}</p>}
                  </header>
                  <p className="text-pretty leading-relaxed">{station.summary}</p>
                  <div className="flex flex-col gap-1 border-l-2 border-accent pl-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{km.learnedTitle}</p>
                    <p className="text-pretty leading-relaxed">{station.learned}</p>
                  </div>
                  <ul className="flex flex-wrap gap-1.5" aria-label={km.technologiesAria}>
                    {station.skills.map((name) => (
                      <li key={name}>
                        <button
                          type="button"
                          onClick={() => setSkill(skill === name ? null : name)}
                          className={`rounded-full px-2.5 py-1 font-mono text-xs transition-colors ${
                            skill === name
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-foreground hover:bg-foreground hover:text-background"
                          }`}
                        >
                          {skillLabels[name]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            )
          })}

          <li className="relative flex gap-6">
            <span
              aria-hidden="true"
              className="relative z-10 mt-1 flex size-8 shrink-0 rounded-full border-4 border-dashed border-primary bg-background"
            />
            <div className="flex flex-col gap-1 py-1">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                {nextStation.org} · {nextStation.date}
              </p>
              <p className="text-xl font-semibold tracking-tight">{nextStation.title}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}
