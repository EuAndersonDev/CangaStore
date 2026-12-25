import { type CSSProperties } from "react";
import { getProductBySlug, products } from "@/data/products";
import { useInView } from "@/hooks/useInView";
import { buildWhatsAppMessage } from "@/utils/whatsapp";
import "./HowToBuy.css";

const STEPS = [
  {
    title: "Escolha",
    text: "Peça uma joia direto ou junte várias na sacola.",
  },
  {
    title: "Mande a mensagem",
    text: "O WhatsApp abre com o pedido já escrito. É só enviar.",
  },
  {
    title: "Confirme e receba",
    text: "Medida, prazo e frete são confirmados antes de fechar. Enviamos para todo o Brasil.",
  },
];

const example = getProductBySlug("corrente-lampiao") ?? products[0];

export function HowToBuy() {
  const { ref, inView } = useInView<HTMLElement>(0.35);
  const message = buildWhatsAppMessage(example).replaceAll("*", "");

  return (
    <section
      ref={ref}
      className={`how${inView ? " how--on" : ""}`}
      aria-labelledby="how-title"
    >
      <div className="container how__inner">
        <div>
          <h2 id="how-title" className="how__title">
            Comprar leva três passos
          </h2>
          <ol className="how__steps">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} style={{ "--i": i } as CSSProperties}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>

        <figure className="how__chat">
          <p className="how__bubble">
            {message.split(" ").map((word, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
          <figcaption>A mensagem que já sai pronta para você</figcaption>
        </figure>
      </div>
    </section>
  );
}
