import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { faq } from "@/data/faq";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./InfoPages.css";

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
              {faq.map(({ question, answer }) => (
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
