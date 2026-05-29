import type { Product } from '@/types/product'
import productsJson from './products.json'

export const products: Product[] = productsJson as Product[]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
