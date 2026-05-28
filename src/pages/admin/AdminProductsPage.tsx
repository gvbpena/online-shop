import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Loader,
  Modal,
  Select,
  SimpleGrid,
  Text,
  Title,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { appNotify } from '../../utils/appNotify'
import { IconEdit, IconTrash } from '@tabler/icons-react'
import { useProducts } from '../../context/ProductsContext'
import { AdminPagination } from '../../components/admin/AdminPagination'
import { AdminToolbar } from '../../components/admin/AdminToolbar'
import { AdminBackButton } from '../../components/admin/AdminBackButton'
import { SafeImage } from '../../components/ui/SafeImage'
import {
  categories,
  formatPrice,
  getCategoryLabel,
  type Category,
} from '../../data/products'
import { usePagination } from '../../hooks/usePagination'

const DEFAULT_PAGE_SIZE = 9

export function AdminProductsPage() {
  const {
    products,
    isLoading,
    isSaving,
    deleteProduct,
    persistToJson,
    exportJson,
    resetToSeed,
  } = useProducts()

  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFilter =
    (searchParams.get('category') as Category | null) ?? 'all'

  const [search, setSearch] = useState('')
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [deleteTarget, setDeleteTarget] = useState<(typeof products)[0] | null>(
    null,
  )
  const [deleteOpen, { open: openDelete, close: closeDelete }] =
    useDisclosure(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    })
  }, [products, search, categoryFilter])

  const { page, setPage, totalPages, paginated, range } = usePagination(
    filtered,
    pageSize,
  )

  const categoryOptions = [
    { value: 'all', label: 'All categories' },
    ...categories
      .filter((c) => c.id !== 'all')
      .map((c) => ({ value: c.id, label: c.label })),
  ]

  const setCategoryFilter = (value: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') next.delete('category')
    else next.set('category', value)
    setSearchParams(next)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    deleteProduct(deleteTarget.id)
    appNotify({
      title: 'Product deleted',
      message: deleteTarget.name,
      color: 'gray',
    })
    setDeleteTarget(null)
    closeDelete()
  }

  const handlePersist = async () => {
    try {
      await persistToJson()
      appNotify({
        title: 'Saved to file',
        message: 'products.json updated on disk',
        color: 'green',
      })
    } catch (err) {
      appNotify({
        title: 'Save failed',
        message:
          err instanceof Error ? err.message : 'Run npm run dev to write JSON',
        color: 'red',
      })
    }
  }

  const handleReset = () => {
    resetToSeed()
    appNotify({
      title: 'Reset complete',
      message: 'Catalog restored from seed data',
      color: 'blue',
    })
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader color="dark" type="dots" />
      </div>
    )
  }

  return (
    <div className="admin-page mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AdminBackButton to="/admin" label="Back to dashboard" />

      <div className="mb-6 mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-eyebrow mb-1">Catalog</p>
          <Title order={1} className="font-display text-2xl sm:text-3xl">
            Products
          </Title>
          <Text size="sm" className="mt-1 text-muted">
            {products.length} total · {filtered.length} shown
          </Text>
        </div>
        <Select
          data={categoryOptions}
          value={categoryFilter}
          onChange={setCategoryFilter}
          w={{ base: '100%', sm: 200 }}
          radius="md"
          allowDeselect={false}
        />
      </div>

      <AdminToolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name, ID, or category…"
        isSaving={isSaving}
        addTo="/admin/products/new"
        onSaveJson={() => void handlePersist()}
        onExport={exportJson}
        onReset={handleReset}
      />

      {filtered.length === 0 ? (
        <div className="vercel-panel py-16 text-center">
          <Text fw={600}>No products match your filters</Text>
          <Text size="sm" c="dimmed" mt="xs">
            Try adjusting search or category
          </Text>
          {(search || categoryFilter !== 'all') && (
            <Button
              variant="subtle"
              color="gray"
              mt="md"
              onClick={() => {
                setSearch('')
                setCategoryFilter('all')
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
            {paginated.map((product) => (
              <article
                key={product.id}
                className="admin-product-card vercel-panel group overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-elevated">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {product.badge && (
                    <Badge
                      className="absolute left-3 top-3"
                      variant="filled"
                      color="dark"
                      size="sm"
                    >
                      {product.badge}
                    </Badge>
                  )}
                  {product.originalPrice && (
                    <Badge
                      className="absolute right-3 top-3"
                      variant="light"
                      color="red"
                      size="sm"
                    >
                      Sale
                    </Badge>
                  )}
                </div>

                <div className="p-4">
                  <Group
                    justify="space-between"
                    align="flex-start"
                    wrap="nowrap"
                    gap="xs"
                  >
                    <div className="min-w-0">
                      <Text
                        fw={600}
                        lineClamp={1}
                        className="font-display text-[0.9375rem]"
                      >
                        {product.name}
                      </Text>
                      <Text size="xs" className="mt-0.5 truncate text-muted">
                        {product.id} · {getCategoryLabel(product.category)}
                      </Text>
                    </div>
                    <div className="shrink-0 text-end">
                      <Text fw={600} className="text-sm">
                        {formatPrice(product.price)}
                      </Text>
                      {product.originalPrice && (
                        <Text size="xs" td="line-through" className="text-muted">
                          {formatPrice(product.originalPrice)}
                        </Text>
                      )}
                    </div>
                  </Group>

                  <Group gap={6} mt="xs">
                    <Text size="xs" className="text-muted">
                      ★ {product.rating}
                    </Text>
                    <Text size="xs" className="text-muted">
                      · {product.reviews} reviews
                    </Text>
                  </Group>

                  <Text size="xs" lineClamp={2} className="mt-2 text-muted">
                    {product.description}
                  </Text>

                  <Group gap={6} mt="md">
                    <Button
                      component={Link}
                      to={`/admin/products/${product.id}/edit`}
                      variant="light"
                      color="dark"
                      size="xs"
                      flex={1}
                      leftSection={<IconEdit size={14} />}
                    >
                      Edit
                    </Button>
                    <Button
                      component={Link}
                      to={`/product/${product.id}`}
                      variant="subtle"
                      color="gray"
                      size="xs"
                    >
                      View
                    </Button>
                    <ActionIcon
                      variant="outline"
                      color="red"
                      size="md"
                      className="border-red-200"
                      aria-label={`Delete ${product.name}`}
                      onClick={() => {
                        setDeleteTarget(product)
                        openDelete()
                      }}
                    >
                      <IconTrash size={15} />
                    </ActionIcon>
                  </Group>
                </div>
              </article>
            ))}
          </SimpleGrid>

          <AdminPagination
            page={page}
            totalPages={totalPages}
            total={filtered.length}
            range={range}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </>
      )}

      <Modal
        opened={deleteOpen}
        onClose={() => {
          closeDelete()
          setDeleteTarget(null)
        }}
        title="Delete product?"
        centered
        radius="md"
      >
        <Text size="sm" className="text-muted">
          Remove <strong className="text-ink">{deleteTarget?.name}</strong> from
          the catalog? This cannot be undone.
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="subtle" color="gray" onClick={closeDelete}>
            Cancel
          </Button>
          <Button color="red" onClick={confirmDelete}>
            Delete
          </Button>
        </Group>
      </Modal>
    </div>
  )
}
