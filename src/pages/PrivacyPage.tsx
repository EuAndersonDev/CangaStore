import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./InfoPages.css";

const privacyItems = [
  {
    title: "Quais dados a gente recebe",
    text: "Nome, telefone, perfil social, medida e informações que você compartilha ao pedir contato ou orçamento.",
  },
  {
    title: "Para que usamos esses dados",
    text: "Atender você, confirmar pedidos, enviar informações sobre a peça e acompanhar o pós-venda quando necessário.",
  },
  {
    title: "Serviços de terceiros",
    text: "WhatsApp, Instagram, Linktree e outros canais têm suas próprias políticas de privacidade e tratamento de dados.",
  },
  {
    title: "Seus direitos",
    text: "Você pode pedir correção, atualização ou exclusão de informações de contato que estejam sob nosso controle operacional.",
  },
];

export function PrivacyPage() {
  return (
    <section className="info-page noise-bg" aria-labelledby="privacy-title">
      <div className="info-page__grain" aria-hidden="true" />

      <div className="container info-page__shell">
        <header className="info-page__hero">
          <span className="info-page__eyebrow">Proteção de dados</span>
          <h1 id="privacy-title" className="info-page__title">
            Privacidade
          </h1>
          <p className="info-page__lead">
            Entenda como tratamos os dados compartilhados durante o atendimento.
          </p>
        </header>

        <div className="info-page__grid">
          <div className="info-card">
            <ul className="info-list">
              {privacyItems.map(({ title, text }) => (
                <li key={title}>
                  <strong>{title}:</strong> {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="info-card info-card--accent">
            <h2 className="info-card__title">Uso mínimo de dados</h2>
            <p className="info-card__text">
              O site não tem cadastro obrigatório nem área de conta. O contato é
              feito diretamente pelos canais externos de atendimento.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <p className="info-note">
              Esta página resume a prática atual de atendimento. Se você quiser
              revisar ou alterar um dado, fale com a gente pelo WhatsApp ou por
              e-mail.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <div className="info-actions">
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="FALAR NO WHATSAPP"
                large
              />
              <Link to="/contato" className="info-link">
                CONTATO
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
