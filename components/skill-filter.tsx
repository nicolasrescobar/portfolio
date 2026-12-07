"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type SkillFilterValue = {
  skill: string | null
  setSkill: (skill: string | null) => void
}

const SkillFilterContext = createContext<SkillFilterValue | null>(null)

export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [skill, setSkill] = useState<string | null>(null)
  return <SkillFilterContext value={{ skill, setSkill }}>{children}</SkillFilterContext>
}

export function useSkillFilter() {
  const value = useContext(SkillFilterContext)
  if (!value) throw new Error("useSkillFilter must be used within SkillFilterProvider")
  return value
}
