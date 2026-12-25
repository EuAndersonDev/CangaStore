import { Link } from "react-router-dom";
import { InfoPage, InfoSection } from "@/components/InfoPage/InfoPage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";

const sections = [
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
    <InfoPage
      title="Termos de uso"
      lead="Regras básicas para navegar, consultar o catálogo e fazer pedidos na Canga Store."
    >
      {sections.map(({ title, items }) => (
        <InfoSection key={title} title={title}>
          {items.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </InfoSection>
      ))}
      <InfoSection title="Antes de fechar o pedido">
        <p>
          Confirme medida, endereço, modelo e qualquer personalização. Isso
          evita ruído no atendimento e acelera a produção.
        </p>
        <p>
          Este conteúdo tem caráter informativo e pode ser atualizado sem aviso
          para acompanhar mudanças no catálogo e no atendimento.
        </p>
        <div className="info__actions">
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label="TIRAR DÚVIDAS NO WHATSAPP"
          />
          <Link to="/faq" className="info__link" viewTransition>
            Ver dúvidas frequentes
          </Link>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
