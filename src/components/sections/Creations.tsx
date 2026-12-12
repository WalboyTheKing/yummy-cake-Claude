import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES, PRODUCTS, type Product } from '../../data/products'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Btn } from '../ui/Btn'
import { Media } from '../ui/Media'
import { Heart, Sparkle, Strawberry } from '../art/parts'
import { IconWhatsApp, IconArrow } from '../ui/icons'
import { useSite } from '../../lib/site'
import { openWhatsApp, productMessage } from '../../lib/whatsapp'

const ProductModal = lazy(() => import('../ProductModal'))

const TINTS = ['#F7DDE5', '#FFF0D9', '#FDE4EC', '#FBEBD5', '#F6E2EA', '#EAF4F1', '#FFF1DB', '#F9D6E2']

function Card({ product, index, onOpen }: { product: Product; index: number; onOpen: (p: Product) => void }) {
  const tint = TINTS[index % TINTS.length]
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-26px_rgba(89,55,47,.55)] ring-1 ring-chocolat/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_34px_50px_-26px_rgba(184,58,102,.5)]"
    >
      <div className="relative aspect-[5/4] overflow-hidden" style={{ background: `radial-gradient(circle at 50% 40%, #fff, ${tint})` }}>
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
          <Media photo={product.photo} art={product.art} alt={product.name} className="h-full w-full p-5" />
        </div>
        {/* Décors qui apparaissent au survol */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Sparkle className="absolute left-[8%] top-[12%] h-6 w-6 scale-0 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
          <Heart className="absolute right-[9%] top-[16%] h-7 w-7 scale-0 rotate-[-20deg] opacity-0 transition-all delay-75 duration-500 group-hover:scale-100 group-hover:opacity-100" />
          <Strawberry className="absolute bottom-[10%] left-[7%] h-9 w-9 translate-y-6 scale-50 opacity-0 transition-all delay-100 duration-500 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100" />
          <Sparkle className="absolute bottom-[14%] right-[10%] h-5 w-5 scale-0 opacity-0 transition-all delay-150 duration-500 group-hover:scale-100 group-hover:opacity-100" fill="#D95783" />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-framboise-deep backdrop-blur">
          {CATEGORIES.find((c) => c.id === product.category)?.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-xl font-bold leading-snug md:text-[1.35rem]">
          <button
            type="button"
            onClick={() => onOpen(product)}
            data-cursor="Voir"
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:z-0 after:content-['']"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[0.95rem] leading-relaxed text-chocolat/75">{product.description}</p>
        <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
          <p className={`text-sm font-bold ${product.price ? 'text-chocolat' : 'text-chocolat/60'}`}>{product.price ?? 'Prix sur demande'}</p>
          <button
            type="button"
            onClick={() => openWhatsApp(productMessage(product.name, product.price))}
            className="inline-flex items-center gap-2 rounded-full bg-framboise-deep px-4 py-2.5 text-sm font-bold text-white opacity-90 shadow-[0_8px_18px_-8px_rgba(184,58,102,.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a5305a] hover:opacity-100 group-hover:opacity-100 group-hover:shadow-[0_12px_22px_-8px_rgba(184,58,102,.9)]"
          >
            <IconWhatsApp width={15} height={15} />
            Commander
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function Creations() {
  const { filter, setFilter } = useSite()
  const [selected, setSelected] = useState<Product | null>(null)
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <section id="creations" aria-labelledby="titre-creations" className="relative bg-vanille px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <Scallop color="#59372F" />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-creations" eyebrow="Faites-vous plaisir" title="Nos délicieuses créations">
          Parcourez nos douceurs, touchez une carte pour la découvrir en détail, puis commandez en un clic sur WhatsApp.
        </SectionTitle>

        <div
          role="group"
          aria-label="Filtrer par catégorie"
          className="scroll-hide -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
        >
          {[{ id: 'all' as const, label: 'Tout voir' }, ...CATEGORIES].map((c) => {
            const active = filter === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  active ? 'text-white' : 'bg-white text-chocolat ring-1 ring-chocolat/10 hover:bg-poudre'
                }`}
              >
                {active && (
                  <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-framboise-deep" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{c.label}</span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <Card key={p.id} product={p} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <p className="py-16 text-center text-chocolat/70">Aucune création dans cette catégorie pour le moment.</p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-center gap-3 text-center"
        >
          <p className="font-script text-2xl text-framboise-deep">Une envie qui n'est pas dans la liste ?</p>
          <Btn variant="dark" onClick={() => document.getElementById('personnalisation')?.scrollIntoView({ behavior: 'smooth' })} icon={<IconArrow width={17} height={17} />}>
            Imaginez votre propre gâteau
          </Btn>
        </motion.div>
      </div>

      <Suspense fallback={null}>
        <AnimatePresence>{selected && <ProductModal key={selected.id} product={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
      </Suspense>
    </section>
  )
}
