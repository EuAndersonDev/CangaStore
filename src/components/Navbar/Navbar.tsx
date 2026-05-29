import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton'
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp'
import './Navbar.css'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className={`navbar${open ? ' navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <div className="navbar__left">
          <BrandLogo size="sm" />
        </div>

        <div className="navbar__center-logo">
          <BrandLogo size="sm" linkToHome={false} />
        </div>

        <nav className="navbar__center" aria-label="Principal">
          <ul className="navbar__links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' navbar__link--active' : ''}`
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__right">
          <WhatsAppButton
            href={buildGeneralWhatsAppLink()}
            label="WhatsApp"
            className="navbar__wa navbar__wa--desktop"
          />
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="navbar__mobile">
        <BrandLogo size="sm" linkToHome={false} />
        <nav aria-label="Menu mobile">
          <ul className="navbar__mobile-links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppButton
          href={buildGeneralWhatsAppLink()}
          label="FALAR NO WHATSAPP"
          fullWidth
        />
      </div>
    </header>
  )
}
