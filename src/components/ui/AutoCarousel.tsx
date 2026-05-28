import { useRef, type ReactNode } from 'react'
import { Carousel, type CarouselProps } from '@mantine/carousel'
import { useReducedMotion } from '@mantine/hooks'
import Autoplay from 'embla-carousel-autoplay'

interface AutoCarouselProps extends CarouselProps {
  children: ReactNode
  /** Autoplay interval in ms */
  delay?: number
}

export function AutoCarousel({
  children,
  delay = 4000,
  withControls = true,
  withIndicators = true,
  controlSize = 32,
  ...props
}: AutoCarouselProps) {
  const reduceMotion = useReducedMotion()
  const autoplay = useRef(
    Autoplay({ delay, stopOnMouseEnter: true, active: !reduceMotion }),
  )

  return (
    <div className="carousel-shell">
      <Carousel
        plugins={[autoplay.current]}
        withControls={withControls}
        withIndicators={withIndicators}
        controlSize={controlSize}
        classNames={{
          root: 'carousel-root',
          controls: 'carousel-controls',
          control: 'carousel-control',
          indicators: 'carousel-indicators',
          indicator: 'carousel-indicator',
        }}
        {...props}
      >
        {children}
      </Carousel>
    </div>
  )
}
