import { Link } from "react-router-dom";
import { useInView } from '@/hooks/useInView'
import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import {
  SITE_TAGLINE,
  INSTAGRAM_URL,
  LINKTREE_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
} from "@/config/site";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { LinktreeIcon } from "@/components/icons/LinktreeIcon";
import { MailIcon } from "@/components/icons/MailIcon";
import "./Footer.css";

const quickLinks = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
  { to: "/faq", label: "FAQ" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const contactBand = useInView<HTMLElement>(0.15)
  const mainBand = useInView<HTMLDivElement>(0.15)

  return (
    <footer className="footer">
      <section
        ref={contactBand.ref}
        className={`footer__contact-band reveal${contactBand.inView ? ' reveal--visible' : ''}`}
      >
        <div className="container footer__contact-inner">
          <div className="footer__contact-copy">
            <h2 className="footer__eyebrow">FALE COM A GENTE</h2>
            <p className="footer__contact-text">
              Tire suas dúvidas, faça seu pedido ou encomende uma peça exclusiva
              diretamente pelo WhatsApp.
            </p>
          </div>

          <div className="footer__contact-actions">
            <WhatsAppButton
              href={buildGeneralWhatsAppLink()}
              label="ABRIR WHATSAPP"
              large
              className="footer__whatsapp-button"
            />
            <p className="footer__response-note">Respondemos em até 2 horas</p>
          </div>
        </div>
      </section>

      <div
        ref={mainBand.ref}
        className={`container footer__main reveal${mainBand.inView ? ' reveal--visible' : ''}`}
      >
        <div className="footer__col footer__brand-col">
          <BrandLogo size="sm" showText={false} />
          <p className="footer__tagline">{SITE_TAGLINE}</p>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Navegação</h3>
          <nav aria-label="Navegação do rodapé">
            <ul className="footer__links">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Conecte-se</h3>
          <ul className="footer__contact-links">
            <li>
              <a
                className="footer__contact-link"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (abre em nova aba)"
              >
                <span className="footer__contact-icon" aria-hidden="true">
                  <InstagramIcon size={16} />
                </span>
                <span>@cangastore_</span>
              </a>
            </li>

            <li>
              <a
                className="footer__contact-link"
                href={LINKTREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linktree (abre em nova aba)"
              >
                <span className="footer__contact-icon" aria-hidden="true">
                  <LinktreeIcon size={16} />
                </span>
                <span>linktr.ee/cangastore2022</span>
              </a>
            </li>

            <li>
              <a
                className="footer__contact-link"
                href={buildGeneralWhatsAppLink()}
                aria-label={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
              >
                <span className="footer__contact-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </li>

            <li>
              <a
                className="footer__contact-link"
                href={`mailto:${CONTACT_EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enviar email para ${CONTACT_EMAIL}`}
              >
                <span className="footer__contact-icon" aria-hidden="true">
                  <MailIcon size={16} />
                </span>
                <span>{CONTACT_EMAIL}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} Canga Store · Todos os direitos reservados</p>

        <div className="footer__legal-links" aria-label="Links legais">
          <Link className="footer__legal-link" to="/termos-de-uso">
            Termos de uso
          </Link>
          <Link className="footer__legal-link" to="/direitos-de-uso">
            Direitos de uso
          </Link>
          <Link className="footer__legal-link" to="/privacidade">
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
