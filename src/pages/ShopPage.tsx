import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button, Drawer, Text, Title } from '@mantine/core'
import { useDisclosure, useMediaQuery } from '@mantine/hooks'
import { IconAdjustments } from '@tabler/icons-react'
import { categories, type Category } from '../data/products'
import { useProducts } from '../context/ProductsContext'
import { ProductCard } from '../components/product/ProductCard'
import { ShopFilters, applyShopFilters } from '../components/shop/ShopFilters'

export function ShopPage() {
  const { products, searchProducts } = useProducts()
  const [searchParams] = useSearchParams()
  const [filtersOpen, { open: openFilters, close: closeFilters }] = useDisclosure(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const activeCategory = (searchParams.get('category') as Category) || 'all'
  const searchQuery = searchParams.get('q') ?? ''

  const filtered = useMemo(() => {
    let list = searchQuery ? searchProducts(searchQuery) : products
    list = applyShopFilters(list, searchParams)
    return list
  }, [searchQuery, searchParams, products, searchProducts])

  const activeLabel =
    categories.find((c) => c.id === activeCategory)?.label ?? 'All'

  const activeFilterCount =
    (activeCategory !== 'all' ? 1 : 0) +
    searchParams.getAll('size').length +
    searchParams.getAll('color').length +
    searchParams.getAll('price').length

  return (
    <div className="shop-page safe-bottom mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 2xl:max-w-[100rem]">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Title order={1} className="font-display mb-1 text-2xl sm:text-3xl">
            <span className="text-accent-blue">Shop</span>
          </Title>
          {searchQuery ? (
            <Text size="sm" className="text-muted">
              &quot;{searchQuery}&quot; — {filtered.length} result
              {filtered.length !== 1 ? 's' : ''}
              {' · '}
              <Link to="/shop" className="text-link-accent hover:underline">
                Clear search
              </Link>
            </Text>
          ) : (
            <Text size="sm" className="text-muted">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              {activeCategory !== 'all' && ` · ${activeLabel}`}
            </Text>
          )}
        </div>

        {!isDesktop && (
          <Button
            variant="outline"
            color="gray"
            size="xs"
            leftSection={<IconAdjustments size={14} />}
            onClick={openFilters}
            className="border-border"
          >
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Button>
        )}
      </div>

      <div className="flex gap-5 lg:gap-6">
        {isDesktop && (
          <aside className="w-44 shrink-0 xl:w-48">
            <div className="sticky top-20">
              <ShopFilters />
            </div>
          </aside>
        )}

        <div className="min-w-0 flex-1">
          {filtered.length > 0 ? (
            <div className="shop-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} compact />
              ))}
            </div>
          ) : (
            <div className="vercel-panel py-10 text-center">
              <Text size="sm" fw={600}>
                No products found
              </Text>
              <Text size="sm" c="dimmed" mt="xs">
                Try adjusting your filters
              </Text>
              {(searchQuery || activeFilterCount > 0) && (
                <Text size="sm" c="dimmed" mt="xs">
                  <Link to="/shop" className="text-link-accent hover:underline">
                    View all products
                  </Link>
                </Text>
              )}
            </div>
          )}
        </div>
      </div>

      {!isDesktop && (
        <Drawer
          opened={filtersOpen}
          onClose={closeFilters}
          position="left"
          size="xs"
          padding="md"
          title="Filters"
        >
          <ShopFilters onClose={closeFilters} />
        </Drawer>
      )}
    </div>
  )
}
