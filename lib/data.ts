export const profile = {
  name: "Nicolás Escobar",
  fullName: "Nicolás Roberto Escobar",
  role: "Analista Desarrollador · Full Stack & IA",
  location: "Rosario, Santa Fe, Argentina",
  email: "escobarnicolasroberto@gmail.com",
  phone: "+54 9 341 648 1402",
  whatsapp: "https://wa.me/5493416481402",
  linkedin: "https://www.linkedin.com/in/nicolas-escobar-dev",
  github: "https://github.com/nicolasrescobar",
  cv: "/cv-nicolas-escobar.pdf",
  summary:
    "Estudiante de último año de Ingeniería en Sistemas y analista recibido en la UTN. Desarrollo full stack, lidero proyectos tecnológicos en producción y fui premiado a nivel nacional por investigación en algoritmos de optimización.",
}

export type StationKind = "educacion" | "proyecto" | "experiencia" | "investigacion"

export type Station = {
  id: string
  date: string
  title: string
  org?: string
  kind: StationKind
  summary: string
  learned: string
  skills: string[]
}

export const kindLabel: Record<StationKind, string> = {
  educacion: "Educación",
  proyecto: "Proyecto",
  experiencia: "Experiencia",
  investigacion: "Investigación",
}

export const stations: Station[] = [
  {
    id: "utn",
    date: "Mar. 2022",
    title: "Ingreso a Ingeniería en Sistemas",
    org: "UTN Facultad Regional Rosario",
    kind: "educacion",
    summary: "Primera estación: fundamentos de programación, bases de datos y análisis de sistemas.",
    learned: "Pensar los problemas con visión analítica antes de escribir una línea de código.",
    skills: ["Python", "C# / .NET", "PostgreSQL", "Git", "Scrum"],
  },
  {
    id: "itineraria",
    date: "Abr. 2024 — Abr. 2025",
    title: "ItinerarIA",
    org: "Planificador de viajes con IA generativa",
    kind: "proyecto",
    summary:
      "Aplicación web full stack que consume la API de Google Gemini para generar itinerarios de viaje personalizados.",
    learned:
      "Diseñar una API REST modular por dominios, integrar un modelo generativo y automatizar tests antes de cada deploy.",
    skills: ["React", "TypeScript", "Node.js", "APIs REST", "MongoDB", "Google Gemini", "Testing", "Docker"],
  },
  {
    id: "conaiisi",
    date: "Nov. 2025",
    title: "2° puesto en CoNaIISI",
    org: "Congreso Nacional de Ingeniería Informática",
    kind: "investigacion",
    summary:
      "Paper publicado y expuesto: asignación óptima de rutas de drones para entregas a domicilio en entornos urbanos.",
    learned: "Modelar un problema real como optimización y comunicar resultados técnicos frente a un jurado.",
    skills: ["Python", "Algoritmos genéticos", "Optimización"],
  },
  {
    id: "facial",
    date: "Dic. 2025 — Actualidad",
    title: "Reconocimiento facial",
    org: "Control de ingresos de socios",
    kind: "proyecto",
    summary:
      "Control de ingresos y egresos en tiempo real con prueba de vida, reglas de negocio vía API REST y arquitectura dockerizada.",
    learned: "Procesar eventos en tiempo real y trabajar con búsqueda por similitud en una base vectorial.",
    skills: ["Python", "Redis", "WebSockets", "Bases vectoriales", "APIs REST", "Docker"],
  },
  {
    id: "fisherton",
    date: "Ene. 2026 — Actualidad",
    title: "Consultor externo",
    org: "Club Atlético Fisherton",
    kind: "experiencia",
    summary:
      "Lidero la transformación digital del club: reemplazo de procesos manuales por un sistema de gestión, hoy en producción.",
    learned: "Traducir necesidades de usuarios no técnicos en software y acompañar la adopción del sistema.",
    skills: ["React", "TypeScript", "PostgreSQL", "VPS", "Dokploy", "Cloudflare", "Docker", "Scrum", "Gestión de interesados"],
  },
  {
    id: "analista",
    date: "Feb. 2026",
    title: "Analista Desarrollador Universitario",
    org: "UTN Facultad Regional Rosario",
    kind: "educacion",
    summary: "Título intermedio obtenido. Ingeniería en Sistemas en curso con 2 materias restantes.",
    learned: "Cerrar una etapa formal integrando análisis, desarrollo y gestión de proyectos.",
    skills: ["Scrum", "Jira", "Git"],
  },
  {
    id: "agente",
    date: "Ago. 2026 — Actualidad",
    title: "Agente de IA para aseguradora",
    org: "Asistente conversacional de siniestros",
    kind: "proyecto",
    summary:
      "Agente que registra denuncias de incidentes con pasos y validaciones deterministas, y responde consultas con RAG.",
    learned: "Combinar flujos deterministas con razonamiento ReAct para que un agente sea útil y predecible.",
    skills: ["Python", "LangGraph", "LangChain", "RAG", "Bases vectoriales", "Chroma"],
  },
]

