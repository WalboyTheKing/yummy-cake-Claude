import { Component, type ErrorInfo, type ReactNode } from 'react'
import { SITE } from '../data/site'
import { GENERIC_MESSAGE, waLink } from '../lib/whatsapp'

/** Filet de sécurité : en cas d'erreur, le visiteur peut toujours commander. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[YUMMY CAKE]', error, info.componentStack)
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main style={{ maxWidth: 520, margin: '4rem auto', padding: '1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Georgia, serif' }}>YUMMY CAKE</h1>
        <p>Oups, une petite erreur est survenue. Rechargez la page, ou contactez Amidath directement :</p>
        <p>
          <a href={waLink(GENERIC_MESSAGE)}>WhatsApp {SITE.phoneIntl}</a> · <a href={SITE.telHref}>{SITE.phoneDisplay}</a>
        </p>
        <button type="button" onClick={() => window.location.reload()} style={{ padding: '.7rem 1.4rem', borderRadius: 999, border: 0, background: '#B83A66', color: '#fff', fontWeight: 700 }}>
          Recharger la page
        </button>
      </main>
    )
  }
}
