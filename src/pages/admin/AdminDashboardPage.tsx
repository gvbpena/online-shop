import { Link } from 'react-router-dom'
import {
  Badge,
  Button,
  Group,
  Loader,
  Progress,
  SimpleGrid,
  Text,
  Title,
} from '@mantine/core'
import {
  IconArrowRight,
  IconChartBar,
  IconPackage,
  IconStar,
  IconTag,
  IconTrendingUp,
} from '@tabler/icons-react'
import { useProducts } from '../../context/ProductsContext'
import { formatPrice } from '../../data/products'
import { getAdminStats } from '../../utils/adminStats'
import { SafeImage } from '../../components/ui/SafeImage'

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent,
}: {
  label: string
  value: string
  hint?: string
  icon: typeof IconPackage
  accent?: 'cyan' | 'blue' | 'default'
}) {
  return (
    <div className={`admin-stat-card vercel-panel p-5 ${accent ? `admin-stat-card--${accent}` : ''}`}>
      <Group justify="space-between" align="flex-start" mb="md">
        <div className="admin-stat-icon">
          <Icon size={18} stroke={1.5} />
        </div>
      </Group>
      <Text className="admin-stat-value">{value}</Text>
      <Text size="sm" fw={500} mt={4}>
        {label}
      </Text>
      {hint && (
        <Text size="xs" className="mt-1 text-muted">
          {hint}
        </Text>
      )}
    </div>
  )
}

export function AdminDashboardPage() {
  const { products, isLoading } = useProducts()
  const stats = getAdminStats(products)

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader color="dark" type="dots" />
      </div>
    )
  }

  const maxCategory = Math.max(...stats.byCategory.map((c) => c.count), 1)

  return (
    <div className="admin-page mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="admin-hero vercel-panel mb-8 overflow-hidden p-6 sm:p-8">
        <div className="admin-hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow mb-2">Overview</p>
            <Title order={1} className="font-display mb-2 text-2xl sm:text-3xl">
              Dashboard
            </Title>
            <Text size="sm" className="max-w-lg text-muted">
              Catalog health at a glance. Manage inventory from the products
              page.
            </Text>
          </div>
          <Group gap="xs">
            <Button
              component={Link}
              to="/admin/products/new"
              variant="outline"
              color="gray"
              className="border-border"
            >
              Add product
            </Button>
            <Button
              component={Link}
              to="/admin/products"
              color="dark"
              rightSection={<IconArrowRight size={16} />}
            >
              Manage products
            </Button>
          </Group>
        </div>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <StatCard
          icon={IconPackage}
          label="Total products"
          value={String(stats.total)}
          hint="Active in catalog"
          accent="cyan"
        />
        <StatCard
          icon={IconTrendingUp}
          label="Avg price"
          value={formatPrice(Math.round(stats.avgPrice))}
          hint={`${formatPrice(stats.inventoryValue)} catalog value`}
          accent="blue"
        />
        <StatCard
          icon={IconStar}
          label="Avg rating"
          value={stats.avgRating.toFixed(1)}
          hint="Across all listings"
        />
        <StatCard
          icon={IconTag}
          label="On sale"
          value={String(stats.onSale)}
          hint={`${stats.withBadge} with badges`}
        />
      </SimpleGrid>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="vercel-panel p-5 lg:col-span-3">
          <Group justify="space-between" mb="lg">
            <div>
              <Text fw={600} className="font-display">
                By category
              </Text>
              <Text size="xs" className="text-muted">
                Distribution across your catalog
              </Text>
            </div>
            <IconChartBar size={18} className="text-muted" stroke={1.5} />
          </Group>
          <div className="space-y-4">
            {stats.byCategory.map((cat) => (
              <div key={cat.id}>
                <Group justify="space-between" mb={6}>
                  <Text size="sm" fw={500}>
                    {cat.label}
                  </Text>
                  <Text size="sm" className="text-muted">
                    {cat.count}{' '}
                    <span className="text-xs">
                      ({stats.total > 0 ? Math.round((cat.count / stats.total) * 100) : 0}%)
                    </span>
                  </Text>
                </Group>
                <div className="admin-bar-track">
                  <div
                    className="admin-bar-fill"
                    style={{ width: `${(cat.count / maxCategory) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="vercel-panel p-5 lg:col-span-2">
          <Text fw={600} className="font-display mb-1">
            Price ranges
          </Text>
          <Text size="xs" className="mb-5 text-muted">
            How products are priced
          </Text>
          <div className="space-y-4">
            {stats.priceBuckets.map((bucket) => (
              <div key={bucket.label}>
                <Group justify="space-between" mb={4}>
                  <Text size="sm">{bucket.label}</Text>
                  <Text size="xs" className="text-muted">
                    {bucket.count} · {bucket.pct}%
                  </Text>
                </Group>
                <Progress
                  value={bucket.pct}
                  size="sm"
                  radius="xl"
                  color="dark"
                  className="admin-progress"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="vercel-panel p-5">
          <Group justify="space-between" mb="md">
            <Text fw={600} className="font-display">
              Top rated
            </Text>
            <Badge variant="light" color="gray" size="sm">
              By rating
            </Badge>
          </Group>
          <ul className="admin-list divide-y divide-border">
            {stats.topRated.map((product, i) => (
              <li key={product.id} className="admin-list-item flex gap-3 py-3">
                <span className="admin-rank">{i + 1}</span>
                <SafeImage
                  src={product.image}
                  alt=""
                  className="h-11 w-9 shrink-0 rounded-md border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Text size="sm" fw={500} lineClamp={1}>
                    {product.name}
                  </Text>
                  <Text size="xs" className="text-muted">
                    {product.rating} · {product.reviews} reviews
                  </Text>
                </div>
                <Text size="sm" fw={600} className="shrink-0">
                  {formatPrice(product.price)}
                </Text>
              </li>
            ))}
          </ul>
        </div>

        <div className="vercel-panel p-5">
          <Group justify="space-between" mb="md">
            <Text fw={600} className="font-display">
              Quick actions
            </Text>
          </Group>
          <div className="space-y-2">
            <Button
              component={Link}
              to="/admin/products"
              variant="light"
              color="dark"
              fullWidth
              justify="space-between"
              rightSection={<IconArrowRight size={14} />}
            >
              View all products ({stats.total})
            </Button>
            <Button
              component={Link}
              to="/shop"
              variant="outline"
              color="gray"
              fullWidth
              className="border-border"
            >
              Preview storefront
            </Button>
          </div>

          <Text fw={600} size="sm" className="font-display mb-3 mt-6">
            Categories
          </Text>
          <div className="flex flex-wrap gap-2">
            {stats.byCategory.map((cat) => (
              <Link
                key={cat.id}
                to={`/admin/products?category=${cat.id}`}
                className="admin-chip"
              >
                {cat.label}
                <span className="admin-chip-count">{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
