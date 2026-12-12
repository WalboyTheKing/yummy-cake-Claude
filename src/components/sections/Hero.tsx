import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll, type MotionValue } from 'framer-motion'
import { CustomCake, Donut } from '../art/Cakes'
import { Strawberry, Choco, Flower, Macaron, Heart, Sparkle, Shard } from '../art/parts'
import { Particles } from '../ui/Particles'
import { Btn } from '../ui/Btn'
import { IconArrow, IconWhatsApp, IconPin } from '../ui/icons'
import { useSite } from '../../lib/site'
import { useFinePointer, usePrefersReducedMotion } from '../../lib/hooks'
import { GENERIC_MESSAGE, waLink } from '../../lib/whatsapp'
import { SITE } from '../../data/site'

/** Couche de parallaxe liée à la souris. */
function Layer({
  mx,
  my,
  scatter,
  dir = { x: 0, y: 0 },
  depth,
  className = '',
  style,
  children,
}: {
  mx: MotionValue<number>
  my: MotionValue<number>
  scatter: MotionValue<number>
  dir?: { x: number; y: number }
  depth: number
  className?: string
  style?: React.CSSProperties
  children: ReactNode
}) {
  const x = useTransform([mx, scatter], ([m, s]: number[]) => m * depth + s * dir.x)
  const y = useTransform([my, scatter], ([m, s]: number[]) => m * depth + s * dir.y)
  const rotate = useTransform(scatter, (s) => s * dir.x * 0.12)
  return (
    <motion.div style={{ ...style, x, y, rotate }} className={className}>
      {children}
    </motion.div>
  )
}

type Floater = {
  node: ReactNode
  left: string
  top: string
  size: string
  depth: number
  from: { x: number; y: number; r: number }
  float: 'float-a' | 'float-b' | 'float-c'
  dur: number
  rot: number
  essential?: boolean
}

const FLOATERS: Floater[] = [
  { node: <Strawberry className="h-full w-full drop-shadow-lg" />, left: '1%', top: '16%', size: '17%', depth: 38, from: { x: -220, y: -120, r: -90 }, float: 'float-a', dur: 6.4, rot: -14, essential: true },
  { node: <Choco className="h-full w-full drop-shadow-lg" />, left: '80%', top: '8%', size: '14%', depth: 28, from: { x: 200, y: -160, r: 80 }, float: 'float-b', dur: 7.2, rot: 12, essential: true },
  { node: <Flower className="h-full w-full drop-shadow-md" />, left: '-3%', top: '56%', size: '15%', depth: 46, from: { x: -240, y: 60, r: -120 }, float: 'float-c', dur: 8.4, rot: 8, essential: true },
  { node: <Donut className="h-full w-full drop-shadow-xl" />, left: '76%', top: '58%', size: '25%', depth: 54, from: { x: 260, y: 140, r: 120 }, float: 'float-a', dur: 7.8, rot: 10, essential: true },
  { node: <Macaron className="h-full w-full drop-shadow-md" shell="#F6A6BF" />, left: '14%', top: '82%', size: '14%', depth: 30, from: { x: -120, y: 220, r: -60 }, float: 'float-b', dur: 6.9, rot: -8 },
  { node: <Heart className="h-full w-full drop-shadow" />, left: '58%', top: '0%', size: '9%', depth: 22, from: { x: 60, y: -220, r: 40 }, float: 'float-c', dur: 5.8, rot: 14 },
  { node: <Sparkle className="h-full w-full twinkle" />, left: '24%', top: '4%', size: '7%', depth: 18, from: { x: -40, y: -160, r: 0 }, float: 'float-a', dur: 5.2, rot: 0 },
  { node: <Sparkle className="h-full w-full twinkle" />, left: '94%', top: '40%', size: '6%', depth: 14, from: { x: 120, y: 0, r: 0 }, float: 'float-b', dur: 6.1, rot: 0 },
  { node: <Strawberry className="h-full w-full drop-shadow-md" />, left: '88%', top: '84%', size: '11%', depth: 40, from: { x: 200, y: 220, r: 100 }, float: 'float-c', dur: 7.5, rot: 22 },
  { node: <Shard className="h-full w-full drop-shadow" />, left: '-2%', top: '34%', size: '8%', depth: 24, from: { x: -200, y: -20, r: 140 }, float: 'float-a', dur: 6.6, rot: -20 },
  { node: <Sparkle className="h-full w-full twinkle" fill="#fff" />, left: '48%', top: '96%', size: '6%', depth: 16, from: { x: 0, y: 160, r: 0 }, float: 'float-c', dur: 5.5, rot: 0 },
]

