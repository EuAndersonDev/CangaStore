import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./InfoPages.css";

const questions = [
  {
    question: "As peças são de prata 925?",
    answer:
      "Sim. A base da coleção é prata 925, com acabamento artesanal e variações naturais que reforçam o caráter de cada peça.",
  },
  {
    question: "Vocês fazem encomendas personalizadas?",
    answer:
      "Fazemos sob consulta. O ideal é chamar no WhatsApp com a ideia, medida desejada e referência visual para avaliarmos prazo e viabilidade.",
  },
  {
    question: "Qual é o prazo de envio?",
    answer:
      "O prazo varia conforme disponibilidade, personalização e destino. A confirmação final é enviada no atendimento, antes de fechar o pedido.",
  },
  {
    question: "Como cuidar da prata?",
    answer:
      "Guarde em local seco, evite contato com perfumes e produtos químicos e faça limpeza suave com flanela própria para prata.",
  },
  {
    question: "Posso trocar ou ajustar a medida?",
    answer:
      "Trocas e ajustes dependem do tipo de peça e do estado em que ela foi recebida. Fale conosco logo após o recebimento para orientar a melhor solução.",
  },
];

export function FaqPage() {
  return (
    <section className="info-page noise-bg" aria-labelledby="faq-title">
      <div className="info-page__grain" aria-hidden="true" />

      <div className="container info-page__shell">
        <header className="info-page__hero">
          <span className="info-page__eyebrow">Perguntas frequentes</span>
          <h1 id="faq-title" className="info-page__title">
            FAQ
          </h1>
          <p className="info-page__lead">
            Respostas rápidas sobre compra, materiais, envio e cuidados com as
            joias da Canga Store.
          </p>
        </header>

        <div className="info-page__grid info-page__grid--split">
          <div className="info-card">
            <div className="info-faq" role="list">
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <div className="info-faq__answer">{answer}</div>
                </details>
              ))}
            </div>
          </div>

          <aside className="info-card info-card--accent">
            <h2 className="info-card__title">Atendimento direto</h2>
            <p className="info-card__text">
              Se a sua dúvida for específica, o WhatsApp resolve mais rápido.
              Também usamos esse canal para confirmar medidas, estoque e prazos.
            </p>

            <div style={{ height: "1rem" }} aria-hidden="true" />

            <div className="info-actions">
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="FALAR NO WHATSAPP"
                large
              />
              <Link to="/contato" className="info-link">
                IR PARA CONTATO
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
