import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton'
import { SITE_TAGLINE } from '@/config/site'
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp'
import './Footer.css'

const quickLinks = [
  { to: '/', label: 'Início' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__contact-band">
        <div className="container footer__contact-inner">
          <p className="footer__contact-text">
            Pronta para levar uma peça do sertão?
          </p>
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label="FALAR NO WHATSAPP"
            large
          />
        </div>
      </div>

      <div className="container footer__main">
        <div className="footer__col">
          <BrandLogo size="sm" />
          <p className="footer__tagline">{SITE_TAGLINE}</p>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Links</h3>
          <ul className="footer__links">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Redes</h3>
          <ul className="footer__links">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} Canga Store · Todos os direitos reservados
        </p>
      </div>
    </footer>
  )
}
