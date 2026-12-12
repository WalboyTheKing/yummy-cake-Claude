import {
  C,
  Svg,
  G,
  Tier,
  ShadeDefs,
  Drips,
  StrawberryShape,
  FlowerShape,
  HeartShape,
  SparkleShape,
  MacaronShape,
  CherryShape,
  ellipsePath,
  blobPath,
  rng,
  useUid,
} from './parts'

type ArtProps = { className?: string }

/* =====================================================================
   GÂTEAU PERSONNALISÉ — pièce maîtresse (hero + scène de création)
   Chaque groupe porte data-step pour l'animation de construction.
   ===================================================================== */
export function CustomCake({
  className,
  main = C.poudre,
  accent = C.framboise,
  frosting = C.chocolat,
}: ArtProps & { main?: string; accent?: string; frosting?: string }) {
  const id = useUid()
  const shade = `${id}sh`
  const bw = 270, bt = 240, bh = 105, bcx = 200
  const brx = bw / 2, bry = bw * 0.11
  const rosettes = Array.from({ length: 9 }).map((_, i) => {
    const x = bcx - brx + 22 + (i * (bw - 44)) / 8
    const t = (x - bcx) / brx
    return { x, y: bt + bry * Math.sqrt(1 - t * t) + 16 }
  })
  const pearls = Array.from({ length: 15 }).map((_, i) => {
    const x = bcx - brx + 12 + (i * (bw - 24)) / 14
    const t = (x - bcx) / brx
    return { x, y: bt + bh + bry * Math.sqrt(1 - t * t) - 5 }
  })
  return (
    <Svg className={className}>
      <defs>
        <ShadeDefs id={shade} />
        <linearGradient id={`${id}pl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D9A8" />
          <stop offset="1" stopColor={C.doreDeep} />
        </linearGradient>
      </defs>

      <g data-step="0">
        <ellipse cx="200" cy="372" rx="170" ry="16" fill="#59372F" opacity=".12" />
        <ellipse cx="200" cy="352" rx="172" ry="26" fill={`url(#${id}pl)`} />
        <ellipse cx="200" cy="348" rx="164" ry="22" fill={C.vanille} />
        <ellipse cx="200" cy="348" rx="164" ry="22" fill="none" stroke={C.dore} strokeWidth="2" />
      </g>

      <g data-step="1">
        <Tier cx={bcx} top={bt} w={bw} h={bh} body={main} topFill={C.vanille} shade={shade} />
      </g>

      <g data-step="2">
        {rosettes.map((r, i) => (
          <g key={i}>
            <circle cx={r.x} cy={r.y} r="10" fill={accent} />
            <circle cx={r.x} cy={r.y} r="5.5" fill="#fff" opacity=".28" />
            <circle cx={r.x - 3} cy={r.y - 3} r="2.2" fill="#fff" opacity=".7" />
          </g>
        ))}
        {pearls.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4.6" fill={C.dore} stroke={C.doreDeep} strokeWidth=".8" />
        ))}
      </g>

      <g data-step="3">
        <Tier cx={200} top={160} w={180} h={92} body={C.vanille} topFill={C.blanc} shade={shade} />
      </g>

      <g data-step="4">
        <ellipse cx="200" cy="160" rx="90" ry="20" fill={frosting} />
        <ellipse cx="190" cy="156" rx="56" ry="8" fill="#fff" opacity=".14" />
        <Drips cx={200} top={160} w={180} color={frosting} lengths={[26, 14, 34, 18, 40, 16, 28, 12]} />
      </g>

      <g data-step="5">
        <line x1="200" y1="142" x2="200" y2="88" stroke={C.dore} strokeWidth="3" strokeLinecap="round" />
        <G x={200} y={76} s={34} r={-8}><HeartShape fill={accent} /></G>
        <G x={160} y={148} s={50} r={-14}><StrawberryShape /></G>
        <G x={242} y={150} s={50} r={16}><StrawberryShape /></G>
        <G x={202} y={150} s={42}><FlowerShape petal="#fff" center={C.dore} /></G>
        <G x={134} y={160} s={20} r={10}><SparkleShape /></G>
        <G x={268} y={158} s={16} r={-10}><SparkleShape /></G>
        {[[178, 165], [222, 168], [188, 140], [214, 136]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.2" fill={C.dore} />
        ))}
      </g>
    </Svg>
  )
}

