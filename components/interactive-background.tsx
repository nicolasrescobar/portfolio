"use client"

import { useEffect, useRef } from "react"

type Dot = { ox: number; oy: number; x: number; y: number; vx: number; vy: number; glow: number }

const SPACING = 34
const RADIUS = 190
const LINK_DISTANCE = 62

function readColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "")
  const n = Number.parseInt(clean.length === 3 ? clean.replace(/./g, "$&$&") : clean, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !host || !ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const [pr, pg, pb] = hexToRgb(readColor("--primary", "#1d43cf"))
    const [mr, mg, mb] = hexToRgb(readColor("--muted-foreground", "#565e6b"))

    let dots: Dot[] = []
    let width = 0
    let height = 0
    let frame = 0
    const pointer = { x: -9999, y: -9999, active: false }

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = host.clientWidth
      height = host.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      dots = []
      const cols = Math.ceil(width / SPACING) + 1
      const rows = Math.ceil(height / SPACING) + 1
      const offsetX = (width - (cols - 1) * SPACING) / 2
      const offsetY = (height - (rows - 1) * SPACING) / 2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * SPACING
          const oy = offsetY + r * SPACING
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, glow: 0 })
        }
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      for (const dot of dots) {
        const dx = dot.x - pointer.x
        const dy = dot.y - pointer.y
        const dist = Math.hypot(dx, dy)
        const influence = pointer.active ? Math.max(0, 1 - dist / RADIUS) : 0

        if (influence > 0 && dist > 0.01) {
          const force = influence * influence * 2.2
          dot.vx += (dx / dist) * force
          dot.vy += (dy / dist) * force
        }

        const drift = reduceMotion ? 0 : Math.sin(time / 1400 + dot.ox * 0.02 + dot.oy * 0.015) * 0.6
        dot.vx += (dot.ox + drift - dot.x) * 0.06
        dot.vy += (dot.oy - drift - dot.y) * 0.06
        dot.vx *= 0.82
        dot.vy *= 0.82
        dot.x += dot.vx
        dot.y += dot.vy
        dot.glow += (influence - dot.glow) * 0.12
      }

      ctx.lineWidth = 1
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        if (a.glow < 0.05) continue
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          if (b.glow < 0.05) continue
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d > LINK_DISTANCE) continue
          const alpha = Math.min(1, Math.min(a.glow, b.glow) * 1.6) * (1 - d / (LINK_DISTANCE * 1.15))
          ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      for (const dot of dots) {
        const g = dot.glow
        const r = Math.round(mr + (pr - mr) * g)
        const gr = Math.round(mg + (pg - mg) * g)
        const b = Math.round(mb + (pb - mb) * g)
        ctx.fillStyle = `rgba(${r}, ${gr}, ${b}, ${0.28 + g * 0.72})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, 1.3 + g * 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }

    build()
    frame = requestAnimationFrame(draw)

    const observer = new ResizeObserver(build)
    observer.observe(host)
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
