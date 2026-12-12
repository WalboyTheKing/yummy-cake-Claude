import { motion } from 'framer-motion'
import type { Product } from '../data/products'
import { CATEGORIES } from '../data/products'
import { Media } from './ui/Media'
import { Btn } from './ui/Btn'
import { IconClose, IconWhatsApp, IconArrow } from './ui/icons'
import { useDialog } from '../lib/hooks'
import { useSite } from '../lib/site'
import { productMessage, waLink } from '../lib/whatsapp'

const TYPE_BY_PRODUCT: Record<string, string> = {
  'custom-1': 'Gâteau personnalisé',
  'bento-1': 'Bento Cake',
  'mini-cake-1': 'Mini gâteau',
  'jar-1': 'Gâteau en pot',
  'cake-1': 'Cake artisanal',
}

export default function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useDialog(true, onClose)
  const { goTo, prefill } = useSite()
  const category = CATEGORIES.find((c) => c.id === product.category)

  const customize = () => {
    prefill(TYPE_BY_PRODUCT[product.id] ?? 'Autre')
    onClose()
    window.setTimeout(() => goTo('personnalisation'), 120)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[130] flex items-end justify-center bg-chocolat-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titre"
        tabIndex={-1}
        initial={{ y: 80, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="relative grid max-h-[94svh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] bg-vanille shadow-2xl sm:rounded-[2rem] md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-chocolat shadow transition hover:scale-110 hover:bg-chocolat hover:text-vanille"
        >
          <IconClose />
        </button>

        <div className="relative aspect-[4/3.5] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#fff,#F7DDE5)] md:aspect-auto md:min-h-[480px]">
          <motion.div
            className="h-full w-full"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Media photo={product.photo} art={product.art} alt={product.name} focus={product.focus} className="h-full w-full p-8" eager />
          </motion.div>
        </div>

        <div className="flex flex-col p-6 md:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-framboise-deep">{category?.label}</p>
          <h3 id="modal-titre" className="mt-1.5 font-display text-3xl font-extrabold leading-tight text-chocolat md:text-4xl">
            {product.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-chocolat/80">{product.description}</p>

          <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-chocolat/10">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-widest text-chocolat/55">Tarifs officiels</p>
              <p className="font-display text-lg font-bold tabular-nums text-framboise-deep">{product.price ?? 'Prix sur demande'}</p>
            </div>

            {product.options && product.options.length > 0 ? (
              <ul className="mt-3 divide-y divide-chocolat/8 border-t border-chocolat/10">
                {product.options.map((opt) => (
                  <li key={opt.name}>
                    <a
                      href={waLink(productMessage(opt.name, opt.price))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-3 py-2 text-sm transition-colors hover:text-framboise-deep"
                    >
                      <span className="font-medium text-chocolat group-hover:text-framboise-deep">{opt.name}</span>
                      <span className="shrink-0 font-bold tabular-nums text-chocolat/85 group-hover:text-framboise-deep">{opt.price}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-chocolat/65">Le prix dépend de la taille, des saveurs et de la décoration. Amidath vous le confirme sur WhatsApp.</p>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
            <Btn variant="whatsapp" size="lg" href={waLink(productMessage(product.name, product.price))} external icon={<IconWhatsApp width={18} height={18} />} className="flex-1">
              Commander
            </Btn>
            {product.category === 'cakes' && (
              <Btn variant="ghost" size="lg" onClick={customize} icon={<IconArrow width={17} height={17} />} className="flex-1">
                Personnaliser
              </Btn>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
