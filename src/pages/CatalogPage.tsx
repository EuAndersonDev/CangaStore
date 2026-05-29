import { CatalogGrid } from '@/components/CatalogGrid/CatalogGrid'
import '@/styles/ui.css'
import './pages.css'
import './CatalogPage.css'

export function CatalogPage() {
  return (
    <section className="page-section page-section--top catalog-page">
      <div className="container">
        <header className="catalog-page__header">
          <h1 className="catalog-page__title">Catálogo</h1>
          <div className="catalog-page__rule" aria-hidden />
        </header>
        <CatalogGrid />
      </div>
    </section>
  )
}
