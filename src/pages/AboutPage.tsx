import { useEffect, useRef } from 'react'
import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { StarFour } from '@/components/icons/StarFour'
import './AboutPage.css'

const paragraphs = [
  'Na Canga Store, cada peça é um manifesto de resistência e elegância bruta. Nascemos da vontade de traduzir a força do sertão em metais nobres, fundindo a tradição da ourivesaria clássica com a estética rebelde do cangaço.',
  'Nossas joias em Prata 925 não são apenas acessórios; são fragmentos de uma cultura vibrante, moldados pelo calor e pela precisão do trabalho artesanal. Acreditamos que a verdadeira luxúria reside na imperfeição deliberada do toque humano e na autenticidade da matéria-prima.',
  'Do martelar inicial ao polimento final, cada anel, bracelete e colar carrega o legado de quem não se curva. É a alma nordestina lapidada em prata, pronta para acompanhar quem escreve sua própria história com coragem e estilo.',
]

const highlights = [
  'Prata 925 certificada',
  'Peças únicas, feitas à mão',
  'Identidade nordestina autêntica',
  'Entrega para todo o Brasil',
]

export function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const items = root.querySelectorAll<HTMLElement>('.about-reveal')

    if (prefersReduced) {
      items.forEach((el) => el.classList.add('about-reveal--visible'))
      return
    }

    const reveal = () => {
      items.forEach((el) => {
        const { top } = el.getBoundingClientRect()
        if (top < window.innerHeight - 50) {
          el.classList.add('about-reveal--visible')
        }
      })
    }

    reveal()
    window.addEventListener('scroll', reveal, { passive: true })
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  return (
    <section ref={sectionRef} className="about noise-bg" aria-labelledby="about-title">
      <div className="about__grain" aria-hidden="true" />

      <div className="about__inner">
        <div className="about__text">
          <header className="about__header">
            <h1 id="about-title" className="about__title">
              A NOSSA HISTÓRIA
            </h1>
            <div className="about__title-rule" aria-hidden="true" />
          </header>

          <div className="about__prose">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 32)} className="about-reveal">
                {text}
              </p>
            ))}
          </div>

          <ul className="about__list">
            {highlights.map((item) => (
              <li key={item} className="about-reveal">
                <StarFour className="about__bullet" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__visual">
          <div className="about__visual-gradient" aria-hidden="true" />
          <div className="about__visual-content">
            <div className="about__logo-wrap">
              <BrandLogo size="xl" showText={false} linkToHome={false} />
            </div>
            <p className="about__tagline">DESDE 2024 · NORDESTE · BRASIL</p>
            <div className="about__tagline-rule" aria-hidden="true" />
          </div>
          <StarFour className="about__ornament" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
