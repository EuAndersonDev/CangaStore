import { useMetalParallax } from '@/hooks/useMetalParallax'
import './Hero.css'

export function Hero() {
  const metalTextureRef = useMetalParallax()

  return (
    <section className="hero-legado" aria-label="Nosso legado">
      <div ref={metalTextureRef} className="hero-legado__metal" aria-hidden="true" />
      <div className="hero-legado__leather" aria-hidden="true" />

      <div className="container hero-legado__grid">
        <div className="hero-legado__text">
          <span className="hero-legado__eyebrow">Nosso Legado</span>

          <h1 className="hero-legado__title">
            RESISTÊNCIA
            <br />
            EM PRATA 925
          </h1>

          <div className="hero-legado__copy">
            <p>
              Nascida no coração do Nordeste, a{' '}
              <strong>Canga Store</strong> não é apenas uma joalheria. É um
              manifesto esculpido em metal. Inspiramo-nos na bravura indomável do
              cangaço, na poética do sertão e na força da terra para criar peças
              que carregam alma e história.
            </p>
            <p>
              Cada anel, corrente e pingente é forjado manualmente por artesãos
              que dominam o segredo da prata. Não trabalhamos com moldes
              industriais; trabalhamos com o tempo, com o martelo e com a chama.
              Nossas peças são cicatrizes de luxo, destinadas àqueles que não se
              curvam.
            </p>
          </div>

          <div className="hero-legado__badge">
            <span className="hero-legado__badge-line" aria-hidden="true" />
            <span className="hero-legado__badge-text">
              Autenticidade Certificada
            </span>
          </div>
        </div>

        <div className="hero-legado__visual">
          <div className="hero-legado__frame">
            <div className="hero-legado__frame-corner" aria-hidden="true" />
            <div className="hero-legado__logo-box vignette">
              <img
                src="/images/logo.png"
                alt="Logo Canga Store"
                className="hero-legado__logo-img"
                onError={(e) => {
                  const img = e.currentTarget
                  if (!img.src.endsWith('logo.jpg')) img.src = '/images/logo.jpg'
                }}
              />
            </div>
            <div className="hero-legado__caption">
              <p>
                EST. 2024
                <br />
                NORDESTE BRASILEIRO
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
