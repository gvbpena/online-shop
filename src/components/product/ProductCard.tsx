import { Link } from 'react-router-dom'
import { Badge, Button, Group, Text } from '@mantine/core'
import { IconStar } from '@tabler/icons-react'
import type { Product } from '../../data/products'
import { formatPrice, getProductSizes } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { appNotify } from '../../utils/appNotify'
import { SafeImage } from '../ui/SafeImage'

interface ProductCardProps {
  product: Product
  /** Tighter layout for shop grid */
  compact?: boolean
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAdd = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    const sizes = getProductSizes(product)
    const defaultSize = sizes[1] ?? sizes[0]
    addItem(product, 1, defaultSize)
    appNotify({
      title: 'Added to cart',
      message: `${product.name} is in your cart`,
      color: 'green',
    })
  }

  return (
    <article
      className={`vercel-panel interactive-lift group flex flex-col overflow-hidden ${compact ? 'product-card-compact' : ''}`}
    >
      <Link
        to={`/product/${product.id}`}
        className="relative block overflow-hidden bg-elevated"
        aria-label={`View ${product.name}`}
      >
        <div
          className={
            compact ? 'product-card-compact-image overflow-hidden' : 'aspect-[4/5] overflow-hidden'
          }
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="motion-image h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        {product.badge && (
          <Badge
            className={
              compact
                ? 'absolute top-2 left-2 text-[0.625rem]'
                : 'absolute top-3 left-3 text-sm'
            }
            color={product.badge === 'Sale' ? 'red' : 'dark'}
            variant="filled"
            radius="sm"
          >
            {product.badge}
          </Badge>
        )}
      </Link>

      <div
        className={`flex flex-1 flex-col border-t border-border ${compact ? 'p-2.5' : 'p-3.5'}`}
      >
        <Text
          size="xs"
          c="dimmed"
          tt="uppercase"
          mb={compact ? 2 : 4}
          className="tracking-wide"
        >
          {product.category}
        </Text>
        <Link to={`/product/${product.id}`}>
          <Text
            component="h3"
            fw={500}
            size={compact ? 'xs' : 'sm'}
            className={`line-clamp-2 text-ink transition-colors group-hover:text-muted ${compact ? 'mb-1' : 'mb-1.5'}`}
          >
            {product.name}
          </Text>
        </Link>

        {!compact && (
          <Group gap={4} mb="sm">
            <IconStar size={12} className="fill-ink text-ink" />
            <Text size="xs" c="dimmed">
              {product.rating} · {product.reviews}
            </Text>
          </Group>
        )}

        <Group
          justify="space-between"
          align="center"
          mb={compact ? 'xs' : 'sm'}
          mt={compact ? 2 : 0}
        >
          <Text fw={600} size={compact ? 'sm' : 'md'} className="text-ink">
            {formatPrice(product.price)}
          </Text>
          {product.originalPrice && (
            <Text size="xs" c="dimmed" td="line-through">
              {formatPrice(product.originalPrice)}
            </Text>
          )}
        </Group>

        <Group gap={compact ? 4 : 'xs'} mt="auto" grow>
          <Button
            component={Link}
            to={`/product/${product.id}`}
            variant="outline"
            color="gray"
            size={compact ? 'xs' : 'sm'}
            radius="md"
            className={
              compact
                ? 'h-7 border-border text-xs font-medium'
                : 'h-9 border-border text-sm font-medium'
            }
            fullWidth
          >
            Details
          </Button>
          <Button
            size={compact ? 'xs' : 'sm'}
            color="dark"
            radius="md"
            className={compact ? 'h-7 text-xs font-medium' : 'h-9 text-sm font-medium'}
            onClick={handleAdd}
            fullWidth
          >
            Add
          </Button>
        </Group>
      </div>
    </article>
  )
}
