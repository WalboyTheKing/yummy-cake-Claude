import { useEffect, useState } from 'react'
import { motion, AnimatePresence, type PanInfo } from 'framer-motion'
import type { GalleryItem } from '../data/gallery'
import { Media } from './ui/Media'
import { IconArrow, IconArrowLeft, IconClose, IconWhatsApp, IconZoom } from './ui/icons'
import { useDialog } from '../lib/hooks'
import { productMessage, waLink } from '../lib/whatsapp'

export default function Lightbox({
  items,
  index,
  setIndex,
  onClose,
}: {
  items: GalleryItem[]
  index: number
  setIndex: (i: number) => void
  onClose: () => void
}) {
  const ref = useDialog(true, onClose)
  const [dir, setDir] = useState(1)
  const [zoom, setZoom] = useState(false)
  const n = items.length
  const item = items[Math.min(index, n - 1)]

  const go = (d: number) => {
    setDir(d)
    setZoom(false)
    setIndex((index + d + n) % n)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (zoom) return
    if (info.offset.x < -70) go(1)
    else if (info.offset.x > 70) go(-1)
  }

  if (!item) return null
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Visionneuse de la galerie"
      tabIndex={-1}
      className="on-dark fixed inset-0 z-[140] flex flex-col bg-chocolat-deep/95 text-vanille backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between p-4 md:p-6">
        <p className="font-display text-sm font-bold tabular-nums">
          {index + 1} / {n}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setZoom((z) => !z)} aria-pressed={zoom} aria-label={zoom ? 'Réduire' : 'Zoomer'} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/25">
            <IconZoom />
          </button>
          <button type="button" onClick={onClose} aria-label="Fermer la visionneuse" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/25">
            <IconClose />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 md:px-20">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={item.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * 120, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: zoom ? 1.5 : 1 }}
            exit={{ opacity: 0, x: dir * -120, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            drag={zoom ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={onDragEnd}
            onClick={() => setZoom((z) => !z)}
            className={`h-full max-h-[70svh] w-full max-w-3xl overflow-hidden rounded-[2rem] bg-black/30 ring-1 ring-white/10 ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
          >
            <Media photo={item.photo} art={item.art} alt={item.title} focus={item.focus} className="h-full w-full p-6 md:p-12" imgClassName="h-full w-full object-contain" eager />
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Image précédente" className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-white/25 md:left-6">
              <IconArrowLeft />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Image suivante" className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-white/25 md:right-6">
              <IconArrow />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 p-5 text-center">
        <p className="font-display text-xl font-bold">{item.title}</p>
        <p className="text-xs font-medium tabular-nums text-vanille/75">
          {item.subtitle ? `${item.subtitle} · Création Yummy Cake` : 'Création artisanale Yummy Cake'}
        </p>
        <a
          href={waLink(productMessage(item.title, item.subtitle))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#128C4A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0E7A40]"
        >
          <IconWhatsApp width={14} height={14} />
          Commander cette création
        </a>
      </div>
    </motion.div>
  )
}
