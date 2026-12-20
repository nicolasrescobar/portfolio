"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { SkillId } from "@/lib/data"

type SkillFilterValue = {
  skill: SkillId | null
  setSkill: (skill: SkillId | null) => void
}

const SkillFilterContext = createContext<SkillFilterValue | null>(null)

export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [skill, setSkill] = useState<SkillId | null>(null)
  return <SkillFilterContext value={{ skill, setSkill }}>{children}</SkillFilterContext>
}

export function useSkillFilter() {
  const value = useContext(SkillFilterContext)
  if (!value) throw new Error("useSkillFilter must be used within SkillFilterProvider")
  return value
}
