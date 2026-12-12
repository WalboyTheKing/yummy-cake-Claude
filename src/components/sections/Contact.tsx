import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '../../data/site'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Btn } from '../ui/Btn'
import { IconPhone, IconPin, IconSend, IconUser, IconWhatsApp } from '../ui/icons'
import { Heart, C } from '../art/parts'
import { contactMessage, GENERIC_MESSAGE, openWhatsApp, waLink } from '../../lib/whatsapp'

function MapCard() {
  return (
    <a
      href={SITE.mapsHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ouvrir Banikanni, Parakou dans Google Maps (nouvel onglet)"
      className="group relative block overflow-hidden rounded-[1.5rem] ring-1 ring-vanille/15"
    >
      <svg viewBox="0 0 400 220" className="block h-44 w-full md:h-52" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="220" fill="#F3E6D3" />
        <path d="M-10 160 C80 130 140 190 230 150 S360 110 420 140" stroke="#fff" strokeWidth="16" fill="none" />
        <path d="M60 -10 C90 60 70 120 120 230" stroke="#fff" strokeWidth="12" fill="none" />
        <path d="M250 -10 C240 50 300 90 280 230" stroke="#fff" strokeWidth="12" fill="none" />
        <path d="M-10 60 C100 80 180 30 420 70" stroke="#FBEFD9" strokeWidth="8" fill="none" />
        <rect x="150" y="70" width="60" height="40" rx="8" fill="#CFE5C6" />
        <rect x="300" y="150" width="70" height="50" rx="8" fill="#CFE5C6" />
        <rect x="20" y="170" width="50" height="40" rx="8" fill="#D9E8F2" />
        <circle cx="200" cy="112" r="38" fill={C.framboise} opacity=".18" className="origin-center" />
        <circle cx="200" cy="112" r="20" fill={C.framboise} opacity=".25" />
      </svg>
      <span className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 group-hover:-translate-y-[70%]">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-framboise-deep text-white shadow-lg ring-4 ring-white/70"><IconPin width={22} height={22} /></span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-chocolat/85 to-transparent px-4 pb-3 pt-10 text-vanille">
        <span className="font-bold">Banikanni, Parakou</span>
        <span className="rounded-full bg-vanille px-3 py-1 text-xs font-bold text-chocolat group-hover:bg-dore">Ouvrir dans Maps</span>
      </span>
    </a>
  )
}

function Info({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4 rounded-2xl bg-vanille/[.07] p-4 ring-1 ring-vanille/10">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-dore text-chocolat-deep">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-dore">{label}</p>
        <div className="mt-0.5 break-words font-semibold text-vanille">{children}</div>
      </div>
    </li>
  )
}

export function Contact() {
  const uid = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})
  const [sent, setSent] = useState<string | null>(null)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (!name.trim()) errs.name = 'Indiquez votre prénom.'
    if (message.trim().length < 3) errs.message = 'Écrivez votre message.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${errs.name ? 'name' : 'message'}`)?.focus()
      return
    }
    const msg = contactMessage(name.trim(), phone.trim(), message.trim())
    setSent(msg)
    openWhatsApp(msg)
  }

  return (
    <section id="contact" aria-labelledby="titre-contact" className="on-dark relative overflow-hidden bg-chocolat px-5 pb-10 pt-24 text-vanille md:px-8 md:pt-32">
      <Scallop color="#FBEFF3" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(215,173,112,.22), transparent 65%)' }} />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-contact" light eyebrow="Parlons de votre gâteau" title="Contact & commande">
          Une envie, une date, une idée ? Écrivez à Amidath : la conversation WhatsApp est le moyen le plus rapide de commander.
        </SectionTitle>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {/* Message de bienvenue */}
            <div className="relative rounded-[1.5rem] rounded-tl-md bg-vanille p-5 text-chocolat shadow-xl md:p-6">
              <Heart className="float-c absolute -right-3 -top-4 h-10 w-10" />
              <p className="font-display text-lg font-semibold leading-relaxed md:text-xl">
                Bonjour et bienvenue chez Yummy Cake ! 🎂 Dites-nous ce qui ferait plaisir à vos papilles : nous serons ravis de créer la douceur de votre prochain moment précieux.
              </p>
              <p className="mt-2 font-script text-2xl text-framboise-deep">— Amidath</p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              <Info icon={<IconUser width={20} height={20} />} label="Responsable">{SITE.owner}</Info>
              <Info icon={<IconPin width={20} height={20} />} label="Localisation">{SITE.locationLabel}</Info>
              <Info icon={<IconPhone width={20} height={20} />} label="Téléphone">
                <a className="underline-offset-4 hover:underline" href={SITE.telHref}>{SITE.phoneDisplay}</a>
              </Info>
              <Info icon={<IconWhatsApp width={20} height={20} />} label="WhatsApp">
                <a className="underline-offset-4 hover:underline" href={waLink(GENERIC_MESSAGE)} target="_blank" rel="noopener noreferrer">{SITE.phoneIntl}</a>
              </Info>
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Btn variant="whatsapp" size="lg" href={waLink(GENERIC_MESSAGE)} external icon={<IconWhatsApp width={19} height={19} />} className="flex-1">
                Commander sur WhatsApp
              </Btn>
              <Btn variant="light" size="lg" href={SITE.telHref} icon={<IconPhone width={18} height={18} />} className="flex-1">
                Appeler
              </Btn>
            </div>

            <MapCard />
            <p className="text-sm leading-relaxed text-vanille/70">
              {SITE.qualityBadge} — Retrait à {SITE.district} ({SITE.landmark}) ou livraison selon votre commande.
            </p>
          </motion.div>

          <motion.form
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 self-start rounded-[2rem] bg-vanille p-6 text-chocolat shadow-2xl md:p-9"
          >
            <h3 className="font-display text-2xl font-bold md:text-3xl">Écrivez-nous</h3>
            <div>
              <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-bold">Votre prénom</label>
              <input id={`${uid}-name`} className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
              {errors.name && <p id={`${uid}-name-err`} className="mt-1 text-sm font-semibold text-[#B3261E]">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor={`${uid}-phone`} className="mb-1.5 flex justify-between text-sm font-bold">Votre téléphone <span className="text-xs font-medium text-chocolat/50">facultatif</span></label>
              <input id={`${uid}-phone`} className="field" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label htmlFor={`${uid}-message`} className="mb-1.5 block text-sm font-bold">Votre message</label>
              <textarea id={`${uid}-message`} className="field min-h-36 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Dites-nous ce qui vous ferait plaisir…" aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? `${uid}-message-err` : undefined} />
              {errors.message && <p id={`${uid}-message-err`} className="mt-1 text-sm font-semibold text-[#B3261E]">{errors.message}</p>}
            </div>
            <Btn type="submit" size="lg" icon={<IconSend width={18} height={18} />} className="w-full sm:w-auto">
              Envoyer via WhatsApp
            </Btn>
            <p className="text-xs text-chocolat/60">Votre message s'ouvre dans WhatsApp, prêt à être envoyé à Amidath.</p>
            {sent && (
              <p role="status" className="rounded-xl bg-white p-3 text-sm ring-1 ring-[#128C4A]/30">
                ✅ Message prêt dans WhatsApp. Rien ne s'est ouvert ? <a className="font-bold text-framboise-deep underline" href={waLink(sent)} target="_blank" rel="noopener noreferrer">Cliquez ici</a>.
              </p>
            )}
          </motion.form>
        </div>

        <footer className="mt-20 border-t border-vanille/15 pt-8 text-center">
          <p className="font-display text-2xl font-bold tracking-[0.14em]">YUMMY CAKE</p>
          <p className="mt-1 font-script text-2xl text-dore">La douceur qui fait voyager vos papilles ! ❤️</p>
          <p className="mt-3 text-sm text-vanille/70">{SITE.locationLabel} · {SITE.country}</p>
          <p className="mt-1 text-xs text-vanille/45">© {new Date().getFullYear()} YUMMY CAKE — Fait maison, rien que pour vous.</p>
        </footer>
      </div>
    </section>
  )
}
