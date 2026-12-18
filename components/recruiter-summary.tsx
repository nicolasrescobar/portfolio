import { Download, FileText } from "lucide-react"
import { profile } from "@/lib/data"

const facts = [
  { label: "Rol", value: "Analista Desarrollador · Full Stack & IA" },
  { label: "Formación", value: "Analista UTN (2026) · Ing. en Sistemas, 2 materias restantes" },
  { label: "Experiencia", value: "Consultor externo en Club Atlético Fisherton, sistema en producción" },
  { label: "Logro", value: "2° puesto CoNaIISI 2025 con paper sobre algoritmos genéticos" },
  { label: "Stack", value: "Python, Node.js, C#, React, TypeScript, PostgreSQL, MongoDB, Docker" },
  { label: "IA", value: "LangGraph, LangChain, RAG, bases vectoriales (Qdrant, Chroma)" },
  { label: "Idiomas", value: "Español nativo · Inglés intermedio/avanzado" },
  { label: "Busco", value: "Sumarme al sector corporativo para aportar valor y seguir creciendo" },
]

export function RecruiterSummary() {
  return (
    <section id="reclutador" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 lg:flex-row lg:gap-16">
        <div className="flex flex-col gap-4 lg:w-80 lg:shrink-0">
          <p className="font-mono text-sm text-primary">Modo reclutador</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Todo en 30 segundos</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{profile.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={profile.cv}
              download
              className="flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              <Download className="size-4" aria-hidden="true" />
              Descargar CV
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground"
            >
              <FileText className="size-4" aria-hidden="true" />
              Ver PDF
            </a>
          </div>
        </div>
        <dl className="grid flex-1 overflow-hidden rounded-lg border border-border sm:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 border-b border-border bg-card p-5 sm:odd:border-r">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
              <dd className="text-pretty leading-relaxed">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
