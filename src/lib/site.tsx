import { createContext, useContext } from 'react'
import type { CategoryId } from '../data/products'

export interface SiteContextValue {
  /** Aller à une section. `transition` = rideau de transition « entre les pages ». */
  goTo: (id: string, opts?: { transition?: boolean }) => void
  filter: CategoryId | 'all'
  setFilter: (f: CategoryId | 'all') => void
  /** Type de gâteau pré-rempli dans le formulaire de personnalisation. */
  prefillType: string | null
  prefill: (type: string | null) => void
  lowPower: boolean
}

export const SiteContext = createContext<SiteContextValue | null>(null)

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite doit être utilisé dans <SiteContext.Provider>')
  return ctx
}
