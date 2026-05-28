import { Carousel } from '@mantine/carousel'
import { useProducts } from '../../context/ProductsContext'
import { ProductCard } from '../product/ProductCard'
import { AutoCarousel } from '../ui/AutoCarousel'
import { SectionHeader } from './SectionHeader'

export function FeaturedProducts() {
  const { products } = useProducts()
  const featured = products.filter((p) => p.badge)

  return (
    <section className="section-block">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curated"
          title="Featured drops"
          linkTo="/shop"
          linkLabel="View all"
        />

        <AutoCarousel
          slideSize={{ base: '82%', sm: '48%', md: '33.333%', lg: '25%' }}
          slideGap="md"
          emblaOptions={{ loop: true, align: 'start', dragFree: true }}
          delay={4500}
        >
          {featured.map((product) => (
            <Carousel.Slide key={product.id}>
              <ProductCard product={product} />
            </Carousel.Slide>
          ))}
        </AutoCarousel>
      </div>
    </section>
  )
}
