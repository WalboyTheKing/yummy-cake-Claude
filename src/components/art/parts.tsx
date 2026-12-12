import { useRef, type ReactNode } from 'react'

/** Palette Yummy Cake */
export const C = {
  poudre: '#F7DDE5',
  framboise: '#D95783',
  framboiseDeep: '#B83A66',
  vanille: '#FFF7EB',
  chocolat: '#59372F',
  chocolatLight: '#7A4B3F',
  blanc: '#FFFFFF',
  dore: '#D7AD70',
  doreDeep: '#B98A4C',
  rosePale: '#FBE8EE',
  rose: '#F4B6C9',
  vert: '#6FAE5B',
  vertDeep: '#4F8A42',
  pate: '#E3A55D',
} as const

let counter = 0
/** Identifiant stable et sûr pour les <defs> SVG (évite les collisions entre illustrations). */
export function useUid(): string {
  const ref = useRef('')
  if (!ref.current) ref.current = `yc${++counter}`
  return ref.current
}

export function Svg({
  children,
  className,
  viewBox = '0 0 400 400',
}: {
  children: ReactNode
  className?: string
  viewBox?: string
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

/** Groupe positionné / mis à l'échelle pour un motif dessiné dans un carré de 100 unités. */
export function G({
  x,
  y,
  s,
  r = 0,
  children,
  ...rest
}: {
  x: number
  y: number
  s: number
  r?: number
  children: ReactNode
} & Record<string, unknown>) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s / 100}) translate(-50 -50)`} {...rest}>
      {children}
    </g>
  )
}

/* ---------- Petits motifs (version <g>, carré de 100) ---------- */

export function StrawberryShape() {
  const id = useUid()
  return (
    <g>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0587C" />
          <stop offset="1" stopColor="#C21F4C" />
        </linearGradient>
      </defs>
      <path
        d="M50 96 C22 84 6 56 13 38 C19 22 40 21 50 28 C60 21 81 22 87 38 C94 56 78 84 50 96Z"
        fill={`url(#${id}s)`}
      />
      <path d="M26 40 C28 33 34 30 40 31" stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" fill="none" />
      {[
        [34, 48], [50, 46], [66, 48], [28, 62], [43, 60], [58, 60], [72, 62], [38, 75], [52, 74], [64, 76], [50, 86],
      ].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.1" ry="3" fill="#FFE9B8" transform={`rotate(${i % 2 ? 12 : -12} ${cx} ${cy})`} />
      ))}
      <path
        d="M50 30 C42 22 30 24 26 30 C34 29 40 32 44 34 C36 36 34 42 38 44 C44 40 48 38 50 36 C52 38 56 40 62 44 C66 42 64 36 56 34 C60 32 66 29 74 30 C70 24 58 22 50 30Z"
        fill={C.vert}
      />
      <path d="M50 30 C50 22 52 16 56 12" stroke={C.vertDeep} strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  )
}

export function ChocoShape() {
  return (
    <g>
      <rect x="14" y="26" width="72" height="48" rx="7" fill={C.chocolat} transform="rotate(-14 50 50)" />
      <g transform="rotate(-14 50 50)" stroke="#3E2520" strokeWidth="2" strokeLinecap="round">
        <path d="M38 28 V72 M62 28 V72 M16 50 H84" />
      </g>
      <g transform="rotate(-14 50 50)">
        <rect x="18" y="30" width="16" height="3" rx="1.5" fill="#fff" opacity=".22" />
        <rect x="42" y="30" width="16" height="3" rx="1.5" fill="#fff" opacity=".22" />
        <rect x="66" y="30" width="16" height="3" rx="1.5" fill="#fff" opacity=".22" />
      </g>
    </g>
  )
}

