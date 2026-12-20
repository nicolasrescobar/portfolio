import { Contact } from "@/components/contact"
import { Hero } from "@/components/hero"
import { KnowledgeMap } from "@/components/knowledge-map"
import { Projects } from "@/components/projects"
import { RecruiterSummary } from "@/components/recruiter-summary"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SkillFilterProvider } from "@/components/skill-filter"
import { LanguageProvider } from "@/lib/i18n"

export default function Home() {
  return (
    <LanguageProvider>
      <SkillFilterProvider>
        <SiteHeader />
        <main>
          <Hero />
          <KnowledgeMap />
          <Projects />
          <RecruiterSummary />
          <Contact />
        </main>
        <SiteFooter />
      </SkillFilterProvider>
    </LanguageProvider>
  )
}
