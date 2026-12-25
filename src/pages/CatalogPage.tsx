import { CatalogGrid } from "@/components/CatalogGrid/CatalogGrid";
import { Medallion } from "@/components/Medallion/MedallionArt";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import "./pages.css";
import "./CatalogPage.css";

export function CatalogPage() {
  const ref = useScrollProgress<HTMLElement>("pass");
  useDocumentTitle("Catálogo");

  return (
    <section ref={ref} className="catalog-page">
      <div className="catalog-page__medal" aria-hidden="true">
        <Medallion />
      </div>
      <div className="container">
        <header className="catalog-page__header">
          <h1 className="catalog-page__title">Catálogo</h1>
          <p>
            Prata 925 feita à mão. Enviamos para todo o Brasil, com pedido pelo
            WhatsApp.
          </p>
        </header>
        <CatalogGrid />
      </div>
    </section>
  );
}
