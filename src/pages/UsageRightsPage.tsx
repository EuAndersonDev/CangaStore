import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./InfoPages.css";

const rights = [
  "As fotos, vídeos, textos e marca da Canga Store são protegidos e não podem ser reutilizados comercialmente sem autorização.",
  "Você pode compartilhar o link da página ou indicar uma peça para outra pessoa, desde que sem remover marcas, créditos ou alterar o contexto original.",
  "As joias compradas são para uso pessoal do cliente, salvo acordo específico em contrário.",
  "Para uso editorial, comercial, publicitário ou parceria de conteúdo, fale com a equipe e solicite autorização formal.",
];

export function UsageRightsPage() {
  return (
    <section className="info-page noise-bg" aria-labelledby="rights-title">
      <div className="info-page__grain" aria-hidden="true" />

      <div className="container info-page__shell">
        <header className="info-page__hero">
          <span className="info-page__eyebrow">Propriedade intelectual</span>
          <h1 id="rights-title" className="info-page__title">
            Direitos de uso
          </h1>
          <p className="info-page__lead">
            Regras sobre uso da marca, imagens e conteúdos publicados pela Canga
            Store.
          </p>
        </header>

        <div className="info-page__grid info-page__grid--split">
          <div className="info-card">
            <ul className="info-list">
              {rights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="info-card info-card--accent">
            <h2 className="info-card__title">Quer usar uma imagem ou peça?</h2>
            <p className="info-card__text">
              O caminho mais seguro é pedir permissão antes. A gente avalia o
              contexto e responde com a orientação adequada.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <p className="info-note">
              Se o objetivo for imprensa, parceria ou divulgação de coleção,
              envie a proposta pelo WhatsApp e inclua o material que pretende
              usar.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <div className="info-actions">
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="PEDIR AUTORIZAÇÃO"
                large
              />
              <Link to="/contato" className="info-link">
                FALE CONOSCO
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
