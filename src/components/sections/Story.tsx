import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BentoCake, BirthdayCake, CustomCake } from '../art/Cakes'
import {
  C,
  Sparkle,
  Heart,
  Strawberry,
  Flour,
  ChocBar,
  CreamBowl,
  Whisk,
  RollingPin,
  Balloon,
  rng,
} from '../art/parts'
import { Scallop } from '../ui/Scallop'
import { useSite } from '../../lib/site'
import { usePrefersReducedMotion } from '../../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

const BGS = [
  'linear-gradient(160deg,#FFF7EB 0%,#F7DDE5 100%)',
  'linear-gradient(160deg,#FFF7EB 0%,#F2DDB8 100%)',
  'linear-gradient(160deg,#FBE8EE 0%,#F2A9C1 100%)',
  'linear-gradient(180deg,#E0628C 0%,#B8386A 100%)',
]

const SCENES = [
  { n: 1, label: 'La passion', text: 'Chaque création commence par une passion.', dark: false },
  { n: 2, label: 'Le savoir-faire', text: 'Des ingrédients soigneusement travaillés, une attention particulière à chaque détail.', dark: false },
  { n: 3, label: 'La création', text: 'Chaque gâteau raconte une histoire unique.', dark: false },
  { n: 4, label: 'Le bonheur', text: 'Et chaque bouchée devient un souvenir.', dark: true },
] as const

function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="mr-[0.26em] inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span className="w inline-block">{w}</span>
        </span>
      ))}
    </span>
  )
}

function Item({ left, top, w, rot, children, cls = 's2-item' }: { left: number; top: number; w: number; rot: number; children: ReactNode; cls?: string }) {
  return (
    <div className={`${cls} absolute`} data-rot={rot} style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, aspectRatio: '1' }}>
      {children}
    </div>
  )
}

/* ---------- Scène 1 : la passion ---------- */
function Art1({ lite }: { lite: boolean }) {
  const hearts = [
    { l: 6, t: 20, s: 9 }, { l: 84, t: 14, s: 11 }, { l: 90, t: 56, s: 8 }, { l: 2, t: 64, s: 10 }, { l: 70, t: 84, s: 7 }, { l: 24, t: 88, s: 8 },
  ].slice(0, lite ? 3 : 6)
  return (
    <div className="s1-art relative mx-auto aspect-square w-[min(80vw,46svh)] md:w-[min(42vw,66svh)]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
        <path
          className="s1-heart"
          pathLength="1"
          d="M200 372 C54 276 22 168 76 106 C124 52 186 74 200 128 C214 74 276 52 324 106 C378 168 346 276 200 372Z"
          fill="none"
          stroke={C.framboise}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1"
          strokeDashoffset="0"
        />
      </svg>
      <div className="s1-cake absolute inset-[17%] top-[19%]">
        <BentoCake className="h-full w-full drop-shadow-[0_24px_24px_rgba(89,55,47,.25)]" />
      </div>
      {hearts.map((h, i) => (
        <div key={i} className="s1-h absolute" style={{ left: `${h.l}%`, top: `${h.t}%`, width: `${h.s}%` }}>
          <Heart className="float-c w-full" fill={i % 2 ? C.framboise : C.rose} />
        </div>
      ))}
      <Sparkle className="px twinkle absolute left-[12%] top-[8%] h-7 w-7" />
      <Sparkle className="px twinkle absolute right-[10%] top-[34%] h-5 w-5" fill={C.framboise} />
    </div>
  )
}

