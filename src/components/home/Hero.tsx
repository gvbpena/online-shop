import { Link } from 'react-router-dom'
import { Button, Text } from '@mantine/core'
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react'
import { media } from '../../constants/media'
import { formatPrice } from '../../data/products'
import { useProducts } from '../../context/ProductsContext'
import { SafeImage } from '../ui/SafeImage'

const marqueeItems = [
  'STREETWEAR',
  'VAULT',
  'DROP CULTURE',
  'OVERSIZED FIT',
  'NEW HEAT',
  'SS26',
]

const stats = [
  { value: '8+', label: 'Drops live' },
  { value: '4.9', label: 'Avg rating' },
  { value: 'Free', label: 'Ship $100+' },
]

export function Hero() {
  const { products } = useProducts()
  const heroProduct = products.find((p) => p.badge) ?? products[0]

  return (
    <section className="hero-section border-b border-border bg-canvas">
      <div className="hero-grid mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="hero-copy flex flex-col justify-center">
          <Link to="/shop" className="hero-eyebrow group mb-6 w-fit">
            <span className="hero-eyebrow-tag">SS26</span>
            <span className="hero-eyebrow-line" aria-hidden />
            <span className="hero-eyebrow-label">Collection</span>
            <IconArrowRight
              size={14}
              className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent-cyan"
            />
          </Link>

          <div className="hero-index mb-3 font-mono text-xs tracking-[0.2em] text-muted">
            01 — DROP SEASON
          </div>

          <h1 className="hero-headline font-display mb-5">
            <span className="hero-headline-line block text-ink">Wear the</span>
            <span className="hero-headline-accent block">
              <span className="hero-gradient-word">block</span>
              <span className="text-ink">.</span>
            </span>
          </h1>

          <p className="hero-desc mb-7 max-w-md border-l-2 border-cyan-dark/60 pl-4 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
            Hoodies, tees, outerwear & accessories — curated streetwear with
            vault-level quality.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-2.5">
            <Button
              component={Link}
              to="/shop"
              size="sm"
              color="dark"
              radius="md"
              rightSection={<IconArrowRight size={14} />}
              className="hero-cta-primary font-medium"
            >
              Shop now
            </Button>
            <Button
              component={Link}
              to={`/product/${heroProduct.id}`}
              size="sm"
              variant="outline"
              color="gray"
              radius="md"
              className="hero-cta-secondary border-border font-medium text-ink"
            >
              Featured drop
            </Button>
          </div>

          <dl className="hero-stats">
            {stats.map((stat, i) => (
              <div key={stat.label} className="hero-stat">
                {i > 0 && <span className="hero-stat-divider" aria-hidden />}
                <div>
                  <dt className="hero-stat-value font-display">{stat.value}</dt>
                  <dd className="hero-stat-label">{stat.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual w-full lg:flex lg:items-stretch">
          <div className="hero-image-shell relative h-[min(50dvh,420px)] w-full min-h-[220px] sm:h-[60dvh] sm:min-h-0 lg:h-[70dvh]">
            <div className="hero-image-frame vercel-panel relative h-full overflow-hidden p-1.5">
              <div className="hero-image-inner relative h-full overflow-hidden rounded-[10px] bg-elevated">
                <SafeImage
                  src={media.hero}
                  alt="Streetwear collection"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <Link
              to={`/product/${heroProduct.id}`}
              className="hero-featured group"
            >
              <div className="hero-featured-thumb">
                <SafeImage
                  src={heroProduct.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="hero-featured-meta">
                  <span className="hero-featured-tag">Featured</span>
                  {heroProduct.badge && (
                    <span className="hero-featured-badge">{heroProduct.badge}</span>
                  )}
                </div>
                <Text size="sm" fw={600} className="truncate text-ink">
                  {heroProduct.name}
                </Text>
                <Text size="xs" className="text-accent-cyan font-medium">
                  {formatPrice(heroProduct.price)}
                </Text>
              </div>
              <span className="hero-featured-arrow">
                <IconArrowUpRight size={16} stroke={1.75} />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-marquee overflow-hidden border-t border-border py-3">
        <div className="home-marquee flex w-max gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="font-display shrink-0 text-muted">
              {item}
              <span className="mx-10 text-border">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
