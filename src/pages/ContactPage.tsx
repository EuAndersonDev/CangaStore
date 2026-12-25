import { InfoPage } from "@/components/InfoPage/InfoPage";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  LINKTREE_URL,
} from "@/config/site";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";

const channels = [
  {
    href: buildGeneralWhatsAppLink(),
    name: "WhatsApp",
    use: `Pedidos, medidas, prazo e encomendas. ${CONTACT_PHONE_DISPLAY.replace(/[ -]/g, (c) => (c === " " ? "\u00a0" : "\u2011"))}`,
    main: true,
  },
  {
    href: INSTAGRAM_URL,
    name: "Instagram",
    use: `@${INSTAGRAM_URL.split("/").filter(Boolean).pop()}`,
  },
  { href: `mailto:${CONTACT_EMAIL}`, name: "E-mail", use: CONTACT_EMAIL },
  { href: LINKTREE_URL, name: "Linktree", use: "Todos os nossos links" },
];

export function ContactPage() {
  return (
    <InfoPage
      title="Fale com a gente"
      lead="Tire dúvidas, faça encomendas ou escolha sua peça favorita."
    >
      <ul className="channels">
        {channels.map(({ href, name, use, main }) => (
          <li key={name} className={main ? "channels__main" : undefined}>
            <a
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              <span className="channels__name">{name}</span>
              <span className="channels__use">{use}</span>
            </a>
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}
