import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { CollectionStrip } from "@/components/CollectionStrip/CollectionStrip";
import { Forge } from "@/components/Forge/Forge";
import { Hero } from "@/components/Hero/Hero";
import { HowToBuy } from "@/components/HowToBuy/HowToBuy";
import { faq } from "@/data/faq";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import "./HomePage.css";

const MANIFESTO =
  "Não é sobre adorno, é sobre armadura. A joia que você carrega conta a história de quem você escolheu ser.".split(
    " ",
  );

function Manifesto() {
  const ref = useScrollProgress<HTMLElement>("pass");

  return (
    <section ref={ref} className="manifesto">
      <blockquote
        className="container"
        style={{ "--n": MANIFESTO.length } as CSSProperties}
      >
        {MANIFESTO.map((word, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </blockquote>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="home">
      <Hero />
      <div className="home__after-hero">
        <CollectionStrip />
      </div>
      <Forge />
      <Manifesto />
      <HowToBuy />

      <section className="home-faq" aria-labelledby="home-faq-title">
        <div className="container home-faq__inner">
          <div>
            <h2 id="home-faq-title">Antes de comprar</h2>
            <Link to="/faq" className="home-faq__all" viewTransition>
              Ver todas as dúvidas
            </Link>
          </div>
          <div>
            {faq
              .filter((entry) => entry.onHome)
              .map(({ question, answer }) => (
                <details key={question} name="home-faq">
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
