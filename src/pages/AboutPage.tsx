import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { StarFour } from '@/components/icons/StarFour'
import './pages.css'
import './AboutPage.css'

const highlights = [
  'Prata 925',
  'Feita à mão',
  'Identidade nordestina',
  'Entrega BR',
]

export function AboutPage() {
  return (
    <section className="page-section page-section--top about">
      <div className="container about__grid">
        <div className="about__text">
          <h1 className="section-title">A NOSSA HISTÓRIA</h1>
          <p>
            A <strong>Canga Store</strong> nasce no sertão: joias em prata 925
            forjadas à mão, com a força e a elegância do cangaço nordestino.
            Cada peça carrega identidade cultural — nunca produção em massa.
          </p>
          <p>
            Trabalhamos com artesãos locais, prata de qualidade e design que
            honra o chapéu, as estrelas e as facas cruzadas do nosso símbolo.
            Luxo rebelde, para quem usa história no corpo.
          </p>
          <ul className="about__list">
            {highlights.map((item) => (
              <li key={item}>
                <StarFour /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="about__visual">
          <BrandLogo size="lg" showText={false} linkToHome={false} />
        </div>
      </div>
    </section>
  )
}
