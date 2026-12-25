import { Link, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  LINKTREE_URL,
  SITE_TAGLINE,
} from "@/config/site";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./Footer.css";

const pages = [
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
  { to: "/faq", label: "Dúvidas frequentes" },
];

const contacts = [
  { href: buildGeneralWhatsAppLink(), label: `WhatsApp ${CONTACT_PHONE_DISPLAY}` },
  { href: INSTAGRAM_URL, label: "Instagram @cangastore_" },
  { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
  { href: LINKTREE_URL, label: "Linktree" },
];

const legal = [
  { to: "/termos-de-uso", label: "Termos de uso" },
  { to: "/direitos-de-uso", label: "Direitos de uso" },
  { to: "/privacidade", label: "Privacidade" },
];

/** Nestas páginas o convite para conversar já é o conteúdo principal. */
const WITHOUT_INVITE = ["/contato", "/chat"];

export function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {!WITHOUT_INVITE.includes(pathname) && (
        <section className="footer__invite" aria-labelledby="footer-invite">
          <div className="container footer__invite-inner">
            <h2 id="footer-invite">Fale com a gente</h2>
            <div>
              <p>
                Tire suas dúvidas, faça seu pedido ou encomende uma peça
                exclusiva. Respondemos em até 2 horas.
              </p>
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="FALAR NO WHATSAPP"
                large
              />
            </div>
          </div>
        </section>
      )}

      <div className="container footer__main">
        <div className="footer__brand">
          <BrandLogo size="md" />
          <p>{SITE_TAGLINE}</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <ul>
            {pages.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul aria-label="Contatos">
          {contacts.map(({ href, label }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container footer__legal">
        <p>© {year} Canga Store</p>
        <ul>
          {legal.map(({ to, label }) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
