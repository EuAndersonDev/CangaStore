import { CatalogGrid } from '@/components/CatalogGrid/CatalogGrid'
import '@/styles/ui.css'
import './pages.css'

export function CatalogPage() {
  return (
    <section className="page-section page-section--top">
      <div className="container">
        <h1 className="section-title">CATÁLOGO</h1>
        <CatalogGrid />
      </div>
    </section>
  )
}
