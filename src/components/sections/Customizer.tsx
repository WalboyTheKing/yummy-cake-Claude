import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CustomCake } from '../art/Cakes'
import { Sparkle, Heart } from '../art/parts'
import { Scallop } from '../ui/Scallop'
import { SectionTitle } from '../ui/SectionTitle'
import { Btn } from '../ui/Btn'
import { IconCheck, IconClose, IconUpload, IconWhatsApp } from '../ui/icons'
import { useSite } from '../../lib/site'
import { customMessage, openWhatsApp, waLink } from '../../lib/whatsapp'

const TYPES = ['Gâteau personnalisé', 'Bento Cake', 'Mini gâteau', "Gâteau d'anniversaire", 'Gâteau en pot', 'Cake artisanal', 'Coffret gourmand', 'Autre']
const OCCASIONS = ['Anniversaire', 'Mariage', 'Baptême', 'Célébration', 'Autre']
const SWATCHES = [
  { name: 'Rose poudré', hex: '#F7DDE5' },
  { name: 'Rose framboise', hex: '#D95783' },
  { name: 'Blanc', hex: '#FFFFFF' },
  { name: 'Vanille', hex: '#FFF1DB' },
  { name: 'Chocolat', hex: '#59372F' },
  { name: 'Doré', hex: '#D7AD70' },
  { name: 'Rouge', hex: '#C21F3A' },
  { name: 'Bleu ciel', hex: '#9CCBEA' },
  { name: 'Vert menthe', hex: '#BFE3D0' },
  { name: 'Lavande', hex: '#CDBDE8' },
  { name: 'Jaune', hex: '#F6D86B' },
  { name: 'Orange', hex: '#F2A65A' },
]
const MAX_IMG = 8 * 1024 * 1024

type Errors = Partial<Record<'name' | 'type' | 'occasion' | 'image', string>>

