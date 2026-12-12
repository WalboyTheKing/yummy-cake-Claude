import { motion } from 'framer-motion'
import type { Product } from '../data/products'
import { CATEGORIES } from '../data/products'
import { Media } from './ui/Media'
import { Btn } from './ui/Btn'
import { IconClose, IconWhatsApp, IconArrow } from './ui/icons'
import { Sparkle, Heart } from './art/parts'
import { useDialog } from '../lib/hooks'
import { useSite } from '../lib/site'
import { productMessage, waLink } from '../lib/whatsapp'

const TYPE_BY_CATEGORY: Record<string, string> = {
  custom: 'Gâteau personnalisé',
  bento: 'Bento Cake',
  jar: 'Gâteau en pot',
  birthday: "Gâteau d'anniversaire",
  entremets: 'Entremets',
  mignardises: 'Mignardises',
}

export default function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useDialog(true, onClose)
  const { goTo, prefill } = useSite()
  const category = CATEGORIES.find((c) => c.id === product.category)

  const customize = () => {
    prefill(TYPE_BY_CATEGORY[product.category] ?? 'Autre')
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

        <div className="relative aspect-[5/4] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#fff,#F7DDE5)] md:aspect-auto md:min-h-[460px]">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 0.75, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 90, damping: 13, delay: 0.1 }}
          >
            <Media photo={product.photo} art={product.art} alt={product.name} className="h-full w-full p-6 md:p-10" eager />
          </motion.div>
          <Sparkle className="twinkle pointer-events-none absolute left-[8%] top-[10%] h-7 w-7" />
          <Heart className="float-a pointer-events-none absolute bottom-[10%] right-[9%] h-9 w-9" />
        </div>

        <div className="flex flex-col p-6 md:p-9">
          <p className="font-script text-2xl text-framboise-deep">{category?.label}</p>
          <h3 id="modal-titre" className="mt-1 font-display text-3xl font-extrabold leading-tight md:text-4xl">
            {product.name}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-chocolat/80 md:text-lg">{product.description}</p>

          <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-chocolat/10">
            <p className="text-xs font-bold uppercase tracking-widest text-chocolat/55">Tarif</p>
            <p className="mt-0.5 font-display text-2xl font-bold">{product.price ?? 'Prix sur demande'}</p>
            {!product.price && (
              <p className="mt-1 text-sm text-chocolat/65">Le prix dépend de la taille, des saveurs et de la décoration. Amidath vous le confirme sur WhatsApp.</p>
            )}
          </div>

          {!product.photo && (
            <p className="mt-4 text-xs leading-relaxed text-chocolat/55">
              Illustration d'inspiration — elle ne représente pas une création précise d'Amidath. Demandez-lui des photos de ses réalisations.
            </p>
          )}

          <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
            <Btn variant="whatsapp" size="lg" href={waLink(productMessage(product.name, product.price))} external icon={<IconWhatsApp width={18} height={18} />} className="flex-1">
              Commander
            </Btn>
            <Btn variant="ghost" size="lg" onClick={customize} icon={<IconArrow width={17} height={17} />} className="flex-1">
              Personnaliser
            </Btn>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
