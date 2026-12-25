import { Link } from "react-router-dom";
import { FaqList } from "@/components/FaqList/FaqList";
import { InfoPage } from "@/components/InfoPage/InfoPage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { faq } from "@/data/faq";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";

export function FaqPage() {
  return (
    <InfoPage
      title="Dúvidas frequentes"
      lead="Respostas rápidas sobre compra, materiais, envio e cuidados com as joias."
    >
      <div className="info__section info__section--top">
        <div className="info__text">
          <h2>Não achou a sua?</h2>
          <p>
            O WhatsApp resolve mais rápido. É por lá que confirmamos medidas,
            estoque e prazos.
          </p>
          <div className="info__actions">
            <WhatsAppButton
              href={buildGeneralWhatsAppLink()}
              label="PERGUNTAR NO WHATSAPP"
            />
            <Link to="/contato" className="info__link" viewTransition>
              Ver todos os contatos
            </Link>
          </div>
        </div>
        <FaqList name="faq" entries={faq} />
      </div>
    </InfoPage>
  );
}
