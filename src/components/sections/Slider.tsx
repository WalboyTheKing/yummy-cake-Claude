import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue, type PanInfo } from 'framer-motion'
import { Scallop } from '../ui/Scallop'
import { Btn } from '../ui/Btn'
import { SectionTitle } from '../ui/SectionTitle'
import { Media } from '../ui/Media'
import { IconArrow, IconArrowLeft, IconWhatsApp } from '../ui/icons'
import { useSite } from '../../lib/site'
import { useFinePointer, useInView, usePrefersReducedMotion } from '../../lib/hooks'
import { openWhatsApp, productMessage } from '../../lib/whatsapp'
import type { CategoryId } from '../../data/products'
import type { ArtKind } from '../art/Cakes'

interface Slide {
  id: string
  title: string
  text: string
  tag: string
  priceHint: string
  category: CategoryId
  art: ArtKind
  photo: string
  focus: string
  bg: string
  dark: boolean
  accent: string
}

const SLIDES: Slide[] = [
  {
    id: 's1',
    title: 'Gâteaux personnalisés',
    tag: 'Sur mesure',
    priceHint: 'Sur devis · Mini gâteau dès 3 000F',
    category: 'cakes',
    art: 'custom',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.37_1acf5672.jpeg',
    focus: '50% 64%',
    text: "Votre idée, vos couleurs, votre histoire : un gâteau d'anniversaire ou de fête qui n'existe que pour vous.",
    bg: 'linear-gradient(135deg,#FBE8EE 0%,#F4B6C9 100%)',
    dark: false,
    accent: '#D95783',
  },
  {
    id: 's2',
    title: 'Bento Cakes',
    tag: 'Petit & tendance',
    priceHint: '2 000F / 2 500F',
    category: 'cakes',
    art: 'bento',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.36_1cafb47c.jpeg',
    focus: '50% 68%',
    text: 'Le petit gâteau à message présenté dans son écrin : idéal pour offrir, surprendre ou célébrer.',
    bg: 'linear-gradient(135deg,#FFF7EB 0%,#F3D9A8 100%)',
    dark: false,
    accent: '#B98A4C',
  },
  {
    id: 's3',
    title: 'Gâteaux en pot & Cakes',
    tag: 'Douceurs du jour',
    priceHint: 'Pot dès 1 000F · Cake dès 100F',
    category: 'cakes',
    art: 'jar',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.47__2__d1758a10.jpeg',
    focus: '50% 48%',
    text: 'Couches gourmandes au Lotus Biscoff ou chocolat Oreo, et cakes marbrés ultra moelleux faits maison.',
    bg: 'linear-gradient(135deg,#E0628C 0%,#A8335F 100%)',
    dark: true,
    accent: '#FFE3A3',
  },
  {
    id: 's4',
    title: 'Viennoiseries & Crêpes',
    tag: 'Dorées à souhait',
    priceHint: 'Croissants 5 à 1 000F · Crêpes dès 1 000F',
    category: 'viennoiseries',
    art: 'croissant',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.40__2__6155ecad.jpeg',
    focus: '50% 55%',
    text: 'Croissants au beurre ou au chocolat, pains aux raisins, madeleines et crêpes fondantes préparés chaque matin.',
    bg: 'linear-gradient(135deg,#FBE6BC 0%,#D7AD70 100%)',
    dark: false,
    accent: '#8A5A22',
  },
  {
    id: 's5',
    title: 'Paninis, Burgers & Salés',
    tag: 'Pause gourmande',
    priceHint: 'Hot dog 500F · Mini burger 700F · Panini dès 700F',
    category: 'snacks',
    art: 'mignardises',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.45__1__ea45c072.jpeg',
    focus: '50% 55%',
    text: 'Paninis dorés au fromage fondant, mini burgers briochés, mini pizzas et gratin de pomme de terre maison.',
    bg: 'linear-gradient(135deg,#6B443A 0%,#3E2520 100%)',
    dark: true,
    accent: '#D7AD70',
  },
  {
    id: 's6',
    title: 'Yaourts & Jus naturels',
    tag: 'Fraîcheur garantie',
    priceHint: 'Yaourt dès 250F · Bissap & Ananas 300F / 500F',
    category: 'drinks',
    art: 'jar',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.39.55_96cd629f.jpeg',
    focus: '50% 56%',
    text: 'Yaourts nature ou chocolat, jus frais de bissap et d’ananas, et menthe au lait pour accompagner vos douceurs.',
    bg: 'linear-gradient(135deg,#FFF7EB 0%,#F7DDE5 100%)',
    dark: false,
    accent: '#D95783',
  },
]

