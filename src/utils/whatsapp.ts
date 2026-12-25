import { WHATSAPP_PHONE } from '@/config/site'
import type { BagLine } from '@/bag/bag'
import type { Product } from '@/types/product'
import { formatCurrency } from './formatCurrency'

export function buildWhatsAppMessage(product: Product, size = ''): string {
  const aro = size ? `, aro ${size}` : ''
  return `Olá! Tenho interesse no produto *${product.name}* (${formatCurrency(product.price)}${aro}). Poderia me dar mais informações?`
}

export function buildBagMessage(lines: BagLine[], total: number): string {
  const items = lines.map(({ product, size, qty }) => {
    const aro = size ? ` (aro ${size})` : ''
    return `• ${qty}x *${product.name}*${aro}: ${formatCurrency(product.price * qty)}`
  })
  return [
    'Olá! Quero fazer este pedido:',
    '',
    ...items,
    '',
    `Total das peças: ${formatCurrency(total)}`,
    '',
    'Pode confirmar a disponibilidade, o prazo e o frete?',
  ].join('\n')
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppLink(product: Product, size = ''): string {
  return buildWhatsAppLink(buildWhatsAppMessage(product, size))
}

export function buildGeneralWhatsAppLink(): string {
  return buildWhatsAppLink(
    'Olá! Gostaria de conhecer as joias da Canga Store. Poderia me ajudar?',
  )
}