/* ---------- Scène 2 : le savoir-faire ---------- */
function Art2({ lite }: { lite: boolean }) {
  return (
    <div className="relative mx-auto aspect-[6/5] w-[min(92vw,56svh*1.2)] md:w-[min(44vw,70svh)]">
      <div
        className="s2-table absolute inset-x-[0%] bottom-[2%] h-[46%] rounded-[50%]"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, #F3D9A8, #D7AD70 70%, #B98A4C)',
          boxShadow: '0 30px 40px -20px rgba(89,55,47,.5), inset 0 -10px 0 rgba(89,55,47,.15)',
        }}
      />
      <Item left={3} top={30} w={23} rot={-6}><Flour className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={29} top={26} w={19} rot={5}><ChocBar className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={50} top={30} w={24} rot={-3}><CreamBowl className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={77} top={24} w={19} rot={10}><Whisk className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={8} top={58} w={26} rot={0}><RollingPin className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={38} top={62} w={14} rot={-12}><Strawberry className="h-full w-full drop-shadow-lg" /></Item>
      <Item left={55} top={67} w={13} rot={14}><Strawberry className="h-full w-full drop-shadow-lg" /></Item>
      {!lite && <Item left={70} top={58} w={15} rot={-6}><Strawberry className="h-full w-full drop-shadow-lg" /></Item>}
      <Sparkle className="px twinkle absolute right-[4%] top-[6%] h-6 w-6" />
    </div>
  )
}

/* ---------- Scène 3 : la création ---------- */
function Art3() {
  return (
    <div className="relative mx-auto aspect-square w-[min(80vw,46svh)] md:w-[min(42vw,66svh)]">
      <CustomCake className="s3-cake h-full w-full drop-shadow-[0_28px_26px_rgba(89,55,47,.28)]" main="#FFFFFF" accent={C.dore} frosting={C.framboise} />
      <Sparkle className="s3-sp absolute left-[4%] top-[20%] h-8 w-8" />
      <Sparkle className="s3-sp absolute right-[3%] top-[34%] h-6 w-6" fill={C.framboise} />
      <Sparkle className="s3-sp absolute right-[16%] top-[2%] h-5 w-5" fill="#fff" />
    </div>
  )
}

/* ---------- Scène 4 : le bonheur ---------- */
function Art4({ lite }: { lite: boolean }) {
  const confetti = useMemo(() => {
    const r = rng(42)
    const cols = [C.dore, '#FFFFFF', C.poudre, '#FFE3A3', '#7CC5C0', C.vanille]
    return Array.from({ length: lite ? 12 : 26 }).map((_, i) => ({
      l: r() * 100,
      t: r() * 80,
      w: 8 + r() * 8,
      h: 4 + r() * 6,
      c: cols[i % cols.length],
      round: i % 4 === 0,
    }))
  }, [lite])
  const balloons = [
    { l: 2, t: 8, s: 17, c: C.dore },
    { l: 78, t: 6, s: 18, c: '#FFFFFF' },
    { l: 20, t: -2, s: 14, c: C.poudre },
    { l: 66, t: 26, s: 13, c: '#FFE3A3' },
    { l: 88, t: 36, s: 12, c: C.poudre },
  ].slice(0, lite ? 3 : 5)
  return (
    <div className="relative mx-auto aspect-square w-[min(80vw,46svh)] md:w-[min(42vw,66svh)]">
      {confetti.map((c, i) => (
        <span
          key={i}
          className="s4-c absolute"
          style={{ left: `${c.l}%`, top: `${c.t}%`, width: c.w, height: c.round ? c.w : c.h, background: c.c, borderRadius: c.round ? '50%' : 2 }}
        />
      ))}
      {balloons.map((b, i) => (
        <div key={i} className="s4-b absolute" style={{ left: `${b.l}%`, top: `${b.t}%`, width: `${b.s}%` }}>
          <div className="float-a" style={{ animationDelay: `${-i * 1.1}s` }}>
            <Balloon className="w-full drop-shadow-lg" fill={b.c} />
          </div>
        </div>
      ))}
      <div className="s4-cake absolute inset-x-[6%] bottom-[0%] aspect-square">
        <BirthdayCake className="h-full w-full drop-shadow-[0_28px_26px_rgba(62,37,32,.4)]" />
      </div>
    </div>
  )
}

