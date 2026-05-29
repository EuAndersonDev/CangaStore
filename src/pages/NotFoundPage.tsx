import { Link } from 'react-router-dom'
import '@/styles/ui.css'
import './pages.css'

export function NotFoundPage() {
  return (
    <section className="page-section page-section--top">
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 className="section-title">PÁGINA NÃO ENCONTRADA</h1>
        <Link to="/" className="btn-red">
          VOLTAR AO INÍCIO
        </Link>
      </div>
    </section>
  )
}
