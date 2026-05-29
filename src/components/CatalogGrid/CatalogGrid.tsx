import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { CATEGORIES, type CategoryFilter } from "@/config/site";
import { products } from "@/data/products";
import "@/styles/ui.css";
import "./CatalogGrid.css";

export function CatalogGrid() {
  const [filter, setFilter] = useState<CategoryFilter>("Todos");

  const filtered = useMemo(() => {
    if (filter === "Todos") return products;
    return products.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="catalog-grid">
      <div
        className="catalog-grid__filters filter-pills"
        role="tablist"
        aria-label="Filtrar por categoria"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`filter-pill${filter === cat ? " filter-pill--active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="catalog-grid__empty">
          Nenhum produto nesta categoria no momento.
        </p>
      ) : (
        <div className="product-grid">
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              revealDelay={index * 120}
            />
          ))}
        </div>
      )}
    </div>
  );
}
