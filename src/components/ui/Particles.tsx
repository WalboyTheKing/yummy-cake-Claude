import { useEffect, useRef } from 'react'
import { useInView, usePrefersReducedMotion } from '../../lib/hooks'

interface P {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  phase: number
  kind: 0 | 1 | 2
  color: string
  spin: number
}

const COLORS = ['#FFFFFF', '#D7AD70', '#F4B6C9', '#D95783', '#FFF3B0']

/** Particules légères (poudre de sucre, étoiles, perles) — canvas, pause hors écran. */
export function Particles({ count = 36, interactive = true, className = '' }: { count?: number; interactive?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const visible = useInView(wrapRef)
  const visibleRef = useRef(visible)
  visibleRef.current = visible

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let last = performance.now()
    const mouse = { x: -999, y: -999 }
    let parts: P[] = []

    const make = (initial: boolean): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 20,
      r: 1.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 6,
      vy: -(6 + Math.random() * 16),
      phase: Math.random() * Math.PI * 2,
      kind: (Math.random() < 0.3 ? 1 : Math.random() < 0.5 ? 2 : 0) as 0 | 1 | 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      spin: (Math.random() - 0.5) * 2,
    })

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      w = rect.width
      h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: count }, () => make(true))
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    if (interactive) window.addEventListener('pointermove', onMove, { passive: true })

    const star = (x: number, y: number, r: number) => {
      ctx.beginPath()
      ctx.moveTo(x, y - r)
      ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.quadraticCurveTo(x, y, x, y + r)
      ctx.quadraticCurveTo(x, y, x - r, y)
      ctx.quadraticCurveTo(x, y, x, y - r)
      ctx.fill()
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!visibleRef.current || document.hidden) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.phase += dt * 1.2
        p.x += (p.vx + Math.sin(p.phase) * 10) * dt
        p.y += p.vy * dt
        if (interactive) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 120 * 120 && d2 > 1) {
            const d = Math.sqrt(d2)
            const f = (1 - d / 120) * 90 * dt
            p.x += (dx / d) * f
            p.y += (dy / d) * f
          }
        }
        if (p.y < -20 || p.x < -20 || p.x > w + 20) parts[i] = make(false)
        const fade = Math.min(1, Math.max(0, p.y / 80), Math.max(0, (h - p.y) / 60 + 0.4))
        ctx.globalAlpha = 0.75 * fade * (0.6 + 0.4 * Math.sin(p.phase * 1.7))
        ctx.fillStyle = p.color
        if (p.kind === 0) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.kind === 1) {
          star(p.x, p.y, p.r * 2.4)
        } else {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.phase * p.spin)
          ctx.fillRect(-p.r * 1.6, -p.r * 0.45, p.r * 3.2, p.r * 0.9)
          ctx.restore()
        }
      }
      ctx.globalAlpha = 1
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [count, interactive, reduced])

  if (reduced) return null
  return (
    <div ref={wrapRef} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
