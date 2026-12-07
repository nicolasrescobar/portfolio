import { ArrowDown, ArrowUpRight, Download } from "lucide-react"
import { learningNow, profile } from "@/lib/data"
import { InteractiveBackground } from "@/components/interactive-background"

const board = [
  { label: "Ahora", value: "Consultor externo · Club Atlético Fisherton" },
  { label: "Premio", value: "2° puesto CoNaIISI 2025 · Algoritmos genéticos" },
  { label: "Estudio", value: "Ing. en Sistemas UTN · 2 materias restantes" },
  { label: "Estado", value: "Abierto a oportunidades", live: true },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-border">
      <InteractiveBackground />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 md:px-6 md:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="font-mono text-sm text-muted-foreground">{profile.location}</p>
          <h1 className="text-balance text-5xl font-semibold leading-none tracking-tight md:text-7xl">
            {profile.name}
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Construyo software que llega a producción: desde agentes de IA y reconocimiento facial hasta la
            transformación digital de un club. Recorré el mapa para ver qué aprendí en cada parada.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#mapa"
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Recorrer el mapa
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={profile.cv}
              download
              className="flex items-center gap-2 rounded-full border border-foreground px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
            >
              <Download className="size-4" aria-hidden="true" />
              Descargar CV
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Estado actual"
          className="w-full max-w-md rounded-lg bg-foreground p-5 font-mono text-sm text-background shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-background/20 pb-3 text-xs uppercase tracking-widest text-background/60">
            <span>Tablero</span>
            <span>Rosario · AR</span>
          </div>
          <dl className="flex flex-col">
            {board.map((row) => (
              <div key={row.label} className="flex gap-4 border-b border-background/10 py-3 last:border-0">
                <dt className="w-16 shrink-0 text-xs uppercase tracking-wider text-accent">{row.label}</dt>
                <dd className="flex items-center gap-2 leading-relaxed">
                  {row.live && (
                    <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-accent" />
                  )}
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2 pt-3">
            <p className="text-xs uppercase tracking-wider text-background/60">Aprendiendo ahora</p>
            <ul className="flex flex-wrap gap-2">
              {learningNow.map((item) => (
                <li key={item} className="rounded border border-background/25 px-2 py-1 text-xs">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
