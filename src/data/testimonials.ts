/**
 * ============================================================
 *  TÉMOIGNAGES — uniquement de VRAIS avis de clients.
 *  Tant que la liste est vide, le site affiche une invitation
 *  élégante à partager son expérience.
 *
 *  Pour ajouter un avis (avec l'accord du client) :
 *    { id: "t1", name: "Prénom", text: "Son message…", rating: 5, date: "Décembre 2026" }
 *  `rating` (1 à 5) et `date` sont facultatifs.
 * ============================================================
 */
export interface Testimonial {
  id: string
  name: string
  text: string
  rating?: 1 | 2 | 3 | 4 | 5
  date?: string
}

export const TESTIMONIALS: Testimonial[] = []
