import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Medallion } from "@/components/Medallion/MedallionArt";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import "./AboutPage.css";

const [lead, ...paragraphs] = [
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

const STRAP_MEDALS = 9;

export function AboutPage() {
  const ref = useScrollProgress<HTMLElement>("pass");
  useDocumentTitle("A nossa história");

  return (
    <article ref={ref} className="about">
      {/* Bandoleira: a correia de couro que cruza o peito do cangaceiro */}
      <div className="about__strap" aria-hidden="true">
        <div className="about__belt">
          {Array.from({ length: STRAP_MEDALS }, (_, i) => (
            <div
              key={i}
              className="about__medal"
              style={{ "--turn": i % 2 ? -1 : 1 } as CSSProperties}
            >
              <Medallion />
            </div>
          ))}
        </div>
      </div>

      <div className="container about__inner">
        <h1>A nossa história</h1>
        <p className="about__lead">{lead}</p>
        {paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
        <ul>
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link to="/catalogo" className="btn-red" viewTransition>
          VER CATÁLOGO
        </Link>
      </div>
    </article>
  );
}
