import { type CSSProperties } from "react";
import { Link, useViewTransitionState } from "react-router-dom";
import type { Product } from "@/types/product";
import { useBag } from "@/bag/bag";
import { BagIcon } from "@/components/icons/BagIcon";
import { ProductImage } from "@/components/ProductImage/ProductImage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { useInView } from "@/hooks/useInView";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildProductWhatsAppLink } from "@/utils/whatsapp";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  revealDelay?: number;
  /** A foto vira a foto grande ao abrir o produto. Um uso por página. */
  morph?: boolean;
  /** Faz o card deslizar para o novo lugar quando a lista muda. */
  glide?: boolean;
}

export function ProductCard({
  product,
  revealDelay = 0,
  morph = true,
  glide = false,
}: ProductCardProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const { add } = useBag();
  const to = `/produto/${product.slug}`;
  const opening = useViewTransitionState(to);

  return (
    <article
      ref={ref}
      className={`product-card reveal${inView ? " reveal--visible" : ""}`}
      style={
        {
          "--reveal-delay": `${revealDelay}ms`,
          viewTransitionName: glide ? `card-${product.slug}` : undefined,
        } as CSSProperties
      }
    >
      <Link to={to} className="product-card__link" viewTransition>
        <div className="product-card__image-wrap">
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            className="product-card__image"
            style={
              morph && opening
                ? { viewTransitionName: "product-photo" }
                : undefined
            }
          />
          {!product.available && (
            <span className="product-card__badge">Esgotada</span>
          )}
        </div>
        <div className="product-card__body">
          <h3 className="product-card__name">{product.name}</h3>
          <p className="product-card__price">{formatCurrency(product.price)}</p>
          <p className="product-card__desc">{product.description}</p>
        </div>
      </Link>
      <div className="product-card__cta">
        <WhatsAppButton
          href={buildProductWhatsAppLink(product)}
          label={product.available ? "COMPRAR NO WHATSAPP" : "CONSULTAR"}
          ariaLabel={`${product.available ? "Comprar" : "Consultar"} ${product.name} no WhatsApp`}
        />
        {product.available && (
          <button
            type="button"
            className="product-card__add"
            onClick={() => add(product.slug)}
            aria-label={`Colocar ${product.name} na sacola`}
            title="Colocar na sacola"
          >
            <BagIcon />
          </button>
        )}
      </div>
    </article>
  );
}
