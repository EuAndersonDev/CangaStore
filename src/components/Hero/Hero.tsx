import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { CrossedKnives } from "@/components/icons/CrossedKnives";
import { buildGeneralWhatsAppLink } from "@/utils/whatsapp";
import "./Hero.css";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollShiftRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    const updateMotion = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const distance =
        (rect.top + rect.height * 0.5 - viewportCenter) / window.innerHeight;
      const scrollShift = Math.max(Math.min(distance * 70, 70), -70);
      const pointerX = pointerRef.current.x;
      const pointerY = pointerRef.current.y;
      const combinedShift = scrollShift + scrollShiftRef.current;

      if (overlayRef.current) {
        overlayRef.current.style.transform = `translate3d(${pointerX * 10}px, ${pointerY * 10 + combinedShift * -0.45}px, 0)`;
      }

      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate(calc(-50% + ${pointerX * -2.5}px), calc(-18% + ${pointerY * -1.8 + combinedShift * 0.18}px))`;
      }

      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(${pointerX * -4}px, ${pointerY * -4 + combinedShift * -0.12}px, 0)`;
      }

      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(${pointerX * 2}px, ${pointerY * 2 + combinedShift * 0.08}px, 0)`;
      }
    };

    const onMove = (event: MouseEvent) => {
      pointerRef.current = {
        x: (event.clientX - window.innerWidth / 2) * 0.01,
        y: (event.clientY - window.innerHeight / 2) * 0.01,
      };

      updateMotion();
    };

    const onScroll = () => {
      scrollShiftRef.current = Math.max(
        Math.min(window.scrollY * 0.08, 70),
        -70,
      );
      window.requestAnimationFrame(updateMotion);
    };

    updateMotion();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-home"
      aria-label="Pratas feitas à mão"
    >
      <div className="hero-home__bg" aria-hidden="true" />
      <div className="hero-home__vignette" aria-hidden="true" />
      <div className="hero-home__grain" aria-hidden="true" />

      <div ref={overlayRef} className="hero-home__overlay" aria-hidden="true">
        <CrossedKnives className="hero-home__knives" />
      </div>

      <div className="container hero-home__inner">
        <div
          ref={watermarkRef}
          className="hero-home__watermark"
          aria-hidden="true"
        >
          <img
            src="/images/logo.png"
            alt=""
            className="hero-home__watermark-img"
          />
        </div>

        <div ref={contentRef} className="hero-home__content">
          <span className="hero-home__eyebrow">
            Joias artesanais com identidade nordestina
          </span>

          <h1 ref={titleRef} className="hero-home__title">
            <span>PRATAS</span>
            <span>FEITAS À</span>
            <span>MÃO</span>
          </h1>

          <p className="hero-home__subtitle">
            Joias artesanais com identidade nordestina
          </p>

          <div className="hero-home__actions">
            <Link to="/catalogo" className="btn-red hero-home__cta">
              VER CATÁLOGO
            </Link>
            <WhatsAppButton
              href={buildGeneralWhatsAppLink()}
              label="FALAR NO WHATSAPP"
              variant="outline"
              className="hero-home__cta hero-home__cta--outline"
            />
          </div>
        </div>

        <div className="hero-home__scroll" aria-hidden="true">
          <span>Descubra</span>
          <span>⌄</span>
        </div>
      </div>
    </section>
  );
}