function SceneBlock({ scene, isStatic, lite }: { scene: (typeof SCENES)[number]; isStatic: boolean; lite: boolean }) {
  const { n, label, text, dark } = scene
  const art = n === 1 ? <Art1 lite={lite} /> : n === 2 ? <Art2 lite={lite} /> : n === 3 ? <Art3 /> : <Art4 lite={lite} />
  const flip = n % 2 === 0
  return (
    <div
      className={`scene scene-${n} ${isStatic ? 'relative min-h-[88svh] py-24' : 'absolute inset-0'} flex items-center`}
      style={isStatic ? { background: BGS[n - 1] } : undefined}
    >
      <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] items-center gap-3 px-6 pb-24 pt-24 md:grid-cols-2 md:grid-rows-1 md:gap-12 md:px-12 md:pb-12 md:pt-20">
        <div className={`flex min-h-0 items-center justify-center ${flip ? 'md:order-2' : ''}`}>{art}</div>
        <div className={`s${n}-text text-center md:text-left ${dark ? 'text-vanille' : 'text-chocolat'}`}>
          <p className={`font-script text-2xl md:text-3xl ${dark ? 'text-[#FFE3A3]' : 'text-framboise-deep'}`}>
            Scène {n} · {label}
          </p>
          <p className="mt-1 font-display text-[clamp(1.75rem,4.6vw,3.9rem)] font-bold leading-[1.1] tracking-tight">
            <Words text={text} />
          </p>
        </div>
      </div>
    </div>
  )
}

