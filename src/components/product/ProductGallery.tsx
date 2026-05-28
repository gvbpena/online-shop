import { useState } from 'react'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { ImageMagnifier } from './ImageMagnifier'
import { SafeImage } from '../ui/SafeImage'

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomOpen, { open: openZoom, close: closeZoom }] = useDisclosure(false)

  if (images.length === 0) return null

  const hasMultiple = images.length > 1
  const activeSrc = images[activeIndex]
  const alt = `${productName} — ${activeIndex + 1}`

  const thumbnails = hasMultiple ? (
    <div className="product-gallery-thumbs shrink-0 sm:order-2">
      <div
        className="flex flex-row gap-2 overflow-x-auto px-0.5 py-0.5 sm:w-[4.25rem] sm:flex-col sm:overflow-x-hidden sm:overflow-y-visible"
        role="tablist"
        aria-label="Product photos"
      >
        {images.map((img, i) => {
          const isActive = activeIndex === i
          return (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Photo ${i + 1} of ${images.length}`}
              onClick={() => setActiveIndex(i)}
              className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                isActive
                  ? 'border-cyan-dark shadow-md ring-2 ring-blue/20 sm:scale-[1.02]'
                  : 'border-border opacity-80 hover:border-cyan/40 hover:opacity-100'
              } h-14 w-14 sm:h-[3.25rem] sm:w-full`}
            >
              <SafeImage
                src={img}
                alt=""
                className="h-full w-full object-cover"
                draggable={false}
              />
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 bg-ink/90 py-0.5 text-[10px] font-bold text-white sm:text-xs">
                  {i + 1}/{images.length}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  ) : null

  return (
    <>
      <div className="product-gallery flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-3">
        <div className="product-gallery-main-wrap min-w-0 flex-1 sm:order-1">
          <div className="product-gallery-main vercel-panel bg-elevated p-1.5">
            <button
              type="button"
              onClick={openZoom}
              className="block w-full [@media(hover:hover)]:hidden"
              aria-label="View full size"
            >
              <SafeImage
                src={activeSrc}
                alt={alt}
                className="product-gallery-image"
                draggable={false}
              />
            </button>

            <div className="hidden w-full [@media(hover:hover)]:block">
              <ImageMagnifier
                key={activeSrc}
                src={activeSrc}
                alt={alt}
                zoomLevel={2.5}
                lensSize={160}
              />
            </div>
          </div>
        </div>

        {thumbnails}
      </div>

      <Modal
        opened={zoomOpen}
        onClose={closeZoom}
        size="auto"
        padding={0}
        centered
        withCloseButton
        title={productName}
        styles={{ body: { padding: 0 } }}
      >
        <SafeImage
          src={activeSrc}
          alt={alt}
          className="max-h-[85vh] w-full object-contain bg-elevated"
        />
        {hasMultiple && (
          <div className="flex gap-2 overflow-x-auto border-t border-border p-3">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                  activeIndex === i ? 'border-cyan-dark' : 'border-border'
                }`}
              >
                <SafeImage src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </Modal>
    </>
  )
}
