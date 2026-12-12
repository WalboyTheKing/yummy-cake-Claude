const WORDS = [
  'Gâteaux personnalisés',
  'Bento Cakes',
  'Mini gâteaux',
  'Gâteaux en pot',
  'Croissants & Madeleines',
  'Paninis & Mini burgers',
  'Mini pizzas & Gratin',
  'Yaourts maison',
  'Bissap & Jus d’ananas',
]

export function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden="true">
      {WORDS.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-xl font-semibold italic text-vanille md:px-8 md:text-2xl">{w}</span>
          <span className="text-dore">✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee relative overflow-hidden bg-framboise-deep py-3.5 md:py-4" role="presentation">
      <p className="sr-only">Nos spécialités : {WORDS.join(', ')}.</p>
      <div className="marquee-track flex">
        {row}
        {row}
      </div>
    </div>
  )
}
