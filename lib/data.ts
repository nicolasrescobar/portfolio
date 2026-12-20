export type Locale = "es" | "en"

export const SKILL_IDS = [
  "python",
  "nodejs",
  "dotnet",
  "rest-apis",
  "websockets",
  "react",
  "typescript",
  "postgresql",
  "mongodb",
  "redis",
  "vector-databases",
  "chroma",
  "google-gemini",
  "langgraph",
  "langchain",
  "rag",
  "genetic-algorithms",
  "optimization",
  "docker",
  "vps",
  "dokploy",
  "cloudflare",
  "git",
  "testing",
  "scrum",
  "jira",
  "stakeholder-management",
] as const

export type SkillId = (typeof SKILL_IDS)[number]

export type StationKind = "educacion" | "proyecto" | "experiencia" | "investigacion"
export type ProjectStatus = "produccion" | "prototipo" | "desarrollo"
export type ContactReasonId = "job" | "freelance" | "collaboration" | "other"

export type Station = {
  id: string
  date: string
  title: string
  org?: string
  kind: StationKind
  summary: string
  learned: string
  skills: SkillId[]
}

export type SkillGroup = {
  id: string
  label: string
  skills: SkillId[]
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

export type Profile = {
  name: string
  fullName: string
  role: string
  location: string
  email: string
  phone: string
  whatsapp: string
  linkedin: string
  github: string
  cv: string
  summary: string
}

export type MetadataCopy = {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  ogLocale: string
}

export type Dictionary = {
  metadata: MetadataCopy
  profile: Profile
  kindLabel: Record<StationKind, string>
  skillLabels: Record<SkillId, string>
  skillGroups: SkillGroup[]
  stations: Station[]
  nextStation: { date: string; title: string; org: string }
  statusLabel: Record<ProjectStatus, string>
  projects: Project[]
  learningNow: { id: string; label: string }[]
  nav: {
    ariaLabel: string
    links: { href: string; label: string }[]
    cvLabel: string
    toggleAriaLabel: string
    toggleTitle: string
  }
  hero: {
    asideAriaLabel: string
    intro: string
    ctaMap: string
    ctaCv: string
    boardTitle: string
    boardLocation: string
    boardRows: { id: string; label: string; value: string; live?: boolean }[]
    learningTitle: string
  }
  knowledgeMap: {
    eyebrow: string
    title: string
    description: string
    filterAriaLabel: string
    inWord: string
    stationSingular: string
    stationPlural: string
    clear: string
    showingAll: string
    learnedTitle: string
    technologiesAria: string
  }
  projectsSection: {
    eyebrow: string
    title: string
    problemLabel: string
    solutionLabel: string
    stackAriaLabel: string
    learnedLink: string
  }
  recruiter: {
    eyebrow: string
    title: string
    downloadLabel: string
    viewPdfLabel: string
    facts: { id: string; label: string; value: string }[]
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    emailLabel: string
    copiedAria: string
    copyEmailAria: string
    successTitle: string
    successBefore: string
    successAfter: string
    writeAnother: string
    reasonLegend: string
    reasons: { id: ContactReasonId; label: string }[]
    nameLabel: string
    emailFieldLabel: string
    messageLabel: string
    messagePlaceholder: string
    submitLabel: string
  }
  footer: {
    hintBefore: string
    hintAfter: string
  }
  commandPalette: {
    triggerLabel: string
    triggerAriaLabel: string
    dialogLabel: string
    placeholder: string
    empty: string
    headings: {
      sections: string
      projects: string
      skills: string
      links: string
    }
    sections: { id: string; label: string }[]
    cvItemLabel: string
  }
}

export const skillLabels: Record<Locale, Record<SkillId, string>> = {
  es: {
    python: "Python",
    nodejs: "Node.js",
    dotnet: "C# / .NET",
    "rest-apis": "APIs REST",
    websockets: "WebSockets",
    react: "React",
    typescript: "TypeScript",
    postgresql: "PostgreSQL",
    mongodb: "MongoDB",
    redis: "Redis",
    "vector-databases": "Bases vectoriales",
    chroma: "Chroma",
    "google-gemini": "Google Gemini",
    langgraph: "LangGraph",
    langchain: "LangChain",
    rag: "RAG",
    "genetic-algorithms": "Algoritmos genéticos",
    optimization: "Optimización",
    docker: "Docker",
    vps: "VPS",
    dokploy: "Dokploy",
    cloudflare: "Cloudflare",
    git: "Git",
    testing: "Testing",
    scrum: "Scrum",
    jira: "Jira",
    "stakeholder-management": "Gestión de interesados",
  },
  en: {
    python: "Python",
    nodejs: "Node.js",
    dotnet: "C# / .NET",
    "rest-apis": "REST APIs",
    websockets: "WebSockets",
    react: "React",
    typescript: "TypeScript",
    postgresql: "PostgreSQL",
    mongodb: "MongoDB",
    redis: "Redis",
    "vector-databases": "Vector databases",
    chroma: "Chroma",
    "google-gemini": "Google Gemini",
    langgraph: "LangGraph",
    langchain: "LangChain",
    rag: "RAG",
    "genetic-algorithms": "Genetic algorithms",
    optimization: "Optimization",
    docker: "Docker",
    vps: "VPS",
    dokploy: "Dokploy",
    cloudflare: "Cloudflare",
    git: "Git",
    testing: "Testing",
    scrum: "Scrum",
    jira: "Jira",
    "stakeholder-management": "Stakeholder management",
  },
}

const esDictionary: Dictionary = {
  metadata: {
    title: "Nicolás Escobar — Desarrollador Full Stack & IA",
    description:
      "Portfolio de Nicolás Escobar: proyectos destacados, mapa de conocimientos, CV y contacto. Analista desarrollador en Rosario, Argentina.",
    ogTitle: "Nicolás Escobar — Desarrollador Full Stack & IA",
    ogDescription: "Proyectos, mapa de conocimientos y contacto.",
    ogLocale: "es_AR",
  },
  profile: {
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
  },
  kindLabel: {
    educacion: "Educación",
    proyecto: "Proyecto",
    experiencia: "Experiencia",
    investigacion: "Investigación",
  },
  skillLabels: skillLabels.es,
  skillGroups: [
    { id: "backend", label: "Backend", skills: ["python", "nodejs", "dotnet", "rest-apis", "websockets"] },
    { id: "frontend", label: "Frontend", skills: ["react", "typescript"] },
    { id: "data", label: "Datos", skills: ["postgresql", "mongodb", "redis", "vector-databases", "chroma"] },
    {
      id: "ai",
      label: "IA",
      skills: ["google-gemini", "langgraph", "langchain", "rag", "genetic-algorithms", "optimization"],
    },
    {
      id: "infra",
      label: "Infra",
      skills: ["docker", "vps", "dokploy", "cloudflare", "git", "testing"],
    },
    { id: "management", label: "Gestión", skills: ["scrum", "jira", "stakeholder-management"] },
  ],
  stations: [
    {
      id: "utn",
      date: "Mar. 2022",
      title: "Ingreso a Ingeniería en Sistemas",
      org: "UTN Facultad Regional Rosario",
      kind: "educacion",
      summary: "Primera estación: fundamentos de programación, bases de datos y análisis de sistemas.",
      learned: "Pensar los problemas con visión analítica antes de escribir una línea de código.",
      skills: ["python", "dotnet", "postgresql", "git", "scrum"],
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
      skills: ["react", "typescript", "nodejs", "rest-apis", "mongodb", "google-gemini", "testing", "docker"],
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
      skills: ["python", "genetic-algorithms", "optimization"],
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
      skills: ["python", "redis", "websockets", "vector-databases", "rest-apis", "docker"],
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
      skills: [
        "react",
        "typescript",
        "postgresql",
        "vps",
        "dokploy",
        "cloudflare",
        "docker",
        "scrum",
        "stakeholder-management",
      ],
    },
    {
      id: "analista",
      date: "Feb. 2026",
      title: "Analista Desarrollador Universitario",
      org: "UTN Facultad Regional Rosario",
      kind: "educacion",
      summary: "Título intermedio obtenido. Ingeniería en Sistemas en curso con 2 materias restantes.",
      learned: "Cerrar una etapa formal integrando análisis, desarrollo y gestión de proyectos.",
      skills: ["scrum", "jira", "git"],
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
      skills: ["python", "langgraph", "langchain", "rag", "vector-databases", "chroma"],
    },
  ],
  nextStation: {
    date: "Nov. 2027",
    title: "Ingeniero en Sistemas de Información",
    org: "Próxima estación",
  },
  statusLabel: {
    produccion: "En producción",
    prototipo: "Prototipo funcional",
    desarrollo: "En desarrollo",
  },
  projects: [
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
  ],
  learningNow: [
    { id: "langgraph-agents", label: "Agentes con LangGraph" },
    { id: "rag-architectures", label: "Arquitecturas RAG" },
    { id: "systems-security", label: "Seguridad de sistemas" },
  ],
  nav: {
    ariaLabel: "Principal",
    links: [
      { href: "#mapa", label: "Mapa" },
      { href: "#proyectos", label: "Proyectos" },
      { href: "#reclutador", label: "Modo 30s" },
      { href: "#contacto", label: "Contacto" },
    ],
    cvLabel: "CV",
    toggleAriaLabel: "Idioma actual: español. Cambiar a inglés",
    toggleTitle: "Cambiar a inglés",
  },
  hero: {
    asideAriaLabel: "Estado actual",
    intro:
      "Construyo software que llega a producción: desde agentes de IA y reconocimiento facial hasta la transformación digital de un club. Recorré el mapa para ver qué aprendí en cada parada.",
    ctaMap: "Recorrer el mapa",
    ctaCv: "Descargar CV",
    boardTitle: "Tablero",
    boardLocation: "Rosario · AR",
    boardRows: [
      { id: "now", label: "Ahora", value: "Consultor externo · Club Atlético Fisherton" },
      { id: "award", label: "Premio", value: "2° puesto CoNaIISI 2025 · Algoritmos genéticos" },
      { id: "studies", label: "Estudio", value: "Ing. en Sistemas UTN · 2 materias restantes" },
      { id: "status", label: "Estado", value: "Abierto a oportunidades", live: true },
    ],
    learningTitle: "Aprendiendo ahora",
  },
  knowledgeMap: {
    eyebrow: "Línea de conocimiento",
    title: "Cada parada me dejó algo",
    description:
      "Elegí una tecnología para iluminar las estaciones donde la usé. Las que se repiten son transbordos: conocimiento que llevé de un proyecto al siguiente.",
    filterAriaLabel: "Filtrar por tecnología",
    inWord: "en",
    stationSingular: "estación",
    stationPlural: "estaciones",
    clear: "Limpiar",
    showingAll: "Mostrando todo el recorrido",
    learnedTitle: "Qué aprendí",
    technologiesAria: "Tecnologías",
  },
  projectsSection: {
    eyebrow: "Proyectos destacados",
    title: "Problemas reales, soluciones en camino a producción",
    problemLabel: "Problema",
    solutionLabel: "Solución",
    stackAriaLabel: "Stack",
    learnedLink: "Qué aprendí",
  },
  recruiter: {
    eyebrow: "Modo reclutador",
    title: "Todo en 30 segundos",
    downloadLabel: "Descargar CV",
    viewPdfLabel: "Ver PDF",
    facts: [
      { id: "role", label: "Rol", value: "Analista Desarrollador · Full Stack & IA" },
      { id: "education", label: "Formación", value: "Analista UTN (2026) · Ing. en Sistemas, 2 materias restantes" },
      {
        id: "experience",
        label: "Experiencia",
        value: "Consultor externo en Club Atlético Fisherton, sistema en producción",
      },
      {
        id: "achievement",
        label: "Logro",
        value: "2° puesto CoNaIISI 2025 con paper sobre algoritmos genéticos",
      },
      {
        id: "stack",
        label: "Stack",
        value: "Python, Node.js, C#, React, TypeScript, PostgreSQL, MongoDB, Docker",
      },
      { id: "ai", label: "IA", value: "LangGraph, LangChain, RAG, bases vectoriales (Qdrant, Chroma)" },
      { id: "languages", label: "Idiomas", value: "Español nativo · Inglés intermedio/avanzado" },
      {
        id: "seeking",
        label: "Busco",
        value: "Sumarme al sector corporativo para aportar valor y seguir creciendo",
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "Hablemos de tu proyecto",
    lead: "Respondo en menos de 48 horas. Si preferís algo más directo, usá cualquiera de estos canales.",
    emailLabel: "Email",
    copiedAria: "Copiado",
    copyEmailAria: "Copiar email",
    successTitle: "Tu mensaje está listo",
    successBefore:
      "Se abrió tu aplicación de correo con el mensaje armado. Solo falta tocar enviar. Si no se abrió, escribime a ",
    successAfter: ".",
    writeAnother: "Escribir otro mensaje",
    reasonLegend: "Motivo",
    reasons: [
      { id: "job", label: "Oferta laboral" },
      { id: "freelance", label: "Proyecto freelance" },
      { id: "collaboration", label: "Colaboración" },
      { id: "other", label: "Otro" },
    ],
    nameLabel: "Nombre",
    emailFieldLabel: "Email",
    messageLabel: "Mensaje",
    messagePlaceholder: "Contame brevemente qué necesitás...",
    submitLabel: "Enviar mensaje",
  },
  footer: {
    hintBefore: "Presioná ",
    hintAfter: " para navegar",
  },
  commandPalette: {
    triggerLabel: "Buscar",
    triggerAriaLabel: "Buscar",
    dialogLabel: "Buscar en el portfolio",
    placeholder: "Proyecto, tecnología o sección...",
    empty: "Sin resultados.",
    headings: {
      sections: "Secciones",
      projects: "Proyectos",
      skills: "Ver en el mapa por tecnología",
      links: "Enlaces",
    },
    sections: [
      { id: "mapa", label: "Mapa de conocimiento" },
      { id: "proyectos", label: "Proyectos destacados" },
      { id: "reclutador", label: "Modo reclutador (30 segundos)" },
      { id: "contacto", label: "Contacto" },
    ],
    cvItemLabel: "Abrir CV (PDF)",
  },
}

const enDictionary: Dictionary = {
  metadata: {
    title: "Nicolás Escobar — Full Stack & AI Developer",
    description:
      "Portfolio of Nicolás Escobar: featured projects, knowledge map, CV, and contact. Developer analyst in Rosario, Argentina.",
    ogTitle: "Nicolás Escobar — Full Stack & AI Developer",
    ogDescription: "Projects, knowledge map, and contact.",
    ogLocale: "en_US",
  },
  profile: {
    name: "Nicolás Escobar",
    fullName: "Nicolás Roberto Escobar",
    role: "Developer Analyst · Full Stack & AI",
    location: "Rosario, Santa Fe, Argentina",
    email: "escobarnicolasroberto@gmail.com",
    phone: "+54 9 341 648 1402",
    whatsapp: "https://wa.me/5493416481402",
    linkedin: "https://www.linkedin.com/in/nicolas-escobar-dev",
    github: "https://github.com/nicolasrescobar",
    cv: "/cv-nicolas-escobar-en.pdf",
    summary:
      "Final-year Systems Engineering student and graduate analyst from UTN. I build full stack products, lead technology projects in production, and was nationally awarded for research in optimization algorithms.",
  },
  kindLabel: {
    educacion: "Education",
    proyecto: "Project",
    experiencia: "Experience",
    investigacion: "Research",
  },
  skillLabels: skillLabels.en,
  skillGroups: [
    { id: "backend", label: "Backend", skills: ["python", "nodejs", "dotnet", "rest-apis", "websockets"] },
    { id: "frontend", label: "Frontend", skills: ["react", "typescript"] },
    { id: "data", label: "Data", skills: ["postgresql", "mongodb", "redis", "vector-databases", "chroma"] },
    {
      id: "ai",
      label: "AI",
      skills: ["google-gemini", "langgraph", "langchain", "rag", "genetic-algorithms", "optimization"],
    },
    {
      id: "infra",
      label: "Infra",
      skills: ["docker", "vps", "dokploy", "cloudflare", "git", "testing"],
    },
    { id: "management", label: "Management", skills: ["scrum", "jira", "stakeholder-management"] },
  ],
  stations: [
    {
      id: "utn",
      date: "Mar. 2022",
      title: "Started Systems Engineering",
      org: "UTN Facultad Regional Rosario",
      kind: "educacion",
      summary: "First stop: programming fundamentals, databases, and systems analysis.",
      learned: "Think through problems analytically before writing a single line of code.",
      skills: ["python", "dotnet", "postgresql", "git", "scrum"],
    },
    {
      id: "itineraria",
      date: "Apr. 2024 — Apr. 2025",
      title: "ItinerarIA",
      org: "Generative AI travel planner",
      kind: "proyecto",
      summary: "Full stack web application that uses the Google Gemini API to generate personalized travel itineraries.",
      learned:
        "Design a domain-modular REST API, integrate a generative model, and automate tests before every deploy.",
      skills: ["react", "typescript", "nodejs", "rest-apis", "mongodb", "google-gemini", "testing", "docker"],
    },
    {
      id: "conaiisi",
      date: "Nov. 2025",
      title: "2nd place at CoNaIISI",
      org: "National Congress of Computer Engineering",
      kind: "investigacion",
      summary:
        "Published and presented paper: optimal drone route assignment for home deliveries in urban environments.",
      learned: "Model a real-world problem as an optimization problem and present technical results to a panel of judges.",
      skills: ["python", "genetic-algorithms", "optimization"],
    },
    {
      id: "facial",
      date: "Dec. 2025 — Present",
      title: "Facial recognition",
      org: "Member access control",
      kind: "proyecto",
      summary:
        "Real-time entry and exit control with liveness detection, business rules via REST API, and a Dockerized architecture.",
      learned: "Process real-time events and work with similarity search in a vector database.",
      skills: ["python", "redis", "websockets", "vector-databases", "rest-apis", "docker"],
    },
    {
      id: "fisherton",
      date: "Jan. 2026 — Present",
      title: "External consultant",
      org: "Club Atlético Fisherton",
      kind: "experiencia",
      summary:
        "I lead the club's digital transformation: replacing manual processes with a management system, now in production.",
      learned: "Translate non-technical user needs into software and support the system's adoption.",
      skills: [
        "react",
        "typescript",
        "postgresql",
        "vps",
        "dokploy",
        "cloudflare",
        "docker",
        "scrum",
        "stakeholder-management",
      ],
    },
    {
      id: "analista",
      date: "Feb. 2026",
      title: "University Developer Analyst",
      org: "UTN Facultad Regional Rosario",
      kind: "educacion",
      summary: "Intermediate degree completed. Systems Engineering in progress with 2 courses remaining.",
      learned: "Close a formal milestone by combining analysis, development, and project management.",
      skills: ["scrum", "jira", "git"],
    },
    {
      id: "agente",
      date: "Aug. 2026 — Present",
      title: "AI agent for an insurance company",
      org: "Conversational claims assistant",
      kind: "proyecto",
      summary:
        "An agent that records incident reports using deterministic steps and validations, and answers questions with RAG.",
      learned: "Combine deterministic flows with ReAct reasoning so an agent is useful and predictable.",
      skills: ["python", "langgraph", "langchain", "rag", "vector-databases", "chroma"],
    },
  ],
  nextStation: {
    date: "Nov. 2027",
    title: "Information Systems Engineer",
    org: "Next stop",
  },
  statusLabel: {
    produccion: "In production",
    prototipo: "Functional prototype",
    desarrollo: "In development",
  },
  projects: [
    {
      id: "freeclub",
      name: "FreeClub",
      tagline: "Management for sports clubs",
      problem: "Sports clubs manage members, fees, and activities with spreadsheets and manual processes.",
      solution: "A web platform that centralizes the club's internal operations in one place.",
      status: "desarrollo",
      stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
      link: { href: "https://freeclub.com.ar", label: "freeclub.com.ar" },
      note: "Landing page under construction",
    },
    {
      id: "agente",
      name: "AI agent for an insurance company",
      tagline: "Claims reporting via chat",
      problem: "Reporting an incident requires a lot of data and validations that often arrive incomplete.",
      solution: "An agent with deterministic steps for claims reporting and RAG for answering general questions.",
      status: "desarrollo",
      stack: ["LangGraph", "LangChain", "RAG", "Chroma"],
      stationId: "agente",
      note: "Demo coming soon",
    },
    {
      id: "facial",
      name: "Facial recognition",
      tagline: "Real-time member access",
      problem: "Controlling entries and exits manually is slow and easy to bypass.",
      solution: "Facial recognition with liveness detection, real-time events, and business rules via API.",
      status: "prototipo",
      stack: ["Python", "Redis", "WebSockets", "Docker"],
      stationId: "facial",
      note: "Moving to production soon",
    },
    {
      id: "itineraria",
      name: "ItinerarIA",
      tagline: "AI travel planner",
      problem: "Building a tailor-made travel itinerary takes hours of research.",
      solution: "Personalized itineraries generated with Google Gemini on a modular REST API.",
      status: "prototipo",
      stack: ["React", "Node.js", "MongoDB", "Gemini"],
      stationId: "itineraria",
      note: "Demo coming soon",
    },
  ],
  learningNow: [
    { id: "langgraph-agents", label: "Agents with LangGraph" },
    { id: "rag-architectures", label: "RAG architectures" },
    { id: "systems-security", label: "Systems security" },
  ],
  nav: {
    ariaLabel: "Main",
    links: [
      { href: "#mapa", label: "Map" },
      { href: "#proyectos", label: "Projects" },
      { href: "#reclutador", label: "30s Mode" },
      { href: "#contacto", label: "Contact" },
    ],
    cvLabel: "CV",
    toggleAriaLabel: "Current language: English. Switch to Spanish",
    toggleTitle: "Switch to Spanish",
  },
  hero: {
    asideAriaLabel: "Current status",
    intro:
      "I build software that makes it to production: from AI agents and facial recognition to the digital transformation of a sports club. Explore the map to see what I learned at each stop.",
    ctaMap: "Explore the map",
    ctaCv: "Download CV",
    boardTitle: "Board",
    boardLocation: "Rosario · AR",
    boardRows: [
      { id: "now", label: "Now", value: "External consultant · Club Atlético Fisherton" },
      { id: "award", label: "Award", value: "2nd place CoNaIISI 2025 · Genetic algorithms" },
      { id: "studies", label: "Studies", value: "Systems Engineering, UTN · 2 courses left" },
      { id: "status", label: "Status", value: "Open to opportunities", live: true },
    ],
    learningTitle: "Learning now",
  },
  knowledgeMap: {
    eyebrow: "Knowledge line",
    title: "Every stop taught me something",
    description:
      "Choose a technology to highlight the stations where I used it. Skills that repeat are interchanges: knowledge I carried from one project to the next.",
    filterAriaLabel: "Filter by technology",
    inWord: "in",
    stationSingular: "station",
    stationPlural: "stations",
    clear: "Clear",
    showingAll: "Showing the whole journey",
    learnedTitle: "What I learned",
    technologiesAria: "Technologies",
  },
  projectsSection: {
    eyebrow: "Featured projects",
    title: "Real problems, solutions headed for production",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    stackAriaLabel: "Stack",
    learnedLink: "What I learned",
  },
  recruiter: {
    eyebrow: "Recruiter mode",
    title: "Everything in 30 seconds",
    downloadLabel: "Download CV",
    viewPdfLabel: "View PDF",
    facts: [
      { id: "role", label: "Role", value: "Developer Analyst · Full Stack & AI" },
      {
        id: "education",
        label: "Education",
        value: "UTN Analyst (2026) · Systems Engineering, 2 courses remaining",
      },
      {
        id: "experience",
        label: "Experience",
        value: "External consultant at Club Atlético Fisherton, system in production",
      },
      {
        id: "achievement",
        label: "Achievement",
        value: "2nd place at CoNaIISI 2025 with a paper on genetic algorithms",
      },
      {
        id: "stack",
        label: "Stack",
        value: "Python, Node.js, C#, React, TypeScript, PostgreSQL, MongoDB, Docker",
      },
      { id: "ai", label: "AI", value: "LangGraph, LangChain, RAG, vector databases (Qdrant, Chroma)" },
      { id: "languages", label: "Languages", value: "Spanish native · English intermediate/advanced" },
      {
        id: "seeking",
        label: "Looking for",
        value: "Join the corporate sector to add value and keep growing",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your project",
    lead: "I reply within 48 hours. If you'd like something more direct, use any of these channels.",
    emailLabel: "Email",
    copiedAria: "Copied",
    copyEmailAria: "Copy email",
    successTitle: "Your message is ready",
    successBefore:
      "Your email app opened with the message drafted. You just need to hit send. If it didn't open, write to me at ",
    successAfter: ".",
    writeAnother: "Write another message",
    reasonLegend: "Reason",
    reasons: [
      { id: "job", label: "Job offer" },
      { id: "freelance", label: "Freelance project" },
      { id: "collaboration", label: "Collaboration" },
      { id: "other", label: "Other" },
    ],
    nameLabel: "Name",
    emailFieldLabel: "Email",
    messageLabel: "Message",
    messagePlaceholder: "Tell me briefly what you need...",
    submitLabel: "Send message",
  },
  footer: {
    hintBefore: "Press ",
    hintAfter: " to navigate",
  },
  commandPalette: {
    triggerLabel: "Search",
    triggerAriaLabel: "Search",
    dialogLabel: "Search the portfolio",
    placeholder: "Project, technology, or section...",
    empty: "No results.",
    headings: {
      sections: "Sections",
      projects: "Projects",
      skills: "View on map by technology",
      links: "Links",
    },
    sections: [
      { id: "mapa", label: "Knowledge map" },
      { id: "proyectos", label: "Featured projects" },
      { id: "reclutador", label: "Recruiter mode (30 seconds)" },
      { id: "contacto", label: "Contact" },
    ],
    cvItemLabel: "Open CV (PDF)",
  },
}

export const dictionaries: Record<Locale, Dictionary> = {
  es: esDictionary,
  en: enDictionary,
}

export function stationsWithSkill(stations: Station[], skill: SkillId) {
  return stations.filter((station) => station.skills.includes(skill))
}
