/** Substitua pelo número real (DDI + DDD + número, só dígitos). */
export const WHATSAPP_PHONE = '5511992561535'

export const CONTACT_PHONE_DISPLAY = '+55 11 99256-1535'
export const CONTACT_EMAIL = 'cangastore2024@gmail.com'
export const INSTAGRAM_URL = 'https://www.instagram.com/cangastore_/'
export const LINKTREE_URL = 'https://linktr.ee/cangastore2022'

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
] as const

export type CategoryFilter = (typeof CATEGORIES)[number]
