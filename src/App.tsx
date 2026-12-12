import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SiteContext, type SiteContextValue } from './lib/site'
import { session, useLowPower, usePrefersReducedMotion } from './lib/hooks'
import type { CategoryId } from './data/products'
import { Loader } from './components/ui/Loader'
import { Cursor } from './components/ui/Cursor'
import { Nav } from './components/Nav'
import { FloatingActions } from './components/FloatingActions'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { Slider } from './components/sections/Slider'
import { Creations } from './components/sections/Creations'
import { Story } from './components/sections/Story'
import { Customizer } from './components/sections/Customizer'
import { Values } from './components/sections/Values'
import { Gallery } from './components/sections/Gallery'
import { Testimonials } from './components/sections/Testimonials'
import { Contact } from './components/sections/Contact'

type Curtain = 'idle' | 'in' | 'out'

export default function App() {
  const lowPower = useLowPower()
  const reduced = usePrefersReducedMotion()
  const seen = session.get('yc-intro') === '1'
  const [ready, setReady] = useState(false)
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const [prefillType, prefill] = useState<string | null>(null)
  const [curtain, setCurtain] = useState<Curtain>('idle')

  // Intro : courte, et encore plus si déjà vue pendant la session
  useEffect(() => {
    const t = window.setTimeout(() => {
      setReady(true)
      session.set('yc-intro', '1')
    }, reduced ? 200 : seen ? 450 : 1700)
    return () => window.clearTimeout(t)
  }, [reduced, seen])

  const goTo = useCallback(
    (id: string, opts?: { transition?: boolean }) => {
      const el = document.getElementById(id)
      if (!el) return
      const top = () => el.getBoundingClientRect().top + window.scrollY
      if (reduced || !opts?.transition) {
        window.scrollTo({ top: top(), behavior: reduced ? 'auto' : 'smooth' })
        return
      }
      setCurtain('in')
      window.setTimeout(() => {
        window.scrollTo({ top: top(), behavior: 'instant' })
        setCurtain('out')
      }, 550)
    },
    [reduced],
  )

  const value = useMemo<SiteContextValue>(
    () => ({ goTo, filter, setFilter, prefillType, prefill, lowPower }),
    [goTo, filter, prefillType, lowPower],
  )

  return (
    <SiteContext.Provider value={value}>
      <a href="#creations" className="sr-only z-[300] rounded-full bg-white px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Aller au contenu
      </a>
      <AnimatePresence>{!ready && <Loader key="loader" short={seen} />}</AnimatePresence>
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Slider />
        <Creations />
        <Story />
        <Customizer />
        <Values />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <FloatingActions ready={ready} />

      {/* Rideau de transition entre les sections */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg,#D95783,#B83A66)' }}
        initial={{ y: '100%' }}
        animate={curtain === 'in' ? { y: '0%' } : curtain === 'out' ? { y: '-100%' } : { y: '100%', transition: { duration: 0 } }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => curtain === 'out' && setCurtain('idle')}
      >
        <span className="font-display text-3xl font-extrabold tracking-[0.2em] text-vanille">YUMMY CAKE</span>
      </motion.div>
    </SiteContext.Provider>
  )
}
