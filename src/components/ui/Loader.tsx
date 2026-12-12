import { motion } from 'framer-motion'
import { LogoMark } from './Logo'
import { C } from '../art/parts'

/** Écran d'introduction : logo qui apparaît, puis rideau qui se lève. */
export function Loader({ short }: { short: boolean }) {
  const letters = 'YUMMY CAKE'.split('')
  return (
    <motion.div
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center"
      style={{ background: `radial-gradient(circle at 50% 40%, ${C.vanille}, ${C.poudre})` }}
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label="Chargement de YUMMY CAKE"
    >
      <motion.div
        initial={{ scale: 0.3, opacity: 0, rotate: -25 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.05 }}
      >
        <LogoMark className="h-20 w-20 md:h-24 md:w-24" />
      </motion.div>
      <div className="mt-5 flex font-display text-3xl font-extrabold tracking-[0.18em] text-chocolat md:text-4xl" aria-hidden="true">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={l === ' ' ? 'w-4' : ''}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-2 font-script text-2xl text-framboise-deep"
      >
        La douceur qui fait voyager vos papilles !
      </motion.p>
      <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-chocolat/10">
        <motion.div
          className="h-full origin-left rounded-full bg-framboise"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: short ? 0.4 : 1.2, ease: 'easeInOut', delay: 0.15 }}
        />
      </div>
    </motion.div>
  )
}
