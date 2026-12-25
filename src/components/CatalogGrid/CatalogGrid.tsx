import { useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { CATEGORIES, type CategoryFilter } from "@/config/site";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import "./CatalogGrid.css";

const SORTS: Record<string, (a: Product, b: Product) => number> = {
  menor: (a, b) => a.price - b.price,
  maior: (a, b) => b.price - a.price,
};

/** Filtro e ordem ficam na URL, então dá para divulgar um link já filtrado. */
export function CatalogGrid() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("categoria") as CategoryFilter | null;
  const filter: CategoryFilter =
    requested && CATEGORIES.includes(requested) ? requested : "Todos";
  const sort = params.get("ordem") ?? "";
  const compare = Object.hasOwn(SORTS, sort) ? SORTS[sort] : undefined;

  const visible = products.filter(
    (p) => filter === "Todos" || p.category === filter,
  );
  if (compare) visible.sort(compare);

  const update = (key: string, value: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true, preventScrollReset: true, viewTransition: true },
    );
  };

  return (
    <div className="catalog-grid">
      <div className="catalog-grid__bar">
        <div
          className="filter-pills"
          role="group"
          aria-label="Filtrar por categoria"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              className={`filter-pill${filter === cat ? " filter-pill--active" : ""}`}
              onClick={() => update("categoria", cat === "Todos" ? "" : cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="catalog-grid__sort">
          Ordenar
          <select
            value={compare ? sort : ""}
            onChange={(e) => update("ordem", e.target.value)}
          >
            <option value="">Destaques</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </label>
      </div>

      <p className="sr-only" role="status">
        {visible.length === 1 ? "1 peça" : `${visible.length} peças`}
      </p>

      {visible.length === 0 ? (
        <p className="catalog-grid__empty">
          Nenhuma peça nesta categoria agora. Escolha outra ou peça uma
          encomenda pelo WhatsApp.
        </p>
      ) : (
        <div className="product-grid">
          {visible.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              revealDelay={(index % 4) * 80}
              glide
            />
          ))}
        </div>
      )}
    </div>
  );
}
