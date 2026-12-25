import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { BagIcon } from "@/components/icons/BagIcon";
import { useBag } from "@/bag/bag";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./Navbar.css";

const links = [
  { to: "/", label: "Início", end: true },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
  { to: "/faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bag = useBag();

  useEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 16);
    };

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return (
    <header
      className={`navbar${open ? " navbar--open" : ""}${scrolled ? " navbar--scrolled" : ""}`}
    >
      <div className="container navbar__inner">
        <div className="navbar__left">
          <BrandLogo size="sm" />
        </div>

        <div className="navbar__center-logo">
          <BrandLogo size="sm" />
        </div>

        <nav className="navbar__center" aria-label="Principal">
          <ul className="navbar__links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? " navbar__link--active" : ""}`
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
          <button
            type="button"
            className="navbar__bag"
            onClick={bag.open}
            aria-label={`Abrir sacola, ${bag.count} ${bag.count === 1 ? "peça" : "peças"}`}
          >
            <BagIcon />
            {bag.count > 0 && (
              <span key={bag.count} className="navbar__bag-count">
                {bag.count}
              </span>
            )}
          </button>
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
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="navbar__mobile">
        <nav aria-label="Menu mobile">
          <ul className="navbar__mobile-links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `navbar__mobile-link${isActive ? " navbar__mobile-link--active" : ""}`
                  }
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
  );
}
