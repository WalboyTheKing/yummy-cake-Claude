/** Bord en festons : donne l'impression que la section précédente « coule » sur la suivante. */
export function Scallop({ color, className = '', flip = false }: { color: string; className?: string; flip?: boolean }) {
  const N = 24
  const W = 1440
  const r = W / N / 2
  let d = `M0 0 H${W} V8`
  for (let i = 0; i < N; i++) d += ` a${r} ${r * 0.62} 0 0 1 ${-r * 2} 0`
  d += ' Z'
  return (
    <svg
      viewBox={`0 0 ${W} 40`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-[5] h-7 w-full md:h-10 ${flip ? 'bottom-0 rotate-180' : 'top-0'} ${className}`}
      style={{ color }}
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} fill="currentColor" />
    </svg>
  )
}
