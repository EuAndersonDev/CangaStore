import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { CrossedKnives } from '@/components/icons/CrossedKnives'
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton'
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero noise-bg">
      <div className="hero__vignette" aria-hidden="true" />
      <CrossedKnives className="hero__knives" />

      <div className="container hero__inner">
        <div className="hero__logo-wrap">
          <BrandLogo size="lg" showText={false} linkToHome={false} />
        </div>

        <div className="hero__content">
          <h1 className="hero__headline">
            <span className="hero__line hero__line--1">PRATAS</span>
            <span className="hero__line hero__line--2">FEITAS À</span>
            <span className="hero__line hero__line--3">MÃO</span>
          </h1>
          <p className="hero__subtitle">
            <em>Joias artesanais com identidade nordestina</em>
          </p>
          <div className="hero__actions">
            <Link to="/catalogo" className="btn-red">
              VER CATÁLOGO
            </Link>
            <WhatsAppButton
              href={buildGeneralWhatsAppLink()}
              label="FALAR NO WHATSAPP"
              variant="outline"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