/* =====================================================================
   BENTO CAKE
   ===================================================================== */
export function BentoCake({ className }: ArtProps) {
  const id = useUid()
  const shade = `${id}sh`
  const cx = 200, top = 190, w = 220, h = 116
  const rx = w / 2, ry = w * 0.11
  const shells = Array.from({ length: 11 }).map((_, i) => {
    const x = cx - rx + 14 + (i * (w - 28)) / 10
    const t = (x - cx) / rx
    return { x, y: top + ry * Math.sqrt(1 - t * t) + 4 }
  })
  return (
    <Svg className={className}>
      <defs><ShadeDefs id={shade} /></defs>
      <ellipse cx="200" cy="360" rx="150" ry="14" fill="#59372F" opacity=".12" />
      {/* boîte */}
      <path d="M78 296 L322 296 L308 356 Q200 372 92 356Z" fill="#EBCB98" />
      <path d="M78 296 L322 296 L318 310 L82 310Z" fill="#DDB77A" />
      <Tier cx={cx} top={top} w={w} h={h} body="#F8C9D8" topFill="#FFF1F5" shade={shade} />
      {/* bordure en coquilles */}
      {shells.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r="9" fill={C.blanc} />
          <circle cx={s.x} cy={s.y} r="5" fill="#FBE0E8" />
        </g>
      ))}
      {/* cœur piqué */}
      <G x={200} y={186} s={74} r={-6}><HeartShape fill={C.framboise} /></G>
      <G x={154} y={178} s={28} r={-14}><CherryShape /></G>
      <G x={248} y={180} s={28} r={14}><CherryShape /></G>
      {/* ruban */}
      <path d="M78 296 L322 296 L316 322 L84 322Z" fill={C.framboise} opacity=".95" />
      <path d="M200 296 q-26 -26 -46 -10 q16 24 46 10Z M200 296 q26 -26 46 -10 q-16 24 -46 10Z" fill={C.framboiseDeep} />
      <circle cx="200" cy="296" r="8" fill={C.framboise} />
      {[[136, 258], [264, 262], [112, 236], [288, 240]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.4" fill={C.dore} />
      ))}
    </Svg>
  )
}

/* =====================================================================
   GÂTEAU D'ANNIVERSAIRE
   ===================================================================== */
