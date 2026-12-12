import type { ArtKind } from '../components/art/Cakes'

export type CategoryId = 'cakes' | 'viennoiseries' | 'snacks' | 'drinks'

export interface Category {
  id: CategoryId
  label: string
  art: ArtKind
}

export const CATEGORIES: Category[] = [
  { id: 'cakes', label: 'Gâteaux & Douceurs', art: 'custom' },
  { id: 'viennoiseries', label: 'Viennoiseries & Crêpes', art: 'croissant' },
  { id: 'snacks', label: 'Snacks & Salés', art: 'mignardises' },
  { id: 'drinks', label: 'Yaourts & Jus', art: 'jar' },
]

export interface ProductOption {
  name: string
  price: string
}

export interface Product {
  id: string
  category: CategoryId
  name: string
  description: string
  /** Prix synthétique affiché sur la carte. */
  price?: string
  /** Détail des variantes / tarifs issus de l'affiche officielle. */
  options?: ProductOption[]
  photo?: string
  /** Point focal CSS pour cadrer au mieux le sujet réel. */
  focus?: string
  art: ArtKind
}

export const PRODUCTS: Product[] = [
  {
    id: 'custom-1',
    category: 'cakes',
    name: 'Gâteau personnalisé',
    description:
      "Imaginé autour de votre thème, de vos couleurs et de votre message. Dites-nous votre envie, Amidath lui donne vie pour vos anniversaires et célébrations.",
    price: 'Sur demande',
    options: [
      { name: 'Gâteau sur mesure (thème & étages)', price: 'Sur devis' },
      { name: 'Mini gâteau décoré', price: '3 000F / 4 000F' },
      { name: 'Bento Cake à message', price: '2 000F / 2 500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.37_1acf5672.jpeg',
    focus: '50% 64%',
    art: 'custom',
  },
  {
    id: 'bento-1',
    category: 'cakes',
    name: 'Bento Cake',
    description:
      'Le petit gâteau tendance à offrir dans son écrin : crème onctueuse, message personnalisé et décorations papillons ou perles.',
    price: '2 000F / 2 500F',
    options: [
      { name: 'Bento Cake classique', price: '2 000F' },
      { name: 'Bento Cake décoré / thème spécial', price: '2 500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.36_1cafb47c.jpeg',
    focus: '50% 68%',
    art: 'bento',
  },
  {
    id: 'mini-cake-1',
    category: 'cakes',
    name: 'Mini gâteau',
    description:
      'Le juste équilibre entre bento et grand gâteau d’anniversaire : généreux, élégant et décoré avec soin pour vos instants précieux.',
    price: '3 000F / 4 000F',
    options: [
      { name: 'Mini gâteau format standard', price: '3 000F' },
      { name: 'Mini gâteau grand décor', price: '4 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.34_34524a28.jpeg',
    focus: '50% 62%',
    art: 'birthday',
  },
  {
    id: 'jar-1',
    category: 'cakes',
    name: 'Gâteau en pot',
    description:
      'Couches de génoise moelleuse, crème fondante et éclats gourmands (Lotus Biscoff, Oreo, chocolat ou menthe), prêts à savourer.',
    price: '1 000F – 2 000F',
    options: [
      { name: 'Petit pot découverte', price: '1 000F / 1 200F' },
      { name: 'Pot gourmand (Oreo, menthe…)', price: '1 500F / 1 700F' },
      { name: 'Grand pot signature Lotus Biscoff', price: '2 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.47__2__d1758a10.jpeg',
    focus: '50% 48%',
    art: 'jar',
  },
  {
    id: 'cake-1',
    category: 'cakes',
    name: 'Cake artisanal',
    description:
      'Marbré vanille-cacao ultra moelleux ou tout chocolat intense, préparé chaque jour avec des ingrédients de qualité.',
    price: '100F – 5 000F',
    options: [
      { name: 'Part individuelle', price: '100F' },
      { name: 'Petite barquette', price: '1 500F' },
      { name: 'Cake moyen', price: '3 000F' },
      { name: 'Grand cake familial', price: '5 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.39__1__eba9c2f6.jpeg',
    focus: '50% 50%',
    art: 'entremets',
  },
  {
    id: 'croissant-1',
    category: 'viennoiseries',
    name: 'Croissants & Madeleines',
    description:
      'Feuilletage doré au beurre ou généreusement strié au chocolat, accompagnés de nos madeleines moelleuses sorties du four.',
    price: '5 à 1 000F',
    options: [
      { name: 'Croissants au beurre (lot de 5)', price: '1 000F' },
      { name: 'Croissants au chocolat (lot de 5)', price: '1 000F' },
      { name: 'Madeleines maison (lot de 10)', price: '1 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.40__2__6155ecad.jpeg',
    focus: '50% 55%',
    art: 'croissant',
  },
  {
    id: 'raisin-1',
    category: 'viennoiseries',
    name: 'Pain au raisin & Viennois',
    description:
      'Escargots feuilletés garnis de crème pâtissière et raisins secs, ou pains viennois dorés et fondants pour vos pauses gourmandes.',
    price: '200F – 500F',
    options: [
      { name: 'Pain au raisin', price: '300F' },
      { name: 'Pain viennois (selon format)', price: '200F / 300F / 500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.44_29a2c7b2.jpeg',
    focus: '50% 55%',
    art: 'croissant',
  },
  {
    id: 'crepes-1',
    category: 'viennoiseries',
    name: 'Crêpes & Donuts',
    description:
      'Crêpes fines dorées à point (nature, chocolat ou farcies salées) et donuts moelleux glacés chocolat ou lait.',
    price: '5 à 1 000F · 4 à 2 000F',
    options: [
      { name: 'Crêpes nature (lot de 6)', price: '1 000F' },
      { name: 'Crêpes au chocolat (lot de 5)', price: '1 000F' },
      { name: 'Crêpes farcies viande hachée & fromage', price: '500F / 700F' },
      { name: 'Donuts chocolat ou Milk (lot de 4)', price: '2 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.42__1__207e9f4b.jpeg',
    focus: '50% 58%',
    art: 'donut',
  },
  {
    id: 'panini-1',
    category: 'snacks',
    name: 'Paninis, Burgers & Hot dogs',
    description:
      'Pains briochés au sésame faits maison, paninis toastés au fromage fondant et hot dogs généreusement garnis.',
    price: '500F – 1 500F',
    options: [
      { name: 'Hot dog', price: "500F l'unité" },
      { name: 'Mini burger', price: '700F' },
      { name: 'Panini (petit / moyen / grand)', price: '700F / 1 000F / 1 500F' },
      { name: 'Bombe farcie', price: '1 000F / 1 500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.45__1__ea45c072.jpeg',
    focus: '50% 55%',
    art: 'mignardises',
  },
  {
    id: 'pizza-1',
    category: 'snacks',
    name: 'Mini pizzas, Friands & Gratin',
    description:
      'Mini pizzas dorées au fromage, rollers de saucisse feuilletés, friands à la viande hachée et gratin de pomme de terre maison.',
    price: '5 à 1 000F · Gratin 2 500F',
    options: [
      { name: 'Mini pizzas (lot de 5)', price: '1 000F' },
      { name: 'Roller de saucisse (lot de 5)', price: '1 000F' },
      { name: 'Friands à la viande hachée (lot de 5)', price: '1 000F' },
      { name: 'Gratin de pomme de terre', price: '2 500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.36.42__2__237e60f9.jpeg',
    focus: '50% 52%',
    art: 'mignardises',
  },
  {
    id: 'yaourt-1',
    category: 'drinks',
    name: 'Yaourts maison',
    description:
      'Onctueux yaourts artisanaux préparés chaque jour : version nature veloutée ou gourmande marbrée au chocolat.',
    price: '250F – 1 000F',
    options: [
      { name: 'Yaourt nature', price: '250F / 500F / 700F / 800F / 1 000F' },
      { name: 'Yaourt chocolat', price: '350F / 600F / 1 000F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.39.50_f6ac447a.jpeg',
    focus: '50% 62%',
    art: 'jar',
  },
  {
    id: 'drinks-1',
    category: 'drinks',
    name: 'Jus frais & Menthe au lait',
    description:
      'Jus naturels de bissap et d’ananas bien frais en gourde ou bouteille, ainsi que notre douceur rafraîchissante menthe au lait.',
    price: '300F / 500F',
    options: [
      { name: 'Menthe au lait', price: '300F' },
      { name: 'Jus de bissap', price: '300F / 500F' },
      { name: "Jus d'ananas", price: '500F' },
    ],
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_19.39.55_96cd629f.jpeg',
    focus: '50% 56%',
    art: 'jar',
  },
]

export interface MenuSection {
  id: string
  title: string
  items: { name: string; price: string }[]
}

/** Carte complète officielle issue de l'affiche Yummy Cake. */
export const FULL_MENU: MenuSection[] = [
  {
    id: 'gateaux',
    title: 'Gâteaux & Douceurs',
    items: [
      { name: 'Cake', price: '100F / 1 500F / 3 000F / 5 000F' },
      { name: 'Bento', price: '2 000F / 2 500F' },
      { name: 'Mini gâteau', price: '3 000F / 4 000F' },
      { name: 'Gâteau en pot', price: '1 000F / 1 200F / 1 500F / 1 700F / 2 000F' },
    ],
  },
  {
    id: 'viennoiseries',
    title: 'Viennoiseries & Snacks',
    items: [
      { name: 'Panini', price: '700F / 1 000F / 1 500F' },
      { name: 'Mini burger', price: '700F' },
      { name: 'Croissants au beurre', price: '5 à 1 000F' },
      { name: 'Croissants au chocolat', price: '5 à 1 000F' },
      { name: 'Roller de saucisse', price: '5 à 1 000F' },
      { name: 'Pain au raisin', price: '300F' },
      { name: 'Friands à la viande hachée', price: '5 à 1 000F' },
      { name: 'Donuts (chocolat ou Milk)', price: '4 à 2 000F' },
      { name: 'Crêpes nature', price: '6 à 1 000F' },
      { name: 'Crêpes au chocolat', price: '5 à 1 000F' },
      { name: 'Crêpes farcies viande hachée & fromage', price: '500F / 700F' },
      { name: 'Hot dog', price: "500F l'unité" },
    ],
  },
  {
    id: 'autres',
    title: 'Autres Délices',
    items: [
      { name: 'Gratin de pomme de terre', price: '2 500F' },
      { name: 'Mini pizza', price: '5 à 1 000F' },
      { name: 'Madeleine', price: '10 à 1 000F' },
      { name: 'Pain viennois', price: '200F / 300F / 500F' },
      { name: 'Bombe farcie', price: '1 000F / 1 500F' },
    ],
  },
  {
    id: 'yaourts',
    title: 'Yaourts',
    items: [
      { name: 'Yaourt nature', price: '250F / 500F / 700F / 800F / 1 000F' },
      { name: 'Yaourt chocolat', price: '350F / 600F / 1 000F' },
    ],
  },
  {
    id: 'accompagnements',
    title: 'Accompagnements',
    items: [
      { name: 'Menthe au lait', price: '300F' },
      { name: 'Jus de bissap', price: '300F / 500F' },
      { name: "Jus d'ananas", price: '500F' },
    ],
  },
]
