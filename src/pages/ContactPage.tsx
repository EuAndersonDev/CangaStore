import { useInView } from "@/hooks/useInView";
import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { MailIcon } from "@/components/icons/MailIcon";
import { LinktreeIcon } from "@/components/icons/LinktreeIcon";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  LINKTREE_URL,
} from "@/config/site";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./pages.css";

export function ContactPage() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section className="page-section page-section--top">
      <div
        ref={ref}
        className={`container contact-page reveal${inView ? " reveal--visible" : ""}`}
      >
        <BrandLogo size="md" />
        <h1 className="section-title">CONTATO</h1>
        <p className="contact-page__text">
          Tire dúvidas, faça encomendas ou escolha sua peça favorita. Atendemos
          direto pelo WhatsApp e também por outros canais abaixo.
        </p>

        <div className="contact-methods">
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label={`WHATSAPP — ${CONTACT_PHONE_DISPLAY}`}
            large
            className="contact-method"
          />

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="contact-method contact-link"
            aria-label={`Enviar email para ${CONTACT_EMAIL}`}
          >
            <MailIcon />
            <span>EMAIL — {CONTACT_EMAIL}</span>
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-method contact-link"
            aria-label="Instagram da Canga Store"
          >
            <InstagramIcon />
            <span>
              INSTAGRAM — @{INSTAGRAM_URL.split("/").filter(Boolean).pop()}
            </span>
          </a>

          <a
            href={LINKTREE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-method contact-link"
            aria-label="Linktree da Canga Store"
          >
            <LinktreeIcon />
            <span>LINKTREE — Mais links</span>
          </a>
        </div>
      </div>
    </section>
  );
}