export const nextStation = {
  date: "Nov. 2027",
  title: "Ingeniero en Sistemas de Información",
  org: "Próxima estación",
}

export const skillGroups: { label: string; skills: string[] }[] = [
  { label: "Backend", skills: ["Python", "Node.js", "C# / .NET", "APIs REST", "WebSockets"] },
  { label: "Frontend", skills: ["React", "TypeScript"] },
  { label: "Datos", skills: ["PostgreSQL", "MongoDB", "Redis", "Bases vectoriales", "Chroma"] },
  { label: "IA", skills: ["Google Gemini", "LangGraph", "LangChain", "RAG", "Algoritmos genéticos", "Optimización"] },
  { label: "Infra", skills: ["Docker", "VPS", "Dokploy", "Cloudflare", "Git", "Testing"] },
  { label: "Gestión", skills: ["Scrum", "Jira", "Gestión de interesados"] },
]

export function stationsWithSkill(skill: string) {
  return stations.filter((s) => s.skills.includes(skill))
}

export type ProjectStatus = "produccion" | "prototipo" | "desarrollo"

export const statusLabel: Record<ProjectStatus, string> = {
  produccion: "En producción",
  prototipo: "Prototipo funcional",
  desarrollo: "En desarrollo",
}

export type Project = {
  id: string
  name: string
  tagline: string
  problem: string
  solution: string
  status: ProjectStatus
  stack: string[]
  stationId?: string
  link?: { href: string; label: string }
  note?: string
}

export const projects: Project[] = [
  {
    id: "freeclub",
    name: "FreeClub",
    tagline: "Gestión para clubes deportivos",
    problem: "Los clubes administran socios, cuotas y actividades con planillas y procesos manuales.",
    solution: "Una plataforma web que centraliza la gestión interna del club en un solo lugar.",
    status: "desarrollo",
    stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
    link: { href: "https://freeclub.com.ar", label: "freeclub.com.ar" },
    note: "Landing en construcción",
  },
  {
    id: "agente",
    name: "Agente de IA para aseguradora",
    tagline: "Denuncias de siniestros por chat",
    problem: "Registrar un incidente exige muchos datos y validaciones que suelen llegar incompletos.",
    solution: "Un agente con pasos deterministas para la denuncia y RAG para responder consultas generales.",
    status: "desarrollo",
    stack: ["LangGraph", "LangChain", "RAG", "Chroma"],
    stationId: "agente",
    note: "Demo próximamente",
  },
  {
    id: "facial",
    name: "Reconocimiento facial",
    tagline: "Accesos de socios en tiempo real",
    problem: "Controlar ingresos y egresos manualmente es lento y fácil de evadir.",
    solution: "Reconocimiento facial con prueba de vida, eventos en tiempo real y reglas de negocio vía API.",
    status: "prototipo",
    stack: ["Python", "Redis", "WebSockets", "Docker"],
    stationId: "facial",
    note: "Próximo a producción",
  },
  {
    id: "itineraria",
    name: "ItinerarIA",
    tagline: "Planificador de viajes con IA",
    problem: "Armar un itinerario de viaje a medida lleva horas de búsqueda.",
    solution: "Itinerarios personalizados generados con Google Gemini sobre una API REST modular.",
    status: "prototipo",
    stack: ["React", "Node.js", "MongoDB", "Gemini"],
    stationId: "itineraria",
    note: "Demo próximamente",
  },
]

export const learningNow = ["Agentes con LangGraph", "Arquitecturas RAG", "Seguridad de sistemas"]
