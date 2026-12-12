import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../../data/testimonials'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Btn } from '../ui/Btn'
import { IconArrow, IconArrowLeft, IconWhatsApp } from '../ui/icons'
import { Heart, Sparkle, C } from '../art/parts'
import { REVIEW_MESSAGE, waLink } from '../../lib/whatsapp'

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] bg-white px-6 py-12 text-center shadow-[0_30px_60px_-36px_rgba(89,55,47,.55)] ring-1 ring-chocolat/5 md:px-12"
    >
      <div aria-hidden="true" className="relative mx-auto mb-6 h-32 w-40">
        <svg viewBox="0 0 160 128" className="h-full w-full">
          <rect x="14" y="30" width="132" height="86" rx="12" fill={C.poudre} />
          <path d="M14 38 L80 84 L146 38" stroke={C.framboise} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="14" y="30" width="132" height="86" rx="12" fill="none" stroke={C.framboise} strokeWidth="4" />
        </svg>
        <Heart className="beat absolute left-1/2 top-0 h-14 w-14 -translate-x-1/2" />
        <Sparkle className="twinkle absolute -left-2 top-6 h-6 w-6" />
        <Sparkle className="twinkle absolute -right-1 top-14 h-5 w-5" fill={C.framboise} />
      </div>
      <h3 className="font-display text-2xl font-bold md:text-3xl">Cette page attend vos mots doux</h3>
      <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-chocolat/75 md:text-lg">
        Les premiers avis de nos gourmands arrivent bientôt. Vous avez goûté une création Yummy Cake ? Partagez votre expérience : votre témoignage pourra apparaître ici.
      </p>
      <Btn className="mt-7" size="lg" variant="whatsapp" href={waLink(REVIEW_MESSAGE)} external icon={<IconWhatsApp width={19} height={19} />}>
        Partager mon expérience
      </Btn>
    </motion.div>
  )
}

function Cards() {
  const ref = useRef<HTMLUListElement>(null)
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: 'smooth' })
  return (
    <div>
      <ul ref={ref} className="scroll-hide -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0" aria-label="Témoignages de clients">
        {TESTIMONIALS.map((t) => (
          <li key={t.id} className="w-[85%] shrink-0 snap-center rounded-[1.75rem] bg-white p-7 shadow-[0_18px_40px_-28px_rgba(89,55,47,.5)] ring-1 ring-chocolat/5 sm:w-[46%] lg:w-[31%]">
            {t.rating && (
              <p className="text-lg text-dore" aria-label={`${t.rating} étoiles sur 5`}>
                {'★'.repeat(t.rating)}
                <span className="text-chocolat/20">{'★'.repeat(5 - t.rating)}</span>
              </p>
            )}
            <blockquote className="mt-2 font-display text-lg italic leading-relaxed">« {t.text} »</blockquote>
            <p className="mt-4 font-bold">{t.name}</p>
            {t.date && <p className="text-sm text-chocolat/55">{t.date}</p>}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" onClick={() => scroll(-1)} aria-label="Témoignages précédents" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow ring-1 ring-chocolat/10 hover:bg-chocolat hover:text-vanille"><IconArrowLeft /></button>
        <Btn variant="ghost" href={waLink(REVIEW_MESSAGE)} external icon={<IconWhatsApp width={16} height={16} />}>Partager mon expérience</Btn>
        <button type="button" onClick={() => scroll(1)} aria-label="Témoignages suivants" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow ring-1 ring-chocolat/10 hover:bg-chocolat hover:text-vanille"><IconArrow /></button>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="avis" aria-labelledby="titre-avis" className="relative bg-[#FBEFF3] px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <Scallop color="#FFFFFF" />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-avis" eyebrow="Ils en parlent" title="Les mots de nos gourmands" />
        {TESTIMONIALS.length ? <Cards /> : <EmptyState />}
      </div>
    </section>
  )
}