export function Story() {
  const { lowPower } = useSite()
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    if (reduced) return
    const root = pinRef.current
    if (!root) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root)
      const scenes = [1, 2, 3, 4].map((n) => q(`.scene-${n}`)[0])
      const bgs = q('.story-bg')
      gsap.set([scenes[1], scenes[2], scenes[3]], { autoAlpha: 0 })
      gsap.set(bgs.slice(1), { autoAlpha: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: lowPower ? '+=320%' : '+=440%',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * 4))),
        },
      })
      stRef.current = tl.scrollTrigger ?? null

      const words = (n: number) => q(`.s${n}-text .w`)
      const wordsIn = (n: number, at: number) => {
        gsap.set(words(n), { yPercent: 115 })
        tl.to(words(n), { yPercent: 0, stagger: 0.025, duration: 0.2, ease: 'power2.out' }, at)
      }
      const sceneIn = (n: number, at: number) => {
        tl.to(scenes[n - 1], { autoAlpha: 1, duration: 0.12 }, at)
        tl.to(q('.story-bg')[n - 1], { autoAlpha: 1, duration: 0.2 }, at - 0.04)
      }
      const sceneOut = (n: number, at: number) => tl.to(scenes[n - 1], { autoAlpha: 0, duration: 0.12 }, at)

      /* Scène 1 — le gâteau apparaît progressivement */
      gsap.set(q('.s1-cake'), { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.86, y: 40 })
      gsap.set(q('.s1-heart'), { strokeDashoffset: 1 })
      gsap.set(q('.s1-h'), { y: 70, opacity: 0, scale: 0.4 })
      tl.to(q('.s1-heart'), { strokeDashoffset: 0, duration: 0.5 }, 0.03)
      tl.to(q('.s1-cake'), { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.1)
      tl.to(q('.s1-h'), { y: -20, opacity: 1, scale: 1, stagger: 0.07, duration: 0.45, ease: 'back.out(1.6)' }, 0.2)
      wordsIn(1, 0.08)
      tl.to(q('.s1-art'), { y: -50, scale: 0.94, duration: 0.15 }, 0.85)
      sceneOut(1, 0.88)

      /* Scène 2 — les ingrédients arrivent autour du plan de travail */
      sceneIn(2, 0.92)
      gsap.set(q('.s2-table'), { opacity: 0, scaleX: 0.6, y: 70 })
      tl.to(q('.s2-table'), { opacity: 1, scaleX: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 1.0)
      q('.s2-item').forEach((el, i) => {
        const side = i % 2 ? 1 : -1
        gsap.set(el, { y: -320, x: side * 140, rotate: side * 90, opacity: 0, scale: 0.6 })
        tl.to(el, { y: 0, x: 0, rotate: Number((el as HTMLElement).dataset.rot ?? 0), opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.5)' }, 1.08 + i * 0.07)
      })
      wordsIn(2, 1.05)
      sceneOut(2, 1.88)

      /* Scène 3 — le gâteau prend forme étage par étage */
      sceneIn(3, 1.92)
      const steps = q('.s3-cake [data-step]') as unknown as SVGGElement[]
      steps.sort((a, b) => Number(a.dataset.step) - Number(b.dataset.step))
      steps.forEach((el, i) => {
        gsap.set(el, { y: -110, opacity: 0 })
        tl.to(el, { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }, 2.0 + i * 0.12)
      })
      gsap.set(q('.s3-sp'), { scale: 0, opacity: 0 })
      tl.to(q('.s3-sp'), { scale: 1, opacity: 1, stagger: 0.06, duration: 0.15, ease: 'back.out(2)' }, 2.75)
      wordsIn(3, 2.02)
      sceneOut(3, 2.88)

      /* Scène 4 — la fête */
      sceneIn(4, 2.92)
      gsap.set(q('.s4-cake'), { y: 200, opacity: 0 })
      gsap.set(q('.s4-b'), { y: 320, opacity: 0 })
      gsap.set(q('.s4-c'), { y: -380, opacity: 0, rotate: 0 })
      tl.to(q('.s4-cake'), { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, 3.0)
      tl.to(q('.s4-b'), { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'back.out(1.2)' }, 3.12)
      tl.to(q('.s4-c'), { y: 0, opacity: 1, rotate: () => gsap.utils.random(-360, 360), stagger: 0.015, duration: 0.45, ease: 'power1.out' }, 3.2)
      wordsIn(4, 3.05)

      /* Parallaxe continue des petites étoiles */
      q('.px').forEach((el, i) => {
        tl.to(el, { y: (i % 2 ? -1 : 1) * 70, duration: 4 }, 0)
      })
      tl.to({}, { duration: 0.001 }, 3.999)
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => undefined)
    return () => {
      window.removeEventListener('load', refresh)
      stRef.current = null
      ctx.revert()
    }
  }, [reduced, lowPower])

  const jump = (i: number) => {
    const st = stRef.current
    if (!st) return
    const y = st.start + (st.end - st.start) * (i / 4 + 0.04)
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section id="univers" ref={sectionRef} aria-labelledby="titre-univers" className="relative">
      <Scallop color="#FFF7EB" />
      {reduced ? (
        <div>
          <h2 id="titre-univers" className="sr-only">L'art de la pâtisserie</h2>
          {SCENES.map((s) => (
            <SceneBlock key={s.n} scene={s} isStatic lite />
          ))}
        </div>
      ) : (
        <div ref={pinRef} className="relative h-[100svh] w-full overflow-hidden">
          {BGS.map((bg, i) => (
            <div key={i} className="story-bg absolute inset-0" style={{ background: bg }} />
          ))}
          {SCENES.map((s) => (
            <SceneBlock key={s.n} scene={s} isStatic={false} lite={lowPower} />
          ))}

          {/* Repères de navigation dans la scène */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-5 md:px-12 md:pb-7">
            <h2 id="titre-univers" className={`text-xs font-bold uppercase tracking-[0.28em] transition-colors ${active === 3 ? 'text-vanille/80' : 'text-chocolat/65'}`}>
              L'art de la pâtisserie
            </h2>
            <div className="pointer-events-auto flex items-center gap-2" role="tablist" aria-label="Scènes">
              {SCENES.map((s, i) => (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Scène ${s.n} : ${s.label}`}
                  onClick={() => jump(i)}
                  className="group grid h-8 place-items-center px-0.5"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-500 ${active === i ? 'w-10' : 'w-3'} ${
                      active === 3 ? (active === i ? 'bg-vanille' : 'bg-vanille/40') : active === i ? 'bg-framboise-deep' : 'bg-chocolat/25 group-hover:bg-chocolat/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only">Faites défiler la page pour parcourir les quatre scènes de l'univers Yummy Cake.</p>
        </div>
      )}
    </section>
  )
}
