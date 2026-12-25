import { useEffect, useRef, type FocusEvent } from "react";
import { Link } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { products } from "@/data/products";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import "./CollectionStrip.css";

/**
 * Vitrine da home. No desktop a rolagem vertical move as peças de lado;
 * no celular (ou com movimento reduzido) é um carrossel de arrastar comum.
 */
export function CollectionStrip() {
  const sectionRef = useScrollProgress<HTMLElement>("pin");
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const measure = () => {
      const distance = Math.max(track.scrollWidth - viewport.clientWidth, 0);
      section.style.setProperty("--distance", `${distance}px`);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [sectionRef]);

  // Quem navega por teclado também precisa ver a peça que recebeu o foco.
  const followFocus = (event: FocusEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const card = event.target.closest<HTMLElement>("[data-strip-item]");
    if (!section || !viewport || !track || !card) return;
    if (!event.target.matches(":focus-visible")) return;
    if (getComputedStyle(track).transform === "none") return;

    const { left, right } = card.getBoundingClientRect();
    if (left >= 0 && right <= viewport.clientWidth) return;
    const distance = track.scrollWidth - viewport.clientWidth;
    const offset =
      left - track.getBoundingClientRect().left - viewport.clientWidth / 3;
    window.scrollTo({
      top:
        window.scrollY +
        section.getBoundingClientRect().top +
        Math.min(Math.max(offset, 0), distance),
    });
  };

  return (
    <section
      ref={sectionRef}
      className="strip"
      aria-labelledby="strip-title"
    >
      <div ref={viewportRef} className="strip__viewport" onFocus={followFocus}>
        <div ref={trackRef} className="strip__track">
          <header className="strip__intro">
            <h2 id="strip-title">Escolha a sua</h2>
            <p>
              Anéis, correntes, pulseiras, brincos e pingentes. Gostou de uma?
              O pedido sai direto no WhatsApp.
            </p>
          </header>

          {products.map((product) => (
            <div key={product.id} className="strip__item" data-strip-item>
              <ProductCard product={product} />
            </div>
          ))}

          <Link
            to="/catalogo"
            className="strip__more"
            data-strip-item
            viewTransition
          >
            Ver catálogo completo
          </Link>
        </div>
      </div>
    </section>
  );
}
