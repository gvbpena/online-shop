import productsJson from './products.json'
import catalogJson from './catalog.json'

export type Category = 'all' | 'tops' | 'bottoms' | 'outerwear' | 'accessories'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: Exclude<Category, 'all'>
  color: string
  image: string
  images: string[]
  badge?: string
  rating: number
  reviews: number
  sizes?: string[]
}

export interface PriceRange {
  id: string
  label: string
  min: number
  max: number | null
}

interface CatalogData {
  categories: { id: Category; label: string }[]
  filterColors: string[]
  priceRanges: PriceRange[]
  defaultSizes: string[]
  oneSize: string[]
  sizeOrder: string[]
}

const catalog = catalogJson as CatalogData

export const seedProducts = productsJson as Product[]
export const categories = catalog.categories
export const FILTER_COLORS = catalog.filterColors
export const PRICE_RANGES = catalog.priceRanges
export const DEFAULT_SIZES = catalog.defaultSizes
export const ONE_SIZE = catalog.oneSize

export function getPriceRangeMax(range: PriceRange): number {
  return range.max ?? Number.POSITIVE_INFINITY
}

export function getAllFilterSizes(list: Product[]): string[] {
  const sizes = new Set<string>()
  list.forEach((p) => getProductSizes(p).forEach((s) => sizes.add(s)))
  const ordered = catalog.sizeOrder.filter((s) => sizes.has(s))
  const extras = [...sizes].filter((s) => !catalog.sizeOrder.includes(s)).sort()
  return [...ordered, ...extras]
}

export function getAllFilterColors(list: Product[]): string[] {
  const used = new Set(list.map((p) => p.color))
  return FILTER_COLORS.filter((c) => used.has(c))
}

export function getProductSizes(product: Product): string[] {
  if (product.sizes) return product.sizes
  if (product.category === 'accessories') return ONE_SIZE
  return DEFAULT_SIZES
}

export function getProductById(
  list: Product[],
  id: string,
): Product | undefined {
  return list.find((p) => p.id === id)
}

export function searchProducts(list: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  )
}

export function getRelatedProducts(
  list: Product[],
  productId: string,
  limit = 4,
): Product[] {
  const product = getProductById(list, productId)
  if (!product) return list.slice(0, limit)
  return list
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, limit)
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function getCategoryLabel(category: Product['category']): string {
  return categories.find((c) => c.id === category)?.label ?? category
}

export function getProductSpecs(
  product: Product,
): { label: string; value: string }[] {
  const categoryLabel = getCategoryLabel(product.category)
  const specs: { label: string; value: string }[] = [
    { label: 'SKU', value: product.id.replace(/-/g, ' ').toUpperCase() },
    { label: 'Color', value: product.color },
    { label: 'Category', value: categoryLabel },
    {
      label: 'Sizes',
      value: getProductSizes(product).join(', '),
    },
  ]

  const fitByCategory: Record<Product['category'], string> = {
    tops: 'Relaxed / oversized',
    bottoms: 'Relaxed taper',
    outerwear: 'Regular with room for layers',
    accessories: 'One size fits most',
  }
  specs.push({ label: 'Fit', value: fitByCategory[product.category] })

  return specs
}

export function getProductHighlights(product: Product): string[] {
  const shared = [
    'Premium materials selected for daily wear',
    'Ships within 24 hours on business days',
    'Secure checkout · major cards accepted',
  ]

  const byCategory: Record<Product['category'], string[]> = {
    tops: [
      'Soft hand-feel with durable construction',
      'Pre-shrunk fabric · machine wash cold',
      'Designed for layering or standalone wear',
    ],
    bottoms: [
      'Reinforced seams at stress points',
      'Functional pockets with secure closure',
      'Mid-rise comfort for all-day movement',
    ],
    outerwear: [
      'Weather-resistant shell with breathable lining',
      'Adjustable cuffs and hem for a custom fit',
      'Packable profile for travel and commutes',
    ],
    accessories: [
      'Hypoallergenic plating · tarnish-resistant',
      'Gift-ready packaging included',
      'Lightweight for everyday styling',
    ],
  }

  return [...byCategory[product.category], ...shared]
}

export function cartItemKey(productId: string, size: string): string {
  return `${productId}::${size}`
}
