import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES, FULL_MENU, PRODUCTS, type Product } from '../../data/products'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Btn } from '../ui/Btn'
import { Media } from '../ui/Media'
import { IconWhatsApp, IconArrow } from '../ui/icons'
import { useSite } from '../../lib/site'
import { openWhatsApp, productMessage } from '../../lib/whatsapp'

const ProductModal = lazy(() => import('../ProductModal'))

const TINTS = ['#F7DDE5', '#FFF0D9', '#FDE4EC', '#FBEBD5', '#F6E2EA', '#EAF4F1', '#FFF1DB', '#F9D6E2']

function Card({ product, index, onOpen }: { product: Product; index: number; onOpen: (p: Product) => void }) {
  const tint = TINTS[index % TINTS.length]
  const catLabel = CATEGORIES.find((c) => c.id === product.category)?.label
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_14px_34px_-24px_rgba(89,55,47,.42)] ring-1 ring-chocolat/8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_48px_-24px_rgba(184,58,102,.35)]"
    >
      <div className="relative aspect-[4/3.6] overflow-hidden" style={{ background: `radial-gradient(circle at 50% 40%, #fff, ${tint})` }}>
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <Media
            photo={product.photo}
            art={product.art}
            alt={product.name}
            focus={product.focus}
            className="h-full w-full p-5"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-framboise-deep">{catLabel}</p>
        <h3 className="mt-1 font-display text-xl font-bold leading-snug text-chocolat md:text-[1.3rem]">
          <button
            type="button"
            onClick={() => onOpen(product)}
            data-cursor="Voir"
            aria-haspopup="dialog"
            className="text-left transition-colors group-hover:text-framboise-deep after:absolute after:inset-0 after:z-0 after:content-['']"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[0.92rem] leading-relaxed text-chocolat/75">{product.description}</p>

        <div className="relative z-10 mt-4 flex items-center justify-between gap-3 border-t border-chocolat/8 pt-4">
          <p className="text-sm font-bold tabular-nums text-chocolat">{product.price ?? 'Sur demande'}</p>
          <button
            type="button"
            onClick={() => openWhatsApp(productMessage(product.name, product.price))}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-framboise-deep px-4 py-2 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(184,58,102,.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a5305a] md:text-sm"
          >
            <IconWhatsApp width={14} height={14} />
            Commander
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function OfficialCarte() {
  const [expanded, setExpanded] = useState(false)
  const visibleSections = expanded ? FULL_MENU : FULL_MENU.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mt-20 overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_26px_60px_-34px_rgba(89,55,47,.38)] ring-1 ring-chocolat/8 md:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-chocolat/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-script text-2xl text-framboise-deep">Fait maison, rien que pour vous</p>
          <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-chocolat md:text-3xl">
            La carte complète & tarifs officiels
          </h3>
        </div>
        <p className="text-sm text-chocolat/70">
          Touchez un délice pour le commander directement sur WhatsApp.
        </p>
      </div>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleSections.map((sec) => (
          <div key={sec.id}>
            <h4 className="border-b border-framboise/25 pb-2 font-display text-lg font-bold text-chocolat">
              {sec.title}
            </h4>
            <ul className="mt-3 divide-y divide-chocolat/8">
              {sec.items.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(productMessage(item.name, item.price))}
                    className="group flex w-full items-baseline justify-between gap-4 py-2.5 text-left transition-colors hover:text-framboise-deep"
                  >
                    <span className="text-[0.94rem] font-medium text-chocolat transition-colors group-hover:text-framboise-deep">
                      {item.name}
                    </span>
                    <span className="shrink-0 text-right text-sm font-bold tabular-nums text-framboise-deep">
                      {item.price}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-chocolat/10 pt-6 sm:flex-row">
        <p className="text-xs font-medium tracking-wide text-chocolat/65">
          Fraîcheur garantie · Ingrédients de qualité · Tarifs en Francs CFA
        </p>
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-vanille px-5 py-2.5 text-sm font-bold text-chocolat ring-1 ring-chocolat/15 transition-colors hover:bg-poudre"
        >
          {expanded ? 'Réduire la carte' : 'Afficher yaourts & accompagnements (+2 rubriques)'}
        </button>
      </div>
    </motion.div>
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
          Découvrez nos réalisations maison, touchez une carte pour voir les formats et tarifs exacts, et commandez en un clic sur WhatsApp.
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
                className={`relative shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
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

        <OfficialCarte />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-center gap-3 text-center"
        >
          <p className="font-script text-2xl text-framboise-deep">Une envie sur mesure pour un événement ?</p>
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
