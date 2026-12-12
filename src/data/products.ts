import type { ArtKind } from '../components/art/Cakes'

/**
 * ============================================================
 *  CATALOGUE — FACILE À MODIFIER
 *
 *  Pour ajouter une création : copiez un bloc dans PRODUCTS,
 *  changez id / name / description, et (optionnel) :
 *    - price  : ex. "5 000 FCFA"   (sinon « Prix sur demande »)
 *    - photo  : ex. "/photos/bento-rose.webp"
 *               (placez le fichier dans le dossier public/photos)
 *
 *  Tant qu'aucune photo n'est renseignée, une illustration
 *  d'ambiance est affichée à la place.
 * ============================================================
 */

export type CategoryId =
  | 'custom'
  | 'bento'
  | 'jar'
  | 'birthday'
  | 'entremets'
  | 'mignardises'
  | 'croissant'
  | 'donut'

export interface Category {
  id: CategoryId
  label: string
  art: ArtKind
}

export const CATEGORIES: Category[] = [
  { id: 'custom', label: 'Gâteaux personnalisés', art: 'custom' },
  { id: 'bento', label: 'Bento Cakes', art: 'bento' },
  { id: 'jar', label: 'Gâteaux en pot', art: 'jar' },
  { id: 'birthday', label: "Gâteaux d'anniversaire", art: 'birthday' },
  { id: 'entremets', label: 'Entremets', art: 'entremets' },
  { id: 'mignardises', label: 'Mignardises', art: 'mignardises' },
  { id: 'croissant', label: 'Croissants', art: 'croissant' },
  { id: 'donut', label: 'Donuts', art: 'donut' },
]

export interface Product {
  id: string
  category: CategoryId
  name: string
  description: string
  /** Prix affiché tel quel. Laisser vide pour « Prix sur demande ». */
  price?: string
  /** Chemin d'une vraie photo, ex. "/photos/mon-gateau.webp" */
  photo?: string
  art: ArtKind
}

export const PRODUCTS: Product[] = [
  {
    id: 'custom-1',
    category: 'custom',
    name: 'Gâteau personnalisé',
    description:
      "Un gâteau imaginé autour de votre thème, de vos couleurs et de votre occasion. Dites-nous votre idée, Amidath lui donne vie.",
    art: 'custom',
  },
  {
    id: 'bento-1',
    category: 'bento',
    name: 'Bento Cake',
    description:
      'Le petit gâteau tendance, parfait à offrir : une jolie création à message, présentée dans sa boîte.',
    art: 'bento',
  },
  {
    id: 'jar-1',
    category: 'jar',
    name: 'Gâteau en pot',
    description:
      'Des couches gourmandes dans un pot individuel, pratique à emporter et à partager.',
    art: 'jar',
  },
  {
    id: 'birthday-1',
    category: 'birthday',
    name: "Gâteau d'anniversaire",
    description:
      'Pour que chaque anniversaire soit une vraie fête : bougies, couleurs et décorations à votre goût.',
    art: 'birthday',
  },
  {
    id: 'entremets-1',
    category: 'entremets',
    name: 'Entremets',
    description:
      "Une pâtisserie raffinée, aux textures superposées et au fini soigné, pour les grandes occasions.",
    art: 'entremets',
  },
  {
    id: 'mignardises-1',
    category: 'mignardises',
    name: 'Mignardises',
    description:
      'De petites bouchées délicates à déguster en plusieurs, idéales pour vos réceptions.',
    art: 'mignardises',
  },
  {
    id: 'croissant-1',
    category: 'croissant',
    name: 'Croissants & viennoiseries',
    description:
      'Des viennoiseries dorées pour accompagner vos petits-déjeuners et vos moments de partage.',
    art: 'croissant',
  },
  {
    id: 'donut-1',
    category: 'donut',
    name: 'Donuts',
    description:
      'Moelleux et colorés, les donuts ajoutent une touche de joie à chaque occasion.',
    art: 'donut',
  },
]
