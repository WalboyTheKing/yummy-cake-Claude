import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function SectionTitle({
  eyebrow,
  title,
  children,
  light = false,
  align = 'center',
  id,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  light?: boolean
  align?: 'center' | 'left'
  id?: string
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto mb-10 max-w-3xl md:mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <p className={`font-script text-2xl md:text-3xl ${light ? 'text-dore' : 'text-framboise-deep'}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-1 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl ${light ? 'text-vanille' : 'text-chocolat'}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-vanille/80' : 'text-chocolat/75'}`}>{children}</p>
      )}
    </motion.header>
  )
}
