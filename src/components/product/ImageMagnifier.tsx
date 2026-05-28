import { useCallback, useRef, useState } from 'react'

interface ImageMagnifierProps {
  src: string
  alt: string
  zoomLevel?: number
  lensSize?: number
}

export function ImageMagnifier({
  src,
  alt,
  zoomLevel = 2.5,
  lensSize = 150,
}: ImageMagnifierProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [lens, setLens] = useState({
    left: 0,
    top: 0,
    bgX: 0,
    bgY: 0,
    bgW: 0,
    bgH: 0,
  })

  const updateLens = useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const cw = rect.width
      const ch = rect.height
      const half = lensSize / 2

      let x = clientX - rect.left
      let y = clientY - rect.top

      x = Math.max(half, Math.min(cw - half, x))
      y = Math.max(half, Math.min(ch - half, y))

      const bgW = cw * zoomLevel
      const bgH = ch * zoomLevel

      setLens({
        left: x - half,
        top: y - half,
        bgX: -(x * zoomLevel - half),
        bgY: -(y * zoomLevel - half),
        bgW,
        bgH,
      })
    },
    [lensSize, zoomLevel],
  )

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      onMouseEnter={(e) => {
        setActive(true)
        updateLens(e.clientX, e.clientY)
      }}
      onMouseMove={(e) => updateLens(e.clientX, e.clientY)}
      onMouseLeave={() => setActive(false)}
    >
      <img
        src={src}
        alt={alt}
        className="product-gallery-image select-none"
        draggable={false}
      />

      {/* Cursor-following magnifier lens */}
      {active && (
        <div
          className="pointer-events-none absolute z-10 overflow-hidden rounded-lg border-[3px] border-white bg-white shadow-2xl ring-2 ring-ink/20"
          style={{
            width: lensSize,
            height: lensSize,
            left: lens.left,
            top: lens.top,
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${lens.bgW}px ${lens.bgH}px`,
            backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
          }}
          aria-hidden
        />
      )}
    </div>
  )
}
