import type { ReactNode, MouseEventHandler } from 'react'

type Variant = 'primary' | 'ghost' | 'light' | 'whatsapp' | 'dark'

interface BaseProps {
  variant?: Variant
  size?: 'md' | 'lg' | 'sm'
  className?: string
  children: ReactNode
  icon?: ReactNode
  label?: string
}

type Props =
  | (BaseProps & { href: string; external?: boolean; onClick?: MouseEventHandler<HTMLAnchorElement> })
  | (BaseProps & { href?: undefined; onClick?: MouseEventHandler<HTMLButtonElement>; type?: 'button' | 'submit'; disabled?: boolean })

export function Btn(props: Props) {
  const { variant = 'primary', size = 'md', className = '', children, icon, label } = props
  const cls = `btn btn-${variant} btn-${size} ${className}`
  const inner = (
    <>
      <span className="btn-shine" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon}
      </span>
    </>
  )
  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        className={cls}
        aria-label={label}
        onClick={props.onClick}
        {...(props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type={props.type ?? 'button'} className={cls} aria-label={label} onClick={props.onClick} disabled={props.disabled}>
      {inner}
    </button>
  )
}
