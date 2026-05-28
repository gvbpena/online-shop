import { Link } from 'react-router-dom'
import { Button, Text, Title, ActionIcon } from '@mantine/core'
import {
  IconTrash,
  IconShoppingBag,
  IconArrowLeft,
  IconMinus,
  IconPlus,
  IconArrowRight,
} from '@tabler/icons-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import { SafeImage } from '../components/ui/SafeImage'

const FREE_SHIPPING_THRESHOLD = 100

export function CartPage() {
  const { items, subtotal, itemCount, updateQuantity, removeItem, clearCart } =
    useCart()
  const shipping =
    items.length > 0 ? (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10) : 0
  const total = subtotal + shipping
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const freeShippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
  )

  if (items.length === 0) {
    return (
      <div className="cart-page cart-page-empty mx-auto max-w-md px-4 py-12 text-center sm:py-16">
        <div className="cart-empty-icon mx-auto mb-4">
          <IconShoppingBag size={28} stroke={1.5} />
        </div>
        <Title order={2} className="font-display mb-2 text-xl text-ink">
          Your bag is empty
        </Title>
        <Text size="sm" c="dimmed" className="mb-6">
          Add pieces from the shop to see them here.
        </Text>
        <Button
          component={Link}
          to="/shop"
          color="dark"
          radius="md"
          size="sm"
          className="font-medium"
        >
          Continue shopping
        </Button>
      </div>
    )
  }

  return (
    <div className="cart-page cart-page--with-mobile-bar mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="cart-page-header mb-5">
        <Button
          component={Link}
          to="/shop"
          variant="subtle"
          color="gray"
          size="compact-sm"
          leftSection={<IconArrowLeft size={14} />}
          className="-ml-2 text-muted"
        >
          Continue shopping
        </Button>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Title order={1} className="font-display text-2xl text-ink sm:text-[1.625rem]">
              Shopping bag
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              {itemCount} item{itemCount !== 1 ? 's' : ''} ·{' '}
              {items.length} line{items.length !== 1 ? 's' : ''}
            </Text>
          </div>

          <nav className="cart-steps" aria-label="Checkout progress">
            <span className="cart-step cart-step-active">Bag</span>
            <span className="cart-step-sep" aria-hidden />
            <span className="cart-step">Checkout</span>
            <span className="cart-step-sep" aria-hidden />
            <span className="cart-step">Complete</span>
          </nav>
        </div>
      </div>

      <div className="cart-layout grid gap-6 lg:grid-cols-[1fr_280px] lg:gap-8 xl:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className="vercel-panel cart-table overflow-hidden">
            <div className="cart-table-head" role="row">
              <span role="columnheader">Product</span>
              <span role="columnheader" className="text-end">
                Price
              </span>
              <span role="columnheader" className="text-center">
                Qty
              </span>
              <span role="columnheader" className="text-end">
                Total
              </span>
              <span role="columnheader" className="sr-only">
                Remove
              </span>
            </div>

            <ul className="cart-table-body list-none p-0 m-0">
              {items.map(({ product, quantity, size }) => {
                const lineTotal = product.price * quantity

                return (
                  <li
                    key={`${product.id}-${size}`}
                    className="cart-row"
                  >
                    <div className="cart-row-product">
                      <Link
                        to={`/product/${product.id}`}
                        className="cart-row-thumb"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="cart-row-details min-w-0">
                        <Link to={`/product/${product.id}`}>
                          <Text
                            size="sm"
                            fw={600}
                            className="line-clamp-2 text-ink hover:text-muted"
                          >
                            {product.name}
                          </Text>
                        </Link>
                        <Text size="xs" c="dimmed" className="mt-0.5 capitalize">
                          {product.category}
                          <span className="mx-1 text-border">·</span>
                          {product.color}
                        </Text>
                        <Text size="xs" c="dimmed" className="mt-0.5">
                          Size{' '}
                          <span className="font-medium text-ink">{size}</span>
                        </Text>
                        <Text
                          size="xs"
                          className="cart-row-mobile-price mt-1 font-medium text-ink lg:hidden"
                        >
                          {formatPrice(product.price)} each
                        </Text>
                      </div>
                    </div>

                    <div className="cart-row-unit text-end">
                      <Text size="sm" className="text-ink tabular-nums">
                        {formatPrice(product.price)}
                      </Text>
                    </div>

                    <div className="cart-row-qty flex flex-wrap items-center gap-3">
                      <div className="cart-qty-control">
                        <ActionIcon
                          variant="outline"
                          color="gray"
                          size="sm"
                          radius="md"
                          className="cart-qty-btn border-border"
                          onClick={() =>
                            updateQuantity(product.id, size, quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          disabled={quantity <= 1}
                        >
                          <IconMinus size={12} />
                        </ActionIcon>
                        <span className="cart-qty-value tabular-nums">
                          {quantity}
                        </span>
                        <ActionIcon
                          variant="outline"
                          color="gray"
                          size="sm"
                          radius="md"
                          className="cart-qty-btn border-border"
                          onClick={() =>
                            updateQuantity(product.id, size, quantity + 1)
                          }
                          aria-label="Increase quantity"
                          disabled={quantity >= 10}
                        >
                          <IconPlus size={12} />
                        </ActionIcon>
                      </div>
                      <Text
                        size="sm"
                        fw={600}
                        className="cart-row-mobile-total text-ink tabular-nums lg:hidden"
                      >
                        {formatPrice(lineTotal)}
                      </Text>
                    </div>

                    <div className="cart-row-total text-end">
                      <Text size="sm" fw={600} className="text-ink tabular-nums">
                        {formatPrice(lineTotal)}
                      </Text>
                    </div>

                    <div className="cart-row-remove">
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        size="sm"
                        onClick={() => removeItem(product.id, size)}
                        aria-label={`Remove ${product.name}`}
                        className="text-muted hover:text-hot"
                      >
                        <IconTrash size={15} />
                      </ActionIcon>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="mt-3 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            Clear bag
          </button>
        </div>

        <aside className="cart-summary vercel-panel hidden h-fit lg:block lg:sticky lg:top-20">
          <Text size="sm" fw={600} className="mb-3 text-ink">
            Order summary
          </Text>

          {subtotal < FREE_SHIPPING_THRESHOLD && (
            <div className="cart-shipping-progress mb-4">
              <div className="mb-1.5 flex justify-between gap-2 text-xs">
                <span className="text-muted">Free shipping progress</span>
                <span className="font-medium text-ink tabular-nums">
                  {formatPrice(amountToFreeShipping)} left
                </span>
              </div>
              <div className="cart-shipping-bar">
                <span
                  className="cart-shipping-bar-fill"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
              <Text size="xs" c="dimmed" mt={6}>
                Free standard shipping on orders over{' '}
                {formatPrice(FREE_SHIPPING_THRESHOLD)}
              </Text>
            </div>
          )}

          <dl className="cart-summary-lines m-0">
            <div className="cart-summary-line">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="cart-summary-line">
              <dt>Shipping</dt>
              <dd className="tabular-nums">
                {shipping === 0 ? (
                  <span className="text-accent-cyan font-medium">Free</span>
                ) : (
                  formatPrice(shipping)
                )}
              </dd>
            </div>
            <div className="cart-summary-line">
              <dt>Estimated tax</dt>
              <dd className="text-muted">Calculated at checkout</dd>
            </div>
          </dl>

          <div className="cart-summary-total">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>

          <Text size="xs" c="dimmed" className="mb-3 leading-relaxed">
            Prices in USD. Duties and taxes may apply for international orders.
          </Text>

          <Button
            component={Link}
            to="/checkout"
            fullWidth
            size="sm"
            color="dark"
            radius="md"
            rightSection={<IconArrowRight size={14} />}
            className="font-medium"
          >
            Proceed to checkout
          </Button>

          <Button
            component={Link}
            to="/shop"
            fullWidth
            variant="subtle"
            color="gray"
            size="compact-sm"
            mt="xs"
            className="text-muted"
          >
            Add more items
          </Button>
        </aside>
      </div>

      <div className="cart-mobile-bar lg:hidden" aria-label="Quick checkout">
        <div className="min-w-0">
          <Text size="xs" c="dimmed">
            Total
          </Text>
          <Text fw={700} className="tabular-nums text-ink">
            {formatPrice(total)}
          </Text>
        </div>
        <Button
          component={Link}
          to="/checkout"
          size="sm"
          color="dark"
          radius="md"
          rightSection={<IconArrowRight size={14} />}
          className="shrink-0 font-medium"
        >
          Checkout
        </Button>
      </div>
    </div>
  )
}
