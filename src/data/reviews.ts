import reviewsJson from './reviews.json'

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  date: string
  title: string
  body: string
}

export const reviews = reviewsJson as Review[]

export function getReviewsByProductId(productId: string): Review[] {
  return reviews
    .filter((r) => r.productId === productId)
    .sort((a, b) => b.date.localeCompare(a.date))
}
