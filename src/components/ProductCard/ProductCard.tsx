import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildProductWhatsAppLink } from "@/utils/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { useInView } from "@/hooks/useInView";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  revealDelay?: number;
}

export function ProductCard({ product, revealDelay = 0 }: ProductCardProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const image = product.images[0];

  return (
    <article
      ref={ref}
      className={`product-card reveal${inView ? " reveal--visible" : ""}`}
      style={{ "--reveal-delay": `${revealDelay}ms` } as CSSProperties}
    >
      <Link to={`/produto/${product.slug}`} className="product-card__link">
        <div className="product-card__image-wrap">
          <span className="product-card__badge">{product.category}</span>
          <img
            src={image}
            alt={product.name}
            className="product-card__image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/images/logo.png";
              e.currentTarget.classList.add("product-card__image--fallback");
            }}
          />
        </div>
        <div className="product-card__body">
          <h2 className="product-card__name">{product.name}</h2>
          <p className="product-card__desc">{product.description}</p>
          <p className="product-card__price">{formatCurrency(product.price)}</p>
        </div>
      </Link>
      <div className="product-card__cta">
        <WhatsAppButton
          href={buildProductWhatsAppLink(product)}
          fullWidth
          label="ENVIAR NO WHATSAPP"
        />
      </div>
    </article>
  );
}
