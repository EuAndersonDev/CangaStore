import { Link } from 'react-router-dom'
import { Hero } from '@/components/Hero/Hero'
import { ProductCard } from '@/components/ProductCard/ProductCard'
import { SectionDivider } from '@/components/SectionDivider/SectionDivider'
import { products } from '@/data/products'
import '@/styles/ui.css'
import './pages.css'

export function HomePage() {
  const featured = products.slice(0, 3)

  return (
    <>
      <Hero />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">DESTAQUES</h2>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="page-section__cta">
            <Link to="/catalogo" className="btn-red">
              VER CATÁLOGO COMPLETO
            </Link>
          </p>
        </div>
      </section>
      <SectionDivider />
    </>
  )
}
