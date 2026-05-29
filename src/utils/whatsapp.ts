import { WHATSAPP_PHONE } from '@/config/site'
import type { Product } from '@/types/product'
import { formatCurrency } from './formatCurrency'

export function buildWhatsAppMessage(product: Product): string {
  return `Olá! Tenho interesse no produto *${product.name}* (${formatCurrency(product.price)}). Poderia me dar mais informações?`
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppLink(product: Product): string {
  return buildWhatsAppLink(buildWhatsAppMessage(product))
}

export function buildGeneralWhatsAppLink(): string {
  return buildWhatsAppLink(
    'Olá! Gostaria de conhecer as joias da Canga Store. Poderia me ajudar?',
  )
}
