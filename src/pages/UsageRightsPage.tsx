import { Link } from "react-router-dom";
import { InfoPage, InfoSection } from "@/components/InfoPage/InfoPage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";

const rights = [
  {
    title: "Fotos, textos e marca",
    text: "As fotos, vídeos, textos e marca da Canga Store são protegidos e não podem ser reutilizados comercialmente sem autorização.",
  },
  {
    title: "Compartilhar",
    text: "Você pode compartilhar o link da página ou indicar uma peça para outra pessoa, desde que sem remover marcas, créditos ou alterar o contexto original.",
  },
  {
    title: "Uso das joias",
    text: "As joias compradas são para uso pessoal do cliente, salvo acordo específico em contrário.",
  },
  {
    title: "Uso comercial",
    text: "Para uso editorial, comercial, publicitário ou parceria de conteúdo, fale com a equipe e solicite autorização formal.",
  },
];

export function UsageRightsPage() {
  return (
    <InfoPage
      title="Direitos de uso"
      lead="Regras sobre uso da marca, imagens e conteúdos publicados pela Canga Store."
    >
      {rights.map(({ title, text }) => (
        <InfoSection key={title} title={title}>
          <p>{text}</p>
        </InfoSection>
      ))}
      <InfoSection title="Quer usar uma imagem ou peça?">
        <p>
          O caminho mais seguro é pedir permissão antes. A gente avalia o
          contexto e responde com a orientação adequada.
        </p>
        <p>
          Se o objetivo for imprensa, parceria ou divulgação de coleção, envie a
          proposta pelo WhatsApp e inclua o material que pretende usar.
        </p>
        <div className="info__actions">
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label="PEDIR AUTORIZAÇÃO"
          />
          <Link to="/contato" className="info__link" viewTransition>
            Ver todos os contatos
          </Link>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
