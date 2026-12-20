"use client"

import { BriefcaseBusiness as Linkedin, Check, Code as Github, Copy, Mail, MessageCircle, Send } from "lucide-react"
import { useState, type FormEvent } from "react"
import type { ContactReasonId } from "@/lib/data"
import { useLanguage } from "@/lib/i18n"

const inputClass =
  "w-full rounded-md border border-border bg-card px-3 py-2.5 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"

export function Contact() {
  const { t } = useLanguage()
  const { contact, profile } = t
  const [reasonId, setReasonId] = useState<ContactReasonId>("job")
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const channels = [
    { id: "linkedin", href: profile.linkedin, label: "LinkedIn", detail: "nicolas-escobar-dev", icon: Linkedin },
    { id: "github", href: profile.github, label: "GitHub", detail: "nicolasrescobar", icon: Github },
    { id: "whatsapp", href: profile.whatsapp, label: "WhatsApp", detail: profile.phone, icon: MessageCircle },
  ]

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const reason = contact.reasons.find((item) => item.id === reasonId) ?? contact.reasons[0]
    const subject = `[Portfolio] ${reason.label} — ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contacto" className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 md:px-6 lg:flex-row lg:gap-16">
        <div className="flex flex-col gap-6 lg:w-80 lg:shrink-0">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-sm text-accent">{contact.eyebrow}</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{contact.title}</h2>
            <p className="text-pretty leading-relaxed text-background/70">{contact.lead}</p>
          </div>
          <ul className="flex flex-col gap-2">
            <li>
              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-center gap-3 rounded-md border border-background/20 px-4 py-3 text-left transition-colors hover:border-background/60"
              >
                <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-medium">{contact.emailLabel}</span>
                  <span className="truncate text-xs text-background/60">{profile.email}</span>
                </span>
                {copied ? (
                  <Check className="size-4 text-accent" aria-label={contact.copiedAria} />
                ) : (
                  <Copy className="size-4 text-background/60" aria-label={contact.copyEmailAria} />
                )}
              </button>
            </li>
            {channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-md border border-background/20 px-4 py-3 transition-colors hover:border-background/60"
                >
                  <channel.icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-sm font-medium">{channel.label}</span>
                    <span className="text-xs text-background/60">{channel.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1 rounded-lg bg-background p-6 text-foreground md:p-8">
          {sent ? (
            <div role="status" className="flex h-full flex-col items-start justify-center gap-4 py-10">
              <span className="flex size-12 items-center justify-center rounded-full bg-accent">
                <Check className="size-6 text-accent-foreground" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">{contact.successTitle}</h3>
              <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                {contact.successBefore}
                <strong className="text-foreground">{profile.email}</strong>
                {contact.successAfter}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-sm font-medium text-primary hover:underline"
              >
                {contact.writeAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium">{contact.reasonLegend}</legend>
                <div className="flex flex-wrap gap-2">
                  {contact.reasons.map((item) => (
                    <label
                      key={item.id}
                      className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary ${
                        reasonId === item.id
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        name="reason"
                        value={item.id}
                        checked={reasonId === item.id}
                        onChange={() => setReasonId(item.id)}
                        className="sr-only"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {contact.nameLabel}
                  </label>
                  <input id="name" name="name" required autoComplete="name" maxLength={80} className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {contact.emailFieldLabel}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={120}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  {contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  placeholder={contact.messagePlaceholder}
                  className={`${inputClass} resize-y placeholder:text-muted-foreground`}
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {contact.submitLabel}
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
