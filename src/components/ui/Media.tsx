import { useState } from 'react'
import { Art, type ArtKind } from '../art/Cakes'

/**
 * Affiche la vraie photo si elle est renseignée (et chargeable) avec point focal
 * personnalisé, sinon l'illustration d'ambiance correspondante.
 */
export function Media({
  photo,
  art,
  alt,
  focus = '50% 50%',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  eager = false,
}: {
  photo?: string
  art: ArtKind
  alt: string
  focus?: string
  className?: string
  imgClassName?: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition: focus }}
        className={imgClassName}
      />
    )
  }
  return (
    <div role="img" aria-label={alt} className={className}>
      <Art kind={art} className="h-full w-full" />
    </div>
  )
}
