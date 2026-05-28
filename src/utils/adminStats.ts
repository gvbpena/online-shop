import type { Product } from '../data/products'
import { categories, getCategoryLabel } from '../data/products'

export interface AdminStats {
  total: number
  avgPrice: number
  avgRating: number
  onSale: number
  withBadge: number
  inventoryValue: number
  byCategory: { id: Product['category']; label: string; count: number }[]
  priceBuckets: { label: string; count: number; pct: number }[]
  topRated: Product[]
  recent: Product[]
}

export function getAdminStats(products: Product[]): AdminStats {
  const total = products.length
  const avgPrice =
    total > 0 ? products.reduce((s, p) => s + p.price, 0) / total : 0
  const avgRating =
    total > 0 ? products.reduce((s, p) => s + p.rating, 0) / total : 0
  const onSale = products.filter((p) => p.originalPrice != null).length
  const withBadge = products.filter((p) => p.badge).length
  const inventoryValue = products.reduce((s, p) => s + p.price, 0)

  const byCategory = categories
    .filter((c) => c.id !== 'all')
    .map((c) => ({
      id: c.id as Product['category'],
      label: c.label,
      count: products.filter((p) => p.category === c.id).length,
    }))

  const buckets = [
    { label: 'Under $50', min: 0, max: 49 },
    { label: '$50 – $100', min: 50, max: 100 },
    { label: 'Over $100', min: 101, max: Infinity },
  ]
  const priceBuckets = buckets.map((b) => {
    const count = products.filter(
      (p) => p.price >= b.min && p.price <= b.max,
    ).length
    return {
      label: b.label,
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    }
  })

  const topRated = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 5)

  const recent = [...products].slice(-5).reverse()

  return {
    total,
    avgPrice,
    avgRating,
    onSale,
    withBadge,
    inventoryValue,
    byCategory,
    priceBuckets,
    topRated,
    recent,
  }
}

export function formatCategoryLabel(category: Product['category']) {
  return getCategoryLabel(category)
}
