import { useInView } from "@/hooks/useInView";
import { CatalogGrid } from "@/components/CatalogGrid/CatalogGrid";
import "@/styles/ui.css";
import "./pages.css";
import "./CatalogPage.css";

export function CatalogPage() {
  const { ref, inView } = useInView<HTMLElement>(0.18);

  return (
    <section
      ref={ref}
      className={`page-section page-section--top catalog-page reveal${
        inView ? " reveal--visible" : ""
      }`}
    >
      <div className="container">
        <header className="catalog-page__header">
          <h1 className="catalog-page__title">Catálogo</h1>
          <div className="catalog-page__rule" aria-hidden />
        </header>
        <CatalogGrid />
      </div>
    </section>
  );
}
