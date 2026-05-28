import { useSearchParams } from 'react-router-dom'
import {
  Accordion,
  Button,
  Checkbox,
  Radio,
  Stack,
  Text,
} from '@mantine/core'
import {
  categories,
  getPriceRangeMax,
  getProductSizes,
  PRICE_RANGES,
  type Category,
  type Product,
} from '../../data/products'
import { useProducts } from '../../context/ProductsContext'

const COLOR_SWATCH: Record<string, string> = {
  Black: '#171717',
  White: '#f5f5f5',
  Gray: '#9ca3af',
  Navy: '#1e3a5f',
  Blue: '#3b82f6',
  Olive: '#6b7280',
  Gold: '#ca8a04',
}

interface ShopFiltersProps {
  onClose?: () => void
}

export function ShopFilters({ onClose }: ShopFiltersProps) {
  const { getAllFilterSizes, getAllFilterColors } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = (searchParams.get('category') as Category) || 'all'
  const selectedSizes = searchParams.getAll('size')
  const selectedColors = searchParams.getAll('color')
  const selectedPrices = searchParams.getAll('price')

  const sizes = getAllFilterSizes()
  const colors = getAllFilterColors()

  const updateParams = (next: URLSearchParams) => {
    const q = searchParams.get('q')
    if (q) next.set('q', q)
    setSearchParams(next)
  }

  const setCategory = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'all') next.delete('category')
    else next.set('category', value)
    updateParams(next)
  }

  const toggleMulti = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    const current = next.getAll(key)
    next.delete(key)
    if (current.includes(value)) {
      current.filter((v) => v !== value).forEach((v) => next.append(key, v))
    } else {
      current.forEach((v) => next.append(key, v))
      next.append(key, value)
    }
    updateParams(next)
  }

  const clearFilters = () => {
    const next = new URLSearchParams()
    const q = searchParams.get('q')
    if (q) next.set('q', q)
    setSearchParams(next)
    onClose?.()
  }

  const hasFilters =
    activeCategory !== 'all' ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    selectedPrices.length > 0

  return (
    <div className={onClose ? '' : 'vercel-panel filter-sidebar p-3'}>
      <div className="mb-2 flex items-center justify-between gap-2">
        {!onClose && (
          <Text size="sm" fw={600} className="text-ink">
            Filters
          </Text>
        )}
        {hasFilters && (
          <Button
            variant="subtle"
            size="compact-xs"
            color="gray"
            onClick={clearFilters}
            className={onClose ? 'ml-auto' : ''}
            fz="sm"
          >
            Clear all
          </Button>
        )}
      </div>

      <Accordion
        multiple
        defaultValue={[]}
        variant="separated"
        radius="md"
        chevronSize={12}
        classNames={{
          item: 'filter-accordion-item',
          control: 'filter-accordion-control',
          panel: 'filter-accordion-panel',
          content: 'filter-accordion-content',
          label: 'filter-accordion-label',
        }}
      >
        <Accordion.Item value="category">
          <Accordion.Control>Category</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group value={activeCategory} onChange={setCategory}>
              <Stack gap={4}>
                {categories.map((cat) => (
                  <Radio
                    key={cat.id}
                    value={cat.id}
                    label={cat.label}
                    size="sm"
                    color="dark"
                    styles={{ label: { fontSize: '0.8125rem' } }}
                  />
                ))}
              </Stack>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="size">
          <Accordion.Control>Size</Accordion.Control>
          <Accordion.Panel>
            <Stack gap={4}>
              {sizes.map((size) => (
                <Checkbox
                  key={size}
                  label={size}
                  size="sm"
                  color="dark"
                  checked={selectedSizes.includes(size)}
                  onChange={() => toggleMulti('size', size)}
                  styles={{ label: { fontSize: '0.8125rem' } }}
                />
              ))}
            </Stack>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="color">
          <Accordion.Control>Color</Accordion.Control>
          <Accordion.Panel>
            <Stack gap={4}>
              {colors.map((color) => (
                <Checkbox
                  key={color}
                  size="sm"
                  color="dark"
                  checked={selectedColors.includes(color)}
                  onChange={() => toggleMulti('color', color)}
                  label={
                    <span className="flex items-center gap-1.5 text-[0.8125rem]">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-border"
                        style={{ backgroundColor: COLOR_SWATCH[color] ?? '#ccc' }}
                      />
                      {color}
                    </span>
                  }
                />
              ))}
            </Stack>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="price">
          <Accordion.Control>Price</Accordion.Control>
          <Accordion.Panel>
            <Stack gap={4}>
              {PRICE_RANGES.map((range) => (
                <Checkbox
                  key={range.id}
                  label={range.label}
                  size="sm"
                  color="dark"
                  checked={selectedPrices.includes(range.id)}
                  onChange={() => toggleMulti('price', range.id)}
                  styles={{ label: { fontSize: '0.8125rem' } }}
                />
              ))}
            </Stack>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      {onClose && (
        <Button fullWidth mt="sm" color="dark" radius="md" size="sm" onClick={onClose}>
          Show results
        </Button>
      )}
    </div>
  )
}

export function applyShopFilters(
  list: Product[],
  params: URLSearchParams,
): Product[] {
  const category = (params.get('category') as Category) || 'all'
  const sizes = params.getAll('size')
  const colors = params.getAll('color')
  const prices = params.getAll('price')

  return list.filter((product) => {
    if (category !== 'all' && product.category !== category) return false

    if (sizes.length > 0) {
      const productSizes = getProductSizes(product)
      if (!sizes.some((s) => productSizes.includes(s))) return false
    }

    if (colors.length > 0 && !colors.includes(product.color)) return false

    if (prices.length > 0) {
      const inRange = prices.some((id) => {
        const range = PRICE_RANGES.find((r) => r.id === id)
        if (!range) return false
        return (
          product.price >= range.min && product.price <= getPriceRangeMax(range)
        )
      })
      if (!inRange) return false
    }

    return true
  })
}
