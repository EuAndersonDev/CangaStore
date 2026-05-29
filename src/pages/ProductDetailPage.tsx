import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton'
import { getProductBySlug } from '@/data/products'
import { formatCurrency } from '@/utils/formatCurrency'
import { buildProductWhatsAppLink } from '@/utils/whatsapp'
import './pages.css'
import './ProductDetailPage.css'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const [activeImage, setActiveImage] = useState(0)

  if (!product) {
    return (
      <section className="page-section page-section--top">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="section-title">PRODUTO NÃO ENCONTRADO</h1>
          <Link to="/catalogo" className="btn-outline-red">
            ← VOLTAR AO CATÁLOGO
          </Link>
        </div>
      </section>
    )
  }

  const images =
    product.images.length > 0 ? product.images : ['/images/logo.png']

  return (
    <section className="product-detail page-section page-section--top">
      <div className="container product-detail__grid">
        <div className="product-detail__gallery">
          <div className="product-detail__main-image">
            <img
              src={images[activeImage]}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = '/images/logo.png'
              }}
            />
          </div>
          {images.length > 1 && (
            <div className="product-detail__thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`product-detail__thumb${i === activeImage ? ' product-detail__thumb--active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail__info">
          <span className="product-detail__category">{product.category}</span>
          <h1 className="product-detail__name">{product.name}</h1>
          <p className="product-detail__desc">{product.description}</p>

          <div className="product-detail__tags">
            <span className="product-detail__tag">✦ PRATA 925</span>
            <span className="product-detail__tag">✦ FEITA À MÃO</span>
            <span className="product-detail__tag">✦ {product.weight}</span>
          </div>

          <p className="product-detail__price">
            {formatCurrency(product.price)}
          </p>

          <div className="product-detail__actions">
            <WhatsAppButton
              href={buildProductWhatsAppLink(product)}
              label="ENVIAR NO WHATSAPP"
              fullWidth
              large
            />
            <Link to="/catalogo" className="btn-outline-red product-detail__back">
              ← VOLTAR AO CATÁLOGO
            </Link>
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
  )
}
