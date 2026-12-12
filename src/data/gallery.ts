import type { ArtKind } from '../components/art/Cakes'
import type { CategoryId } from './products'

/**
 * ============================================================
 *  GALERIE & INSPIRATIONS
 *
 *  Pour ajouter une VRAIE photo de Yummy Cake :
 *    1. Placez l'image (WebP de préférence) dans public/photos
 *    2. Ajoutez un bloc ci-dessous avec  photo: "/photos/nom.webp"
 *       et  real: true  (le bandeau « illustration » disparaît)
 *
 *  `span` règle la taille de la vignette dans la mosaïque :
 *    "tall" (haute) · "wide" (large) · "big" (grande) · "normal"
 * ============================================================
 */

export interface GalleryItem {
  id: string
  category: CategoryId
  title: string
  art: ArtKind
  photo?: string
  /** true uniquement pour une vraie création d'Amidath (photo réelle). */
  real?: boolean
  span?: 'tall' | 'wide' | 'big' | 'normal'
  tint: string
}

export const GALLERY: GalleryItem[] = [
  { id: 'g1', category: 'custom', title: 'Étages & fleurs', art: 'custom', span: 'big', tint: '#F7DDE5' },
  { id: 'g2', category: 'bento', title: 'Bento cœur', art: 'bento', span: 'normal', tint: '#FFF0D9' },
  { id: 'g3', category: 'donut', title: 'Donut rose', art: 'donut', span: 'normal', tint: '#FDE4EC' },
  { id: 'g4', category: 'birthday', title: 'Fête & bougies', art: 'birthday', span: 'tall', tint: '#FBEBD5' },
  { id: 'g5', category: 'jar', title: 'Pot gourmand', art: 'jar', span: 'normal', tint: '#EAF4F1' },
  { id: 'g6', category: 'entremets', title: 'Glaçage miroir', art: 'entremets', span: 'wide', tint: '#F9D6E2' },
  { id: 'g7', category: 'croissant', title: 'Croissant doré', art: 'croissant', span: 'normal', tint: '#FFF1DB' },
  { id: 'g8', category: 'mignardises', title: 'Petites bouchées', art: 'mignardises', span: 'normal', tint: '#F6E2EA' },
  { id: 'g9', category: 'donut', title: 'Donut chocolat', art: 'donut-choc', span: 'normal', tint: '#F2E2D6' },
  { id: 'g10', category: 'bento', title: 'Bento cerises', art: 'bento', span: 'tall', tint: '#FBE3EA' },
]