export function BirthdayCake({ className }: ArtProps) {
  const id = useUid()
  const shade = `${id}sh`
  const rand = rng(7)
  const colors = [C.framboise, C.dore, '#7CC5C0', '#F6A6BF', '#FFFFFF']
  const sprinkles = Array.from({ length: 34 }).map((_, i) => ({
    x: 95 + rand() * 210,
    y: 262 + rand() * 80,
    r: rand() * 180,
    c: colors[i % colors.length],
  }))
  const flags = Array.from({ length: 9 }).map((_, i) => {
    const t = i / 8
    const x = 50 + t * 300
    const y = 52 + Math.sin(t * Math.PI) * 26
    return { x, y, c: colors[i % 4] }
  })
  return (
    <Svg className={className}>
      <defs><ShadeDefs id={shade} /></defs>
      <path d="M50 52 Q200 104 350 52" stroke="#B8A08A" strokeWidth="2" fill="none" />
      {flags.map((f, i) => (
        <path key={i} d={`M${f.x - 14} ${f.y} L${f.x + 14} ${f.y + 2} L${f.x} ${f.y + 34}Z`} fill={f.c} opacity=".95" />
      ))}
      <ellipse cx="200" cy="372" rx="170" ry="14" fill="#59372F" opacity=".12" />
      <ellipse cx="200" cy="352" rx="172" ry="26" fill={C.dore} />
      <ellipse cx="200" cy="348" rx="164" ry="22" fill={C.vanille} />
      <Tier cx={200} top={252} w={270} h={96} body="#EE7FA3" topFill="#F9C6D6" shade={shade} />
      {sprinkles.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width="11" height="4" rx="2" fill={s.c} transform={`rotate(${s.r} ${s.x} ${s.y})`} />
      ))}
      <Tier cx={200} top={178} w={190} h={78} body="#FFE9F0" topFill="#FFFFFF" shade={shade} />
      <Drips cx={200} top={178} w={190} color={C.framboise} lengths={[22, 10, 30, 14, 34, 12, 24]} />
      <ellipse cx="200" cy="178" rx="95" ry="21" fill="#FDE3EB" />
      {[146, 173, 200, 227, 254].map((x, i) => (
        <g key={x}>
          <rect x={x - 4.5} y={112 + (i % 2) * 6} width="9" height={62 - (i % 2) * 6} rx="3" fill={colors[i % 4]} />
          <rect x={x - 4.5} y={124 + (i % 2) * 6} width="9" height="5" fill="#fff" opacity=".6" />
          <g className="flame" style={{ animationDelay: `${i * 0.18}s` }}>
            <path d={`M${x} ${88 + (i % 2) * 6} C${x - 10} ${100 + (i % 2) * 6} ${x - 6} ${110 + (i % 2) * 6} ${x} ${112 + (i % 2) * 6} C${x + 6} ${110 + (i % 2) * 6} ${x + 10} ${100 + (i % 2) * 6} ${x} ${88 + (i % 2) * 6}Z`} fill="#FFB43C" />
            <path d={`M${x} ${98 + (i % 2) * 6} C${x - 4} ${104 + (i % 2) * 6} ${x - 3} ${109 + (i % 2) * 6} ${x} ${110 + (i % 2) * 6} C${x + 3} ${109 + (i % 2) * 6} ${x + 4} ${104 + (i % 2) * 6} ${x} ${98 + (i % 2) * 6}Z`} fill="#FFF3B0" />
          </g>
        </g>
      ))}
    </Svg>
  )
}

/* =====================================================================
   GÂTEAU EN POT
   ===================================================================== */
export function JarCake({ className }: ArtProps) {
  const id = useUid()
  const clip = `${id}clip`
  return (
    <Svg className={className}>
      <defs>
        <clipPath id={clip}>
          <rect x="114" y="132" width="172" height="216" rx="30" />
        </clipPath>
        <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".18" />
          <stop offset="1" stopColor="#fff" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="360" rx="120" ry="12" fill="#59372F" opacity=".14" />
      <g clipPath={`url(#${clip})`}>
        <rect x="114" y="132" width="172" height="216" fill="#FFFDF9" />
        <rect x="114" y="296" width="172" height="52" fill={C.chocolat} />
        <path d="M114 296 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V304 H114Z" fill={C.chocolatLight} />
        <rect x="114" y="252" width="172" height="46" fill={C.vanille} />
        <rect x="114" y="222" width="172" height="32" fill="#F0587C" />
        <path d="M114 222 q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V230 H114Z" fill="#E0436A" />
        <rect x="114" y="184" width="172" height="40" fill="#EDC187" />
        {[[140, 200], [190, 205], [236, 196], [262, 208], [165, 212]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" fill="#C9954E" />
        ))}
        <rect x="114" y="132" width="172" height="54" fill={C.blanc} />
        {[[150, 270], [210, 280], [250, 266], [180, 316], [240, 320], [140, 322]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={i > 2 ? C.dore : C.rose} opacity=".9" />
        ))}
      </g>
      <rect x="114" y="132" width="172" height="216" rx="30" fill={`url(#${id}glass)`} />
      <rect x="114" y="132" width="172" height="216" rx="30" fill="none" stroke="#C9B8AE" strokeWidth="3" />
      <rect x="126" y="150" width="9" height="150" rx="4.5" fill="#fff" opacity=".6" />
      <rect x="104" y="116" width="192" height="22" rx="9" fill="#E9DBD0" stroke="#C9B8AE" strokeWidth="2" />
      <rect x="112" y="120" width="176" height="6" rx="3" fill="#fff" opacity=".6" />
      {/* chantilly + fraise */}
      <path d="M130 116 C130 92 160 84 174 98 C176 76 214 72 222 92 C240 84 270 96 270 116Z" fill={C.blanc} stroke="#F0E4D4" strokeWidth="2" />
      <path d="M160 100 C176 92 196 96 204 108" stroke="#F0E4D4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <G x={200} y={74} s={54} r={-8}><StrawberryShape /></G>
      <G x={246} y={92} s={20} r={12}><SparkleShape /></G>
      {/* cuillère */}
      <g transform="rotate(24 300 200)">
        <rect x="318" y="150" width="9" height="190" rx="4.5" fill={C.dore} />
        <ellipse cx="322" cy="146" rx="15" ry="22" fill={C.dore} />
        <ellipse cx="318" cy="140" rx="5" ry="9" fill="#fff" opacity=".5" />
      </g>
    </Svg>
  )
}

