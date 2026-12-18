import type { Metadata, Viewport } from "next"
import { JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Nicolás Escobar — Desarrollador Full Stack & IA",
  description:
    "Portfolio de Nicolás Escobar: proyectos destacados, mapa de conocimientos, CV y contacto. Analista desarrollador en Rosario, Argentina.",
  openGraph: {
    title: "Nicolás Escobar — Desarrollador Full Stack & IA",
    description: "Proyectos, mapa de conocimientos y contacto.",
    type: "website",
    locale: "es_AR",
  },
}

export const viewport: Viewport = {
  themeColor: "#f2f3ef",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background antialiased`}>
      <body className="min-h-screen font-sans text-foreground">{children}</body>
    </html>
  )
}
