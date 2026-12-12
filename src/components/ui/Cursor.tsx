import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer, usePrefersReducedMotion } from '../../lib/hooks'

/** Curseur personnalisé (ordinateur uniquement) : point précis + anneau qui s'agrandit sur les éléments interactifs. */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 280, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 280, damping: 26, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [hidden, setHidden] = useState(true)
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)
  const lastTarget = useRef<Element | null>(null)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('cursor-on')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      const t = e.target as Element | null
      if (t === lastTarget.current) return
      lastTarget.current = t
      const field = t?.closest('input,textarea,select')
      const el = t?.closest('a,button,[role="button"],label,summary,[data-cursor]') as HTMLElement | null
      setHidden(!!field)
      setHover(!!el)
      setLabel(el?.dataset.cursor ?? '')
    }
    const leave = () => setHidden(true)
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('cursor-on')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ opacity: hidden ? 0 : 1, transition: 'opacity .2s' }}>
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale: down ? 0.85 : hover ? (label ? 2.6 : 1.7) : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="-ml-[19px] -mt-[19px] flex h-[38px] w-[38px] items-center justify-center rounded-full border-2 border-framboise"
          style={{ background: hover ? 'rgba(244,182,201,.35)' : 'transparent' }}
        >
          {label && <span className="whitespace-nowrap text-[7px] font-bold uppercase tracking-widest text-chocolat">{label}</span>}
        </motion.div>
      </motion.div>
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div className="-ml-[4px] -mt-[4px] h-2 w-2 rounded-full bg-framboise-deep" />
      </motion.div>
    </div>
  )
}
