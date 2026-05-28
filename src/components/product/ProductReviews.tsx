import { Group, Text } from '@mantine/core'
import { IconStar } from '@tabler/icons-react'
import type { Review } from '../../data/reviews'

function formatReviewDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

function formatReviewCount(count: number): string {
  return new Intl.NumberFormat(undefined).format(count)
}

interface ProductReviewsProps {
  reviews: Review[]
  aggregateRating?: number
  reviewCount?: number
}

export function ProductReviews({
  reviews,
  aggregateRating,
  reviewCount,
}: ProductReviewsProps) {
  if (reviews.length === 0) return null

  const showSummary =
    aggregateRating != null && reviewCount != null && reviewCount > 0

  return (
    <div className="product-reviews-panel">
      <div className="product-reviews-header">
        <h2 id="reviews-heading" className="product-section-title">
          Customer reviews
        </h2>
        {showSummary && (
          <div className="product-reviews-summary" aria-label="Overall rating">
            <Text className="product-reviews-score tabular-nums">
              {aggregateRating.toFixed(1)}
            </Text>
            <div>
              <Group gap={3} wrap="nowrap" mb={2}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar
                    key={i}
                    size={13}
                    className={
                      i < Math.floor(aggregateRating)
                        ? 'fill-ink text-ink'
                        : 'text-border'
                    }
                    aria-hidden
                  />
                ))}
              </Group>
              <Text size="xs" c="dimmed" className="tabular-nums">
                Based on {formatReviewCount(reviewCount)} reviews
              </Text>
            </div>
          </div>
        )}
      </div>

      <ul className="product-reviews-list">
        {reviews.map((review) => (
          <li key={review.id} className="product-review-item">
            <header className="product-review-meta">
              <Text size="sm" fw={600} component="span">
                {review.author}
              </Text>
              <Text size="xs" c="dimmed" component="time" dateTime={review.date}>
                {formatReviewDate(review.date)}
              </Text>
              <Group gap={2} component="span" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar
                    key={i}
                    size={11}
                    className={
                      i < review.rating ? 'fill-ink text-ink' : 'text-border'
                    }
                    aria-hidden
                  />
                ))}
              </Group>
            </header>
            <Text size="sm" fw={500} className="mb-1">
              {review.title}
            </Text>
            <Text size="sm" c="dimmed" className="leading-relaxed">
              {review.body}
            </Text>
          </li>
        ))}
      </ul>
    </div>
  )
}
