import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { getProductBySlug } from "@/data/products";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildProductWhatsAppLink } from "@/utils/whatsapp";
import "./pages.css";
import "./ProductDetailPage.css";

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

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  if (!product) {
    return (
      <section className="page-section page-section--top">
        <div className="container" style={{ textAlign: "center" }}>
          <h1 className="section-title">PRODUTO NÃO ENCONTRADO</h1>
          <Link to="/catalogo" className="product-detail__back-btn">
            <span aria-hidden>←</span>
            VOLTAR AO CATÁLOGO
          </Link>
        </div>
      </section>
    );
  }

  const images =
    product.images.length > 0 ? product.images : ["/images/logo.png"];

  return (
    <section className="product-detail page-section page-section--top">
      <div className="container product-detail__shell">
        <div className="product-detail__grid">
          <div className="product-detail__gallery">
            <div className="product-detail__main-image">
              <img
                src={images[activeImage]}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = "/images/logo.png";
                }}
              />
              <div className="product-detail__main-image-overlay" aria-hidden />
            </div>

            <div className="product-detail__thumbs">
              {images.map((src, i) => (
                <button
                  key={`${product.slug}-${src}`}
                  type="button"
                  className={`product-detail__thumb${i === activeImage ? " product-detail__thumb--active" : ""}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Ver imagem ${i + 1} de ${images.length}`}
                  aria-pressed={i === activeImage}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail__info">
            <span className="product-detail__category">{product.category}</span>
            <h1 className="product-detail__name">{product.name}</h1>
            <div className="product-detail__rule" aria-hidden />

            <p className="product-detail__desc">{product.description}</p>

            <div
              className="product-detail__tags"
              aria-label="Características do produto"
            >
              <span className="product-detail__tag">
                <span aria-hidden>✦</span> {product.material.toUpperCase()}
              </span>
              <span className="product-detail__tag">
                <span aria-hidden>✦</span> FEITA À MÃO
              </span>
              <span className="product-detail__tag">
                <span aria-hidden>✦</span> {product.weight.toUpperCase()}
              </span>
            </div>

            <div className="product-detail__price-block">
              <span className="product-detail__price-label">VALOR</span>
              <p className="product-detail__price">
                {formatCurrency(product.price)}
              </p>
            </div>

            <div className="product-detail__actions">
              <WhatsAppButton
                href={buildProductWhatsAppLink(product)}
                label="ENVIAR NO WHATSAPP"
                fullWidth
                large
              />
              <Link to="/catalogo" className="product-detail__back-btn">
                <span className="product-detail__back-arrow" aria-hidden>
                  ←
                </span>
                VOLTAR AO CATÁLOGO
              </Link>
            </div>

            <div className="product-detail__meta">
              <div className="product-detail__meta-item">
                <ShippingIcon />
                <div>
                  <div className="product-detail__meta-title">FRETE</div>
                  <div className="product-detail__meta-desc">
                    Envio para todo Brasil
                  </div>
                </div>
              </div>
              <div className="product-detail__meta-item">
                <CertificateIcon />
                <div>
                  <div className="product-detail__meta-title">GARANTIA</div>
                  <div className="product-detail__meta-desc">
                    Certificado Prata 925
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="product-detail__sticky-wa">
        <WhatsAppButton
          href={buildProductWhatsAppLink(product)}
          label="ENVIAR NO WHATSAPP"
          fullWidth
          large
        />
      </div>
    </section>
  );
}