export function ShardShape() {
  return (
    <g>
      <path d="M12 70 L34 20 L88 34 L70 84Z" fill={C.chocolat} />
      <path d="M34 20 L88 34 L80 44 L40 32Z" fill={C.chocolatLight} />
      <path d="M20 66 L36 28" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export function FlowerShape({ petal = C.blanc, center = C.dore }: { petal?: string; center?: string }) {
  return (
    <g>
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse key={i} cx="50" cy="26" rx="13" ry="22" fill={petal} stroke="#00000012" strokeWidth="1" transform={`rotate(${i * 60} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="11" fill={center} />
      <circle cx="47" cy="47" r="3.5" fill="#fff" opacity=".5" />
    </g>
  )
}

export function HeartShape({ fill = C.framboise }: { fill?: string }) {
  return (
    <g>
      <path d="M50 88 C14 62 6 40 16 26 C26 12 44 16 50 30 C56 16 74 12 84 26 C94 40 86 62 50 88Z" fill={fill} />
      <path d="M24 30 C28 24 34 23 38 25" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  )
}

export function SparkleShape({ fill = C.dore }: { fill?: string }) {
  return (
    <path
      d="M50 2 C54 32 68 46 98 50 C68 54 54 68 50 98 C46 68 32 54 2 50 C32 46 46 32 50 2Z"
      fill={fill}
    />
  )
}

export function MacaronShape({ shell = C.rose, filling = C.vanille }: { shell?: string; filling?: string }) {
  return (
    <g>
      <path d="M12 46 C12 20 88 20 88 46 Z" fill={shell} />
      <path d="M12 46 C14 56 86 56 88 46" fill={filling} />
      <rect x="11" y="44" width="78" height="9" rx="4.5" fill={filling} />
      <path d="M12 54 C12 82 88 82 88 54 Z" fill={shell} />
      <path d="M20 34 C28 26 40 25 48 26" stroke="#fff" strokeOpacity=".55" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M12 38 q-2 4 0 7 M88 38 q2 4 0 7" stroke={shell} strokeWidth="3" fill="none" />
    </g>
  )
}

export function CherryShape() {
  return (
    <g>
      <path d="M52 20 C48 38 40 52 32 66" stroke={C.vertDeep} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M52 20 C58 36 64 50 70 64" stroke={C.vertDeep} strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="72" r="16" fill="#C21F4C" />
      <circle cx="72" cy="70" r="16" fill="#D8315B" />
      <circle cx="25" cy="66" r="4.5" fill="#fff" opacity=".5" />
      <circle cx="67" cy="64" r="4.5" fill="#fff" opacity=".5" />
      <path d="M52 20 C60 12 72 12 78 18 C70 24 60 24 52 20Z" fill={C.vert} />
    </g>
  )
}

/* ---------- Motifs « atelier » pour la scène du savoir-faire ---------- */

export function FlourShape() {
  return (
    <g>
      <path d="M22 30 C16 50 14 74 22 90 C40 96 60 96 78 90 C86 74 84 50 78 30 C66 24 34 24 22 30Z" fill="#FFF3E0" stroke="#E8CFA6" strokeWidth="2" />
      <path d="M24 30 C34 40 66 40 76 30 C66 24 34 24 24 30Z" fill="#F0DDBB" />
      <path d="M40 24 C42 14 58 14 60 24" stroke={C.doreDeep} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="32" y="50" width="36" height="28" rx="8" fill={C.poudre} />
      <g transform="translate(50 64) scale(.17) translate(-50 -50)"><HeartShape /></g>
    </g>
  )
}

export function ChocBarShape() {
  return (
    <g>
      <rect x="22" y="14" width="56" height="74" rx="6" fill={C.chocolat} />
      <g stroke="#3E2520" strokeWidth="2">
        <path d="M22 38 H78 M22 62 H78 M50 14 V62" />
      </g>
      <path d="M18 60 L82 60 L82 92 Q50 98 18 92Z" fill={C.dore} />
      <path d="M18 60 L82 60 L82 68 L18 68Z" fill="#E9C990" />
      <text x="50" y="86" textAnchor="middle" fontSize="11" fontFamily="Fraunces, serif" fill={C.chocolat} fontWeight="700">Cacao</text>
    </g>
  )
}

export function CreamBowlShape() {
  return (
    <g>
      <path d="M12 52 C12 86 88 86 88 52Z" fill={C.blanc} stroke="#EBD6DE" strokeWidth="2" />
      <path d="M14 58 C30 68 70 68 86 58" stroke={C.rose} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M16 52 C16 42 30 40 36 44 C36 30 50 24 56 34 C60 22 78 26 76 42 C84 42 86 48 84 52Z" fill="#FFFDF8" stroke="#F0E4D0" strokeWidth="1.5" />
      <path d="M44 36 C50 30 58 32 58 38" stroke="#F0E4D0" strokeWidth="2" fill="none" />
      <rect x="30" y="86" width="40" height="5" rx="2.5" fill="#EBD6DE" />
    </g>
  )
}

export function WhiskShape() {
  return (
    <g>
      <rect x="45" y="58" width="10" height="38" rx="5" fill={C.chocolat} />
      <rect x="43" y="52" width="14" height="10" rx="3" fill={C.doreDeep} />
      <g fill="none" stroke="#B9B2AC" strokeWidth="2.6" strokeLinecap="round">
        <ellipse cx="50" cy="28" rx="22" ry="26" />
        <ellipse cx="50" cy="28" rx="13" ry="26" />
        <ellipse cx="50" cy="28" rx="5" ry="26" />
      </g>
    </g>
  )
}

export function RollingPinShape() {
  return (
    <g transform="rotate(-24 50 50)">
      <rect x="6" y="44" width="16" height="12" rx="6" fill={C.chocolatLight} />
      <rect x="78" y="44" width="16" height="12" rx="6" fill={C.chocolatLight} />
      <rect x="20" y="34" width="60" height="32" rx="10" fill="#E8C48D" />
      <rect x="24" y="38" width="52" height="6" rx="3" fill="#fff" opacity=".35" />
    </g>
  )
}

export function BalloonShape({ fill = C.framboise }: { fill?: string }) {
  return (
    <g>
      <path d="M50 8 C78 8 86 34 78 52 C72 66 58 72 50 72 C42 72 28 66 22 52 C14 34 22 8 50 8Z" fill={fill} />
      <path d="M46 72 L50 78 L54 72Z" fill={fill} />
      <path d="M50 78 C42 86 58 92 50 100" stroke="#8a6a62" strokeWidth="1.6" fill="none" />
      <ellipse cx="36" cy="28" rx="6" ry="11" fill="#fff" opacity=".4" transform="rotate(20 36 28)" />
    </g>
  )
}

/** Petits éléments décoratifs rendus comme SVG autonomes */
export const Strawberry = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><StrawberryShape /></Svg>
)
export const Choco = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><ChocoShape /></Svg>
)
export const Shard = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><ShardShape /></Svg>
)
export const Flower = ({ className, petal, center }: { className?: string; petal?: string; center?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><FlowerShape petal={petal} center={center} /></Svg>
)
export const Heart = ({ className, fill }: { className?: string; fill?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><HeartShape fill={fill} /></Svg>
)
export const Sparkle = ({ className, fill }: { className?: string; fill?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><SparkleShape fill={fill} /></Svg>
)
export const Macaron = ({ className, shell, filling }: { className?: string; shell?: string; filling?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><MacaronShape shell={shell} filling={filling} /></Svg>
)
export const Cherry = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><CherryShape /></Svg>
)
export const Flour = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><FlourShape /></Svg>
)
export const ChocBar = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><ChocBarShape /></Svg>
)
export const CreamBowl = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><CreamBowlShape /></Svg>
)
export const Whisk = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><WhiskShape /></Svg>
)
export const RollingPin = ({ className }: { className?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><RollingPinShape /></Svg>
)
export const Balloon = ({ className, fill }: { className?: string; fill?: string }) => (
  <Svg className={className} viewBox="0 0 100 100"><BalloonShape fill={fill} /></Svg>
)

/* ---------- Géométrie utilitaire ---------- */

/** Étage de gâteau : cylindre avec ellipse sur le dessus. */
export function Tier({
  cx,
  top,
  w,
  h,
  body,
  topFill,
  shade,
}: {
  cx: number
  top: number
  w: number
  h: number
  body: string
  topFill: string
  shade: string
}) {
  const rx = w / 2
  const ry = Math.max(10, w * 0.11)
  const d = `M${cx - rx} ${top} v${h} a${rx} ${ry} 0 0 0 ${w} 0 v${-h} Z`
  return (
    <g>
      <path d={d} fill={body} />
      <path d={d} fill={`url(#${shade})`} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={topFill} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="none" stroke="#00000010" strokeWidth="1.5" />
    </g>
  )
}

export function ShadeDefs({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".28" />
      <stop offset=".3" stopColor="#fff" stopOpacity="0" />
      <stop offset=".72" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".16" />
    </linearGradient>
  )
}

/** Coulures de glaçage le long du bord avant d'un étage. */
export function Drips({
  cx,
  top,
  w,
  color,
  lengths,
}: {
  cx: number
  top: number
  w: number
  color: string
  lengths: number[]
}) {
  const rx = w / 2
  const ry = Math.max(10, w * 0.11)
  const n = lengths.length
  const items = lengths.map((len, i) => {
    const t = n === 1 ? 0 : -0.84 + (1.68 * i) / (n - 1)
    const x = cx + t * rx
    const yRim = top + ry * Math.sqrt(Math.max(0, 1 - t * t))
    const half = 7.5
    return (
      <path
        key={i}
        d={`M${x - half} ${yRim - 5} V${yRim + len} a${half} ${half} 0 0 0 ${half * 2} 0 V${yRim - 5} Z`}
        fill={color}
      />
    )
  })
  return (
    <g>
      <path d={`M${cx - rx} ${top} a${rx} ${ry} 0 0 0 ${w} 0`} fill="none" stroke={color} strokeWidth="11" />
      {items}
    </g>
  )
}

export function ellipsePath(cx: number, cy: number, rx: number, ry: number) {
  return `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`
}

export function blobPath(cx: number, cy: number, rx: number, ry: number, n = 14, seed = 1) {
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = 1 + 0.07 * Math.sin(a * 5 + seed) + 0.05 * Math.sin(a * 9 + seed * 2)
    pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)])
  }
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  let d = ''
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % n]
    const m = mid(p, q)
    if (i === 0) {
      const first = mid(pts[n - 1], p)
      d += `M${first[0].toFixed(1)} ${first[1].toFixed(1)}`
    }
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`
  }
  return d + 'Z'
}

/** Générateur pseudo-aléatoire déterministe (rendu identique à chaque affichage). */
export function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
