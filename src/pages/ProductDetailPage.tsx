import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useBag } from "@/bag/bag";
import { BagIcon } from "@/components/icons/BagIcon";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ProductImage } from "@/components/ProductImage/ProductImage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { getProductBySlug, products } from "@/data/products";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildProductWhatsAppLink } from "@/utils/whatsapp";
import "./pages.css";
import "./ProductDetailPage.css";

/** Numeração brasileira de aros. */
const RING_SIZES = Array.from({ length: 23 }, (_, i) => String(i + 10));

function ShippingIcon() {
  return (
    <svg
      className="product-detail__meta-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  );
}

function CertificateIcon() {
  return (
    <svg
      className="product-detail__meta-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [activeImage, setActiveImage] = useState(0);

  const [swapped, setSwapped] = useState(false);
  const [size, setSize] = useState("");
  const { add } = useBag();
  useDocumentTitle(product?.name);

  useEffect(() => {
    setActiveImage(0);
    setSwapped(false);
    setSize("");
  }, [slug]);

  if (!product) {
    return (
      <section className="page-section page-section--top">
        <div className="container" style={{ textAlign: "center" }}>
          <h1 className="section-title">PRODUTO NÃO ENCONTRADO</h1>
          <Link to="/catalogo" className="btn-red">
            VOLTAR AO CATÁLOGO
          </Link>
        </div>
      </section>
    );
  }

  const { images } = product;
  const isRing = product.category === "Anéis";
  const related = products
    .filter((p) => p.slug !== product.slug && p.category !== product.category)
    .slice(0, 3);

  const buyButton = (
    <WhatsAppButton
      href={buildProductWhatsAppLink(product, size)}
      label={product.available ? "COMPRAR NO WHATSAPP" : "CONSULTAR"}
      fullWidth
      large
    />
  );

  return (
    <>
      <section className="product-detail">
        <div className="container">
          <Link
            to="/catalogo"
            className="product-detail__back"
            viewTransition
          >
            Voltar ao catálogo
          </Link>

          <div className="product-detail__grid">
            <div className="product-detail__gallery">
              <div
                className={`product-detail__main-image${swapped ? " product-detail__main-image--swapped" : ""}`}
              >
                <ProductImage
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={product.name}
                  eager
                />
              </div>

              {images.length > 1 && (
                <div className="product-detail__thumbs">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className={`product-detail__thumb${i === activeImage ? " product-detail__thumb--active" : ""}`}
                      onClick={() => {
                        setActiveImage(i);
                        setSwapped(true);
                      }}
                      aria-label={`Ver imagem ${i + 1} de ${images.length}`}
                      aria-pressed={i === activeImage}
                    >
                      <ProductImage src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-detail__info">
              <h1 className="product-detail__name">{product.name}</h1>
              <p className="product-detail__price">
                {formatCurrency(product.price)}
              </p>
              <p className="product-detail__desc">{product.description}</p>

              <dl className="product-detail__specs">
                <div>
                  <dt>Material</dt>
                  <dd>{product.material}</dd>
                </div>
                <div>
                  <dt>Peso</dt>
                  <dd>{product.weight}</dd>
                </div>
                <div>
                  <dt>Acabamento</dt>
                  <dd>Feito à mão</dd>
                </div>
              </dl>

              {isRing && product.available && (
                <label className="product-detail__size">
                  Seu aro
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                  >
                    <option value="">Não sei, quero ajuda</option>
                    {RING_SIZES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="product-detail__actions">
                <div className="product-detail__buy">{buyButton}</div>
                {product.available && (
                  <button
                    type="button"
                    className="product-detail__add"
                    onClick={() => add(product.slug, size)}
                  >
                    <BagIcon /> COLOCAR NA SACOLA
                  </button>
                )}
              </div>

              <ul className="product-detail__meta">
                <li>
                  <ShippingIcon /> Envio para todo o Brasil
                </li>
                <li>
                  <CertificateIcon /> Certificado Prata 925
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="product-detail__sticky-wa">{buyButton}</div>
      </section>

      <section className="related" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title">Para usar junto</h2>
          <div className="product-grid">
            {related.map((item, i) => (
              <ProductCard
                key={item.id}
                product={item}
                revealDelay={i * 90}
                morph={false}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
