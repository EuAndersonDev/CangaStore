import { type CSSProperties, useEffect, useRef } from "react";
import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { StarFour } from "@/components/icons/StarFour";
import "./AboutPage.css";

const paragraphs = [
  "Na Canga Store, cada peça é um manifesto de resistência e elegância bruta. Nascemos da vontade de traduzir a força do sertão em metais nobres, fundindo a tradição da ourivesaria clássica com a estética rebelde do cangaço.",
  "Nossas joias em Prata 925 não são apenas acessórios; são fragmentos de uma cultura vibrante, moldados pelo calor e pela precisão do trabalho artesanal. Acreditamos que a verdadeira luxúria reside na imperfeição deliberada do toque humano e na autenticidade da matéria-prima.",
  "Do martelar inicial ao polimento final, cada anel, bracelete e colar carrega o legado de quem não se curva. É a alma nordestina lapidada em prata, pronta para acompanhar quem escreve sua própria história com coragem e estilo.",
];

const highlights = [
  "Prata 925 certificada",
  "Peças únicas, feitas à mão",
  "Identidade nordestina autêntica",
  "Entrega para todo o Brasil",
];

export function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const ornamentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const items = root.querySelectorAll<HTMLElement>(".about-reveal");

    if (prefersReduced) {
      items.forEach((el) => el.classList.add("about-reveal--visible"));
      return;
    }

    const reveal = () => {
      items.forEach((el) => {
        const { top } = el.getBoundingClientRect();
        if (top < window.innerHeight - 50) {
          el.classList.add("about-reveal--visible");
        }
      });
    };

    const updateMotion = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const progress = Math.max(
        Math.min(
          (window.innerHeight - rect.top) / (window.innerHeight + rect.height),
          1,
        ),
        0,
      );
      const depthShift = (progress - 0.5) * 60;

      if (visualRef.current) {
        visualRef.current.style.transform = `translate3d(0, ${depthShift * -0.25}px, 0)`;
      }

      if (ornamentRef.current) {
        ornamentRef.current.style.transform = `translate3d(0, ${depthShift * -0.45}px, 0) rotate(${progress * 12}deg)`;
      }

      if (logoRef.current) {
        logoRef.current.style.transform = `translate3d(0, ${depthShift * 0.16}px, 0)`;
      }

      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(0, ${depthShift * -0.12}px, 0)`;
      }
    };

    reveal();
    updateMotion();
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("scroll", updateMotion, { passive: true });
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("scroll", updateMotion);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-page noise-bg"
      aria-labelledby="about-title"
    >
      <div className="about-page__grain" aria-hidden="true" />

      <div className="about-page__inner">
        <div className="about-page__text">
          <header className="about-page__header">
            <h1
              id="about-title"
              ref={titleRef}
              className="about-page__title about-reveal"
              style={{ "--reveal-delay": "0ms" } as CSSProperties}
            >
              A NOSSA HISTÓRIA
            </h1>
            <div
              className="about-page__rule about-reveal"
              aria-hidden="true"
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            />
          </header>

          <div className="about-page__prose">
            {paragraphs.map((text, index) => (
              <p
                key={text.slice(0, 32)}
                className="about-reveal"
                style={
                  { "--reveal-delay": `${index * 140}ms` } as CSSProperties
                }
              >
                {text}
              </p>
            ))}
          </div>

          <ul className="about-page__list">
            {highlights.map((item, index) => (
              <li
                key={item}
                className="about-reveal"
                style={
                  {
                    "--reveal-delay": `${240 + index * 110}ms`,
                  } as CSSProperties
                }
              >
                <StarFour className="about-page__bullet" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div ref={visualRef} className="about-page__visual">
          <div className="about-page__ambient" aria-hidden="true" />
          <div className="about-page__visual-content">
            <div ref={logoRef} className="about-page__logo-wrap">
              <BrandLogo size="xl" showText={false} linkToHome={false} />
            </div>
            <p className="about-page__tagline">
              DESDE 2024 · NORDESTE · BRASIL
            </p>
            <div className="about-page__tagline-rule" aria-hidden="true" />
          </div>
          <div
            ref={ornamentRef}
            className="about-page__ornament"
            aria-hidden="true"
          >
            <StarFour className="about-page__ornament-glyph" />
          </div>
        </div>
      </div>
    </section>
  );
}