const EASE = [0.22, 1, 0.36, 1] as const

function AnimatedWord({ word, start, className }: { word: string; start: number; className?: string }) {
  return (
    <span className={`inline-block ${className ?? ''}`} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '115%', rotate: 10, opacity: 0 },
              show: { y: '0%', rotate: 0, opacity: 1, transition: { delay: start + i * 0.06, duration: 0.9, ease: EASE } },
            }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const { goTo, lowPower } = useSite()
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLElement>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 55, damping: 14, mass: 0.6 })
  const smy = useSpring(my, { stiffness: 55, damping: 14, mass: 0.6 })
  const rotY = useTransform(smx, (v) => v * 7)
  const rotX = useTransform(smy, (v) => v * -6)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -70])
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])

  // Les objets se dispersent quand on quitte l'accueil, ou au clic / toucher sur la scène, puis se regroupent.
  const burst = useMotionValue(0)
  const burstSpring = useSpring(burst, { stiffness: 110, damping: 8, mass: 0.7 })
  const scatter = useTransform([scrollYProgress, burstSpring], ([a, b]: number[]) => (reduced ? 0 : a * 1.4 + b))
  const pop = (amount = 1) => {
    if (reduced) return
    burst.set(amount)
    window.setTimeout(() => burst.set(0), 420)
  }
  useEffect(() => {
    if (!ready || reduced) return
    const id = window.setInterval(() => pop(0.45), 9000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, reduced])

  const onMove = (e: React.PointerEvent) => {
    if (!fine || reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const floaters = lowPower ? FLOATERS.filter((f) => f.essential) : FLOATERS
  const state = ready ? 'show' : 'hidden'
  const t0 = 0.1

  return (
    <section
      id="accueil"
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-labelledby="titre-accueil"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 md:pb-10 md:pt-20"
      style={{ background: 'linear-gradient(165deg, #FFF7EB 0%, #FBE8EE 48%, #F4B6C9 100%)' }}
    >
      {/* Décor d'arrière-plan en profondeur */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Layer mx={smx} my={smy} scatter={scatter} depth={-18} className="absolute -left-[12%] -top-[18%] h-[60vmax] w-[60vmax] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(217,87,131,.28), transparent 62%)' }}>
          <span />
        </Layer>
        <Layer mx={smx} my={smy} scatter={scatter} depth={-30} className="absolute -bottom-[25%] right-[-10%] h-[55vmax] w-[55vmax] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(215,173,112,.34), transparent 62%)' }}>
          <span />
        </Layer>
        <div className="absolute inset-0 opacity-[.5]"
          style={{ backgroundImage: 'radial-gradient(rgba(89,55,47,.10) 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
      </motion.div>

      <Particles count={lowPower ? 14 : 38} interactive={!lowPower} />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 px-5 md:px-8 lg:grid-cols-[1.02fr_1fr] lg:gap-6">
        {/* ---------- Texte ---------- */}
        <motion.div
          style={{ y: textY }}
          initial="hidden"
          animate={state}
          className="relative z-10 order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { delay: t0 + 0.1, duration: 0.7 } } }}
            className="font-script text-2xl text-framboise-deep md:text-3xl"
          >
            Pâtisserie artisanale · Parakou
          </motion.p>

          <h1 id="titre-accueil" aria-label="YUMMY CAKE" className="mt-1 font-display font-extrabold leading-[0.88] tracking-tight">
            <span className="block text-[clamp(3.6rem,15.5vw,6rem)] text-chocolat lg:text-[clamp(4.5rem,8.2vw,8.4rem)]">
              <AnimatedWord word="YUMMY" start={t0 + 0.25} />
            </span>
            <span className="block text-[clamp(3.6rem,15.5vw,6rem)] italic text-framboise lg:text-[clamp(4.5rem,8.2vw,8.4rem)]">
              <AnimatedWord word="CAKE" start={t0 + 0.6} />
            </span>
          </h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: t0 + 1.0, duration: 0.8, ease: EASE } } }}
            className="mt-4 font-display text-xl italic text-chocolat md:text-2xl"
          >
            La douceur qui fait voyager vos papilles ! <span aria-hidden="true">❤️</span>
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: t0 + 1.15, duration: 0.8, ease: EASE } } }}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-chocolat/80 md:text-lg lg:mx-0"
          >
            {SITE.description}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { delay: t0 + 1.4, duration: 0.8, ease: EASE } } }}
            className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <Btn size="lg" onClick={() => goTo('creations')} icon={<IconArrow width={18} height={18} />}>
              Découvrir nos créations
            </Btn>
            <Btn size="lg" variant="ghost" href={waLink(GENERIC_MESSAGE)} external icon={<IconWhatsApp width={18} height={18} />}>
              Commander maintenant
            </Btn>
          </motion.div>

          <motion.p
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: t0 + 1.7, duration: 0.8 } } }}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chocolat/70"
          >
            <IconPin width={15} height={15} /> {SITE.city} · quartier {SITE.district} · {SITE.country}
          </motion.p>
        </motion.div>

        {/* ---------- Scène : gâteau + objets flottants ---------- */}
        <motion.div style={{ y: stageY }} onPointerDown={() => pop(1)} data-cursor="Pétiller" className="relative order-1 lg:order-2" aria-hidden="true">
          <motion.div
            style={{ rotateX: lowPower || reduced ? 0 : rotX, rotateY: lowPower || reduced ? 0 : rotY, transformPerspective: 1100 }}
            className="relative mx-auto aspect-square w-[min(74vw,46svh)] md:w-[min(56vw,66svh)] lg:w-[min(44vw,76svh)] lg:max-w-[640px]"
          >
            <div className="absolute inset-[-7%] rounded-full border border-dashed border-dore/70 spin-slow">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-dore" />
              <span className="absolute bottom-[12%] right-[2%] h-2 w-2 rounded-full bg-framboise" />
            </div>
            <div className="absolute inset-[5%] rounded-full border border-framboise/25 spin-rev">
              <span className="absolute -left-1 top-1/3 h-2.5 w-2.5 rounded-full bg-framboise/70" />
            </div>
            <div className="absolute inset-[8%] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,.95), rgba(255,255,255,0) 68%)' }} />

            {/* Gâteau principal */}
            <Layer mx={smx} my={smy} scatter={scatter} depth={lowPower ? 0 : 14} className="absolute inset-[4%]">
              <motion.div
                initial={{ opacity: 0, y: 90, scale: 0.7, rotate: -5 }}
                animate={ready ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : {}}
                transition={{ type: 'spring', stiffness: 70, damping: 13, delay: t0 + 0.25 }}
                className="h-full w-full"
              >
                <div className="float-a h-full w-full" style={{ animationDuration: '7s' }}>
                  <CustomCake className="h-full w-full drop-shadow-[0_30px_30px_rgba(89,55,47,.25)]" />
                </div>
              </motion.div>
            </Layer>

            {floaters.map((f, i) => (
              <Layer key={i} mx={smx} my={smy} scatter={scatter} dir={{ x: f.from.x * 1.1, y: f.from.y * 1.1 }} depth={lowPower ? 0 : f.depth} className="absolute" style={{ left: f.left, top: f.top, width: f.size, aspectRatio: '1' }}>
                <motion.div
                  className="h-full w-full"
                  initial={{ opacity: 0, x: f.from.x, y: f.from.y, scale: 0.3, rotate: f.from.r }}
                  animate={ready ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: f.rot } : {}}
                  transition={{ type: 'spring', stiffness: 80, damping: 12, delay: t0 + 0.6 + i * 0.09 }}
                >
                  <div className={`${f.float} h-full w-full`} style={{ animationDuration: `${f.dur}s`, animationDelay: `${-i * 0.7}s` }}>
                    {f.node}
                  </div>
                </motion.div>
              </Layer>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Indicateur de défilement */}
      <motion.button
        type="button"
        onClick={() => goTo('collection')}
        style={{ opacity: hintOpacity }}
        initial={{ y: 20 }}
        animate={ready ? { y: 0 } : {}}
        transition={{ delay: t0 + 2 }}
        aria-label="Défiler vers la suite"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-chocolat/70 md:flex"
      >
        Défiler
        <span className="flex h-9 w-5 justify-center rounded-full border-2 border-chocolat/50 pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-framboise-deep" style={{ animation: 'scroll-dot 1.6s ease-in-out infinite' }} />
        </span>
      </motion.button>
    </section>
  )
}
