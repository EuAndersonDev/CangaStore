import { Link } from "react-router-dom";
import { MedallionArt } from "@/components/Medallion/MedallionArt";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { products } from "@/data/products";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./Hero.css";

const lowestPrice = Math.min(...products.map((p) => p.price));

const MEDALLIONS = [
  { x: 175, y: 312, r: 0.72, side: "left" },
  { x: 825, y: 312, r: 0.72, side: "right" },
  { x: 500, y: 165, r: 0.92, side: "center" },
];

export function Hero() {
  const ref = useScrollProgress<HTMLElement>("pin");

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__glow" aria-hidden="true" />

        <div className="hero__composition">
          <div className="hero__hat" aria-hidden="true">
            <svg className="hero__hat-svg" viewBox="0 0 1000 545">
              <defs>
                <linearGradient id="hat-leather" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3a3533" />
                  <stop offset="0.45" stopColor="#231f1e" />
                  <stop offset="1" stopColor="#151313" />
                </linearGradient>
              </defs>
              <path
                d="M4 482C62 190 262 6 500 6S938 190 996 482L768 530C748 392 642 322 500 322S252 392 232 530Z"
                fill="url(#hat-leather)"
                stroke="#c0bdb8"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                className="hero__stitch"
                d="M30 463C92 196 276 30 500 30S908 196 970 463"
                fill="none"
                stroke="#c0151a"
                strokeWidth="4"
                strokeDasharray="15 9"
              />
              <path
                d="M256 527C274 414 372 350 500 350S726 414 744 527"
                fill="none"
                stroke="#c0bdb8"
                strokeWidth="3"
              />
              {[
                [262, 470],
                [320, 394],
                [405, 350],
                [500, 336],
                [595, 350],
                [680, 394],
                [738, 470],
              ].map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r="7" fill="#d0cdc7" />
              ))}
              {MEDALLIONS.map(({ x, y, r, side }) => (
                <g key={side} transform={`translate(${x} ${y}) scale(${r})`}>
                  <g className={`hero__medal hero__medal--${side}`}>
                    <MedallionArt />
                  </g>
                </g>
              ))}
            </svg>
          </div>

          <div className="hero__copy">
            <h1 id="hero-title" className="hero__title">
              <span className="hero__line hero__line--silver">Pratas </span>
              <span className="hero__line">feitas à </span>
              <span className="hero__line hero__line--red">mão</span>
            </h1>
            <p className="hero__sub">
              Joias em prata 925 com identidade nordestina, a partir de{" "}
              {formatCurrency(lowestPrice)}.
            </p>
            <div className="hero__actions">
              <Link to="/catalogo" className="btn-red" viewTransition>
                VER CATÁLOGO
              </Link>
              <WhatsAppButton
                href={buildGeneralWhatsAppLink()}
                label="FALAR NO WHATSAPP"
                variant="outline"
              />
            </div>
          </div>
        </div>
        <div className="hero__dark" aria-hidden="true" />
      </div>
    </section>
  );
}
