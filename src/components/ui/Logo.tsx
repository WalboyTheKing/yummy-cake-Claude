import { C } from '../art/parts'

export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill={C.framboise} />
      <circle cx="24" cy="24" r="21" fill="none" stroke="#fff" strokeOpacity=".45" strokeDasharray="2 3" />
      <rect x="9" y="28" width="30" height="10" rx="3" fill="#fff" />
      <rect x="14" y="20" width="20" height="10" rx="3" fill={C.vanille} />
      <path d="M14 21 q2.5 5 5 0 q2.5 6 5 0 q2.5 5 5 0 q2 4 5 0" fill={C.chocolat} />
      <path d="M12 29 q3 4 6 0 q3 5 6 0 q3 4 6 0 q3 5 6 0" fill={C.poudre} />
      <rect x="23" y="13" width="2" height="7" rx="1" fill={C.dore} />
      <path d="M24 7.5c2.2 2 2.2 4 0 5.2-2.2-1.2-2.2-3.2 0-5.2Z" fill="#FFC857" />
    </svg>
  )
}

export function Logo({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="min-w-0 leading-none">
        <span className={`block font-display text-[0.95rem] font-extrabold tracking-[0.12em] sm:text-[1.15rem] sm:tracking-[0.14em] ${light ? 'text-vanille' : 'text-chocolat'}`}>
          YUMMY CAKE
        </span>
        <span className={`mt-0.5 hidden font-script text-[0.95rem] sm:block ${light ? 'text-dore' : 'text-framboise-deep'}`}>
          pâtisserie · Parakou
        </span>
      </span>
    </span>
  )
}
