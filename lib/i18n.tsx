"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { dictionaries, type Dictionary, type Locale } from "@/lib/data"

const STORAGE_KEY = "portfolio-locale"

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement("meta")
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute("content", content)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es")

  useEffect(() => {
    let cancelled = false
    queueMicrotask(() => {
      if (cancelled) return
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        if (stored === "es" || stored === "en") {
          setLocaleState(stored)
        }
      } catch {
        // localStorage may be unavailable
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    const meta = dictionaries[locale].metadata
    document.title = meta.title
    upsertMeta("name", "description", meta.description)
    upsertMeta("property", "og:title", meta.ogTitle)
    upsertMeta("property", "og:description", meta.ogDescription)
    upsertMeta("property", "og:locale", meta.ogLocale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // localStorage may be unavailable
    }
  }, [])

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => {
      const next: Locale = current === "es" ? "en" : "es"
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // localStorage may be unavailable
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, t: dictionaries[locale] }),
    [locale, setLocale, toggleLocale],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error("useLanguage must be used within LanguageProvider")
  return value
}