/* =====================================================================
   ENTREMETS — glaçage miroir
   ===================================================================== */
export function Entremets({ className }: ArtProps) {
  const id = useUid()
  const clipF = `${id}cf`
  const clipR = `${id}cr`
  return (
    <Svg className={className}>
      <defs>
        <clipPath id={clipF}><rect x="76" y="250" width="200" height="96" /></clipPath>
        <clipPath id={clipR}><path d="M276 250 L324 212 L324 308 L276 346Z" /></clipPath>
        <linearGradient id={`${id}mir`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EE6F96" />
          <stop offset=".55" stopColor="#D95783" />
          <stop offset="1" stopColor="#B83A66" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="364" rx="160" ry="13" fill="#59372F" opacity=".14" />
      <rect x="56" y="336" width="288" height="14" rx="7" fill={C.dore} />
      <g clipPath={`url(#${clipF})`}>
        <rect x="76" y="250" width="200" height="96" fill="#F0587C" />
        <rect x="76" y="250" width="200" height="22" fill="#D95783" />
        <rect x="76" y="272" width="200" height="20" fill="#F3D3A0" />
        <rect x="76" y="292" width="200" height="26" fill="#FFF3E2" />
        <rect x="76" y="318" width="200" height="14" fill={C.chocolat} />
        <rect x="76" y="332" width="200" height="14" fill="#E8C48D" />
      </g>
      <g clipPath={`url(#${clipR})`}>
        <rect x="276" y="200" width="60" height="160" fill="#C94872" />
        <rect x="276" y="272" width="60" height="20" fill="#DDB77A" />
        <rect x="276" y="292" width="60" height="26" fill="#F2E0C4" />
        <rect x="276" y="318" width="60" height="14" fill="#3E2520" />
        <rect x="276" y="332" width="60" height="16" fill="#CFA56A" />
        <rect x="276" y="200" width="60" height="160" fill="#000" opacity=".12" />
      </g>
      <path d="M76 250 L276 250 L324 212 L124 212Z" fill={`url(#${id}mir)`} />
      <path d="M96 244 L196 244 L226 220 L136 220Z" fill="#fff" opacity=".18" />
      {/* décor */}
      {[[170, 232, 11], [196, 226, 10], [224, 232, 11], [210, 238, 9], [184, 238, 9]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#C21F4C" />
          <circle cx={x - r / 3} cy={y - r / 3} r={r / 3} fill="#fff" opacity=".5" />
        </g>
      ))}
      <G x={268} y={228} s={34} r={20}><FlowerShape petal="#fff" center={C.dore} /></G>
      <path d="M142 232 q8 -22 22 -14 q-6 14 -22 14Z" fill={C.chocolat} />
      <path d="M232 222 q10 -20 24 -10 q-8 12 -24 10Z" fill={C.chocolatLight} />
      <G x={150} y={228} s={16} r={10}><SparkleShape /></G>
      <G x={236} y={218} s={12} r={-10}><SparkleShape /></G>
      <path d="M126 228 l10 -4 l-3 9Z M248 236 l9 -3 l-2 8Z" fill={C.dore} />
    </Svg>
  )
}

