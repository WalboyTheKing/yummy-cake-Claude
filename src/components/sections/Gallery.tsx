import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { GALLERY, type GalleryItem } from '../../data/gallery'
import { CATEGORIES, type CategoryId } from '../../data/products'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Media } from '../ui/Media'
import { IconZoom, IconWhatsApp } from '../ui/icons'
import { Btn } from '../ui/Btn'
import { usePrefersReducedMotion, useLowPower } from '../../lib/hooks'
import { waLink } from '../../lib/whatsapp'

const Lightbox = lazy(() => import('../Lightbox'))

const SPAN: Record<NonNullable<GalleryItem['span']>, string> = {
  normal: '',
  tall: 'row-span-2',
  wide: 'col-span-2',
  big: 'col-span-2 row-span-2',
}

function Tile({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()
  const low = useLowPower()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const depth = index % 2 ? 26 : -26
  const y = useTransform(scrollYProgress, [0, 1], reduced || low ? [0, 0] : [-depth, depth])
  return (
    <motion.button
      ref={ref}
      layout
      type="button"
      onClick={onOpen}
      data-cursor="Zoom"
      aria-label={`Agrandir : ${item.title}`}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[1.5rem] text-left ring-1 ring-chocolat/5 ${SPAN[item.span ?? 'normal']}`}
      style={{ background: `radial-gradient(circle at 50% 40%, #fff, ${item.tint})` }}
    >
      <motion.div style={{ y }} className="absolute -inset-6 transition-transform duration-700 ease-out group-hover:scale-110">
        <Media photo={item.photo} art={item.art} alt={item.title} className="h-full w-full p-10" />
      </motion.div>
      {!item.real && (
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-chocolat/70 backdrop-blur">
          Illustration
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-chocolat/70 to-transparent p-4 pt-12 text-vanille opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
        <span className="font-display text-base font-bold md:text-lg">{item.title}</span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 backdrop-blur">
          <IconZoom width={17} height={17} />
        </span>
      </span>
    </motion.button>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)
  const cats = useMemo(() => CATEGORIES.filter((c) => GALLERY.some((g) => g.category === c.id)), [])
  const items = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter)

  return (
    <section id="galerie" aria-labelledby="titre-galerie" className="relative bg-white px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <Scallop color="#FFF7EB" />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-galerie" eyebrow="Laissez-vous inspirer" title="Galerie & inspirations">
          Des idées pour nourrir votre envie. Les vignettes marquées « Illustration » sont des images d'inspiration : les photos des vraies créations d'Amidath viendront les remplacer.
        </SectionTitle>

        <div role="group" aria-label="Filtrer la galerie" className="scroll-hide -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0">
          {[{ id: 'all' as const, label: 'Tout' }, ...cats].map((c) => {
            const active = filter === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${active ? 'text-white' : 'bg-vanille text-chocolat ring-1 ring-chocolat/10 hover:bg-poudre'}`}
              >
                {active && <motion.span layoutId="gchip" className="absolute inset-0 rounded-full bg-framboise-deep" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{c.label}</span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4 lg:auto-rows-[220px]">
          <AnimatePresence mode="popLayout">
            {items.map((it, i) => (
              <Tile key={it.id} item={it} index={i} onOpen={() => setOpen(i)} />
            ))}
          </AnimatePresence>
          {filter === 'all' && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="col-span-2 flex flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-framboise/50 bg-poudre/40 p-5 text-center"
            >
              <p className="font-script text-2xl text-framboise-deep">Bientôt ici</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-chocolat/75">Les vraies photos des créations Yummy Cake.</p>
              <Btn
                size="sm"
                variant="ghost"
                className="mt-3"
                href={waLink("Bonjour Amidath, pouvez-vous m'envoyer des photos de vos dernières créations ?")}
                external
                icon={<IconWhatsApp width={15} height={15} />}
              >
                Demander des photos
              </Btn>
            </motion.div>
          )}
        </motion.div>
      </div>

      <Suspense fallback={null}>
        <AnimatePresence>
          {open !== null && <Lightbox key="lb" items={items} index={open} setIndex={setOpen} onClose={() => setOpen(null)} />}
        </AnimatePresence>
      </Suspense>
    </section>
  )
}
