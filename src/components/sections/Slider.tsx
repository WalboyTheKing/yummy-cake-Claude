import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue, type PanInfo } from 'framer-motion'
import { Art, type ArtKind } from '../art/Cakes'
import { Sparkle, Heart } from '../art/parts'
import { Scallop } from '../ui/Scallop'
import { Btn } from '../ui/Btn'
import { SectionTitle } from '../ui/SectionTitle'
import { IconArrow, IconArrowLeft, IconWhatsApp } from '../ui/icons'
import { useSite } from '../../lib/site'
import { useFinePointer, useInView, usePrefersReducedMotion } from '../../lib/hooks'
import { openWhatsApp, productMessage } from '../../lib/whatsapp'
import type { CategoryId } from '../../data/products'

interface Slide {
  id: string
  title: string
  text: string
  tag: string
  category: CategoryId
  art: ArtKind
  art2?: ArtKind
  bg: string
  dark: boolean
  accent: string
}

const SLIDES: Slide[] = [
  { id: 's1', title: 'Gâteaux personnalisés', tag: 'Sur mesure', category: 'custom', art: 'custom',
    text: "Votre idée, vos couleurs, votre histoire : un gâteau qui n'existe que pour vous.",
    bg: 'linear-gradient(135deg,#FBE8EE 0%,#F4B6C9 100%)', dark: false, accent: '#D95783' },
  { id: 's2', title: 'Bento Cakes', tag: 'Petit & tendance', category: 'bento', art: 'bento',
    text: 'Le petit gâteau qui fait un grand effet : idéal pour offrir, surprendre ou se faire plaisir.',
    bg: 'linear-gradient(135deg,#FFF7EB 0%,#F3D9A8 100%)', dark: false, accent: '#B98A4C' },
  { id: 's3', title: "Gâteaux d'anniversaire", tag: 'Pour la fête', category: 'birthday', art: 'birthday',
    text: "Des bougies, des couleurs, des sourires : l'anniversaire mérite un gâteau à sa mesure.",
    bg: 'linear-gradient(135deg,#E0628C 0%,#A8335F 100%)', dark: true, accent: '#FFE3A3' },
  { id: 's4', title: 'Gâteaux en pot', tag: 'À emporter', category: 'jar', art: 'jar',
    text: 'Des couches gourmandes dans un pot, pratique à partager et à emporter partout.',
    bg: 'linear-gradient(135deg,#FFEDE4 0%,#F9C9BD 100%)', dark: false, accent: '#D95783' },
  { id: 's5', title: 'Entremets & mignardises', tag: 'Raffinement', category: 'entremets', art: 'entremets', art2: 'mignardises',
    text: 'Des pâtisseries délicates aux textures soignées pour sublimer vos réceptions.',
    bg: 'linear-gradient(135deg,#6B443A 0%,#3E2520 100%)', dark: true, accent: '#D7AD70' },
  { id: 's6', title: 'Croissants & viennoiseries', tag: 'Dorés à souhait', category: 'croissant', art: 'croissant',
    text: 'Des viennoiseries dorées pour commencer la journée tout en douceur.',
    bg: 'linear-gradient(135deg,#FBE6BC 0%,#D7AD70 100%)', dark: false, accent: '#8A5A22' },
  { id: 's7', title: 'Donuts', tag: 'Gourmandise', category: 'donut', art: 'donut', art2: 'donut-choc',
    text: 'Moelleux, colorés, irrésistibles : une pause joyeuse à chaque bouchée.',
    bg: 'linear-gradient(135deg,#FFF7EB 0%,#F7DDE5 100%)', dark: false, accent: '#D95783' },
]

const DURATION = 6500 // ms
const EASE = [0.22, 1, 0.36, 1] as const

