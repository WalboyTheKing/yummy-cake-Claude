import { motion } from 'framer-motion'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { C } from '../art/parts'

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease: 'easeInOut' as const, delay: 0.3 } },
}

function IconLove() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="44" fill={C.poudre} />
      <g className="beat">
        <path d="M48 74 C22 56 18 40 26 31 C34 23 44 27 48 36 C52 27 62 23 70 31 C78 40 74 56 48 74Z" fill={C.framboise} />
        <path d="M30 36 C33 32 37 31 40 32" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <motion.path variants={draw} d="M48 84 C14 62 8 34 22 20 C32 10 44 14 48 24" stroke={C.dore} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
function IconCustom() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="44" fill="#FFF0D9" />
      {[30, 48, 66].map((y, i) => (
        <g key={y}>
          <rect x="20" y={y - 2.5} width="56" height="5" rx="2.5" fill={C.chocolat} opacity=".2" />
          <g className={['knob-a', 'knob-b', 'knob-c'][i]}>
            <circle cx={30 + i * 6} cy={y} r="8" fill={[C.framboise, C.dore, C.rose][i]} stroke="#fff" strokeWidth="2.5" />
          </g>
        </g>
      ))}
    </svg>
  )
}
function IconDetail() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="44" fill="#EAF4F1" />
      <motion.circle variants={draw} cx="42" cy="42" r="17" stroke={C.chocolat} strokeWidth="4" fill="#fff" fillOpacity=".7" />
      <motion.path variants={draw} d="M54 54 L70 70" stroke={C.chocolat} strokeWidth="6" strokeLinecap="round" />
      <path className="sp1" d="M42 33 L44 40 L51 42 L44 44 L42 51 L40 44 L33 42 L40 40Z" fill={C.dore} />
      <path className="sp2" d="M68 24 L69.5 29 L74.5 30.5 L69.5 32 L68 37 L66.5 32 L61.5 30.5 L66.5 29Z" fill={C.framboise} />
      <path className="sp3" d="M24 66 L25.2 70 L29 71 L25.2 72 L24 76 L22.8 72 L19 71 L22.8 70Z" fill={C.framboise} />
    </svg>
  )
}
function IconOccasion() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="44" fill="#F9D6E2" />
      <rect x="26" y="46" width="44" height="26" rx="5" fill={C.framboise} />
      <rect x="22" y="38" width="52" height="12" rx="4" fill={C.framboiseDeep} />
      <rect x="44" y="38" width="8" height="34" fill={C.dore} />
      <path d="M48 38 C38 24 24 30 36 38Z M48 38 C58 24 72 30 60 38Z" fill={C.dore} />
      {[[20, 24, C.dore], [74, 22, '#7CC5C0'], [78, 52, C.framboise], [16, 54, '#fff']].map(([x, y, c], i) => (
        <rect key={i} className={['sp1', 'sp2', 'sp3', 'sp1'][i]} x={x as number} y={y as number} width="7" height="3.5" rx="1.75" fill={c as string} transform={`rotate(${i * 40 + 20} ${x as number} ${y as number})`} />
      ))}
    </svg>
  )
}

const VALUES = [
  { title: 'Créations réalisées avec amour', text: "Chaque gâteau est préparé avec passion, comme s'il était destiné à quelqu'un de très cher.", icon: <IconLove /> },
  { title: 'Personnalisation selon vos envies', text: 'Thème, couleurs, saveurs : vous imaginez, Yummy Cake donne forme à votre idée.', icon: <IconCustom /> },
  { title: 'Attention portée aux détails', text: "Du glaçage à la décoration, chaque détail est pensé pour que le résultat soit à la hauteur de votre occasion.", icon: <IconDetail /> },
  { title: 'Des douceurs pour toutes vos occasions', text: 'Anniversaires, mariages, baptêmes ou simples envies de gourmandise : il y a toujours une douceur à célébrer.', icon: <IconOccasion /> },
]

export function Values() {
  return (
    <section id="valeurs" aria-labelledby="titre-valeurs" className="relative bg-vanille px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <Scallop color="#F7DDE5" />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-valeurs" eyebrow="Ce qui nous anime" title="Pourquoi choisir Yummy Cake ?" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.li
              key={v.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              variants={{ hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } } }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[1.75rem] bg-white p-7 text-center shadow-[0_18px_40px_-26px_rgba(89,55,47,.5)] ring-1 ring-chocolat/5"
            >
              <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-poudre/70 transition-transform duration-700 group-hover:scale-[2.2]" />
              <div className="relative mx-auto h-24 w-24 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">{v.icon}</div>
              <h3 className="relative mt-5 font-display text-xl font-bold leading-snug">{v.title}</h3>
              <p className="relative mt-2 text-[0.95rem] leading-relaxed text-chocolat/75">{v.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
