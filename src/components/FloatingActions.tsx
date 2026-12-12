import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { IconClose, IconPhone, IconWhatsApp } from './ui/icons'
import { SITE } from '../data/site'
import { GENERIC_MESSAGE, waLink } from '../lib/whatsapp'
import { session } from '../lib/hooks'

export function FloatingActions({ ready }: { ready: boolean }) {
  const [bubble, setBubble] = useState(false)

  useEffect(() => {
    if (!ready || session.get('yc-bubble')) return
    const t = window.setTimeout(() => setBubble(true), 6000)
    return () => window.clearTimeout(t)
  }, [ready])

  const close = () => {
    setBubble(false)
    session.set('yc-bubble', '1')
  }

  return (
    <div className="fixed bottom-4 right-4 z-[90] flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] md:bottom-6 md:right-6">
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="relative max-w-[250px] rounded-2xl rounded-br-md bg-white p-4 pr-9 text-sm font-semibold leading-snug text-chocolat shadow-2xl ring-1 ring-chocolat/10"
            role="status"
          >
            Bonjour ! 👋 Une envie de douceur ? Écrivez-nous sur WhatsApp.
            <button type="button" onClick={close} aria-label="Fermer le message" className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full text-chocolat/60 hover:bg-poudre">
              <IconClose width={15} height={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={SITE.telHref}
        aria-label={`Appeler Yummy Cake au ${SITE.phoneDisplay}`}
        initial={{ scale: 0 }}
        animate={ready ? { scale: 1 } : {}}
        transition={{ type: 'spring', delay: 2.4, stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="grid h-12 w-12 place-items-center rounded-full bg-framboise-deep text-white shadow-[0_10px_24px_-8px_rgba(184,58,102,.9)]"
      >
        <IconPhone width={21} height={21} />
      </motion.a>

      <motion.a
        href={waLink(GENERIC_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={close}
        aria-label="Commander sur WhatsApp"
        initial={{ scale: 0 }}
        animate={ready ? { scale: 1 } : {}}
        transition={{ type: 'spring', delay: 2.2, stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#128C4A] text-white shadow-[0_12px_28px_-8px_rgba(18,140,74,.9)]"
      >
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366]" style={{ animation: 'pulse-ring 2.4s ease-out infinite' }} />
        <span className="relative"><IconWhatsApp width={28} height={28} /></span>
      </motion.a>
    </div>
  )
}