/* =====================================================================
   MIGNARDISES
   ===================================================================== */
export function Mignardises({ className }: ArtProps) {
  return (
    <Svg className={className}>
      <ellipse cx="200" cy="364" rx="160" ry="12" fill="#59372F" opacity=".14" />
      <ellipse cx="200" cy="334" rx="176" ry="30" fill={C.dore} />
      <ellipse cx="200" cy="328" rx="166" ry="24" fill={C.vanille} />
      <ellipse cx="200" cy="328" rx="166" ry="24" fill="none" stroke={C.dore} strokeWidth="2" />
      {/* tartelette */}
      <g>
        <path d="M70 252 L138 252 L128 318 Q104 326 80 318Z" fill="#E2B070" />
        {[84, 94, 104, 114, 124].map((x) => (
          <path key={x} d={`M${x} 254 L${x - 3} 318`} stroke="#C9954E" strokeWidth="2" />
        ))}
        <path d="M68 252 C60 210 148 210 140 252Z" fill="#FFF3E2" />
        <path d="M76 244 C82 224 126 224 134 244" stroke="#F0DCC0" strokeWidth="3" fill="none" />
        <G x={104} y={222} s={36} r={-8}><StrawberryShape /></G>
        <circle cx="86" cy="236" r="7" fill="#C21F4C" />
        <circle cx="124" cy="236" r="7" fill="#C21F4C" />
        <circle cx="84" cy="234" r="2" fill="#fff" opacity=".6" />
      </g>
      {/* petit four */}
      <g>
        <path d="M250 262 L330 262 L330 322 L250 322Z" fill="#FFF3E2" />
        <rect x="250" y="288" width="80" height="12" fill={C.chocolat} />
        <rect x="250" y="300" width="80" height="22" fill="#F3D3A0" />
        <path d="M248 262 L332 262 L338 252 L254 252Z" fill="#fff" />
        <path d="M250 262 C250 244 330 244 330 262Z" fill="#F7B7CB" />
        <path d="M250 262 q8 14 16 0 q8 18 16 0 q8 14 16 0 q8 18 16 0 q8 12 16 0" fill="#F7B7CB" />
        <G x={290} y={240} s={30}><FlowerShape petal="#fff" center={C.framboise} /></G>
      </g>
      {/* macarons */}
      <G x={170} y={284} s={70} r={-8}><MacaronShape shell="#F6A6BF" filling="#FFF7EB" /></G>
      <G x={214} y={292} s={70} r={6}><MacaronShape shell="#CDEBE4" filling="#FFFFFF" /></G>
      <G x={192} y={262} s={64} r={-2}><MacaronShape shell="#8E5A4B" filling="#F3D3A0" /></G>
    </Svg>
  )
}

/* =====================================================================
   CROISSANT
   ===================================================================== */
