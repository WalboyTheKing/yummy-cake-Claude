import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from './ui/Logo'
import { Btn } from './ui/Btn'
import { IconClose, IconMenu, IconWhatsApp, IconPhone, IconPin } from './ui/icons'
import { useSite } from '../lib/site'
import { useScrollLock } from '../lib/hooks'
import { GENERIC_MESSAGE, waLink } from '../lib/whatsapp'
import { SITE } from '../data/site'

export const NAV_ITEMS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'creations', label: 'Nos créations' },
  { id: 'univers', label: 'Notre univers' },
  { id: 'personnalisation', label: 'Personnalisation' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'contact', label: 'Contact' },
] as const

export function Nav() {
  const { goTo } = useSite()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('accueil')
  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_ITEMS.forEach((i) => {
      const el = document.getElementById(i.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // petit délai : laisse le menu mobile se fermer avant la transition
    window.setTimeout(() => goTo(id, { transition: true }), open ? 250 : 0)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? 'bg-vanille/85 py-2 shadow-[0_8px_30px_-18px_rgba(89,55,47,.45)] backdrop-blur-md' : 'py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#accueil" onClick={go('accueil')} aria-label="YUMMY CAKE — retour à l'accueil" className="shrink-0">
            <Logo />
          </a>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((i) => (
                <li key={i.id}>
                  <a
                    href={`#${i.id}`}
                    onClick={go(i.id)}
                    aria-current={active === i.id ? 'true' : undefined}
                    className={`relative whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors ${
                      active === i.id ? 'text-framboise-deep' : 'text-chocolat/80 hover:text-framboise-deep'
                    }`}
                  >
                    {active === i.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-poudre"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Btn href={waLink(GENERIC_MESSAGE)} external size="sm" icon={<IconWhatsApp width={16} height={16} />} className="!px-4 md:!px-5">
              Commander
            </Btn>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-chocolat shadow-sm ring-1 ring-chocolat/10 lg:hidden"
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-[120] flex flex-col bg-chocolat px-6 pb-8 pt-5 text-vanille lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-vanille/10 text-vanille"
              >
                <IconClose />
              </button>
            </div>
            <ul className="mt-8 flex flex-1 flex-col justify-center gap-1">
              {NAV_ITEMS.map((i, n) => (
                <motion.li
                  key={i.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + n * 0.06, duration: 0.5 }}
                >
                  <a
                    href={`#${i.id}`}
                    onClick={go(i.id)}
                    className={`flex items-baseline gap-4 py-2 font-display text-[2.1rem] font-bold leading-tight ${
                      active === i.id ? 'text-dore' : 'text-vanille'
                    }`}
                  >
                    <span className="font-script text-xl text-framboise">0{n + 1}</span>
                    {i.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-3">
              <Btn href={waLink(GENERIC_MESSAGE)} external variant="whatsapp" size="lg" className="w-full" icon={<IconWhatsApp width={18} height={18} />}>
                Commander sur WhatsApp
              </Btn>
              <div className="flex gap-3">
                <Btn href={SITE.telHref} variant="light" className="flex-1" icon={<IconPhone width={16} height={16} />}>
                  Appeler
                </Btn>
                <Btn href={SITE.mapsHref} external variant="light" className="flex-1" icon={<IconPin width={16} height={16} />}>
                  Banikanni
                </Btn>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
