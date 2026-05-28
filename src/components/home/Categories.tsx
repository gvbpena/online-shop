import { Link } from 'react-router-dom'
import { Carousel } from '@mantine/carousel'
import { IconArrowUpRight } from '@tabler/icons-react'
import { media } from '../../constants/media'
import { SafeImage } from '../ui/SafeImage'
import { AutoCarousel } from '../ui/AutoCarousel'
import { SectionHeader } from './SectionHeader'

const categoryCards = [
  {
    title: 'Tops',
    description: 'Hoodies & tees',
    image: media.categories.tops,
    href: '/shop?category=tops',
  },
  {
    title: 'Bottoms',
    description: 'Pants & denim',
    image: media.categories.bottoms,
    href: '/shop?category=bottoms',
  },
  {
    title: 'Outerwear',
    description: 'Jackets & coats',
    image: media.categories.outerwear,
    href: '/shop?category=outerwear',
  },
  {
    title: 'Accessories',
    description: 'Caps & jewelry',
    image: media.categories.accessories,
    href: '/shop?category=accessories',
  },
]

export function Categories() {
  return (
    <section className="section-block">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Shop by"
          title="Categories"
          linkTo="/shop"
          linkLabel="View all"
        />

        <AutoCarousel
          slideSize={{ base: '78%', sm: '42%', md: '30%', lg: '24%' }}
          slideGap="md"
          emblaOptions={{ loop: true, align: 'start', dragFree: true }}
          delay={4200}
        >
          {categoryCards.map((cat) => (
            <Carousel.Slide key={cat.title}>
              <Link
                to={cat.href}
                className="vercel-panel interactive-lift group flex flex-col overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-elevated">
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    className="motion-image h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="carousel-card-copy flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="carousel-card-title line-clamp-1">{cat.title}</p>
                    <p className="carousel-card-desc line-clamp-1">{cat.description}</p>
                  </div>
                  <IconArrowUpRight
                    size={15}
                    className="shrink-0 text-muted transition-[transform,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
              </Link>
            </Carousel.Slide>
          ))}
        </AutoCarousel>
      </div>
    </section>
  )
}
