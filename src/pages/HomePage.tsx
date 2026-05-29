import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/Hero/Hero";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { CrossedKnives } from "@/components/icons/CrossedKnives";
import { StarFour } from "@/components/icons/StarFour";
import { products } from "@/data/products";
import { useInView } from "@/hooks/useInView";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "@/styles/ui.css";
import "./HomePage.css";
import "./pages.css";

const features = [
  {
    icon: <span aria-hidden="true">◆</span>,
    title: "Prata 925 Legítima",
    description:
      "Trabalhamos apenas com prata de lei, lapidada para manter brilho, presença e durabilidade por gerações.",
  },
  {
    icon: <CrossedKnives className="home-feature__svg" />,
    title: "Feito à Mão",
    description:
      "Cada peça nasce do gesto do artesão. Variações sutis fazem parte do caráter e da autenticidade de cada joia.",
  },
  {
    icon: <StarFour className="home-feature__glyph" />,
    title: "Identidade Nordestina",
    description:
      "Símbolos do sertão ganham leitura contemporânea em joias com linguagem de força, memória e resistência.",
  },
];

function HomeFeatureCard({
  feature,
  delay,
}: {
  feature: (typeof features)[number];
  delay: number;
}) {
  const { ref, inView } = useInView<HTMLElement>(0.2);

  return (
    <article
      ref={ref}
      className={`home-feature-card reveal${inView ? " reveal--visible" : ""}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      <div className="home-feature-card__icon">{feature.icon}</div>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </article>
  );
}

export function HomePage() {
  const featured = products.slice(0, 3);
  const featuresSection = useInView<HTMLElement>(0.18);
  const quoteSection = useInView<HTMLElement>(0.18);
  const showcaseSection = useInView<HTMLElement>(0.18);
  const ctaSection = useInView<HTMLElement>(0.18);

  return (
    <div className="home-page">
      <Hero />

      <section
        ref={featuresSection.ref}
        className={`page-section home-features reveal${
          featuresSection.inView ? " reveal--visible" : ""
        }`}
      >
        <div className="container">
          <div className="home-section-head">
            <span className="home-eyebrow">Nosso Legado</span>
            <h2 className="section-title section-title--center">
              O QUE NOS TORNA ÚNICOS
            </h2>
          </div>

          <div className="home-features__grid">
            {features.map((feature, index) => (
              <HomeFeatureCard
                key={feature.title}
                feature={feature}
                delay={index * 120}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        ref={quoteSection.ref}
        className={`page-section home-quote reveal${
          quoteSection.inView ? " reveal--visible" : ""
        }`}
      >
        <div className="container home-quote__inner">
          <div className="home-quote__motif" aria-hidden="true">
            <span>✦</span>
          </div>
          <blockquote>
            Não é sobre adorno, é sobre armadura. A joia que você carrega conta
            a história de quem você escolheu ser.
          </blockquote>
          <p>— O FUNDADOR</p>
        </div>
      </section>

      <section
        ref={showcaseSection.ref}
        className={`page-section reveal${
          showcaseSection.inView ? " reveal--visible" : ""
        }`}
      >
        <div className="container">
          <div className="home-section-head home-section-head--split">
            <div>
              <span className="home-eyebrow">Coleção</span>
              <h2 className="section-title">DESTAQUES</h2>
            </div>
            <p className="home-section-lead">
              Explore as peças que melhor traduzem a estética bruta, intensa e
              artesanal da Canga Store.
            </p>
          </div>

          <div className="product-grid">
            {featured.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                revealDelay={index * 140}
              />
            ))}
          </div>

          <div className="home-showcase__actions">
            <Link to="/catalogo" className="btn-red">
              VER CATÁLOGO COMPLETO
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={ctaSection.ref}
        className={`page-section home-cta reveal${
          ctaSection.inView ? " reveal--visible" : ""
        }`}
      >
        <div className="container home-cta__inner">
          <div className="home-cta__copy">
            <span className="home-eyebrow">Leve um pedaço da história</span>
            <h2 className="section-title">
              PRONTA PARA SAIR DO SERTÃO PARA VOCÊ
            </h2>
            <p>
              Fale com a gente no WhatsApp para descobrir medidas, combinações e
              disponibilidade das peças exclusivas.
            </p>
          </div>

          <div className="home-cta__actions">
            <Link to="/contato" className="btn-outline-red">
              FALAR CONOSCO
            </Link>
            <WhatsAppButton
              href={buildGeneralWhatsAppLink()}
              label="WHATSAPP"
              large
            />
          </div>
        </div>
      </section>
    </div>
  );
}