function Field({ label, htmlFor, hint, error, children, optional }: { label: string; htmlFor: string; hint?: string; error?: string; children: ReactNode; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-bold">
        <span>{label}</span>
        {optional && <span className="text-xs font-medium text-chocolat/50">facultatif</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-chocolat/55">{hint}</p>}
      {error && <p id={`${htmlFor}-err`} className="mt-1 text-sm font-semibold text-[#B3261E]">{error}</p>}
    </div>
  )
}

export function Customizer() {
  const uid = useId()
  const { prefillType, prefill } = useSite()
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [occasion, setOccasion] = useState('')
  const [people, setPeople] = useState('')
  const [flavor, setFlavor] = useState('')
  const [colors, setColors] = useState<string[]>([])
  const [date, setDate] = useState('')
  const [budget, setBudget] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState<{ file: File; url: string } | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Type pré-rempli depuis une fiche produit
  useEffect(() => {
    if (!prefillType) return
    setType(TYPES.includes(prefillType) ? prefillType : 'Autre')
    prefill(null)
  }, [prefillType, prefill])

  // Libère l'aperçu d'image
  useEffect(() => () => { if (image) URL.revokeObjectURL(image.url) }, [image])

  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const toggleColor = (n: string) =>
    setColors((c) => (c.includes(n) ? c.filter((x) => x !== n) : c.length >= 4 ? c : [...c, n]))
  const hexOf = (n: string) => SWATCHES.find((s) => s.name === n)?.hex
  const main = hexOf(colors[0]) ?? '#F7DDE5'
  const accent = hexOf(colors[1]) ?? '#D95783'
  const frosting = hexOf(colors[2]) ?? '#59372F'

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/')) return setErrors((x) => ({ ...x, image: 'Ce fichier n’est pas une image.' }))
    if (f.size > MAX_IMG) return setErrors((x) => ({ ...x, image: 'Image trop lourde (8 Mo maximum).' }))
    setErrors((x) => ({ ...x, image: undefined }))
    setImage({ file: f, url: URL.createObjectURL(f) })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Errors = {}
    if (!name.trim()) errs.name = 'Indiquez votre prénom.'
    if (!type) errs.type = 'Choisissez un type de gâteau.'
    if (!occasion) errs.occasion = 'Choisissez une occasion.'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${uid}-${first}`)?.focus()
      return
    }
    const msg = customMessage({
      name: name.trim(), type, occasion, people: people.trim(), flavor: flavor.trim(), colors, date,
      budget: budget.trim() ? `${budget.trim()} FCFA` : '', description: description.trim(), hasImage: !!image,
    })
    setSent(msg)
    openWhatsApp(msg)
  }

  const ic = (k: keyof Errors) => ({ 'aria-invalid': errors[k] ? (true as const) : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined })

  return (
    <section id="personnalisation" aria-labelledby="titre-perso" className="relative overflow-hidden bg-poudre px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <Scallop color="#B8386A" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(217,87,131,.2), transparent 65%)' }} />
      <div className="mx-auto max-w-7xl">
        <SectionTitle id="titre-perso" eyebrow="Votre idée, notre savoir-faire" title="Personnalise ton gâteau">
          Décrivez votre envie : le résumé part directement vers Amidath sur WhatsApp. Elle vous confirmera le prix et la disponibilité.
        </SectionTitle>

        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <motion.form
            ref={formRef}
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 rounded-[2rem] bg-vanille p-5 shadow-[0_30px_60px_-34px_rgba(89,55,47,.6)] ring-1 ring-chocolat/5 md:p-9"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Votre prénom" htmlFor={`${uid}-name`} error={errors.name}>
                <input id={`${uid}-name`} className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Ex. Fatou" {...ic('name')} />
              </Field>
              <Field label="Type de gâteau" htmlFor={`${uid}-type`} error={errors.type}>
                <select id={`${uid}-type`} className="field" value={type} onChange={(e) => setType(e.target.value)} {...ic('type')}>
                  <option value="">Choisir…</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Occasion" htmlFor={`${uid}-occasion`} error={errors.occasion}>
                <select id={`${uid}-occasion`} className="field" value={occasion} onChange={(e) => setOccasion(e.target.value)} {...ic('occasion')}>
                  <option value="">Choisir…</option>
                  {OCCASIONS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Nombre de personnes" htmlFor={`${uid}-people`} optional>
                <input id={`${uid}-people`} className="field" type="number" min={1} inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="Ex. 12" />
              </Field>
              <Field label="Saveur souhaitée" htmlFor={`${uid}-flavor`} optional>
                <input id={`${uid}-flavor`} className="field" value={flavor} onChange={(e) => setFlavor(e.target.value)} placeholder="Ex. vanille, chocolat, fraise…" />
              </Field>
              <Field label="Date souhaitée" htmlFor={`${uid}-date`} optional hint="Prévoyez un peu d'avance pour les gâteaux sur mesure.">
                <input id={`${uid}-date`} className="field" type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} />
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2 flex w-full items-baseline justify-between text-sm font-bold">
                <span>Couleurs souhaitées</span>
                <span className="text-xs font-medium text-chocolat/50">jusqu'à 4 · l'aperçu change en direct</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {SWATCHES.map((s) => {
                  const on = colors.includes(s.name)
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => toggleColor(s.name)}
                      aria-pressed={on}
                      aria-label={s.name}
                      title={s.name}
                      className={`relative grid h-11 w-11 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-vanille transition-transform hover:scale-110 ${on ? 'ring-framboise-deep' : 'ring-chocolat/10'}`}
                      style={{ background: s.hex }}
                    >
                      {on && <IconCheck width={18} height={18} className={s.hex === '#59372F' || s.hex === '#C21F3A' ? 'text-white' : 'text-chocolat'} />}
                    </button>
                  )
                })}
              </div>
              {colors.length > 0 && <p className="mt-2 text-sm text-chocolat/70">Choix : {colors.join(', ')}</p>}
            </fieldset>

            <Field label="Description personnalisée" htmlFor={`${uid}-desc`} optional>
              <textarea id={`${uid}-desc`} className="field min-h-32 resize-y" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Thème, message à écrire, décorations, allergies à signaler…" />
            </Field>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Budget" htmlFor={`${uid}-budget`} optional hint="Indicatif, pour aider Amidath à vous proposer la bonne création.">
                <div className="relative">
                  <input id={`${uid}-budget`} className="field pr-16" inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/[^\d\s.,]/g, ''))} placeholder="Ex. 25000" />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-chocolat/50">FCFA</span>
                </div>
              </Field>
              <Field label="Image d'inspiration" htmlFor={`${uid}-image`} optional error={errors.image}>
                {image ? (
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-chocolat/10 bg-white p-2">
                    <img src={image.url} alt="Aperçu de votre image d'inspiration" className="h-14 w-14 rounded-xl object-cover" />
                    <p className="min-w-0 flex-1 truncate text-sm font-semibold">{image.file.name}</p>
                    <button type="button" onClick={() => setImage(null)} aria-label="Retirer l'image" className="grid h-9 w-9 place-items-center rounded-full bg-poudre text-chocolat hover:bg-framboise-deep hover:text-white">
                      <IconClose width={16} height={16} />
                    </button>
                  </div>
                ) : (
                  <label htmlFor={`${uid}-image`} className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-chocolat/25 bg-white px-4 py-3.5 text-sm font-bold transition hover:border-framboise-deep hover:text-framboise-deep">
                    <IconUpload width={18} height={18} /> Joindre une image
                  </label>
                )}
                <input id={`${uid}-image`} type="file" accept="image/*" onChange={onFile} className="sr-only" />
              </Field>
            </div>
            {image && (
              <p className="rounded-xl bg-poudre/70 p-3 text-sm text-chocolat/80">
                📎 WhatsApp ne permet pas d'envoyer une image automatiquement : une fois la conversation ouverte, joignez simplement cette image à votre message.
              </p>
            )}

            <div className="flex flex-col items-start gap-3 pt-1">
              <Btn type="submit" size="lg" variant="whatsapp" icon={<IconWhatsApp width={19} height={19} />} className="w-full sm:w-auto">
                Envoyer ma demande
              </Btn>
              <p className="text-xs leading-relaxed text-chocolat/60">
                Votre demande s'ouvre dans WhatsApp, prête à être envoyée à Amidath. Le prix et la disponibilité vous seront confirmés par elle.
              </p>
            </div>

            <AnimatePresence>
              {sent && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-[#128C4A]/30">
                    <p className="font-bold text-[#0E7A40]">✅ Votre message est prêt dans WhatsApp.</p>
                    <p className="mt-1 text-sm text-chocolat/75">
                      Si WhatsApp ne s'est pas ouvert, <a className="font-bold text-framboise-deep underline" href={waLink(sent)} target="_blank" rel="noopener noreferrer">cliquez ici pour l'ouvrir</a>.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Aperçu vivant */}
          <motion.aside
            aria-label="Aperçu de votre gâteau"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] bg-white p-6 text-center shadow-[0_30px_60px_-34px_rgba(89,55,47,.6)] ring-1 ring-chocolat/5 lg:sticky lg:top-28"
          >
            <p className="font-script text-2xl text-framboise-deep">Aperçu d'inspiration</p>
            <div className="relative mx-auto mt-2 aspect-square w-full max-w-[340px]" aria-hidden="true">
              <div className="absolute inset-[6%] rounded-full" style={{ background: `radial-gradient(circle, ${main}, transparent 70%)`, opacity: 0.6 }} />
              <CustomCake className="relative h-full w-full float-a drop-shadow-[0_20px_20px_rgba(89,55,47,.25)]" main={main} accent={accent} frosting={frosting} />
              <Sparkle className="twinkle absolute left-[2%] top-[10%] h-6 w-6" />
              <Heart className="float-c absolute bottom-[14%] right-[2%] h-8 w-8" />
            </div>
            <dl className="mt-3 space-y-1 text-left text-sm">
              {[
                ['Type', type],
                ['Occasion', occasion],
                ['Personnes', people],
                ['Date', date],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-chocolat/10 py-1.5">
                  <dt className="font-bold text-chocolat/60">{k}</dt>
                  <dd className="text-right font-semibold">{v || '—'}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-chocolat/55">
              Cette illustration donne une idée des couleurs choisies. Le gâteau final est réalisé par Amidath selon votre demande.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
