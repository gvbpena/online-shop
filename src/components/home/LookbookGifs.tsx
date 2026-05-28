import { Carousel } from '@mantine/carousel'
import { media } from '../../constants/media'
import { SafeImage } from '../ui/SafeImage'
import { AutoCarousel } from '../ui/AutoCarousel'
import { SectionHeader } from './SectionHeader'

const lookbookImages = [
  media.lookbook.highlight,
  ...media.lookbook.tiles,
]

export function LookbookGifs() {
  return (
    <section className="section-block section-block-muted border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visuals"
          title="Lookbook"
          linkTo="/shop"
          linkLabel="Shop the fit"
        />

        <AutoCarousel
          slideSize={{ base: '85%', sm: '55%', md: '40%', lg: '33.333%' }}
          slideGap="md"
          emblaOptions={{ loop: true, align: 'start' }}
          delay={5000}
        >
          {lookbookImages.map((src, i) => (
            <Carousel.Slide key={i}>
              <div className="vercel-panel overflow-hidden p-1.5 transition-shadow hover:border-border-hover">
                <SafeImage
                  src={src}
                  alt={`Lookbook ${i + 1}`}
                  className="aspect-[4/3] w-full rounded-[10px] object-cover"
                  loading="lazy"
                />
              </div>
            </Carousel.Slide>
          ))}
        </AutoCarousel>
      </div>
    </section>
  )
}
