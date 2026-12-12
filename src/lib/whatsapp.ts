import { SITE } from '../data/site'

export function waLink(message: string): string {
  return `${SITE.whatsappBase}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string): void {
  const url = waLink(message)
  const win = window.open(url, '_blank')
  if (win) {
    try { win.opener = null } catch { /* ignoré */ }
  } else {
    // Fenêtre bloquée : on bascule sur une navigation classique.
    window.location.href = url
  }
}

export const GENERIC_MESSAGE = `Bonjour ${SITE.owner}, je visite le site Yummy Cake et je souhaite passer commande.`

export function productMessage(name: string, price?: string): string {
  return [
    `Bonjour ${SITE.owner} 👋`,
    `Je souhaite commander : ${name}.`,
    price ? `Prix indiqué sur le site : ${price}.` : 'Pouvez-vous me donner le prix et les disponibilités ?',
    'Merci !',
  ].join('\n')
}

export interface CustomRequest {
  name: string
  type: string
  occasion: string
  people: string
  flavor: string
  colors: string[]
  date: string
  budget: string
  description: string
  hasImage: boolean
}

export function formatDateFr(iso: string): string {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function customMessage(r: CustomRequest): string {
  const lines = [
    `Bonjour ${SITE.owner} 👋`,
    `Je suis ${r.name} et je souhaite faire une demande de gâteau personnalisé via le site Yummy Cake.`,
    '',
    `🎂 Type de gâteau : ${r.type}`,
    `🎉 Occasion : ${r.occasion}`,
  ]
  if (r.people) lines.push(`👥 Nombre de personnes : ${r.people}`)
  if (r.flavor) lines.push(`🍓 Saveur souhaitée : ${r.flavor}`)
  if (r.colors.length) lines.push(`🎨 Couleurs : ${r.colors.join(', ')}`)
  if (r.date) lines.push(`📅 Date souhaitée : ${formatDateFr(r.date)}`)
  if (r.budget) lines.push(`💰 Budget (indicatif) : ${r.budget}`)
  if (r.description) lines.push('', `📝 Détails : ${r.description}`)
  if (r.hasImage) lines.push('', "📎 Je vous envoie une image d'inspiration juste après ce message.")
  lines.push('', 'Pouvez-vous me confirmer la disponibilité et le prix ? Merci !')
  return lines.join('\n')
}

export function contactMessage(name: string, phone: string, message: string): string {
  const lines = [`Bonjour ${SITE.owner} 👋`, `Je suis ${name}.`]
  if (phone) lines.push(`Mon numéro : ${phone}`)
  lines.push('', message)
  return lines.join('\n')
}

export const REVIEW_MESSAGE = `Bonjour ${SITE.owner}, je souhaite partager mon avis sur Yummy Cake :\n\n`
