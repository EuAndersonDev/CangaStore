import { BrandLogo } from '@/components/BrandLogo/BrandLogo'
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton'
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp'
import './pages.css'

export function ContactPage() {
  return (
    <section className="page-section page-section--top">
      <div className="container contact-page">
        <BrandLogo size="md" />
        <h1 className="section-title">CONTATO</h1>
        <p className="contact-page__text">
          Tire dúvidas, faça encomendas ou escolha sua peça favorita. Atendemos
          direto pelo WhatsApp.
        </p>
        <WhatsAppButton
          href={buildGeneralWhatsAppLink()}
          label="FALAR NO WHATSAPP"
          large
        />
      </div>
    </section>
  )
}