export function Croissant({ className }: ArtProps) {
  const id = useUid()
  const segs = Array.from({ length: 9 }).map((_, i) => {
    const t = (i - 4) / 4 // -1..1
    const ang = t * 62 * (Math.PI / 180)
    const R = 118
    const cx = 200 + Math.sin(ang) * R
    const cy = 300 - Math.cos(ang) * R + 12
    const size = 1 - Math.abs(t) * 0.52
    return { cx, cy, rot: (ang * 180) / Math.PI, rx: 54 * size + 6, ry: 70 * size + 8, i }
  })
  return (
    <Svg className={className}>
      <defs>
        <radialGradient id={`${id}cr`} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#F5C777" />
          <stop offset=".6" stopColor="#E09A45" />
          <stop offset="1" stopColor="#B96F2A" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="352" rx="150" ry="14" fill="#59372F" opacity=".14" />
      {segs
        .slice()
        .sort((a, b) => Math.abs(b.i - 4) - Math.abs(a.i - 4))
        .map((s) => (
          <g key={s.i} transform={`rotate(${s.rot} ${s.cx} ${s.cy})`}>
            <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill={`url(#${id}cr)`} stroke="#A9601F" strokeOpacity=".35" strokeWidth="2" />
            <path
              d={`M${s.cx - s.rx * 0.6} ${s.cy - s.ry * 0.5} Q${s.cx} ${s.cy - s.ry * 0.85} ${s.cx + s.rx * 0.6} ${s.cy - s.ry * 0.5}`}
              stroke="#FBE2A8"
              strokeOpacity=".7"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
      {[[120, 330], [278, 336], [212, 346], [150, 346]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="4" ry="2.5" fill="#D9A25A" />
      ))}
    </Svg>
  )
}

/* =====================================================================
   DONUT
   ===================================================================== */
export function Donut({ className, variant = 'pink' }: ArtProps & { variant?: 'pink' | 'choc' | 'cream' }) {
  const id = useUid()
  const icing = variant === 'pink' ? '#F39BB7' : variant === 'choc' ? C.chocolat : '#FFF3E2'
  const icingDeep = variant === 'pink' ? '#E57AA0' : variant === 'choc' ? '#3E2520' : '#F0DCC0'
  const rand = rng(variant === 'pink' ? 11 : variant === 'choc' ? 23 : 31)
  const sprinkleColors = variant === 'choc' ? [C.dore, '#FFF7EB', C.rose] : [C.blanc, C.dore, '#7CC5C0', C.framboise, '#FFF3B0']
  const sprinkles = Array.from({ length: 34 }).map((_, i) => {
    const a = rand() * Math.PI * 2
    const r = 0.36 + rand() * 0.52
    return {
      x: 200 + Math.cos(a) * 128 * r,
      y: 206 + Math.sin(a) * 100 * r,
      rot: rand() * 180,
      c: sprinkleColors[i % sprinkleColors.length],
    }
  })
  const dough = `${ellipsePath(200, 214, 150, 122)} ${ellipsePath(200, 214, 40, 31)}`
  const ice = `${blobPath(200, 206, 138, 106, 16, variant === 'pink' ? 2 : 5)} ${ellipsePath(200, 206, 50, 38)}`
  return (
    <Svg className={className}>
      <defs>
        <radialGradient id={`${id}d`} cx=".4" cy=".3" r=".9">
          <stop offset="0" stopColor="#F0BE7B" />
          <stop offset="1" stopColor="#C57F36" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="350" rx="150" ry="16" fill="#59372F" opacity=".14" />
      <path d={`${ellipsePath(200, 236, 150, 122)} ${ellipsePath(200, 236, 40, 31)}`} fill="#A9601F" fillRule="evenodd" />
      <path d={dough} fill={`url(#${id}d)`} fillRule="evenodd" />
      <path d={ice} fill={icingDeep} fillRule="evenodd" transform="translate(0 6)" />
      <path d={ice} fill={icing} fillRule="evenodd" />
      <path d="M96 196 C104 160 140 138 186 134" stroke="#fff" strokeOpacity={variant === 'choc' ? 0.22 : 0.5} strokeWidth="9" strokeLinecap="round" fill="none" />
      {sprinkles.map((s, i) => (
        <rect key={i} x={s.x - 8} y={s.y - 2.5} width="16" height="5" rx="2.5" fill={s.c} transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
      ))}
    </Svg>
  )
}

/* =====================================================================
   Sélecteur d'illustration par clé
   ===================================================================== */
export type ArtKind =
  | 'custom'
  | 'bento'
  | 'birthday'
  | 'jar'
  | 'entremets'
  | 'mignardises'
  | 'croissant'
  | 'donut'
  | 'donut-choc'

export function Art({ kind, className }: { kind: ArtKind; className?: string }) {
  switch (kind) {
    case 'custom': return <CustomCake className={className} />
    case 'bento': return <BentoCake className={className} />
    case 'birthday': return <BirthdayCake className={className} />
    case 'jar': return <JarCake className={className} />
    case 'entremets': return <Entremets className={className} />
    case 'mignardises': return <Mignardises className={className} />
    case 'croissant': return <Croissant className={className} />
    case 'donut': return <Donut className={className} />
    case 'donut-choc': return <Donut className={className} variant="choc" />
  }
}
