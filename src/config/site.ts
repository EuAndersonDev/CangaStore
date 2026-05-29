/** Substitua pelo número real (DDI + DDD + número, só dígitos). */
export const WHATSAPP_PHONE = '5511999999999'

export const SITE_NAME = 'CANGA STORE'
export const SITE_TAGLINE =
  'Joias artesanais em prata 925 com identidade nordestina.'

export const CATEGORIES = [
  'Todos',
  'Anéis',
  'Correntes',
  'Pulseiras',
  'Brincos',
  'Pingentes',
  'Conjuntos',
] as const

export type CategoryFilter = (typeof CATEGORIES)[number]
