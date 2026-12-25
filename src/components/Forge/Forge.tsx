import { Medallion } from "@/components/Medallion/MedallionArt";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import "./Forge.css";

const STAGES = [
  {
    title: "Começa em prata 925",
    text: "Prata de lei, a liga que mantém o brilho e aguenta o uso de todo dia.",
  },
  {
    title: "Ganha forma no martelo",
    text: "Cada peça nasce do gesto do artesão. As marcas da mão ficam, e por isso nenhuma sai igual à outra.",
  },
  {
    title: "Termina com o sertão gravado",
    text: "A flor do chapéu de couro, o sol, a estrela. Símbolos do cangaço em joia para usar hoje.",
  },
];

/** A rolagem forja a medalha: disco liso, marcas de martelo, desenho e aro. */
export function Forge() {
  const ref = useScrollProgress<HTMLElement>("pin");

  return (
    <section ref={ref} className="forge" aria-label="Como a peça é feita">
      <div className="forge__stage">
        <div className="container forge__inner">
          <div className="forge__medal">
            <Medallion />
          </div>
          <div className="forge__stages">
            {STAGES.map(({ title, text }) => (
              <div key={title} className="forge__text">
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