const DURATION = 6500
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
  const ax = useTransform(mx, (v) => v * -18)
  const ay = useTransform(my, (v) => v * -12)
  const bx = useTransform(mx, (v) => v * 30)
  const by = useTransform(my, (v) => v * 20)
  const cx = useTransform(mx, (v) => v * -42)
  const text = slide.dark ? 'text-vanille' : 'text-chocolat'

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: slide.bg }}>
      <motion.div
        style={{ x: cx }}
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 -left-4 select-none font-display text-[clamp(10rem,32vw,24rem)] font-extrabold leading-none ${slide.dark ? 'text-white/[.07]' : 'text-chocolat/[.06]'}`}
      >
        0{index + 1}
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ x: bx, y: by, background: `radial-gradient(circle, ${slide.accent}44, transparent 65%)` }}
        className="pointer-events-none absolute -right-[10%] top-[8%] h-[70%] w-[60%] rounded-full"
      />

      <div className="relative mx-auto grid h-full max-w-6xl grid-rows-[auto_1fr] items-center gap-4 px-6 pb-20 pt-8 md:grid-cols-[1.05fr_0.95fr] md:grid-rows-1 md:gap-10 md:px-14 md:pb-16 md:pt-10">
        {/* Cadre photo éditorial */}
        <motion.div
          className="relative order-1 mx-auto aspect-[4/3] w-full max-w-[360px] md:order-2 md:aspect-[4/4.6] md:h-[min(56svh,480px)] md:w-auto md:max-w-none"
          style={{ x: ax, y: ay }}
          initial={reduced ? false : { scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 16, delay: 0.12 }}
        >
          <div
            className={`relative h-full w-full overflow-hidden rounded-[1.75rem] shadow-[0_32px_60px_-24px_rgba(35,18,14,.45)] ring-1 md:rounded-[2.25rem] ${
              slide.dark ? 'ring-white/20' : 'ring-chocolat/15'
            }`}
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1 }}
              animate={reduced ? { scale: 1 } : { scale: 1.08 }}
              transition={{ duration: DURATION / 1000 + 1.5, ease: 'linear' }}
            >
              <Media photo={slide.photo} art={slide.art} alt={slide.title} focus={slide.focus} eager />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <p className="pointer-events-none absolute inset-x-4 bottom-3.5 text-xs font-semibold tracking-wide text-white/95 tabular-nums md:inset-x-5 md:bottom-4 md:text-sm">
              {slide.priceHint}
            </p>
          </div>
        </motion.div>

        {/* Texte */}
        <div className={`order-2 text-center md:order-1 md:text-left ${text}`}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
            className={`text-xs font-bold uppercase tracking-[0.24em] ${slide.dark ? 'text-dore' : 'text-framboise-deep'}`}
          >
            {slide.tag}
          </motion.p>
          <h3 className="mt-2.5 font-display text-[clamp(1.9rem,5.4vw,4rem)] font-extrabold leading-[1.04] tracking-tight [text-wrap:balance]">
            <Words text={slide.title} delay={0.22} />
          </h3>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: EASE }}
            className={`mx-auto mt-3 max-w-md text-[0.98rem] leading-relaxed md:mx-0 md:mt-4 md:text-lg ${slide.dark ? 'text-vanille/85' : 'text-chocolat/80'}`}
          >
            {slide.text}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease: EASE }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-7 md:justify-start"
          >
            <Btn variant={slide.dark ? 'light' : 'primary'} onClick={onSeeMore} icon={<IconArrow width={17} height={17} />}>
              Voir la catégorie
            </Btn>
            <Btn
              variant="ghost"
              className={slide.dark ? '!border-vanille/50 !text-vanille hover:!bg-vanille hover:!text-chocolat' : ''}
              onClick={() => openWhatsApp(productMessage(slide.title, slide.priceHint))}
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
  const go = useCallback(
    (to: number, d?: number) => {
      setIndex((cur) => {
        const next = (to + n) % n
        setDir(d ?? (next >= cur ? 1 : -1))
        return next
      })
    },
    [n],
  )

  const interact = useCallback(() => {
    setUserPaused(true)
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => setUserPaused(false), 9000)
  }, [])
  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  const next = () => {
    interact()
    go(index + 1, 1)
  }
  const prev = () => {
    interact()
    go(index - 1, -1)
  }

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
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    }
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
    enter: (d: number) => (reduced ? { opacity: 0 } : { clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', scale: 1.04 }),
    center: { clipPath: 'inset(0 0 0 0)', opacity: 1, scale: 1, transition: { duration: reduced ? 0.2 : 0.9, ease: [0.76, 0, 0.24, 1] as const } },
    exit: (d: number) => (reduced ? { opacity: 0 } : { x: d > 0 ? '-18%' : '18%', opacity: 0.4, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const } }),
  }

  return (
    <section id="collection" aria-labelledby="titre-slider" className="on-dark relative bg-chocolat px-4 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28">
      <Scallop color="#B83A66" />
      <SectionTitle id="titre-slider" eyebrow="Un voyage de saveurs" light title="Nos univers gourmands">
        Gâteaux sur mesure, viennoiseries dorées, snacks salés et jus frais faits maison chaque jour à Banikanni.
      </SectionTitle>

      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carrousel"
        aria-label="Nos catégories de créations"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerMove={onMove}
        onPointerLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        data-cursor="Glisser"
        className="relative mx-auto h-[min(88svh,760px)] min-h-[600px] max-w-7xl overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/10 md:h-[min(78svh,680px)] md:min-h-[560px] md:rounded-[2.25rem]"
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
                  onClick={() => {
                    interact()
                    go(i)
                  }}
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