function Words({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ delay: delay + i * 0.06, duration: 0.8, ease: EASE }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function SlideView({
  slide,
  index,
  mx,
  my,
  reduced,
  onSeeMore,
}: {
  slide: Slide
  index: number
  mx: MotionValue<number>
  my: MotionValue<number>
  reduced: boolean
  onSeeMore: () => void
}) {
  const ax = useTransform(mx, (v) => v * -26)
  const ay = useTransform(my, (v) => v * -18)
  const bx = useTransform(mx, (v) => v * 34)
  const by = useTransform(my, (v) => v * 22)
  const cx = useTransform(mx, (v) => v * -48)
  const text = slide.dark ? 'text-vanille' : 'text-chocolat'
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: slide.bg }}>
      {/* Numéro géant en arrière-plan (profondeur) */}
      <motion.div
        style={{ x: cx }}
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 -left-4 select-none font-display text-[clamp(10rem,32vw,24rem)] font-extrabold leading-none ${slide.dark ? 'text-white/[.07]' : 'text-chocolat/[.06]'}`}
      >
        0{index + 1}
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ x: bx, y: by, background: `radial-gradient(circle, ${slide.accent}55, transparent 65%)` }}
        className="pointer-events-none absolute -right-[10%] top-[8%] h-[70%] w-[60%] rounded-full"
      />

      <div className="relative mx-auto grid h-full max-w-6xl grid-rows-[auto_1fr] items-center gap-2 px-6 pb-20 pt-8 md:grid-cols-[1fr_1.05fr] md:grid-rows-1 md:gap-6 md:px-14 md:pb-16 md:pt-10">
        {/* Visuel */}
        <motion.div
          className="relative order-1 mx-auto h-[34svh] min-h-[200px] w-full max-w-[520px] md:order-2 md:h-[min(60svh,520px)]"
          style={{ x: ax, y: ay }}
          initial={reduced ? false : { scale: 0.55, opacity: 0, rotate: 8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 70, damping: 14, delay: 0.15 }}
        >
          {/* zoom progressif (Ken Burns) pendant l'affichage */}
          <motion.div
            className="h-full w-full"
            initial={{ scale: 1 }}
            animate={reduced ? { scale: 1 } : { scale: 1.12 }}
            transition={{ duration: DURATION / 1000 + 1.5, ease: 'linear' }}
          >
            <div className="float-a h-full w-full" style={{ animationDuration: '7s' }}>
              <Art kind={slide.art} className="h-full w-full drop-shadow-[0_26px_24px_rgba(0,0,0,.22)]" />
            </div>
          </motion.div>
          {slide.art2 && (
            <motion.div
              className="absolute -bottom-2 -right-2 h-[46%] w-[46%] md:-right-6"
              initial={reduced ? false : { scale: 0, rotate: -40, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 12, delay: 0.55 }}
            >
              <div className="float-b h-full w-full">
                <Art kind={slide.art2} className="h-full w-full drop-shadow-[0_18px_18px_rgba(0,0,0,.25)]" />
              </div>
            </motion.div>
          )}
          <Sparkle className="twinkle absolute left-[4%] top-[6%] h-7 w-7" fill={slide.accent} />
          <Sparkle className="twinkle absolute right-[8%] top-[18%] h-5 w-5" fill={slide.accent} />
          <Heart className="float-c absolute bottom-[8%] left-[2%] h-8 w-8 opacity-90" fill={slide.dark ? '#FFE3A3' : '#D95783'} />
        </motion.div>

        {/* Texte */}
        <div className={`order-2 text-center md:order-1 md:text-left ${text}`}>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] ${slide.dark ? 'bg-white/15' : 'bg-white/60'}`}
          >
            {slide.tag}
          </motion.span>
          <h3 className="mt-3 font-display text-[clamp(2rem,6.2vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight">
            <Words text={slide.title} delay={0.25} />
          </h3>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: EASE }}
            className={`mx-auto mt-3 max-w-md text-[0.98rem] leading-relaxed md:mx-0 md:mt-4 md:text-lg ${slide.dark ? 'text-vanille/85' : 'text-chocolat/80'}`}
          >
            {slide.text}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7, ease: EASE }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-7 md:justify-start"
          >
            <Btn variant={slide.dark ? 'light' : 'primary'} onClick={onSeeMore} icon={<IconArrow width={17} height={17} />}>
              Voir les créations
            </Btn>
            <Btn
              variant={slide.dark ? 'ghost' : 'ghost'}
              className={slide.dark ? '!border-vanille/50 !text-vanille hover:!bg-vanille hover:!text-chocolat' : ''}
              onClick={() => openWhatsApp(productMessage(slide.title))}
              icon={<IconWhatsApp width={16} height={16} />}
            >
              Commander
            </Btn>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export function Slider() {
  const { goTo, setFilter, lowPower } = useSite()
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [hovering, setHovering] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const visible = useInView(rootRef)
  const resumeTimer = useRef<number | undefined>(undefined)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 16 })
  const smy = useSpring(my, { stiffness: 60, damping: 16 })

  const n = SLIDES.length
  const go = useCallback((to: number, d?: number) => {
    setIndex((cur) => {
      const next = (to + n) % n
      setDir(d ?? (next >= cur ? 1 : -1))
      return next
    })
  }, [n])

  const interact = useCallback(() => {
    // Pause automatique 9 s après une interaction, puis reprise.
    setUserPaused(true)
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => setUserPaused(false), 9000)
  }, [])
  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  const next = () => { interact(); go(index + 1, 1) }
  const prev = () => { interact(); go(index - 1, -1) }

  const autoplay = !reduced && visible
  const paused = hovering || userPaused

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 450
    if (!swipe) return
    interact()
    if (info.offset.x < 0) go(index + 1, 1)
    else go(index - 1, -1)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  }

  const onMove = (e: React.PointerEvent) => {
    if (!fine || lowPower || reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }

  const seeMore = (s: Slide) => {
    setFilter(s.category)
    goTo('creations')
  }

  const slide = SLIDES[index]
  const variants = {
    enter: (d: number) => (reduced ? { opacity: 0 } : { clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', scale: 1.06 }),
    center: { clipPath: 'inset(0 0 0 0)', opacity: 1, scale: 1, transition: { duration: reduced ? 0.2 : 0.95, ease: [0.76, 0, 0.24, 1] as const } },
    exit: (d: number) => (reduced ? { opacity: 0 } : { x: d > 0 ? '-18%' : '18%', opacity: 0.4, transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] as const } }),
  }

  return (
    <section id="collection" aria-labelledby="titre-slider" className="on-dark relative bg-chocolat px-4 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28">
      <Scallop color="#B83A66" />
      <SectionTitle id="titre-slider" eyebrow="Un voyage de saveurs" light title="Choisissez votre douceur">
        Sept univers gourmands à parcourir : glissez, cliquez ou laissez-vous guider.
      </SectionTitle>

      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carrousel"
        aria-label="Nos catégories de créations"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerMove={onMove}
        onPointerLeave={() => { mx.set(0); my.set(0) }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        data-cursor="Glisser"
        className="relative mx-auto h-[min(88svh,780px)] min-h-[600px] max-w-7xl overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/10 md:h-[min(78svh,700px)] md:min-h-[560px] md:rounded-[2.25rem]"
      >
        <AnimatePresence initial={false} custom={dir} mode="sync">
          <motion.div
            key={slide.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            dragMomentum={false}
            onDragStart={interact}
            onDragEnd={onDragEnd}
            className="absolute inset-0"
            role="group"
            aria-roledescription="diapositive"
            aria-label={`${index + 1} sur ${n} : ${slide.title}`}
          >
            <SlideView slide={slide} index={index} mx={smx} my={smy} reduced={reduced} onSeeMore={() => seeMore(slide)} />
          </motion.div>
        </AnimatePresence>

        {/* Contrôles */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 md:p-7">
          <div className="pointer-events-auto flex flex-1 items-center gap-1.5 md:flex-none md:gap-2" role="tablist" aria-label="Choisir une diapositive">
            {SLIDES.map((s, i) => {
              const active = i === index
              return (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-label={`${s.title} (${i + 1}/${n})`}
                  onClick={() => { interact(); go(i) }}
                  className="group relative flex h-8 items-center"
                >
                  <span
                    className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                      active ? 'w-9 md:w-14' : 'w-4 md:w-6'
                    } ${slide.dark ? 'bg-white/30 group-hover:bg-white/55' : 'bg-chocolat/25 group-hover:bg-chocolat/45'}`}
                  >
                    {active && (
                      <span
                        key={`${index}-${dir}`}
                        className={`absolute inset-0 origin-left rounded-full ${slide.dark ? 'bg-vanille' : 'bg-framboise-deep'}`}
                        style={
                          autoplay
                            ? {
                                animation: `progress ${DURATION}ms linear forwards`,
                                animationPlayState: paused ? 'paused' : 'running',
                              }
                            : { transform: 'scaleX(1)' }
                        }
                        onAnimationEnd={() => go(index + 1, 1)}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            <span className={`mr-1 hidden font-display text-sm font-bold tabular-nums sm:block ${slide.dark ? 'text-vanille/80' : 'text-chocolat/70'}`}>
              {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            {[
              { label: 'Diapositive précédente', fn: prev, icon: <IconArrowLeft /> },
              { label: 'Diapositive suivante', fn: next, icon: <IconArrow /> },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={b.fn}
                aria-label={b.label}
                className={`grid h-11 w-11 place-items-center rounded-full backdrop-blur transition-all hover:scale-110 active:scale-95 md:h-12 md:w-12 ${
                  slide.dark ? 'bg-white/15 text-vanille hover:bg-vanille hover:text-chocolat' : 'bg-white/70 text-chocolat hover:bg-chocolat hover:text-vanille'
                }`}
              >
                {b.icon}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live={autoplay && !paused ? 'off' : 'polite'}>
          {slide.title} — {slide.text}
        </p>
      </div>
    </section>
  )
}

