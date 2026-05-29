import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./InfoPages.css";

const termSections = [
  {
    title: "Uso do site",
    items: [
      "O catálogo e os conteúdos servem para apresentar as peças, preços e formas de contato.",
      "É vedado usar o site para coleta automatizada de dados, fraude, spam ou qualquer prática que prejudique a operação.",
    ],
  },
  {
    title: "Pedidos e confirmação",
    items: [
      "Os pedidos são confirmados após contato direto, disponibilidade e alinhamento de detalhes.",
      "Prazos, valores e condições podem variar conforme estoque, personalização e destino de envio.",
    ],
  },
  {
    title: "Conteúdo e imagens",
    items: [
      "Descrições, fotos, identidade visual e textos do site são protegidos por direitos autorais e de marca.",
      "A reprodução ou redistribuição depende de autorização prévia da Canga Store.",
    ],
  },
  {
    title: "Responsabilidade",
    items: [
      "Nos esforçamos para manter as informações atualizadas, mas pequenas diferenças de cor, acabamento ou medidas podem acontecer por serem peças artesanais.",
      "Se algo parecer divergente, fale com a gente antes de finalizar o pedido.",
    ],
  },
];

export function TermsPage() {
  return (
    <section className="info-page noise-bg" aria-labelledby="terms-title">
      <div className="info-page__grain" aria-hidden="true" />

      <div className="container info-page__shell">
        <header className="info-page__hero">
          <span className="info-page__eyebrow">Condições de uso</span>
          <h1 id="terms-title" className="info-page__title">
            Termos de uso
          </h1>
          <p className="info-page__lead">
            Regras básicas para navegar, consultar o catálogo e fazer pedidos na
            Canga Store.
          </p>
        </header>

        <div className="info-page__grid">
          <div className="info-card">
            <ul className="info-list">
              {termSections.map(({ title, items }) => (
                <li key={title}>
                  <strong>{title}:</strong>
                  <div>
                    {items.map((item) => (
                      <p
                        key={item}
                        className="info-card__text"
                        style={{ marginTop: "0.5rem" }}
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-card info-card--accent">
            <h2 className="info-card__title">Antes de fechar o pedido</h2>
            <p className="info-card__text">
              Confirme medida, endereço, modelo e qualquer personalização. Isso
              evita ruído no atendimento e acelera a produção.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <p className="info-note">
              Este conteúdo tem caráter informativo e pode ser atualizado sem
              aviso para acompanhar mudanças no catálogo e no atendimento.
            </p>
            <div style={{ height: "1rem" }} aria-hidden="true" />
            <div className="info-actions">
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="TIRAR DÚVIDAS"
                large
              />
              <Link to="/faq" className="info-link">
                VER FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
