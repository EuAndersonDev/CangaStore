import { Link } from "react-router-dom";
import { InfoPage, InfoSection } from "@/components/InfoPage/InfoPage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";

const sections = [
  {
    title: "Quais dados a gente recebe",
    text: "Nome, telefone, perfil social, medida e informações que você compartilha ao pedir contato ou orçamento.",
  },
  {
    title: "Para que usamos esses dados",
    text: "Atender você, confirmar pedidos, enviar informações sobre a peça e acompanhar o pós-venda quando necessário.",
  },
  {
    title: "Sua sacola",
    text: "As peças que você coloca na sacola ficam salvas só no seu navegador. A gente recebe a lista apenas quando você envia o pedido pelo WhatsApp.",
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
    <InfoPage
      title="Privacidade"
      lead="Entenda como tratamos os dados compartilhados durante o atendimento."
    >
      {sections.map(({ title, text }) => (
        <InfoSection key={title} title={title}>
          <p>{text}</p>
        </InfoSection>
      ))}
      <InfoSection title="Uso mínimo de dados">
        <p>
          O site não tem cadastro obrigatório nem área de conta. O contato é
          feito diretamente pelos canais externos de atendimento.
        </p>
        <p>
          Esta página resume a prática atual de atendimento. Se você quiser
          revisar ou alterar um dado, fale com a gente pelo WhatsApp ou por
          e-mail.
        </p>
        <div className="info__actions">
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label="FALAR NO WHATSAPP"
          />
          <Link to="/contato" className="info__link" viewTransition>
            Ver todos os contatos
          </Link>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
